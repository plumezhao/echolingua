// ============================================================
// UI: 设置与数据安全中心（阶段 6 增强版）
// 保留：语音选择器 / API独立槽 / 迁移自检 / 备份回滚 / 导入导出 / 单语言重置
// 新增：PWA 离线包一键预缓存与手动检查更新 + 待核对工作台（可编辑、确认、删除、词典直查）
// ============================================================
import { DB, getApiKey, setApiKey, clearApiKey } from '../storage.js';
import { AudioEngine } from '../audio.js';
import { runMigrationSelfTest } from '../migration.js';
import {
  getLexeme,
  getAllLexemes,
  getMatchedGloss,
  getDictLinks,
  normalizeLexeme,
  rebuildLexemeRegistry,
  isBuiltinLexemeId
} from '../model.js';
import { callGemini } from '../ai.js';

let reviewFilter = 'all'; // all | flagged | ms | ai
let reviewQuery = '';
let reviewLimit = 15;

function escHtml(str = '') {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getPendingReviewLexemes() {
  const flaggedMap = DB.state.flaggedLexemes || {};
  const reviewedMap = DB.state.reviewedLexemes || {};
  const all = getAllLexemes();

  return all.filter((lx) => {
    const isFlagged = !!flaggedMap[lx.id];
    const isNeedsReview = !!lx.needsReview && !reviewedMap[lx.id];
    if (!isFlagged && !isNeedsReview) return false;
    if (reviewFilter === 'flagged') return isFlagged;
    if (reviewFilter === 'ms') return lx.lang === 'ms' && isNeedsReview;
    if (reviewFilter === 'ai') return lx.source === 'ai-factory';
    return true;
  }).filter((lx) => {
    const q = reviewQuery.trim().toLowerCase();
    if (!q) return true;
    return lx.lemma.toLowerCase().includes(q)
      || (lx.ipa || '').toLowerCase().includes(q)
      || (lx.glosses || []).join(' ').toLowerCase().includes(q);
  }).sort((a, b) => {
    const fa = flaggedMap[a.id] ? 1 : 0;
    const fb = flaggedMap[b.id] ? 1 : 0;
    if (fb !== fa) return fb - fa;
    const aa = a.source === 'ai-factory' ? 1 : 0;
    const ab = b.source === 'ai-factory' ? 1 : 0;
    return ab - aa;
  });
}

async function getCacheSummary() {
  if (!('caches' in window)) return { cacheName: '不支持 Cache API', count: 0 };
  try {
    const keys = await caches.keys();
    const active = keys.find((k) => k.startsWith('echolingua-')) || keys[0];
    if (!active) return { cacheName: '尚未生成缓存', count: 0 };
    const cache = await caches.open(active);
    const reqs = await cache.keys();
    return { cacheName: active, count: reqs.length };
  } catch {
    return { cacheName: '读取失败', count: 0 };
  }
}

function openLexemeEditModal(lex, onSaved) {
  const root = window.App.openModal({ layer: 2, onClose: () => AudioEngine.stop() });
  const ex0 = lex.examples?.[0] || { text: '', translation: '', gloss: '' };
  const morph = lex.morphology || {};
  const links = getDictLinks(lex);

  root.innerHTML = `
    <div class="modal-sheet">
      <div class="between">
        <strong>✏️ 编辑校对词条（${escHtml(lex.id)}）</strong>
        <button id="ed-close" class="btn btn-sm">关闭</button>
      </div>
      <div class="row mt8">
        <button id="ed-play" class="btn btn-sm btn-primary">🔊 试听</button>
        ${links.map((d) => `<a class="btn btn-sm" href="${d.url}" target="_blank" rel="noopener">📖 ${d.name}</a>`).join('')}
      </div>

      <div class="row mt12">
        <div style="flex:1">
          <label class="muted">词形 (lemma)</label>
          <input id="ed-lemma" class="input mt8" value="${escHtml(lex.lemma)}" />
        </div>
        <div style="width:92px">
          <label class="muted">词性</label>
          <input id="ed-pos" class="input mt8" value="${escHtml(lex.pos)}" />
        </div>
      </div>

      <div class="row mt8">
        <div style="flex:1">
          <label class="muted">音标 (IPA)</label>
          <input id="ed-ipa" class="input mt8" value="${escHtml(lex.ipa)}" />
        </div>
        <div style="flex:1">
          <label class="muted">音节切分</label>
          <input id="ed-syl" class="input mt8" value="${escHtml(lex.syllables)}" />
        </div>
      </div>

      <div class="mt8">
        <label class="muted">中文释义（多个释义用中文分号；隔开）</label>
        <input id="ed-gloss" class="input mt8" value="${escHtml((lex.glosses || []).join('；'))}" />
      </div>

      <div class="row mt8">
        <div style="flex:1">
          <label class="muted">前缀 (可选)</label>
          <input id="ed-pre" class="input mt8" value="${escHtml(morph.prefix || '')}" />
        </div>
        <div style="flex:1">
          <label class="muted">词根 (可选)</label>
          <input id="ed-root" class="input mt8" value="${escHtml(morph.root || '')}" />
        </div>
        <div style="flex:1">
          <label class="muted">后缀 (可选)</label>
          <input id="ed-suf" class="input mt8" value="${escHtml(morph.suffix || '')}" />
        </div>
      </div>

      <div class="mt8">
        <label class="muted">例句原文</label>
        <input id="ed-ex-txt" class="input mt8" value="${escHtml(ex0.text || '')}" />
      </div>
      <div class="mt8">
        <label class="muted">例句中文翻译</label>
        <input id="ed-ex-tr" class="input mt8" value="${escHtml(ex0.translation || '')}" />
      </div>

      <label class="row mt12" style="font-size:13px;cursor:pointer">
        <input id="ed-confirm" type="checkbox" checked /> 保存后同时标记为「已核对」
      </label>

      <button id="ed-save" class="btn btn-primary btn-block mt12">💾 保存修改</button>
    </div>`;

  root.querySelector('#ed-close').onclick = () => window.App.closeModal({ layer: 2 });
  root.querySelector('#ed-play').onclick = () => {
    const txt = root.querySelector('#ed-lemma').value.trim() || lex.lemma;
    AudioEngine.play({ text: txt, lang: lex.lang, settings: DB.state.settings });
  };
  root.querySelector('#ed-save').onclick = async () => {
    const lemma = root.querySelector('#ed-lemma').value.trim();
    if (!lemma) { window.App.toast('词形不能为空'); return; }
    const pos = root.querySelector('#ed-pos').value.trim();
    const ipa = root.querySelector('#ed-ipa').value.trim();
    const syllables = root.querySelector('#ed-syl').value.trim() || lemma;
    const glosses = root.querySelector('#ed-gloss').value.split(/[;；]/).map((x) => x.trim()).filter(Boolean);
    const prefix = root.querySelector('#ed-pre').value.trim();
    const rootWord = root.querySelector('#ed-root').value.trim();
    const suffix = root.querySelector('#ed-suf').value.trim();
    const exText = root.querySelector('#ed-ex-txt').value.trim();
    const exTr = root.querySelector('#ed-ex-tr').value.trim();
    const markConfirmed = root.querySelector('#ed-confirm').checked;

    const morphology = (prefix || rootWord || suffix)
      ? { ...(prefix ? { prefix } : {}), ...(rootWord ? { root: rootWord } : {}), ...(suffix ? { suffix } : {}) }
      : null;

    const nextExamples = exText
      ? [{ text: exText, translation: exTr, gloss: glosses[0] || '' }, ...(lex.examples || []).slice(1)]
      : (lex.examples || []);

    const updated = normalizeLexeme({
      ...lex,
      lemma,
      pos,
      ipa,
      syllables,
      glosses: glosses.length ? glosses : ['暂无释义'],
      morphology,
      examples: nextExamples,
      needsReview: markConfirmed ? false : lex.needsReview,
      tags: markConfirmed ? (lex.tags || []).filter((t) => t !== '待核对') : (lex.tags || [])
    });

    const idx = DB.state.customLexemes.findIndex((c) => c.id === updated.id);
    if (idx >= 0) DB.state.customLexemes[idx] = updated;
    else DB.state.customLexemes.push(updated);

    if (markConfirmed) {
      DB.state.reviewedLexemes[updated.id] = Date.now();
      delete DB.state.flaggedLexemes[updated.id];
    }

    rebuildLexemeRegistry(DB.state.customLexemes);
    await DB.save();
    window.App.closeModal({ layer: 2 });
    window.App.toast(`已保存词条修改：${updated.lemma}`);
    onSaved?.();
  };
}

export async function renderSettings(container) {
  const s = DB.state.settings;
  const enVoices = AudioEngine.listVoices('en');
  const msVoices = AudioEngine.listVoices('ms');
  const backups = await DB.listBackups();
  const cacheInfo = await getCacheSummary();

  const flaggedCount = Object.keys(DB.state.flaggedLexemes || {}).length;
  const audioFlagCount = (DB.state.flaggedAudio || []).length;
  const pendingList = getPendingReviewLexemes();
  const deletedBuiltinCount = (DB.state.deletedLexemeIds || []).filter((id) => isBuiltinLexemeId(id)).length;
  const visiblePending = pendingList.slice(0, reviewLimit);

  container.innerHTML = `
    <div class="card">
      <div class="between">
        <div class="card-title" style="margin:0">📡 PWA 离线与版本管理</div>
        <span class="tag ${navigator.onLine ? 'tag-ok' : 'tag-warn'}">${navigator.onLine ? '🟢 在线' : '🟠 离线模式'}</span>
      </div>
      <div class="muted mt8">当前缓存库：<strong>${escHtml(cacheInfo.cacheName)}</strong> · 已离线缓存 <strong>${cacheInfo.count}</strong> 个静态与数据文件</div>
      <div class="row mt8">
        <button id="pwa-precache" class="btn btn-sm btn-primary">📥 一键缓存全站词库+158关离线包</button>
        <button id="pwa-check-upd" class="btn btn-sm">🔄 检查新版本</button>
      </div>
      <div id="pwa-status" class="muted mt8"></div>
    </div>

    <div class="card">
      <div class="card-title">🔊 语音与发音引擎（三级优先级）</div>
      <p class="muted">优先级：① data/audio/{lexemeId}.mp3 → ② 可选在线发音 → ③ 本机语音。默认美音 en-US、语速 0.9。</p>
      <label class="muted">英语语音（en-US 列表，共 ${enVoices.length} 个）</label>
      <select id="set-voice-en" class="select mt8">
        <option value="">自动选择首个 en-US 语音</option>
        ${enVoices.map((v) => `<option value="${escHtml(v.name)}" ${s.voices.en === v.name ? 'selected' : ''}>${escHtml(v.name)} (${escHtml(v.lang)})</option>`).join('')}
      </select>
      ${!enVoices.length ? '<div class="muted" style="color:var(--warn)">⚠️ 未检测到本机 en-US 语音包，请在 Android 系统文字转语音设置中下载英语（美国）语音。</div>' : ''}

      <label class="muted mt8" style="display:block">马来语语音（ms-MY 列表，共 ${msVoices.length} 个）</label>
      <select id="set-voice-ms" class="select mt8">
        <option value="">自动选择首个马来语语音</option>
        ${msVoices.map((v) => `<option value="${escHtml(v.name)}" ${s.voices.ms === v.name ? 'selected' : ''}>${escHtml(v.name)} (${escHtml(v.lang)})</option>`).join('')}
      </select>

      <div class="between mt12">
        <span>默认语速：<strong id="rate-val">${s.speechRate}x</strong></span>
        <input id="set-rate" type="range" min="0.5" max="1.5" step="0.05" value="${s.speechRate}" />
      </div>
      <label class="row mt8">
        <input id="set-online-audio" type="checkbox" ${s.audioOnlineFallback ? 'checked' : ''} />
        <span>开启在线真人发音回退（超时 2.2s 自动跳过）</span>
      </label>
      <div class="row mt8">
        <button id="test-en" class="btn btn-sm btn-primary">🔊 测美音 (water)</button>
        <button id="test-ms" class="btn btn-sm btn-primary">🔊 测马来语 (membeli)</button>
        <button id="test-chime" class="btn btn-sm">🔔 测音效</button>
      </div>
    </div>

    <div class="card">
      <div class="card-title">🎯 学习目标与 FSRS 偏好</div>
      <div class="row">
        <div style="flex:1"><label class="muted">每日新词</label><input id="set-new" type="number" class="input" value="${s.dailyNewLimit}" /></div>
        <div style="flex:1"><label class="muted">每日复习</label><input id="set-rev" type="number" class="input" value="${s.dailyReviewLimit}" /></div>
        <div style="flex:1"><label class="muted">目标分钟</label><input id="set-min" type="number" class="input" value="${s.dailyMinutesGoal}" /></div>
      </div>
      <div class="row mt8">
        <div style="flex:1">
          <label class="muted">目标留存率</label>
          <select id="set-ret" class="select">
            <option value="0.85" ${s.targetRetention === 0.85 ? 'selected' : ''}>0.85（轻松）</option>
            <option value="0.9" ${s.targetRetention === 0.9 ? 'selected' : ''}>0.90（推荐）</option>
            <option value="0.94" ${s.targetRetention === 0.94 ? 'selected' : ''}>0.94（强化）</option>
          </select>
        </div>
        <div style="flex:1">
          <label class="muted">间隔预设</label>
          <select id="set-preset" class="select">
            <option value="standard" ${s.srsPreset === 'standard' ? 'selected' : ''}>标准 30 天掌握</option>
            <option value="fast15" ${s.srsPreset === 'fast15' ? 'selected' : ''}>15 天速记预设</option>
          </select>
        </div>
      </div>
      <button id="save-goals" class="btn btn-primary btn-block mt8">保存目标与语音设置</button>
    </div>

    <div class="card">
      <div class="card-title">🤖 Gemini API（独立本地存储）</div>
      <p class="muted">⚠️ 安全提示：API Key 单独存在本机浏览器中，不随 JSON 备份导出；请勿在公共设备上保存。</p>
      <input id="set-apikey" type="password" class="input" value="${escHtml(getApiKey())}" placeholder="粘贴你的 Gemini API Key" />
      <input id="set-model" class="input mt8" value="${escHtml(s.geminiModel)}" placeholder="模型名，如 gemini-3.8-flash" />
      <div class="row mt8">
        <button id="save-api" class="btn btn-primary">保存 Key</button>
        <button id="test-api" class="btn">测试连通</button>
        <button id="clear-api" class="btn btn-danger">一键清除</button>
      </div>
    </div>

    <div class="card">
      <div class="between">
        <div class="card-title" style="margin:0">🚩 待核对工作台（共 ${pendingList.length} 词 / 标记 ${flaggedCount} / 发音 ${audioFlagCount}）</div>
      </div>
      <p class="muted mt8">支持编辑修正、确认无误（取消待核对标签）、删除词条，并附 Cambridge / Merriam-Webster / Kamus Dewan (PRPM) 快捷查验入口。</p>

      <div class="pill-row mt8">
        <button class="pill ${reviewFilter === 'all' ? 'active' : ''}" data-rf="all">全部待核对</button>
        <button class="pill ${reviewFilter === 'flagged' ? 'active' : ''}" data-rf="flagged">疑似错误 (${flaggedCount})</button>
        <button class="pill ${reviewFilter === 'ms' ? 'active' : ''}" data-rf="ms">马来语待核对</button>
        <button class="pill ${reviewFilter === 'ai' ? 'active' : ''}" data-rf="ai">AI 工厂导入</button>
      </div>
      <input id="rv-search" class="input mt8" value="${escHtml(reviewQuery)}" placeholder="搜索待核对词形、音标或中文释义..." />

      <div class="mt12">
        ${visiblePending.length ? visiblePending.map((lx) => {
          const flagInfo = DB.state.flaggedLexemes?.[lx.id];
          const links = getDictLinks(lx);
          return `
          <div class="review-item">
            <div class="between">
              <div>
                <strong>${escHtml(lx.lemma)}</strong>
                <span class="ipa"> ${escHtml(lx.ipa)}</span>
                <span class="muted"> ${escHtml(lx.pos)} · ${escHtml(lx.cefr)}</span>
              </div>
              <div class="row">
                ${flagInfo ? '<span class="tag" style="background:var(--danger-soft);color:var(--danger)">疑似错误</span>' : ''}
                ${lx.source === 'ai-factory' ? '<span class="tag">AI工厂</span>' : ''}
                ${lx.lang === 'ms' ? '<span class="tag tag-warn">BM</span>' : '<span class="tag">EN</span>'}
              </div>
            </div>
            <div class="mt8">${escHtml(getMatchedGloss(lx))}</div>
            ${lx.morphology ? `<div class="muted" style="font-size:12px">🧩 ${escHtml([lx.morphology.prefix, lx.morphology.root, lx.morphology.suffix].filter(Boolean).join(' + '))}</div>` : ''}
            <div class="row mt8">
              <button class="btn btn-sm rv-play" data-id="${lx.id}">🔊 听</button>
              ${links.map((d) => `<a class="btn btn-sm" href="${d.url}" target="_blank" rel="noopener">📖 ${d.name}</a>`).join('')}
            </div>
            <div class="row mt8">
              <button class="btn btn-sm rv-edit" data-id="${lx.id}">✏️ 编辑</button>
              <button class="btn btn-sm btn-success rv-confirm" data-id="${lx.id}">✅ 确认无误</button>
              <button class="btn btn-sm btn-danger rv-delete" data-id="${lx.id}">🗑️ 删除</button>
            </div>
          </div>`;
        }).join('') : '<div class="muted mt8">当前筛选下暂无待核对词条。</div>'}
      </div>

      ${pendingList.length > visiblePending.length ? `
        <button id="rv-more" class="btn btn-block mt8">加载更多（剩余 ${pendingList.length - visiblePending.length} 词）</button>
      ` : ''}

      ${deletedBuiltinCount > 0 ? `
        <div class="between mt12" style="padding:8px 10px;background:var(--bg);border-radius:10px">
          <span class="muted">已删除/隐藏的内置词条：${deletedBuiltinCount} 个</span>
          <button id="rv-restore-del" class="btn btn-sm">↩ 恢复内置词</button>
        </div>` : ''}

      ${audioFlagCount ? `
      <div class="mt12" style="padding-top:10px;border-top:1px solid var(--border)">
        <div class="between">
          <strong>🔊 发音问题标记（${audioFlagCount} 条）</strong>
          <button id="rv-clr-audio" class="btn btn-sm">全部清空</button>
        </div>
        ${DB.state.flaggedAudio.slice(0, 6).map((x, idx) => `
          <div class="between mt8" style="font-size:13px">
            <span>${escHtml(x.lexemeId || x.qid)} · <span class="muted">${escHtml(x.levelId || '')}</span></span>
            <button class="btn btn-sm rv-del-audio" data-idx="${idx}">已处理</button>
          </div>
        `).join('')}
      </div>` : ''}
    </div>

    <div class="card">
      <div class="card-title">🧪 旧进度映射与迁移自检（v3/v4.0 → v4.1）</div>
      <p class="muted">当前 Schema：<strong>v${DB.state.schemaVersion}</strong> · 存储模式：<strong>${DB.degraded ? 'localStorage 降级' : 'IndexedDB 主库'}</strong></p>
      <button id="btn-mig-test" class="btn btn-primary btn-block">运行 v3/v4.0 → v4.1 无损迁移自检</button>
      <div id="mig-report" class="mt8"></div>
    </div>

    <div class="card">
      <div class="card-title">💾 备份、回滚与数据管理</div>
      <div class="row">
        <button id="btn-mk-bk" class="btn btn-sm btn-primary">+ 立即备份</button>
        <button id="btn-export" class="btn btn-sm">导出 JSON</button>
        <label class="btn btn-sm">导入 JSON<input id="inp-import" type="file" accept=".json" class="hidden" /></label>
        <button id="btn-clr-cache" class="btn btn-sm">清除 AI 缓存</button>
      </div>
      <div class="row mt8">
        <button id="btn-rst-en" class="btn btn-sm btn-danger">重置英语进度</button>
        <button id="btn-rst-ms" class="btn btn-sm btn-danger">重置马来语进度</button>
      </div>
      <div class="mt12">
        <strong>本地自动快照（保留最近 5 份）：</strong>
        ${backups.length ? backups.map((b) => `
          <div class="between mt8" style="padding:6px 8px;background:var(--bg);border-radius:10px">
            <span class="muted">${escHtml(b.label)} · ${new Date(b.at).toLocaleString()}</span>
            <button class="btn btn-sm restore-bk" data-id="${b.id}">回滚</button>
          </div>`).join('') : '<div class="muted mt8">暂无备份快照</div>'}
      </div>
      <div class="mt12" style="padding:10px;background:var(--bg);border-radius:12px">
        <strong>☁️ Google Drive 云备份（预留接口占位）</strong>
        <div class="muted">暂未启用 OAuth 授权，当前请使用「导出 JSON」或本地快照。</div>
      </div>
    </div>
  `;

  // --- PWA 离线包预缓存与检查更新 ---
  container.querySelector('#pwa-precache').onclick = async () => {
    const st = container.querySelector('#pwa-status');
    st.textContent = '⏳ 正在后台缓存全站 7 个词库文件与 24 个关卡题库文件（共 31 份数据模块）...';
    const res = await window.App.precacheOfflinePack();
    st.textContent = res.ok
      ? `✅ 离线包已就绪：成功缓存 ${res.cached}/${res.total} 份数据文件，断网后也可完整刷 158 关与 1,089 词。`
      : `⚠️ ${res.message}`;
    if (res.ok) setTimeout(() => renderSettings(container), 800);
  };
  container.querySelector('#pwa-check-upd').onclick = async () => {
    const st = container.querySelector('#pwa-status');
    st.textContent = '🔍 正在向服务器检查 Service Worker 更新...';
    const res = await window.App.checkAppUpdate();
    st.textContent = res.message;
  };

  // --- 语音与目标设置（原样保留） ---
  const rateInput = container.querySelector('#set-rate');
  rateInput.oninput = () => { container.querySelector('#rate-val').textContent = `${rateInput.value}x`; };

  container.querySelector('#save-goals').onclick = async () => {
    s.voices.en = container.querySelector('#set-voice-en').value;
    s.voices.ms = container.querySelector('#set-voice-ms').value;
    s.speechRate = Number(rateInput.value) || 0.9;
    s.audioOnlineFallback = container.querySelector('#set-online-audio').checked;
    s.dailyNewLimit = Math.max(1, Number(container.querySelector('#set-new').value) || 15);
    s.dailyReviewLimit = Math.max(5, Number(container.querySelector('#set-rev').value) || 100);
    s.dailyMinutesGoal = Math.max(5, Number(container.querySelector('#set-min').value) || 15);
    s.targetRetention = Number(container.querySelector('#set-ret').value) || 0.9;
    s.srsPreset = container.querySelector('#set-preset').value;
    await DB.save();
    window.App.toast('设置已保存');
  };

  container.querySelector('#test-en').onclick = () => AudioEngine.play({ lexemeId: 'en_water', text: 'water', lang: 'en', settings: s });
  container.querySelector('#test-ms').onclick = () => AudioEngine.play({ lexemeId: 'bm_membeli', text: 'membeli', lang: 'ms', settings: s });
  container.querySelector('#test-chime').onclick = () => AudioEngine.chime('win');

  // --- Gemini API（原样保留） ---
  container.querySelector('#save-api').onclick = async () => {
    setApiKey(container.querySelector('#set-apikey').value);
    s.geminiModel = container.querySelector('#set-model').value.trim() || 'gemini-3.8-flash';
    await DB.save();
    window.App.toast('API Key 已独立保存到本机');
  };
  container.querySelector('#clear-api').onclick = () => { clearApiKey(); container.querySelector('#set-apikey').value = ''; window.App.toast('已清除 API Key'); };
  container.querySelector('#test-api').onclick = async () => {
    try {
      const r = await callGemini({ prompt: 'Reply with OK only.', mode: 'realtime' });
      window.App.toast(`连接成功：${r.text.slice(0, 20)}`);
    } catch (e) { window.App.toast(e.message); }
  };

  // --- 待核对工作台事件 ---
  container.querySelectorAll('.pill[data-rf]').forEach((b) => {
    b.onclick = () => { reviewFilter = b.dataset.rf; reviewLimit = 15; renderSettings(container); };
  });
  container.querySelector('#rv-search').oninput = (e) => {
    reviewQuery = e.target.value;
    reviewLimit = 15;
    renderSettings(container);
    const inp = container.querySelector('#rv-search');
    if (inp) { inp.focus(); inp.setSelectionRange(reviewQuery.length, reviewQuery.length); }
  };
  container.querySelector('#rv-more')?.addEventListener('click', () => {
    reviewLimit += 25;
    renderSettings(container);
  });
  container.querySelectorAll('.rv-play').forEach((b) => {
    b.onclick = () => {
      const lx = getLexeme(b.dataset.id);
      if (lx) AudioEngine.play({ lexemeId: lx.id, text: lx.lemma, lang: lx.lang, settings: s });
    };
  });
  container.querySelectorAll('.rv-edit').forEach((b) => {
    b.onclick = () => {
      const lx = getLexeme(b.dataset.id);
      if (lx) openLexemeEditModal(lx, () => renderSettings(container));
    };
  });
  container.querySelectorAll('.rv-confirm').forEach((b) => {
    b.onclick = async () => {
      const id = b.dataset.id;
      DB.state.reviewedLexemes[id] = Date.now();
      delete DB.state.flaggedLexemes[id];
      const cIdx = DB.state.customLexemes.findIndex((c) => c.id === id);
      if (cIdx >= 0) {
        DB.state.customLexemes[cIdx] = {
          ...DB.state.customLexemes[cIdx],
          needsReview: false,
          tags: (DB.state.customLexemes[cIdx].tags || []).filter((t) => t !== '待核对')
        };
      }
      rebuildLexemeRegistry(DB.state.customLexemes);
      await DB.save();
      window.App.toast('已确认无误并移出待核对列表');
      renderSettings(container);
    };
  });
  container.querySelectorAll('.rv-delete').forEach((b) => {
    b.onclick = async () => {
      const id = b.dataset.id;
      const lx = getLexeme(id);
      if (!confirm(`确定删除词条「${lx?.lemma || id}」？${isBuiltinLexemeId(id) ? '（内置词将隐藏，后续可随时恢复）' : '（自定义词将彻底删除）'}`)) return;
      DB.state.customLexemes = DB.state.customLexemes.filter((c) => c.id !== id);
      if (isBuiltinLexemeId(id) && !DB.state.deletedLexemeIds.includes(id)) {
        DB.state.deletedLexemeIds.push(id);
      }
      delete DB.state.flaggedLexemes[id];
      delete DB.state.reviewedLexemes[id];
      delete DB.state.cards[id];
      rebuildLexemeRegistry(DB.state.customLexemes);
      await DB.save();
      window.App.toast(`已删除：${lx?.lemma || id}`);
      renderSettings(container);
    };
  });
  container.querySelector('#rv-restore-del')?.addEventListener('click', async () => {
    DB.state.deletedLexemeIds = [];
    rebuildLexemeRegistry(DB.state.customLexemes);
    await DB.save();
    window.App.toast('已恢复所有被隐藏的内置词条');
    renderSettings(container);
  });
  container.querySelector('#rv-clr-audio')?.addEventListener('click', async () => {
    DB.state.flaggedAudio = [];
    await DB.save();
    renderSettings(container);
  });
  container.querySelectorAll('.rv-del-audio').forEach((b) => {
    b.onclick = async () => {
      DB.state.flaggedAudio.splice(Number(b.dataset.idx), 1);
      await DB.save();
      renderSettings(container);
    };
  });

  // --- 迁移自检与数据管理（原样保留） ---
  container.querySelector('#btn-mig-test').onclick = () => {
    const r = runMigrationSelfTest();
    container.querySelector('#mig-report').innerHTML = `
      <div class="feedback-box ${r.allPassed ? 'ok' : 'bad'}">
        <strong>${r.allPassed ? '✅ 全部 5 项迁移自检 PASS（沙盒演练，未修改真实数据）' : '❌ 迁移自检存在失败项'}</strong>
        ${r.checks.map((c) => `<div>${c.pass ? '✓' : '✗'} ${c.name}</div>`).join('')}
        <div class="muted mt8">映射验证：${r.mappedLevels.join('；')}</div>
      </div>`;
  };

  container.querySelector('#btn-mk-bk').onclick = async () => { await DB.createBackup('手动备份'); window.App.toast('已创建快照'); renderSettings(container); };
  container.querySelectorAll('.restore-bk').forEach((b) => {
    b.onclick = async () => {
      if (await DB.restoreBackup(b.dataset.id)) {
        rebuildLexemeRegistry(DB.state.customLexemes);
        window.App.toast('已回滚至所选快照');
        renderSettings(container);
      }
    };
  });

  container.querySelector('#btn-export').onclick = () => {
    const blob = new Blob([JSON.stringify({ exportedAt: Date.now(), schemaVersion: DB.state.schemaVersion, state: DB.state }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `echolingua-v${DB.state.schemaVersion}-backup.json`;
    a.click();
  };

  container.querySelector('#inp-import').onchange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      const incoming = parsed.state || parsed;
      if (!incoming.schemaVersion) throw new Error('缺少 schemaVersion 字段');
      await DB.createBackup('导入前自动备份');
      DB.state = DB.mergeDefaults(incoming);
      rebuildLexemeRegistry(DB.state.customLexemes);
      await DB.save();
      window.App.toast('JSON 导入成功（导入前已自动备份）');
      renderSettings(container);
    } catch (err) { window.App.toast(`导入失败：${err.message}`); }
  };

  container.querySelector('#btn-clr-cache').onclick = async () => { DB.state.aiCache = {}; await DB.save(); window.App.toast('已清除 AI 缓存'); };
  const resetLang = async (targetLang) => {
    if (!confirm(`确认重置${targetLang === 'en' ? '英语' : '马来语'}的闯关与 SRS 进度？重置前会自动备份。`)) return;
    await DB.createBackup(`重置${targetLang}前备份`);
    Object.keys(DB.state.levelProgress).forEach((id) => {
      if ((targetLang === 'en' && id.startsWith('EN-')) || (targetLang === 'ms' && id.startsWith('BM-'))) delete DB.state.levelProgress[id];
    });
    Object.keys(DB.state.cards).forEach((id) => {
      if (getLexeme(id)?.lang === targetLang) delete DB.state.cards[id];
    });
    DB.state.placementDone[targetLang] = false;
    await DB.save();
    window.App.toast('已重置单语言进度');
    renderSettings(container);
  };
  container.querySelector('#btn-rst-en').onclick = () => resetLang('en');
  container.querySelector('#btn-rst-ms').onclick = () => resetLang('ms');
}