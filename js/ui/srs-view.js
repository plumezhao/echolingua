// ============================================================
// UI: 单词中心（FSRS-5 复习 / 百词斩快刷 / AI 词库工厂 / 英马对照 / 词库与词根 / 词单导入）
// 新词队列按 ALL_LEVELS 中 lexemeIds 出现顺序排序；Tatoeba 例句持久化存储
// ============================================================
import { ALL_LEVELS } from '../../data/curriculum-meta.js';
import { DB } from '../storage.js';
import { getLexeme, getLexemesByLang, getMatchedGloss, getDictLinks, normalizeLexeme, rebuildLexemeRegistry } from '../model.js';
import { createCard, previewIntervals, reviewCard } from '../fsrs.js';
import { AudioEngine } from '../audio.js';
import { renderQuickDrill } from './quick-drill.js';
import { renderContentFactory } from './content-factory.js';
import { renderBilingualBridge } from './bilingual-bridge.js';

let sessionQueue = [];
let lastActionUndo = null;
let srsTab = 'review'; // review | drill | factory | bridge | browse | import

export function addLexemeToSRS(lexemeId) {
  if (!DB.state.cards[lexemeId]) {
    DB.state.cards[lexemeId] = createCard(lexemeId);
    DB.save();
  }
}

function getCurriculumOrderMap(lang) {
  const orderMap = new Map();
  let seq = 0;
  ALL_LEVELS.filter((l) => l.path === lang).forEach((lv) => {
    (lv.lexemeIds || []).forEach((id) => {
      if (!orderMap.has(id)) orderMap.set(id, seq++);
    });
  });
  return orderMap;
}

function buildQueue(lang) {
  const now = Date.now();
  const { dailyNewLimit, dailyReviewLimit } = DB.state.settings;
  const langLex = getLexemesByLang(lang);
  const due = [];
  const fresh = [];
  langLex.forEach((lx) => {
    const c = DB.state.cards[lx.id];
    if (!c) fresh.push(lx.id);
    else if (c.state !== 'mastered' && c.due <= now) due.push({ id: lx.id, due: c.due });
  });
  due.sort((a, b) => a.due - b.due);

  const orderMap = getCurriculumOrderMap(lang);
  fresh.sort((a, b) => {
    const oa = orderMap.has(a) ? orderMap.get(a) : Infinity;
    const ob = orderMap.has(b) ? orderMap.get(b) : Infinity;
    return oa - ob;
  });

  return [...due.slice(0, dailyReviewLimit).map((x) => x.id), ...fresh.slice(0, dailyNewLimit)];
}

export function renderSRS(container, params = {}) {
  const lang = DB.state.lang;
  if (params && ['review', 'drill', 'factory', 'bridge', 'browse', 'import'].includes(params.tab)) {
    srsTab = params.tab;
  }

  container.innerHTML = `
    <div class="pill-row" style="margin-bottom:10px">
      <button class="pill ${srsTab === 'review' ? 'active' : ''}" data-t="review">🗂️ FSRS 复习</button>
      <button class="pill ${srsTab === 'drill' ? 'active' : ''}" data-t="drill">⚡ 百词斩快刷</button>
      <button class="pill ${srsTab === 'bridge' ? 'active' : ''}" data-t="bridge">🌏 英马对照</button>
      <button class="pill ${srsTab === 'factory' ? 'active' : ''}" data-t="factory">🏭 AI 词库工厂</button>
      <button class="pill ${srsTab === 'browse' ? 'active' : ''}" data-t="browse">📚 词库与词根</button>
      <button class="pill ${srsTab === 'import' ? 'active' : ''}" data-t="import">📥 词单/例句导入</button>
    </div>
    <div id="srs-body"></div>`;

  container.querySelectorAll('.pill[data-t]').forEach((b) => {
    b.onclick = () => {
      AudioEngine.stop();
      srsTab = b.dataset.t;
      renderSRS(container);
    };
  });

  const body = container.querySelector('#srs-body');
  if (srsTab === 'review') renderReviewCard(body, lang);
  else if (srsTab === 'drill') renderQuickDrill(body, lang, { mode: params.mode, scope: params.scope, focusQuery: params.focusQuery });
  else if (srsTab === 'bridge') renderBilingualBridge(body);
  else if (srsTab === 'factory') renderContentFactory(body, lang);
  else if (srsTab === 'browse') renderBrowse(body, lang);
  else renderImport(body, lang);
}

function renderReviewCard(body, lang) {
  sessionQueue = sessionQueue.filter((id) => getLexeme(id)?.lang === lang);
  if (!sessionQueue.length) sessionQueue = buildQueue(lang);

  if (!sessionQueue.length) {
    body.innerHTML = `<div class="card" style="text-align:center"><h3>🎉 当前语言已无到期卡片</h3><p class="muted">可切换到「⚡ 百词斩快刷」刷一轮 20 题，或到「🌏 英马对照」走借词快学路径。</p></div>`;
    return;
  }

  const lid = sessionQueue[0];
  const lx = getLexeme(lid);
  const card = DB.state.cards[lid] || createCard(lid);
  const prevDays = previewIntervals(card, DB.state.settings);
  let revealed = false;

  const draw = () => {
    const examples = lx.examples || [];
    const fam = (lx.family || []).map(getLexeme).filter(Boolean);
    const links = getDictLinks(lx);

    body.innerHTML = `
      <div class="card">
        <div class="between">
          <span class="tag">${lx.cefr} · ${card.state === 'new' ? '新词(当日需过2遍)' : `复习第 ${card.reps} 次`}</span>
          <div class="row">
            ${lastActionUndo ? `<button id="srs-undo" class="btn btn-sm">↩ 撤销</button>` : ''}
            <button id="srs-flag" class="btn btn-sm">🚩 疑似错误</button>
          </div>
        </div>

        <div style="text-align:center;padding:18px 0">
          <div style="font-size:32px;font-weight:800">${lx.lemma}</div>
          <div class="muted mt8">${lx.syllables} · <span class="ipa">${lx.ipa}</span> · ${lx.pos}</div>
          <div class="row mt12" style="justify-content:center">
            <button id="srs-play" class="btn btn-audio">🔊 听发音</button>
            <button id="srs-slow" class="btn">🐢 慢速</button>
          </div>
        </div>

        ${!revealed ? `
          <button id="srs-reveal" class="btn btn-primary btn-block">查看释义、词根词缀与例句</button>
        ` : `
          <div style="border-top:1px solid var(--border);padding-top:12px">
            <div><strong>释义：</strong>${getMatchedGloss(lx)}</div>
            ${lx.morphology ? `
            <div class="mt8" style="padding:8px 10px;background:var(--surface2);border-radius:10px">
              <strong>🧩 词根词缀拆解：</strong>
              ${[lx.morphology.prefix, lx.morphology.root, lx.morphology.suffix].filter(Boolean).join(' + ')}
            </div>` : ''}
            ${fam.length ? `
            <div class="mt8">
              <strong>🌳 同根词家族：</strong>
              <div class="row mt8">${fam.map((f) => `<button class="btn btn-sm fam-chip" data-lid="${f.id}">${f.lemma} · ${getMatchedGloss(f)}</button>`).join('')}</div>
            </div>` : ''}
            ${examples.length ? examples.map((ex, i) => `<div class="muted ${i === 0 ? 'mt12' : 'mt8'}">${examples.length > 1 ? `例句 ${i + 1}：` : ''}${ex.text}${ex.translation ? `<br/>${ex.translation}` : ''}</div>`).join('') : ''}
            <div class="row mt8">
              ${links.map((d) => `<a class="btn btn-sm" href="${d.url}" target="_blank" rel="noopener">📖 ${d.name}</a>`).join('')}
            </div>

            <div class="srs-grid mt12">
              <button class="btn btn-danger rate-btn" data-r="1">忘记 · 2词后(${prevDays[1]}天)</button>
              <button class="btn btn-warn rate-btn" data-r="2">模糊 · 4词后(${prevDays[2]}天)</button>
              <button class="btn btn-success rate-btn" data-r="3">认识 · ${prevDays[3]}天</button>
              <button class="btn btn-primary rate-btn" data-r="4">太简单 · ${prevDays[4]}天</button>
            </div>
            <button id="srs-master" class="btn btn-block mt8">✂️ 斩词（标记已掌握）</button>
          </div>`}
      </div>`;

    const play = (rate = null) => AudioEngine.play({ lexemeId: lx.id, text: lx.lemma, lang: lx.lang, settings: DB.state.settings, rate });
    body.querySelector('#srs-play').onclick = () => play();
    body.querySelector('#srs-slow').onclick = () => play(0.7);
    if (!revealed) {
      body.querySelector('#srs-reveal').onclick = () => { revealed = true; draw(); };
    } else {
      body.querySelectorAll('.fam-chip').forEach((b) => { b.onclick = () => window.App.openLexemeModal(b.dataset.lid); });
      body.querySelectorAll('.rate-btn').forEach((b) => {
        b.onclick = async () => {
          const rating = Number(b.dataset.r);
          const snapCard = DB.state.cards[lid] ? JSON.parse(JSON.stringify(DB.state.cards[lid])) : null;
          const snapQueue = [...sessionQueue];
          lastActionUndo = { lid, snapCard, snapQueue };

          const wasNew = card.state === 'new';
          const { card: nextCard } = reviewCard(card, rating, DB.state.settings);
          sessionQueue.shift();

          if (rating === 1) {
            nextCard.sameDayPasses = 0;
            sessionQueue.splice(Math.min(2, sessionQueue.length), 0, lid);
          } else if (rating === 2) {
            sessionQueue.splice(Math.min(4, sessionQueue.length), 0, lid);
          } else if (rating === 3 && wasNew && (card.sameDayPasses || 0) < 1) {
            nextCard.state = 'learning';
            nextCard.sameDayPasses = 1;
            sessionQueue.splice(Math.min(5, sessionQueue.length), 0, lid);
            window.App.toast('新词第 1 遍通过，5 词后二次确认');
          } else {
            nextCard.sameDayPasses = 2;
          }

          DB.state.cards[lid] = nextCard;
          DB.recordStudy({ newDelta: wasNew ? 1 : 0, reviewDelta: wasNew ? 0 : 1, seconds: 12, correct: rating >= 3 ? 1 : 0, total: 1, skill: 'read' });
          await DB.save();
          renderReviewCard(body, lang);
        };
      });
      body.querySelector('#srs-master').onclick = async () => {
        lastActionUndo = { lid, snapCard: DB.state.cards[lid] ? JSON.parse(JSON.stringify(DB.state.cards[lid])) : null, snapQueue: [...sessionQueue] };
        const mCard = { ...card, state: 'mastered', due: Date.now() + 365 * 86400000 };
        DB.state.cards[lid] = mCard;
        sessionQueue.shift();
        await DB.save();
        window.App.toast(`已斩词：${lx.lemma}（可点右上角撤销）`);
        renderReviewCard(body, lang);
      };
    }

    const undoBtn = body.querySelector('#srs-undo');
    if (undoBtn) {
      undoBtn.onclick = async () => {
        if (!lastActionUndo) return;
        if (lastActionUndo.snapCard) DB.state.cards[lastActionUndo.lid] = lastActionUndo.snapCard;
        else delete DB.state.cards[lastActionUndo.lid];
        sessionQueue = lastActionUndo.snapQueue;
        lastActionUndo = null;
        await DB.save();
        window.App.toast('已撤销上一步操作');
        renderReviewCard(body, lang);
      };
    }
    body.querySelector('#srs-flag').onclick = async () => {
      DB.state.flaggedLexemes[lx.id] = { reason: '用户标记疑似错误', at: Date.now() };
      await DB.save();
      window.App.toast('已加入待核对列表（设置页可编辑校对）');
    };
  };
  draw();
}

function renderBrowse(body, lang) {
  const list = getLexemesByLang(lang);
  body.innerHTML = `
    <div class="card">
      <div class="card-title">${lang === 'en' ? '英语' : '马来语'}词库（当前 ${list.length} 词）</div>
      ${list.map((lx) => `
        <div class="between" style="padding:8px 0;border-bottom:1px solid var(--border)">
          <div>
            <span class="word-tap" data-open="${lx.id}">${lx.lemma}</span>
            <span class="ipa"> ${lx.ipa}</span>
            <div class="muted">${lx.pos} ${getMatchedGloss(lx)} ${lx.needsReview ? '· 待核对' : ''}</div>
          </div>
          <button class="btn btn-sm add-srs" data-id="${lx.id}">${DB.state.cards[lx.id] ? '在SRS中' : '+ SRS'}</button>
        </div>`).join('')}
    </div>`;
  body.querySelectorAll('[data-open]').forEach((el) => { el.onclick = () => window.App.openLexemeModal(el.dataset.open); });
  body.querySelectorAll('.add-srs').forEach((b) => {
    b.onclick = () => { addLexemeToSRS(b.dataset.id); b.textContent = '在SRS中'; window.App.toast('已加入 SRS 队列'); };
  });
}

function renderImport(body, lang) {
  body.innerHTML = `
    <div class="card">
      <div class="card-title">📥 导入自定义词单（每行：单词, 音标, 中文释义）</div>
      <textarea id="imp-words" class="textarea" placeholder="logistics, /ləˈdʒɪstɪks/, 物流\nshipment, /ˈʃɪpmənt/, 发货批次"></textarea>
      <button id="btn-imp-words" class="btn btn-primary btn-block mt8">导入到${lang === 'en' ? '英语' : '马来语'}词库</button>
    </div>
    <div class="card">
      <div class="card-title">📝 导入 Tatoeba 例句（原文&lt;TAB&gt;译文）</div>
      <textarea id="imp-tatoeba" class="textarea" placeholder="Drink warm water every morning.\t每天早上喝温水。"></textarea>
      <button id="btn-imp-tatoeba" class="btn btn-block mt8">匹配并附加到词条例句</button>
    </div>`;

  body.querySelector('#btn-imp-words').onclick = async () => {
    const lines = (body.querySelector('#imp-words').value || '').split('\n').map((s) => s.trim()).filter(Boolean);
    let added = 0;
    lines.forEach((ln) => {
      const [lemma, ipa = '', gloss = '自定义词'] = ln.split(/[,，\t]/).map((s) => s.trim());
      if (!lemma) return;
      const lx = normalizeLexeme({ lang, lemma, ipa, glosses: [gloss], source: 'import', needsReview: lang === 'ms' });
      if (!DB.state.customLexemes.some((x) => x.lang === lang && x.lemma.toLowerCase() === lemma.toLowerCase())) {
        DB.state.customLexemes.push(lx);
        DB.state.cards[lx.id] = createCard(lx.id);
        added += 1;
      }
    });
    rebuildLexemeRegistry(DB.state.customLexemes);
    await DB.save();
    window.App.toast(`成功导入 ${added} 个词条并加入 SRS`);
  };

  body.querySelector('#btn-imp-tatoeba').onclick = async () => {
    const lines = (body.querySelector('#imp-tatoeba').value || '').split('\n').map((s) => s.trim()).filter(Boolean);
    if (!DB.state.customExamples || typeof DB.state.customExamples !== 'object') {
      DB.state.customExamples = {};
    }
    let matched = 0;
    let skippedDup = 0;
    const langLex = getLexemesByLang(lang);
    lines.forEach((ln) => {
      const [rawText, rawTranslation = ''] = ln.split('\t');
      const text = (rawText || '').trim();
      const translation = (rawTranslation || '').trim();
      if (!text) return;
      const lower = text.toLowerCase();
      const target = langLex.find((lx) => {
        const escaped = lx.lemma.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        return new RegExp(`\\b${escaped}\\b`).test(lower);
      });
      if (!target) return;
      if (!Array.isArray(DB.state.customExamples[target.id])) {
        DB.state.customExamples[target.id] = [];
      }
      const existsInBuiltin = (target.examples || []).some((e) => (e.text || '').trim().toLowerCase() === lower);
      const existsInCustom = DB.state.customExamples[target.id].some((e) => (e.text || '').trim().toLowerCase() === lower);
      if (existsInBuiltin || existsInCustom) {
        skippedDup += 1;
        return;
      }
      DB.state.customExamples[target.id].push({ text, translation, source: 'tatoeba' });
      matched += 1;
    });
    if (matched > 0) await DB.save();
    window.App.toast(
      matched > 0
        ? `已持久化匹配 ${matched} 条 Tatoeba 例句${skippedDup ? `（跳过重复 ${skippedDup} 条）` : ''}`
        : (skippedDup > 0 ? `例句已存在（跳过重复 ${skippedDup} 条）` : '未匹配到已有词条，请先导入对应单词')
    );
  };
}