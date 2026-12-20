// ============================================================
// UI: AI 内容工厂（阶段 6）
// - 输入主题 / CEFR / 数量 / 语言，调用 Gemini 生成严格 JSON 词条
// - 逐条结构校验；JSON 解析或校验失败自动重试最多 3 次
// - 按 lemma + lang 去重（对比全站已有词库与本批内部）
// - 马来语默认 needsReview: true 且带「待核对」标签
// - 预览勾选后一键导入到自定义词库，可选自动加入 SRS
// ============================================================
import { DB } from '../storage.js';
import { callGemini } from '../ai.js';
import { AudioEngine } from '../audio.js';
import {
  normalizeLexeme,
  rebuildLexemeRegistry,
  hasLexemeDuplicate,
  getLexemesByLang,
  getDictLinks
} from '../model.js';
import { createCard } from '../fsrs.js';
import { parseJsonFromAi } from '../reading-writing-utils.js';

let factoryState = {
  lang: '',
  topic: '',
  cefr: 'A2',
  count: 8,
  autoAddSrs: true,
  generating: false,
  statusMsg: '',
  errorMsg: '',
  candidates: [] // { item, valid, errors, warnings, isDup, selected }
};

function escHtml(str = '') {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildFactoryPrompt({ topic, cefr, count, lang, existingSample = [], retryReason = '' }) {
  const isMs = lang === 'ms';
  const ipaRule = isMs
    ? '马来语音标：严格区分 e-pepet /ə/ 与 e-taling /e/；c=/tʃ/，ny=/ɲ/，ng=/ŋ/，sy=/ʃ/，kh=/x/，词尾 k=/ʔ/；派生词 glosses 附（词根 xxx）并填 morphology。'
    : '美式音标（General American）：短元音统一用 /ɛ/（禁止用孤立 /e/，仅双元音 /eɪ/ 允许 e）；长音保留 ː（/iː ɑː ɔː uː/）；卷舌用 /ɝ ɚ/；元音间非重读 t 闪音标 /ɾ/。';

  const avoidLine = existingSample.length
    ? `尽量避开这些已有词：${existingSample.slice(0, 40).join(', ')}。`
    : '';
  const retryLine = retryReason
    ? `【上次生成校验未通过，请务必修正】：${retryReason}`
    : '';

  return [
    `请为主题「${topic}」生成 ${count} 个 CEFR ${cefr} 难度的${isMs ? '马来西亚常用马来语（Bahasa Melayu）' : '地道美式英语（General American）'}高频实用词条。`,
    ipaRule,
    avoidLine,
    retryLine,
    '请严格只输出纯 JSON 数组（不要任何 Markdown 以外的多余文字），每个词条必须包含以下字段：',
    '[',
    '  {',
    '    "lemma": "单词原形",',
    `    "lang": "${lang}",`,
    '    "ipa": "/音标/",',
    '    "syllables": "音·节·切·分（重读音节大写）",',
    '    "pos": "n. / v. / adj. / adv.",',
    '    "glosses": ["与例句匹配的首选简体中文释义"],',
    '    "morphology": { "prefix": "可选前缀", "root": "词根(含义)", "suffix": "可选后缀" },',
    '    "examples": [',
    '      { "text": "地道自然的目标语例句", "translation": "简体中文翻译", "gloss": "与 glosses[0] 一致的释义" }',
    '    ],',
    `    "cefr": "${cefr}",`,
    `    "tags": ["ai-factory", "${cefr.toLowerCase()}"]`,
    '  }',
    ']'
  ].filter(Boolean).join('\n');
}

function validateAndPrepareCandidates(rawList, { lang, cefr, topic }) {
  if (!Array.isArray(rawList)) {
    return { candidates: [], validCount: 0, failReason: '返回结果不是 JSON 数组。' };
  }

  const batchSeen = new Set();
  const candidates = [];
  let validCount = 0;

  rawList.forEach((raw) => {
    if (!raw || typeof raw !== 'object') return;
    const errors = [];
    const warnings = [];

    const lemma = String(raw.lemma || '').trim();
    if (!lemma || !/^[A-Za-z][A-Za-z' -]{0,48}$/.test(lemma)) {
      errors.push('lemma 缺失或含非法字符');
    }

    let ipa = String(raw.ipa || '').trim();
    if (!ipa) {
      errors.push('缺少音标 ipa');
    } else {
      if (!ipa.startsWith('/')) ipa = `/${ipa}`;
      if (!ipa.endsWith('/')) ipa = `${ipa}/`;
      if (lang === 'en' && /e(?!ɪ)/.test(ipa)) {
        ipa = ipa.replace(/e(?!ɪ)/g, 'ɛ');
        warnings.push('已自动将孤立 /e/ 修正为 /ɛ/');
      }
    }

    const glosses = Array.isArray(raw.glosses)
      ? raw.glosses.map((g) => String(g || '').trim()).filter(Boolean)
      : (raw.gloss ? [String(raw.gloss).trim()] : []);
    if (!glosses.length) {
      errors.push('缺少中文释义 glosses');
    }

    const rawExamples = Array.isArray(raw.examples) ? raw.examples : [];
    const examples = rawExamples
      .filter((ex) => ex && String(ex.text || '').trim())
      .map((ex) => ({
        text: String(ex.text).trim(),
        translation: String(ex.translation || '').trim(),
        gloss: String(ex.gloss || glosses[0] || '').trim()
      }));
    if (!examples.length) {
      errors.push('缺少有效例句 examples');
    }

    const pos = String(raw.pos || '').trim() || 'n.';
    const syllables = String(raw.syllables || lemma).trim();
    const validCefr = ['A1', 'A2', 'B1', 'B2'].includes(String(raw.cefr || '').toUpperCase())
      ? String(raw.cefr).toUpperCase()
      : cefr;

    const morph = (raw.morphology && typeof raw.morphology === 'object' && (raw.morphology.root || raw.morphology.prefix || raw.morphology.suffix))
      ? {
          ...(raw.morphology.prefix ? { prefix: String(raw.morphology.prefix).trim() } : {}),
          ...(raw.morphology.root ? { root: String(raw.morphology.root).trim() } : {}),
          ...(raw.morphology.suffix ? { suffix: String(raw.morphology.suffix).trim() } : {})
        }
      : null;

    const dedupKey = `${lemma.toLowerCase()}|${lang}`;
    const dupInDb = lemma ? hasLexemeDuplicate(lemma, lang) : false;
    const dupInBatch = lemma ? batchSeen.has(dedupKey) : false;
    if (lemma) batchSeen.add(dedupKey);
    const isDup = dupInDb || dupInBatch;
    if (dupInDb) warnings.push('词库中已存在同 lemma+lang，默认跳过');
    else if (dupInBatch) warnings.push('本批重复词条，已自动去重');

    const baseTags = Array.isArray(raw.tags) ? raw.tags.map((t) => String(t).trim()).filter(Boolean) : [];
    const tagSet = new Set([...baseTags, 'ai-factory', topic.slice(0, 12)]);
    if (lang === 'ms') tagSet.add('待核对');

    const norm = normalizeLexeme({
      lang,
      lemma,
      ipa,
      syllables,
      pos,
      glosses,
      morphology: morph,
      examples,
      cefr: validCefr,
      tags: Array.from(tagSet).filter(Boolean),
      source: 'ai-factory',
      needsReview: lang === 'ms' // 马来语默认待核对
    });

    const valid = errors.length === 0;
    if (valid) validCount += 1;

    candidates.push({
      item: norm,
      valid,
      errors,
      warnings,
      isDup,
      dupReason: dupInDb ? '库中已存在' : (dupInBatch ? '本批重复' : ''),
      selected: valid && !isDup
    });
  });

  if (validCount === 0) {
    return { candidates, validCount: 0, failReason: '所有词条均未通过字段结构校验（需含 lemma/ipa/glosses/examples）。' };
  }
  return { candidates, validCount, failReason: '' };
}

export function renderContentFactory(container, activeLang) {
  if (!factoryState.lang) factoryState.lang = activeLang || DB.state.lang || 'en';
  const st = factoryState;
  const cefrs = st.lang === 'ms' ? ['A1', 'A2', 'B1'] : ['A1', 'A2', 'B1', 'B2'];
  if (!cefrs.includes(st.cefr)) st.cefr = cefrs[0];

  const importableCount = st.candidates.filter((c) => c.selected && c.valid && !c.isDup).length;
  const dupCount = st.candidates.filter((c) => c.isDup).length;
  const invalidCount = st.candidates.filter((c) => !c.valid).length;

  container.innerHTML = `
    <div class="card">
      <div class="between">
        <strong>🏭 AI 内容工厂（Gemini 批量造词）</strong>
        <span class="tag">${st.lang === 'ms' ? 'BM 默认待核对' : 'EN 美式规范'}</span>
      </div>
      <p class="muted mt8">输入主题、等级、数量与语言，自动生成严格 JSON 词条、结构校验、失败自动重试最多 3 次，并按 <code>lemma + lang</code> 自动去重。</p>

      <div class="row mt8">
        <div style="flex:1">
          <label class="muted">目标语言</label>
          <select id="cf-lang" class="select mt8">
            <option value="en" ${st.lang === 'en' ? 'selected' : ''}>EN 英语 (General American)</option>
            <option value="ms" ${st.lang === 'ms' ? 'selected' : ''}>BM 马来语 (默认待核对)</option>
          </select>
        </div>
        <div style="width:92px">
          <label class="muted">CEFR 等级</label>
          <select id="cf-cefr" class="select mt8">
            ${cefrs.map((lv) => `<option value="${lv}" ${st.cefr === lv ? 'selected' : ''}>${lv}</option>`).join('')}
          </select>
        </div>
        <div style="width:86px">
          <label class="muted">生成数量</label>
          <input id="cf-count" type="number" min="3" max="20" class="input mt8" value="${st.count}" />
        </div>
      </div>

      <div class="mt8">
        <label class="muted">主题场景</label>
        <input id="cf-topic" class="input mt8" value="${escHtml(st.topic)}" placeholder="${st.lang === 'ms' ? '例如：诊所看病、银行开户、夜市砍价、快递异常沟通' : '例如：机场值机与过关、酒店入住、电商促销运营、咖啡点单'}" />
      </div>

      <div class="row mt8">
        <label class="row" style="font-size:13px;cursor:pointer">
          <input id="cf-auto-srs" type="checkbox" ${st.autoAddSrs ? 'checked' : ''} /> 导入时同步加入 SRS 队列
        </label>
      </div>

      <button id="cf-run" class="btn btn-primary btn-block mt12" ${st.generating ? 'disabled' : ''}>
        ${st.generating ? '⏳ 生成与校验中...' : '✨ 生成并结构校验（失败自动重试 ≤ 3 次）'}
      </button>

      ${st.statusMsg ? `<div class="muted mt8">${escHtml(st.statusMsg)}</div>` : ''}
      ${st.errorMsg ? `<div class="feedback-box bad mt8">${escHtml(st.errorMsg)}</div>` : ''}
    </div>

    ${st.candidates.length ? `
    <div class="card">
      <div class="between">
        <strong>预览与勾选导入（共 ${st.candidates.length} 条）</strong>
        <div class="row">
          <button id="cf-sel-all" class="btn btn-sm">全选可用</button>
          <button id="cf-sel-none" class="btn btn-sm">取消全选</button>
        </div>
      </div>
      <div class="row mt8">
        <span class="tag tag-ok">已勾选 ${importableCount}</span>
        ${dupCount ? `<span class="tag tag-warn">去重跳过 ${dupCount}</span>` : ''}
        ${invalidCount ? `<span class="tag" style="background:var(--danger-soft);color:var(--danger)">校验未过 ${invalidCount}</span>` : ''}
      </div>

      <div class="mt12">
        ${st.candidates.map((c, idx) => {
          const lx = c.item;
          const links = lx.lemma ? getDictLinks(lx) : [];
          return `
          <div class="cf-item ${c.isDup || !c.valid ? 'cf-dim' : ''}">
            <div class="between">
              <label class="row" style="cursor:pointer;flex:1">
                <input type="checkbox" class="cf-chk" data-idx="${idx}" ${c.selected ? 'checked' : ''} ${(!c.valid || c.isDup) ? 'disabled' : ''} />
                <strong>${escHtml(lx.lemma || '(空词形)')}</strong>
                <span class="ipa">${escHtml(lx.ipa)}</span>
                <span class="muted">${escHtml(lx.pos)} · ${escHtml(lx.cefr)}</span>
              </label>
              <div class="row">
                ${c.isDup ? `<span class="tag tag-warn">${escHtml(c.dupReason)}</span>` : ''}
                ${!c.valid ? `<span class="tag" style="background:var(--danger-soft);color:var(--danger)">结构错误</span>` : ''}
                ${lx.needsReview ? `<span class="tag tag-warn">待核对</span>` : ''}
                ${lx.lemma ? `<button type="button" class="btn btn-sm cf-play" data-idx="${idx}">🔊</button>` : ''}
              </div>
            </div>
            <div class="mt8">${escHtml((lx.glosses || []).join('；'))}</div>
            ${lx.morphology ? `<div class="muted" style="font-size:12px">🧩 ${escHtml([lx.morphology.prefix, lx.morphology.root, lx.morphology.suffix].filter(Boolean).join(' + '))}</div>` : ''}
            ${lx.examples?.[0] ? `<div class="muted mt8" style="font-size:12px">${escHtml(lx.examples[0].text)}<br/>${escHtml(lx.examples[0].translation || '')}</div>` : ''}
            ${c.errors.length ? `<div class="muted mt8" style="color:var(--danger);font-size:12px">❌ ${escHtml(c.errors.join('；'))}</div>` : ''}
            ${c.warnings.length ? `<div class="muted mt8" style="color:var(--warn);font-size:12px">⚠️ ${escHtml(c.warnings.join('；'))}</div>` : ''}
            ${links.length ? `<div class="row mt8">${links.map((d) => `<a class="btn btn-sm" href="${d.url}" target="_blank" rel="noopener">📖 ${d.name}</a>`).join('')}</div>` : ''}
          </div>`;
        }).join('')}
      </div>

      <button id="cf-import" class="btn btn-primary btn-block mt12" ${importableCount === 0 ? 'disabled' : ''}>
        📥 导入已勾选的 ${importableCount} 个词条${st.autoAddSrs ? '（并加入 SRS）' : ''}
      </button>
    </div>` : ''}
  `;

  container.querySelector('#cf-lang').onchange = (e) => {
    st.lang = e.target.value;
    st.candidates = [];
    renderContentFactory(container, activeLang);
  };
  container.querySelector('#cf-cefr').onchange = (e) => { st.cefr = e.target.value; };
  container.querySelector('#cf-count').onchange = (e) => {
    st.count = Math.max(3, Math.min(20, Number(e.target.value) || 8));
  };
  container.querySelector('#cf-topic').oninput = (e) => { st.topic = e.target.value; };
  container.querySelector('#cf-auto-srs').onchange = (e) => {
    st.autoAddSrs = e.target.checked;
    const btn = container.querySelector('#cf-import');
    if (btn) btn.textContent = `📥 导入已勾选的 ${importableCount} 个词条${st.autoAddSrs ? '（并加入 SRS）' : ''}`;
  };

  container.querySelector('#cf-run').onclick = async () => {
    const topic = container.querySelector('#cf-topic').value.trim();
    if (!topic) { window.App.toast('请先输入要生成词条的主题'); return; }
    st.topic = topic;
    st.count = Math.max(3, Math.min(20, Number(container.querySelector('#cf-count').value) || 8));
    st.generating = true;
    st.errorMsg = '';
    st.candidates = [];

    const maxRetries = 3; // 最多自动重试 3 次（共 4 次尝试）
    const existingSample = getLexemesByLang(st.lang).slice(0, 40).map((l) => l.lemma);
    let lastReason = '';
    let succeeded = false;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
      st.statusMsg = attempt === 0
        ? `✨ 第 1 次请求 Gemini 生成 ${st.count} 个 ${st.cefr} 词条...`
        : `🔄 校验未通过，正在自动第 ${attempt}/${maxRetries} 次重试（原因：${lastReason}）...`;
      renderContentFactory(container, activeLang);

      try {
        const prompt = buildFactoryPrompt({
          topic: st.topic,
          cefr: st.cefr,
          count: st.count,
          lang: st.lang,
          existingSample,
          retryReason: lastReason
        });
        const res = await callGemini({
          prompt,
          mode: 'realtime',
          retries: 0, // 由内容工厂外层统一控制最多 3 次自动重试（同时覆盖网络与 JSON 校验）
          timeoutMs: 26000
        });
        const parsed = parseJsonFromAi(res.text);
        if (!Array.isArray(parsed) || !parsed.length) {
          lastReason = '返回内容未能解析为非空 JSON 数组';
          continue;
        }
        const checked = validateAndPrepareCandidates(parsed, { lang: st.lang, cefr: st.cefr, topic: st.topic });
        if (checked.validCount === 0) {
          lastReason = checked.failReason;
          continue;
        }
        st.candidates = checked.candidates;
        st.statusMsg = `✅ 生成并校验完成（共 ${checked.candidates.length} 条，可用 ${checked.candidates.filter((c) => c.selected).length} 条${attempt > 0 ? `，自动重试 ${attempt} 次后成功` : ''}）。`;
        succeeded = true;
        break;
      } catch (err) {
        lastReason = err.message || '网络请求异常';
        if (lastReason.includes('尚未填写 Gemini API Key') || lastReason.includes('离线状态') || lastReason.includes('HTTP 401') || lastReason.includes('HTTP 403')) {
          break;
        }
        if (attempt < maxRetries) {
          await new Promise((r) => setTimeout(r, 700 * (attempt + 1)));
        }
      }
    }

    st.generating = false;
    if (!succeeded) {
      st.statusMsg = '';
      st.errorMsg = `生成失败（已自动重试，最终原因：${lastReason}）。请检查网络或 API Key 后重试。`;
    }
    renderContentFactory(container, activeLang);
  };

  container.querySelectorAll('.cf-chk').forEach((chk) => {
    chk.onchange = () => {
      const idx = Number(chk.dataset.idx);
      if (st.candidates[idx]) st.candidates[idx].selected = chk.checked;
      renderContentFactory(container, activeLang);
    };
  });
  container.querySelector('#cf-sel-all')?.addEventListener('click', () => {
    st.candidates.forEach((c) => { if (c.valid && !c.isDup) c.selected = true; });
    renderContentFactory(container, activeLang);
  });
  container.querySelector('#cf-sel-none')?.addEventListener('click', () => {
    st.candidates.forEach((c) => { c.selected = false; });
    renderContentFactory(container, activeLang);
  });
  container.querySelectorAll('.cf-play').forEach((btn) => {
    btn.onclick = () => {
      const lx = st.candidates[Number(btn.dataset.idx)]?.item;
      if (lx) AudioEngine.play({ text: lx.lemma, lang: lx.lang, settings: DB.state.settings });
    };
  });

  container.querySelector('#cf-import')?.addEventListener('click', async () => {
    const picked = st.candidates.filter((c) => c.selected && c.valid && !c.isDup);
    if (!picked.length) return;

    let imported = 0;
    let skipped = 0;
    picked.forEach(({ item }) => {
      if (hasLexemeDuplicate(item.lemma, item.lang)) {
        skipped += 1;
        return;
      }
      // 防止与已有 ID 冲突
      let finalId = item.id;
      if (DB.state.customLexemes.some((x) => x.id === finalId)) {
        finalId = `${item.id}_${Date.now().toString(36).slice(-4)}`;
      }
      const entry = {
        ...item,
        id: finalId,
        audioKey: finalId,
        needsReview: item.lang === 'ms' ? true : item.needsReview
      };
      DB.state.customLexemes.push(entry);
      if (st.autoAddSrs && !DB.state.cards[finalId]) {
        DB.state.cards[finalId] = createCard(finalId);
      }
      imported += 1;
    });

    rebuildLexemeRegistry(DB.state.customLexemes);
    await DB.save();
    await DB.createBackup(`AI 内容工厂导入 ${imported} 词`);
    st.candidates = [];
    st.statusMsg = `🎉 成功导入 ${imported} 个新词条${skipped ? `（跳过重复 ${skipped} 条）` : ''}${st.lang === 'ms' ? '；马来语词条已自动标为待核对，可在 ⚙️ 设置 → 待核对列表中校对。' : '。'}`;
    window.App.toast(`已导入 ${imported} 个词条`);
    renderContentFactory(container, activeLang);
  });
}