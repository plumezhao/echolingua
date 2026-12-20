// ============================================================
// UI: 阶段 4 读与写工作台
// 1. 分级阅读（英 A1–B2，马 A1–B1；Gemini 生成并缓存；马来语待核对；点词入 SRS；长句拆解；3–5 题测验）
// 2. 粘贴任意文章（自动判断难度、提取生词、生成释义与测验、可存入素材库）
// 3. 混排猜词阅读（4 档难度：简单/标准/进阶/挑战 + 顶部独立听音栏 + CEFR 范围筛选 + FSRS 同步）
// 4. 每日造句与短日记批改（按输入哈希缓存、超时重试、马来语词缀检查、自动生成语法点 SRS 卡、保留写作历史）
// 5. 拼写题（听音拼写、看中文拼写，带编辑距离容错提示并同步更新 SRS）
// ============================================================
import { DB } from '../storage.js';
import { callGemini, hashText } from '../ai.js';
import { AudioEngine } from '../audio.js';
import { createCard, reviewCard } from '../fsrs.js';
import {
  getAllLexemes,
  getLexeme,
  getLexemesByLang,
  findLexemeByText,
  getMatchedGloss,
  normalizeLexeme,
  rebuildLexemeRegistry,
  getDictLinks
} from '../model.js';
import { addLexemeToSRS } from './srs-view.js';
import {
  READING_LEVELS,
  CLOZE_DIFFICULTIES,
  DAILY_WRITING_TOPICS,
  STARTER_GRADED_PASSAGES,
  parseJsonFromAi,
  splitIntoSentences,
  buildGradedReadingPrompt,
  buildSentenceBreakdownPrompt,
  buildArticleAnalysisPrompt,
  estimateArticleLocally,
  pickSrsWordsForCloze,
  buildLocalClozeExercise,
  buildAiClozePrompt,
  buildWritingCorrectionPrompt,
  createGrammarLexemeFromError,
  evaluateSpelling
} from '../reading-writing-utils.js';

let rwTab = 'graded'; // graded | paste | cloze | write | spell
let selectedCefrByLang = { en: 'A1', ms: 'A1' };
let selectedPassageIdxByKey = {};
let showTranslation = true;
let activePasteMatId = '';
let pasteDraftResult = null;
let clozeSession = null;
let writeMode = 'sentence'; // sentence | diary
let topicIdxByLang = { en: 0, ms: 0 };
let writeDraftText = '';
let lastWriteResult = null;
let spellState = null;

function escHtml(str = '') {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function linkifyWords(text, lang) {
  return String(text || '').split(/(\b[A-Za-z][A-Za-z'-]*\b)/).map((part) => {
    if (!/^[A-Za-z][A-Za-z'-]*$/.test(part)) return escHtml(part);
    const lx = findLexemeByText(part, lang);
    if (lx) return `<span class="word-tap" data-open-lex="${lx.id}">${escHtml(part)}</span>`;
    return `<span class="word-raw" data-lookup-word="${escHtml(part)}">${escHtml(part)}</span>`;
  }).join('');
}

async function createCustomWordAndAddSRS(word, lang, { ipa = '', pos = '', gloss = '阅读生词（待补充释义）', example = '' } = {}) {
  const existing = findLexemeByText(word, lang);
  if (existing) {
    addLexemeToSRS(existing.id);
    return { lexeme: existing, created: false };
  }
  const norm = normalizeLexeme({
    lang,
    lemma: word,
    ipa,
    pos,
    glosses: [gloss],
    examples: example ? [{ text: example, translation: '', gloss }] : [],
    source: 'custom',
    needsReview: lang === 'ms'
  });
  if (!DB.state.customLexemes.some((c) => c.id === norm.id)) {
    DB.state.customLexemes.push(norm);
  }
  rebuildLexemeRegistry(DB.state.customLexemes);
  addLexemeToSRS(norm.id);
  await DB.save();
  return { lexeme: norm, created: true };
}

function openQuickWordModal(word, lang) {
  const clean = String(word || '').trim();
  if (!clean) return;
  const existing = findLexemeByText(clean, lang);
  if (existing) {
    window.App.openLexemeModal(existing.id);
    return;
  }
  const links = getDictLinks({ lemma: clean, lang });
  const root = window.App.openModal({ layer: 2, onClose: () => AudioEngine.stop() });
  root.innerHTML = `
    <div class="modal-sheet">
      <div class="between">
        <div><strong style="font-size:20px">${escHtml(clean)}</strong> <span class="tag">${lang === 'en' ? 'EN 未收录词' : 'BM 未收录词 · 待核对'}</span></div>
        <button id="rw-qw-close" class="btn btn-sm">关闭</button>
      </div>
      <div class="row mt12">
        <button id="rw-qw-play" class="btn btn-audio">🔊 听发音</button>
        ${links.map((d) => `<a class="btn btn-sm" href="${d.url}" target="_blank" rel="noopener">📖 ${d.name}</a>`).join('')}
      </div>
      <div class="mt12">
        <label class="muted">填入一句简短中文释义并一键加入 SRS：</label>
        <input id="rw-qw-gloss" class="input mt8" placeholder="可留空先记为阅读生词" />
        <button id="rw-qw-add" class="btn btn-primary btn-block mt8">+ 建卡并加入 SRS</button>
      </div>
    </div>`;
  root.querySelector('#rw-qw-close').onclick = () => window.App.closeModal({ layer: 2 });
  root.querySelector('#rw-qw-play').onclick = () => AudioEngine.play({ text: clean, lang, settings: DB.state.settings });
  root.querySelector('#rw-qw-add').onclick = async () => {
    const gloss = root.querySelector('#rw-qw-gloss').value.trim() || '阅读生词（待补充释义）';
    await createCustomWordAndAddSRS(clean, lang, { gloss });
    window.App.closeModal({ layer: 2 });
    window.App.toast(`已将 ${clean} 加入自定义词库与 SRS`);
  };
}

function bindWordClicks(scopeEl, lang) {
  scopeEl.querySelectorAll('[data-open-lex]').forEach((el) => {
    el.onclick = (e) => {
      e.stopPropagation();
      window.App.openLexemeModal(el.dataset.openLex);
    };
  });
  scopeEl.querySelectorAll('[data-lookup-word]').forEach((el) => {
    el.onclick = (e) => {
      e.stopPropagation();
      openQuickWordModal(el.dataset.lookupWord, lang);
    };
  });
}

// 同步更新单张 SRS 卡片（rating: 3=答对 Good, 1=答错 Again）
async function syncLexemeSrsResult(lexemeId, isCorrect, skill = 'read') {
  if (!lexemeId) return null;
  const curCard = DB.state.cards[lexemeId] || createCard(lexemeId);
  const rating = isCorrect ? 3 : 1;
  const { card: nextCard, intervalDays } = reviewCard(curCard, rating, DB.state.settings);
  DB.state.cards[lexemeId] = nextCard;
  DB.recordStudy({ reviewDelta: 1, seconds: 10, correct: isCorrect ? 1 : 0, total: 1, skill });
  await DB.save();
  return { card: nextCard, intervalDays, rating };
}

export function renderReadingWriting(host, lang) {
  host.innerHTML = `
    <div class="pill-row" style="margin-bottom:10px">
      <button class="pill ${rwTab === 'graded' ? 'active' : ''}" data-rw="graded">📚 分级阅读</button>
      <button class="pill ${rwTab === 'paste' ? 'active' : ''}" data-rw="paste">📋 粘贴文章</button>
      <button class="pill ${rwTab === 'cloze' ? 'active' : ''}" data-rw="cloze">🧩 混排猜词</button>
      <button class="pill ${rwTab === 'write' ? 'active' : ''}" data-rw="write">✍️ 造句与日记</button>
      <button class="pill ${rwTab === 'spell' ? 'active' : ''}" data-rw="spell">🔤 拼写练习</button>
    </div>
    <div id="rw-panel"></div>`;

  host.querySelectorAll('.pill[data-rw]').forEach((b) => {
    b.onclick = () => {
      AudioEngine.stop();
      rwTab = b.dataset.rw;
      renderReadingWriting(host, lang);
    };
  });

  const panel = host.querySelector('#rw-panel');
  if (rwTab === 'graded') renderGradedReading(panel, lang);
  else if (rwTab === 'paste') renderPasteArticle(panel, lang);
  else if (rwTab === 'cloze') renderClozeReading(panel, lang);
  else if (rwTab === 'write') renderDailyWriting(panel, lang);
  else renderSpellingPractice(panel, lang);

  bindWordClicks(panel, lang);
}

// ============================================================
// 通用：长句拆解面板（按输入哈希缓存，支持重试）
// ============================================================
function bindSentenceBreakdownSection(scopeEl, sentences, lang) {
  const host = scopeEl.querySelector('#rw-breakdown-host');
  if (!host) return;

  scopeEl.querySelectorAll('.sent-break-btn').forEach((btn) => {
    btn.onclick = () => {
      const idx = Number(btn.dataset.sidx);
      const sentence = sentences[idx];
      if (!sentence) return;
      runBreakdown(sentence, false);
    };
  });

  const runBreakdown = async (sentence, forceRefresh = false) => {
    host.innerHTML = `
      <div class="card" style="background:var(--bg)">
        <div class="muted">正在拆解句子结构...</div>
        <div class="mt8" style="font-weight:600">${escHtml(sentence)}</div>
      </div>`;
    try {
      const prompt = buildSentenceBreakdownPrompt({ sentence, lang });
      const res = await callGemini({
        prompt,
        mode: 'hash',
        cacheNamespace: `sent_break_${lang}`,
        cacheKeyInput: `${lang}|${sentence.trim()}`,
        forceRefresh,
        retries: 1,
        timeoutMs: 22000
      });
      host.innerHTML = `
        <div class="card" style="background:var(--bg)">
          <div class="between">
            <strong>🧩 长句结构拆解 ${res.cached ? '<span class="tag tag-ok">⚡ 命中缓存</span>' : ''}</strong>
            <div class="row">
              <button id="bd-play" class="btn btn-sm">🔊 朗读</button>
              <button id="bd-refresh" class="btn btn-sm">🔄 重拆</button>
            </div>
          </div>
          <div class="mt8" style="font-weight:600">${linkifyWords(sentence, lang)}</div>
          <div class="mt8" style="white-space:pre-wrap;font-size:14px">${escHtml(res.text)}</div>
        </div>`;
      bindWordClicks(host, lang);
      host.querySelector('#bd-play').onclick = () => AudioEngine.play({ text: sentence, lang, settings: DB.state.settings });
      host.querySelector('#bd-refresh').onclick = () => runBreakdown(sentence, true);
    } catch (err) {
      host.innerHTML = `
        <div class="feedback-box bad">
          <div>${escHtml(err.message)}</div>
          <button id="bd-retry" class="btn btn-sm btn-primary mt8">🔄 重试拆解</button>
        </div>`;
      host.querySelector('#bd-retry').onclick = () => runBreakdown(sentence, false);
    }
  };
}

// ============================================================
// 通用：读后理解测验（3–5 题）
// ============================================================
function renderReadingQuizHtml(quiz = [], prefix = 'rq') {
  if (!Array.isArray(quiz) || !quiz.length) return '';
  return `
    <div class="card">
      <div class="between">
        <strong>📝 读后理解测验（${quiz.length} 题）</strong>
        <span id="${prefix}-score" class="tag">待作答</span>
      </div>
      ${quiz.map((item, qi) => `
        <div class="rw-quiz-item mt12" data-qi="${qi}">
          <div style="font-weight:600">${qi + 1}. ${escHtml(item.q)}</div>
          <div class="mt8">
            ${(item.options || []).map((opt, oi) => `
              <button type="button" class="opt-btn rw-q-opt" data-qi="${qi}" data-oi="${oi}">${escHtml(opt)}</button>
            `).join('')}
          </div>
          <div class="rw-q-fb muted" id="${prefix}-fb-${qi}"></div>
        </div>
      `).join('')}
    </div>`;
}

function bindReadingQuiz(scopeEl, quiz = [], prefix = 'rq') {
  if (!Array.isArray(quiz) || !quiz.length) return;
  const answered = {};
  const scoreEl = scopeEl.querySelector(`#${prefix}-score`);

  scopeEl.querySelectorAll('.rw-q-opt').forEach((btn) => {
    btn.onclick = async () => {
      const qi = Number(btn.dataset.qi);
      const oi = Number(btn.dataset.oi);
      if (answered[qi] !== undefined) return;
      const item = quiz[qi];
      const ok = oi === Number(item.answer);
      answered[qi] = ok;

      const wrap = scopeEl.querySelector(`.rw-quiz-item[data-qi="${qi}"]`);
      wrap.querySelectorAll('.rw-q-opt').forEach((b) => {
        b.disabled = true;
        if (Number(b.dataset.oi) === Number(item.answer)) b.classList.add('correct');
      });
      if (!ok) btn.classList.add('wrong');

      const fb = scopeEl.querySelector(`#${prefix}-fb-${qi}`);
      fb.innerHTML = `<div class="feedback-box ${ok ? 'ok' : 'bad'}" style="margin-top:4px">${ok ? '✅ 回答正确！' : '❌ 回答有误。'} ${escHtml(item.explain || '')}</div>`;
      AudioEngine.chime(ok ? 'ok' : 'bad');

      const doneCount = Object.keys(answered).length;
      const rightCount = Object.values(answered).filter(Boolean).length;
      if (scoreEl) scoreEl.textContent = `${rightCount} / ${quiz.length} 正确`;
      if (doneCount === quiz.length) {
        DB.recordStudy({ seconds: 30, correct: rightCount, total: quiz.length, skill: 'read' });
        await DB.save();
      }
    };
  });
}

// ============================================================
// 1. 分级阅读（英 A1–B2，马 A1–B1；Gemini 生成缓存；长句拆解；3–5 题测验）
// ============================================================
function getPassagesForLevel(lang, level) {
  const key = `${lang}_${level}`;
  const starter = STARTER_GRADED_PASSAGES[lang]?.[level];
  const cached = Array.isArray(DB.state.gradedReadingCache?.[key]) ? DB.state.gradedReadingCache[key] : [];
  return [...cached, ...(starter ? [starter] : [])];
}

function renderGradedReading(panel, lang) {
  const levels = READING_LEVELS[lang] || ['A1', 'A2', 'B1'];
  if (!levels.includes(selectedCefrByLang[lang])) selectedCefrByLang[lang] = levels[0];
  const level = selectedCefrByLang[lang];
  const key = `${lang}_${level}`;
  const passages = getPassagesForLevel(lang, level);
  const pIdx = Math.min(selectedPassageIdxByKey[key] || 0, Math.max(0, passages.length - 1));
  const passage = passages[pIdx];
  const allSentences = (passage?.paragraphs || []).flatMap((p) => splitIntoSentences(p.text));

  panel.innerHTML = `
    <div class="card">
      <div class="between">
        <strong>📚 分级阅读（${lang === 'en' ? '美式英语 A1–B2' : '马来语 A1–B1'}）</strong>
        ${lang === 'ms' ? '<span class="tag tag-warn">马来语 · 待核对</span>' : '<span class="tag">General American</span>'}
      </div>
      <div class="row mt8">
        ${levels.map((lv) => `<button class="btn btn-sm gr-lv-btn ${lv === level ? 'btn-primary' : ''}" data-lv="${lv}">${lv}</button>`).join('')}
        <button id="gr-toggle-zh" class="btn btn-sm" style="margin-left:auto">${showTranslation ? '👁️ 藏译文' : '👁️ 显译文'}</button>
      </div>
      <div class="row mt8">
        <input id="gr-topic" class="input" style="flex:1" placeholder="可选：输入想读的主题（留空自动选生活/职场主题）" />
        <button id="gr-gen" class="btn btn-primary btn-sm">✨ Gemini 生成并缓存</button>
      </div>
      <div id="gr-gen-status" class="mt8"></div>
      ${passages.length > 1 ? `
        <div class="row mt8">
          <span class="muted">切换篇目：</span>
          <select id="gr-select" class="select" style="flex:1">
            ${passages.map((p, i) => `<option value="${i}" ${i === pIdx ? 'selected' : ''}>${p.source === 'gemini' ? '【AI 缓存】' : '【内置示范】'}${escHtml(p.title)}</option>`).join('')}
          </select>
        </div>` : ''}
    </div>

    ${passage ? `
      <div class="card">
        <div class="between">
          <div class="card-title" style="margin:0">${escHtml(passage.title)}</div>
          <div class="row">
            <span class="tag">${escHtml(passage.level || level)}</span>
            ${passage.needsReview || lang === 'ms' ? '<span class="tag tag-warn">待核对</span>' : ''}
          </div>
        </div>
        <div class="muted mt8">点击任意单词可查释义并入 SRS；点击下方句子可按需调用 Gemini 拆解长句结构。</div>
        <div class="mt12">
          ${(passage.paragraphs || []).map((p, idx) => `
            <div style="margin-bottom:12px">
              <div style="font-size:16px;line-height:1.75">${linkifyWords(p.text, lang)}</div>
              ${showTranslation && p.zh ? `<div class="muted mt8">${escHtml(p.zh)}</div>` : ''}
              <div class="row mt8">
                <button class="btn btn-sm gr-play-p" data-pidx="${idx}">🔊 朗读本段</button>
                <button class="btn btn-sm gr-slow-p" data-pidx="${idx}">🐢 0.75x</button>
              </div>
            </div>
          `).join('<hr style="border:none;border-top:1px solid var(--border);margin:10px 0"/>')}
        </div>
        <div style="padding-top:10px;border-top:1px solid var(--border)">
          <strong>🧩 点击单句进行长句结构拆解（Gemini 按需调用并缓存）：</strong>
          <div class="row mt8">
            ${allSentences.map((_, si) => `<button type="button" class="btn btn-sm sent-break-btn" data-sidx="${si}">拆解第 ${si + 1} 句</button>`).join('')}
          </div>
          <div id="rw-breakdown-host" class="mt8"></div>
        </div>
      </div>
      ${renderReadingQuizHtml(passage.quiz, 'grq')}
    ` : '<div class="card muted">暂无短文，请点击上方生成。</div>'}
  `;

  panel.querySelectorAll('.gr-lv-btn').forEach((b) => {
    b.onclick = () => {
      selectedCefrByLang[lang] = b.dataset.lv;
      renderGradedReading(panel, lang);
      bindWordClicks(panel, lang);
    };
  });
  panel.querySelector('#gr-toggle-zh').onclick = () => {
    showTranslation = !showTranslation;
    renderGradedReading(panel, lang);
    bindWordClicks(panel, lang);
  };
  panel.querySelector('#gr-select')?.addEventListener('change', (e) => {
    selectedPassageIdxByKey[key] = Number(e.target.value);
    renderGradedReading(panel, lang);
    bindWordClicks(panel, lang);
  });
  panel.querySelectorAll('.gr-play-p').forEach((b) => {
    b.onclick = () => {
      const p = passage.paragraphs[Number(b.dataset.pidx)];
      if (p) AudioEngine.play({ text: p.text, lang, settings: DB.state.settings });
    };
  });
  panel.querySelectorAll('.gr-slow-p').forEach((b) => {
    b.onclick = () => {
      const p = passage.paragraphs[Number(b.dataset.pidx)];
      if (p) AudioEngine.play({ text: p.text, lang, settings: DB.state.settings, rate: 0.75 });
    };
  });

  const generatePassage = async (forceRefresh = false) => {
    const topic = panel.querySelector('#gr-topic').value.trim();
    const stEl = panel.querySelector('#gr-gen-status');
    const genBtn = panel.querySelector('#gr-gen');
    genBtn.disabled = true;
    stEl.innerHTML = '<div class="muted">✨ 正在调用 Gemini 生成分级短文与 4 道理解题...</div>';
    try {
      const prompt = buildGradedReadingPrompt({ lang, level, topic });
      const res = await callGemini({
        prompt,
        mode: 'hash',
        cacheNamespace: `graded_${lang}_${level}`,
        cacheKeyInput: `${lang}|${level}|${topic || 'default_' + new Date().toISOString().slice(0, 10)}`,
        forceRefresh,
        retries: 1,
        timeoutMs: 25000
      });
      const parsed = parseJsonFromAi(res.text);
      if (!parsed || !Array.isArray(parsed.paragraphs) || !parsed.paragraphs.length) {
        throw new Error('AI 返回格式未能解析为短文 JSON，请点击重试。');
      }
      const item = {
        id: `ai_${lang}_${level}_${Date.now()}`,
        title: parsed.title || `${level} Reading Passage`,
        level,
        lang,
        needsReview: lang === 'ms',
        source: 'gemini',
        at: Date.now(),
        paragraphs: parsed.paragraphs.map((p) => ({ text: String(p.text || ''), zh: String(p.zh || '') })).filter((p) => p.text),
        quiz: Array.isArray(parsed.quiz) ? parsed.quiz.slice(0, 5) : []
      };
      const arr = DB.state.gradedReadingCache[key] || [];
      arr.unshift(item);
      DB.state.gradedReadingCache[key] = arr.slice(0, 8);
      selectedPassageIdxByKey[key] = 0;
      await DB.save();
      window.App.toast(res.cached ? '已从本地缓存加载短文' : `已生成并缓存新的 ${level} 短文`);
      renderGradedReading(panel, lang);
      bindWordClicks(panel, lang);
    } catch (err) {
      genBtn.disabled = false;
      stEl.innerHTML = `
        <div class="feedback-box bad">
          <div>${escHtml(err.message)}</div>
          <button id="gr-retry" class="btn btn-sm btn-primary mt8">🔄 重试生成</button>
        </div>`;
      stEl.querySelector('#gr-retry').onclick = () => generatePassage(true);
    }
  };

  panel.querySelector('#gr-gen').onclick = () => generatePassage(false);

  if (passage) {
    bindSentenceBreakdownSection(panel, allSentences, lang);
    bindReadingQuiz(panel, passage.quiz, 'grq');
  }
}

// ============================================================
// 2. 粘贴任意文章：判断难度、提取生词、生成释义与测验、存入素材库
// ============================================================
function renderPasteArticle(panel, lang) {
  const savedList = DB.state.readingMaterials?.[lang] || [];
  const activeSaved = activePasteMatId ? savedList.find((m) => m.id === activePasteMatId) : null;
  const activeDoc = activeSaved || pasteDraftResult;

  panel.innerHTML = `
    <div class="card">
      <div class="between">
        <strong>📋 粘贴任意文章精读</strong>
        ${lang === 'ms' ? '<span class="tag tag-warn">马来语 · 待核对</span>' : ''}
      </div>
      ${savedList.length ? `
        <div class="row mt8">
          <select id="pa-lib-select" class="select" style="flex:1">
            <option value="">-- 新粘贴文章 / 选择我的素材库（${savedList.length} 篇） --</option>
            ${savedList.map((m) => `<option value="${escHtml(m.id)}" ${m.id === activePasteMatId ? 'selected' : ''}>[${escHtml(m.cefr || 'A2')}] ${escHtml(m.title)} (${(m.vocab || []).length}生词)</option>`).join('')}
          </select>
          ${activeSaved ? `<button id="pa-del-mat" class="btn btn-sm btn-danger">🗑️ 删除</button>` : ''}
        </div>` : ''}

      <input id="pa-title" class="input mt8" placeholder="文章标题（可选，保存素材库时显示）" value="${escHtml(activeDoc?.title || '')}" />
      <textarea id="pa-text" class="textarea mt8" style="min-height:120px" placeholder="粘贴任意${lang === 'en' ? '英语' : '马来语'}短文、邮件、新闻或博客段落...">${escHtml(activeDoc?.text || '')}</textarea>
      <div class="row mt8">
        <button id="pa-analyze-ai" class="btn btn-primary" style="flex:1">✨ AI 分析难度 + 生词 + 测验</button>
        <button id="pa-analyze-local" class="btn">⚡ 本地离线快速提取</button>
      </div>
      <div id="pa-status" class="mt8"></div>
    </div>

    ${activeDoc ? renderAnalyzedArticleHtml(activeDoc, lang, !!activeSaved) : ''}
  `;

  panel.querySelector('#pa-lib-select')?.addEventListener('change', (e) => {
    activePasteMatId = e.target.value;
    if (activePasteMatId) pasteDraftResult = null;
    renderPasteArticle(panel, lang);
    bindWordClicks(panel, lang);
  });

  panel.querySelector('#pa-del-mat')?.addEventListener('click', async () => {
    if (!activeSaved || !confirm(`确定从素材库删除「${activeSaved.title}」吗？`)) return;
    DB.state.readingMaterials[lang] = savedList.filter((m) => m.id !== activeSaved.id);
    activePasteMatId = '';
    await DB.save();
    window.App.toast('已从素材库删除');
    renderPasteArticle(panel, lang);
    bindWordClicks(panel, lang);
  });

  const runLocal = () => {
    const text = panel.querySelector('#pa-text').value.trim();
    if (!text) { window.App.toast('请先粘贴文章内容'); return; }
    const title = panel.querySelector('#pa-title').value.trim() || text.slice(0, 28);
    const local = estimateArticleLocally({ text, lang, allLexemes: getAllLexemes(), cards: DB.state.cards });
    activePasteMatId = '';
    pasteDraftResult = {
      id: `draft_${Date.now()}`,
      title,
      text,
      lang,
      needsReview: lang === 'ms',
      source: 'local',
      ...local
    };
    renderPasteArticle(panel, lang);
    bindWordClicks(panel, lang);
  };

  const runAi = async (forceRefresh = false) => {
    const text = panel.querySelector('#pa-text').value.trim();
    if (!text) { window.App.toast('请先粘贴文章内容'); return; }
    const title = panel.querySelector('#pa-title').value.trim() || text.slice(0, 28);
    const stEl = panel.querySelector('#pa-status');
    stEl.innerHTML = '<div class="muted">✨ 正在调用 Gemini 判断 CEFR 难度、提取生词释义并生成理解测验...</div>';
    try {
      const masteredSample = Object.values(DB.state.cards || {})
        .filter((c) => c.state === 'mastered')
        .map((c) => getLexeme(c.lexemeId))
        .filter((lx) => lx && lx.lang === lang)
        .map((lx) => lx.lemma);
      const prompt = buildArticleAnalysisPrompt({ text, lang, knownSample: masteredSample });
      const res = await callGemini({
        prompt,
        mode: 'hash',
        cacheNamespace: `article_an_${lang}`,
        cacheKeyInput: `${lang}|${text}`,
        forceRefresh,
        retries: 1,
        timeoutMs: 25000
      });
      const parsed = parseJsonFromAi(res.text);
      if (!parsed || !parsed.cefr) throw new Error('AI 分析结果解析失败，请点击重试或使用本地离线提取。');
      activePasteMatId = '';
      pasteDraftResult = {
        id: `draft_${Date.now()}`,
        title,
        text,
        lang,
        needsReview: lang === 'ms',
        source: 'gemini',
        cached: res.cached,
        cefr: parsed.cefr,
        reason: parsed.reason || '',
        summary: parsed.summary || '',
        vocab: Array.isArray(parsed.vocab) ? parsed.vocab : [],
        quiz: Array.isArray(parsed.quiz) ? parsed.quiz.slice(0, 5) : []
      };
      window.App.toast(res.cached ? '⚡ 命中分析缓存' : '文章分析完成');
      renderPasteArticle(panel, lang);
      bindWordClicks(panel, lang);
    } catch (err) {
      stEl.innerHTML = `
        <div class="feedback-box bad">
          <div>${escHtml(err.message)}</div>
          <div class="row mt8">
            <button id="pa-retry-ai" class="btn btn-sm btn-primary">🔄 重试 AI 分析</button>
            <button id="pa-fallback-local" class="btn btn-sm">⚡ 改用本地离线提取</button>
          </div>
        </div>`;
      stEl.querySelector('#pa-retry-ai').onclick = () => runAi(true);
      stEl.querySelector('#pa-fallback-local').onclick = () => runLocal();
    }
  };

  panel.querySelector('#pa-analyze-ai').onclick = () => runAi(false);
  panel.querySelector('#pa-analyze-local').onclick = () => runLocal();

  if (activeDoc) {
    const sentences = splitIntoSentences(activeDoc.text || '');
    bindSentenceBreakdownSection(panel, sentences, lang);
    bindReadingQuiz(panel, activeDoc.quiz, 'paq');

    panel.querySelector('#pa-save-mat')?.addEventListener('click', async () => {
      const matId = `rmat_${hashText(`${lang}|${activeDoc.text}`)}`;
      const entry = {
        ...activeDoc,
        id: matId,
        title: panel.querySelector('#pa-title').value.trim() || activeDoc.title,
        savedAt: Date.now()
      };
      const arr = DB.state.readingMaterials[lang] || [];
      const idx = arr.findIndex((m) => m.id === matId);
      if (idx >= 0) arr[idx] = entry;
      else arr.unshift(entry);
      DB.state.readingMaterials[lang] = arr;
      activePasteMatId = matId;
      pasteDraftResult = null;
      await DB.save();
      window.App.toast('已存入「我的阅读素材库」');
      renderPasteArticle(panel, lang);
      bindWordClicks(panel, lang);
    });

    panel.querySelector('#pa-play-all')?.addEventListener('click', () => {
      AudioEngine.play({ text: activeDoc.text, lang, settings: DB.state.settings });
    });

    panel.querySelectorAll('.pa-add-one').forEach((btn) => {
      btn.onclick = async () => {
        const v = (activeDoc.vocab || [])[Number(btn.dataset.vi)];
        if (!v) return;
        await createCustomWordAndAddSRS(v.word, lang, { ipa: v.ipa || '', pos: v.pos || '', gloss: v.gloss || '文章生词', example: v.example || '' });
        btn.disabled = true;
        btn.textContent = '✅ 已入 SRS';
        window.App.toast(`已加入 SRS：${v.word}`);
      };
    });

    panel.querySelector('#pa-add-all-vocab')?.addEventListener('click', async (e) => {
      const vocab = activeDoc.vocab || [];
      for (const v of vocab) {
        await createCustomWordAndAddSRS(v.word, lang, { ipa: v.ipa || '', pos: v.pos || '', gloss: v.gloss || '文章生词', example: v.example || '' });
      }
      e.target.disabled = true;
      e.target.textContent = `✅ 已全部加入 SRS (${vocab.length} 词)`;
      window.App.toast(`已将 ${vocab.length} 个生词加入 SRS`);
    });

    panel.querySelectorAll('.pa-play-v').forEach((btn) => {
      btn.onclick = () => AudioEngine.play({ text: btn.dataset.w, lang, settings: DB.state.settings });
    });
  }
}

function renderAnalyzedArticleHtml(doc, lang, isSaved) {
  const sentences = splitIntoSentences(doc.text || '');
  const vocab = doc.vocab || [];
  return `
    <div class="card">
      <div class="between">
        <div>
          <strong>${escHtml(doc.title)}</strong>
          <span class="tag">${escHtml(doc.cefr || 'A2')}</span>
          ${doc.cached ? '<span class="tag tag-ok">⚡ 缓存</span>' : ''}
          ${doc.needsReview || lang === 'ms' ? '<span class="tag tag-warn">待核对</span>' : ''}
        </div>
        ${!isSaved ? `<button id="pa-save-mat" class="btn btn-sm btn-primary">💾 存入素材库</button>` : '<span class="tag tag-ok">已在素材库</span>'}
      </div>
      ${doc.reason ? `<div class="muted mt8">难度判断：${escHtml(doc.reason)}</div>` : ''}
      ${doc.summary ? `<div class="mt8" style="padding:8px 10px;background:var(--bg);border-radius:10px"><strong>大意：</strong>${escHtml(doc.summary)}</div>` : ''}
      <div class="mt12" style="font-size:15px;line-height:1.75">${linkifyWords(doc.text, lang)}</div>
      <div class="row mt8">
        <button id="pa-play-all" class="btn btn-sm">🔊 朗读全文</button>
        ${sentences.slice(0, 8).map((_, si) => `<button type="button" class="btn btn-sm sent-break-btn" data-sidx="${si}">🧩 拆第 ${si + 1} 句</button>`).join('')}
      </div>
      <div id="rw-breakdown-host" class="mt8"></div>
    </div>

    <div class="card">
      <div class="between">
        <strong>提取生词（${vocab.length} 词）</strong>
        ${vocab.length ? `<button id="pa-add-all-vocab" class="btn btn-sm btn-primary">+ 全部入 SRS</button>` : ''}
      </div>
      ${vocab.length ? vocab.map((v, vi) => `
        <div class="between" style="padding:8px 0;border-bottom:1px solid var(--border)">
          <div style="flex:1;min-width:0">
            <div><strong>${escHtml(v.word)}</strong> <span class="ipa">${escHtml(v.ipa || '')}</span> <span class="muted">${escHtml(v.pos || '')}</span></div>
            <div class="muted">${escHtml(v.gloss || '')}</div>
            ${v.example ? `<div class="muted" style="font-size:12px">${escHtml(v.example)}</div>` : ''}
          </div>
          <div class="row">
            <button class="btn btn-sm pa-play-v" data-w="${escHtml(v.word)}">🔊</button>
            <button class="btn btn-sm btn-primary pa-add-one" data-vi="${vi}">+ SRS</button>
          </div>
        </div>
      `).join('') : '<div class="muted mt8">未提取到生词。</div>'}
    </div>
    ${renderReadingQuizHtml(doc.quiz, 'paq')}
  `;
}

// ============================================================
// 3. 混排猜词阅读（4 档难度 + 顶部听音栏 + CEFR 范围 + FSRS 同步）
// ============================================================
function initClozeSession(lang, difficulty = 'standard', scope = 'srs') {
  const cfg = CLOZE_DIFFICULTIES[difficulty] || CLOZE_DIFFICULTIES.standard;
  const { items, fromSrsCount } = pickSrsWordsForCloze({
    lang,
    count: cfg.count,
    scope,
    difficulty: cfg.id,
    cards: DB.state.cards,
    allLexemes: getAllLexemes()
  });
  const local = buildLocalClozeExercise({ items, lang, difficulty: cfg.id });
  clozeSession = {
    lang,
    difficulty: cfg.id,
    scope,
    fromSrsCount,
    items: local.items,
    intro: local.intro,
    aiPassage: '',
    answers: {},
    closeWarned: false,
    closeHints: {},
    submitted: false,
    results: []
  };
}

function renderClozeReading(panel, lang) {
  if (!clozeSession || clozeSession.lang !== lang) initClozeSession(lang, 'standard', 'srs');
  const sess = clozeSession;
  const cfg = CLOZE_DIFFICULTIES[sess.difficulty] || CLOZE_DIFFICULTIES.standard;
  const items = sess.items || [];
  const levels = READING_LEVELS[lang] || ['A1', 'A2', 'B1'];
  const canListenNow = cfg.allowAudio || sess.submitted;

  const renderPassageHtml = () => {
    if (sess.aiPassage) {
      return escHtml(sess.aiPassage).replace(/\[(\d+)\]/g, (_, n) => {
        const idx = Number(n);
        const res = sess.results.find((r) => r.index === idx);
        const val = sess.answers[idx] || '____';
        const cls = res ? (res.ok ? 'ok' : 'bad') : '';
        return `<span class="blank-slot ${cls}">[${idx}] ${escHtml(val)}</span>`;
      });
    }
    return `
      <div class="muted">${escHtml(sess.intro)}</div>
      <div class="mt8">
        ${items.map((it) => {
          const res = sess.results.find((r) => r.index === it.index);
          const val = sess.answers[it.index] || '____';
          const cls = res ? (res.ok ? 'ok' : 'bad') : '';
          return `<div style="margin-bottom:8px;line-height:1.7">${escHtml(it.sentenceHtml).replace(`[${it.index}]`, `<span class="blank-slot ${cls}">[${it.index}] ${escHtml(val)}</span>`)}</div>`;
        }).join('')}
      </div>`;
  };

  const shuffledChoices = [...items].sort((a, b) => a.lemma.localeCompare(b.lemma));
  const okTotal = sess.results.filter((r) => r.ok).length;

  panel.innerHTML = `
    <div class="card">
      <div class="between">
        <strong>🧩 互动混排猜词（${cfg.name}）</strong>
        <span class="tag">${sess.fromSrsCount > 0 ? `含 ${sess.fromSrsCount} 个 SRS 词` : `${items.length} 题随机`}</span>
      </div>

      <div class="pill-row mt8">
        ${Object.values(CLOZE_DIFFICULTIES).map((d) => `
          <button type="button" class="pill clz-diff-btn ${sess.difficulty === d.id ? 'active' : ''}" data-diff="${d.id}">${d.label}</button>
        `).join('')}
      </div>
      <div class="muted mt8">${escHtml(cfg.desc)}</div>

      <div class="row mt8">
        <select id="clz-scope" class="select" style="flex:1">
          <option value="srs" ${sess.scope === 'srs' ? 'selected' : ''}>抽词范围：优先 SRS 在学词</option>
          <option value="ALL" ${sess.scope === 'ALL' ? 'selected' : ''}>抽词范围：全词库按难度抽词</option>
          ${levels.map((lv) => `<option value="${lv}" ${sess.scope === lv ? 'selected' : ''}>仅抽 CEFR ${lv} 词库</option>`).join('')}
        </select>
        <button id="clz-new" class="btn btn-sm">🔀 换一批</button>
        <button id="clz-ai-story" class="btn btn-sm btn-primary">✨ AI 串成短文</button>
      </div>
      <div id="clz-ai-st" class="mt8"></div>

      <div class="mt12" style="padding:10px;background:var(--bg);border-radius:12px">
        <div class="between">
          <strong>🎧 第一步：本组目标词听音栏（共 ${items.length} 词）</strong>
          ${canListenNow
            ? `<button id="clz-play-all" class="btn btn-sm btn-primary">🔊 顺序连播全部</button>`
            : `<span class="tag tag-warn">🔴 挑战锁定：提交后解锁</span>`}
        </div>
        ${canListenNow ? `
          <div class="row mt8">
            ${items.map((it) => `
              <button type="button" class="btn btn-sm clz-play" data-lid="${it.lexemeId}">🔊 [${it.index}]</button>
            `).join('')}
          </div>
        ` : `<div class="muted mt8">挑战模式下作答前不提供发音与提示，请直接根据下方挖空语境推导并拼写。</div>`}
      </div>

      <div class="blank-sentence mt12" style="font-weight:500">${renderPassageHtml()}</div>
    </div>

    <div class="card">
      <div class="between">
        <strong>✍️ 第二步：逐空作答与评判</strong>
        ${sess.submitted ? `<span class="tag ${okTotal >= Math.ceil(items.length * 0.7) ? 'tag-ok' : 'tag-warn'}">得分 ${okTotal} / ${items.length}</span>` : `<span class="muted">提交同步 FSRS</span>`}
      </div>

      ${sess.closeWarned && !sess.submitted ? `
        <div class="feedback-box mt8" style="background:var(--warn-soft);border-color:var(--warn)">
          <strong>🟡 容错提醒：有空位拼写非常接近目标词（仅差 1 个字母或邻位颠倒），已标在对应空位下方。修改后再点一次提交即可，或直接再次提交按当前答案评判。</strong>
        </div>
      ` : ''}

      ${items.map((it) => {
        const res = sess.results.find((r) => r.index === it.index);
        const closeHint = sess.closeHints[it.index];
        return `
          <div class="mt12" style="padding:10px;background:var(--bg);border-radius:12px">
            <div class="between">
              <div>
                <strong>[${it.index}]</strong>
                <span class="tag">${it.fromSrs ? 'SRS 在学' : it.cefr}</span>
                ${cfg.showPos ? `<span class="muted">${escHtml(it.pos)}</span>` : ''}
              </div>
              <div class="row">
                ${canListenNow ? `
                  <button type="button" class="btn btn-sm btn-primary clz-play" data-lid="${it.lexemeId}">🔊 听词</button>
                  <button type="button" class="btn btn-sm clz-slow" data-lid="${it.lexemeId}">🐢</button>
                ` : `<span class="muted" style="font-size:12px">长度 ${it.lemma.length} 字母</span>`}
                ${cfg.allowHint && !sess.submitted ? `<button type="button" class="btn btn-sm clz-hint" data-idx="${it.index}">💡 提示</button>` : ''}
              </div>
            </div>
            ${cfg.allowHint ? `<div id="clz-hint-${it.index}" class="muted mt8 hidden">首字母：<strong>${escHtml(it.lemma[0])}</strong> · 长度 ${it.lemma.length} · 音标 <span class="ipa">${escHtml(it.ipa)}</span></div>` : ''}
            ${cfg.inputMode === 'input' ? `
              <input class="input mt8 clz-in" data-idx="${it.index}" value="${escHtml(sess.answers[it.index] || '')}" placeholder="${cfg.allowAudio ? `听发音结合语境，输入第 [${it.index}] 个词...` : `纯靠语境推导，输入第 [${it.index}] 个词...`}" ${sess.submitted ? 'disabled' : ''} autocomplete="off" autocapitalize="none" />
            ` : `
              <select class="select mt8 clz-in" data-idx="${it.index}" ${sess.submitted ? 'disabled' : ''}>
                <option value="">-- 选择第 [${it.index}] 个词 --</option>
                ${shuffledChoices.map((c) => `<option value="${escHtml(c.lemma)}" ${sess.answers[it.index] === c.lemma ? 'selected' : ''}>${escHtml(c.lemma)}</option>`).join('')}
              </select>
            `}
            ${closeHint && !sess.submitted ? `<div class="muted mt8" style="color:var(--warn);font-weight:600">🟡 ${escHtml(closeHint)}</div>` : ''}
            ${res ? `
              <div class="feedback-box ${res.ok ? 'ok' : 'bad'}" style="margin-top:8px">
                <div class="between">
                  <strong>${res.ok ? '✅ 正确' : `❌ 错误 · 正确答案：${escHtml(it.lemma)}`}</strong>
                  <button type="button" class="btn btn-sm clz-detail" data-lid="${it.lexemeId}">📖 词条详情</button>
                </div>
                <div class="mt8"><span class="ipa">${escHtml(it.ipa)}</span> · ${escHtml(it.gloss)}</div>
                ${!res.ok && res.hint ? `<div class="muted mt8">${escHtml(res.hint)}</div>` : ''}
                <div class="muted mt8">🔄 SRS 已同步更新（${res.ok ? 'Good' : 'Again'} · 下次复习约 ${res.intervalDays} 天后）</div>
              </div>` : ''}
          </div>`;
      }).join('')}

      <div class="row mt12">
        ${!sess.submitted
          ? `<button id="clz-submit" class="btn btn-primary btn-block">${sess.closeWarned ? '✅ 确认修改并正式评判' : '✅ 提交评判并同步更新 SRS'}</button>`
          : `<button id="clz-again" class="btn btn-primary btn-block">🔀 再练下一组（${cfg.label} · ${cfg.count} 题）</button>`}
      </div>
    </div>
  `;

  panel.querySelectorAll('.clz-diff-btn').forEach((b) => {
    b.onclick = () => {
      AudioEngine.stop();
      initClozeSession(lang, b.dataset.diff, sess.scope);
      renderClozeReading(panel, lang);
    };
  });
  panel.querySelector('#clz-scope').onchange = (e) => {
    AudioEngine.stop();
    initClozeSession(lang, sess.difficulty, e.target.value);
    renderClozeReading(panel, lang);
  };
  panel.querySelector('#clz-new').onclick = () => {
    AudioEngine.stop();
    initClozeSession(lang, sess.difficulty, sess.scope);
    renderClozeReading(panel, lang);
  };

  panel.querySelector('#clz-play-all')?.addEventListener('click', async () => {
    for (const it of items) {
      if (!panel.isConnected || rwTab !== 'cloze') break;
      const lx = getLexeme(it.lexemeId);
      if (lx) {
        await AudioEngine.play({ lexemeId: lx.id, text: lx.lemma, lang: lx.lang, settings: DB.state.settings });
        await new Promise((r) => setTimeout(r, 450));
      }
    }
  });

  panel.querySelectorAll('.clz-play').forEach((b) => {
    b.onclick = () => {
      const lx = getLexeme(b.dataset.lid);
      if (lx) AudioEngine.play({ lexemeId: lx.id, text: lx.lemma, lang: lx.lang, settings: DB.state.settings });
    };
  });
  panel.querySelectorAll('.clz-slow').forEach((b) => {
    b.onclick = () => {
      const lx = getLexeme(b.dataset.lid);
      if (lx) AudioEngine.play({ lexemeId: lx.id, text: lx.lemma, lang: lx.lang, settings: DB.state.settings, rate: 0.7 });
    };
  });
  panel.querySelectorAll('.clz-hint').forEach((b) => {
    b.onclick = () => panel.querySelector(`#clz-hint-${b.dataset.idx}`)?.classList.toggle('hidden');
  });
  panel.querySelectorAll('.clz-detail').forEach((b) => {
    b.onclick = () => window.App.openLexemeModal(b.dataset.lid);
  });
  panel.querySelectorAll('.clz-in').forEach((inp) => {
    const syncVal = () => {
      const idx = Number(inp.dataset.idx);
      sess.answers[idx] = inp.value.trim();
      if (sess.closeHints[idx]) delete sess.closeHints[idx];
    };
    inp.oninput = syncVal;
    inp.onchange = syncVal;
  });

  panel.querySelector('#clz-ai-story').onclick = async () => {
    const stEl = panel.querySelector('#clz-ai-st');
    stEl.innerHTML = '<div class="muted">✨ 正在调用 Gemini 将这组词串成连贯混排短文...</div>';
    try {
      const wordObjs = items.map((it) => ({ lexeme: getLexeme(it.lexemeId) })).filter((x) => x.lexeme);
      const prompt = buildAiClozePrompt({ items: wordObjs, lang, difficulty: sess.difficulty });
      const res = await callGemini({
        prompt,
        mode: 'hash',
        cacheNamespace: `cloze_story_${lang}_${sess.difficulty}`,
        cacheKeyInput: `${lang}|${sess.difficulty}|${items.map((i) => i.lemma).join(',')}`,
        retries: 1,
        timeoutMs: 22000
      });
      const parsed = parseJsonFromAi(res.text);
      if (!parsed?.passage) throw new Error('未能解析混排短文 JSON，请重试。');
      sess.aiPassage = parsed.passage;
      renderClozeReading(panel, lang);
    } catch (err) {
      stEl.innerHTML = `<div class="feedback-box bad">${escHtml(err.message)}</div>`;
    }
  };

  panel.querySelector('#clz-submit')?.addEventListener('click', async () => {
    // 标准难度下，若首次提交存在仅差 1 字母的空位，给一次容错修改机会
    if (cfg.allowCloseRetry && !sess.closeWarned) {
      const foundClose = {};
      for (const it of items) {
        const evalRes = evaluateSpelling(it.lemma, sess.answers[it.index] || '');
        if (evalRes.status === 'close') {
          foundClose[it.index] = evalRes.hint;
        }
      }
      if (Object.keys(foundClose).length > 0) {
        sess.closeWarned = true;
        sess.closeHints = foundClose;
        window.App.toast(`有 ${Object.keys(foundClose).length} 空拼写非常接近，可修改后再提交`);
        renderClozeReading(panel, lang);
        return;
      }
    }

    const results = [];
    let okCount = 0;
    for (const it of items) {
      const evalRes = evaluateSpelling(it.lemma, sess.answers[it.index] || '');
      const ok = evalRes.status === 'exact';
      if (ok) okCount += 1;
      const srsRes = await syncLexemeSrsResult(it.lexemeId, ok, 'read');
      results.push({ index: it.index, ok, hint: evalRes.hint, intervalDays: srsRes?.intervalDays || 1 });
    }
    sess.results = results;
    sess.closeHints = {};
    sess.submitted = true;
    AudioEngine.chime(okCount >= Math.ceil(items.length * 0.6) ? 'ok' : 'bad');
    window.App.toast(`评判完成：${okCount}/${items.length} 正确，已全部同步更新 SRS`);
    renderClozeReading(panel, lang);
  });

  panel.querySelector('#clz-again')?.addEventListener('click', () => {
    AudioEngine.stop();
    initClozeSession(lang, sess.difficulty, sess.scope);
    renderClozeReading(panel, lang);
  });
}

// ============================================================
// 4. 每日造句与短日记批改（输入哈希缓存、重试超时、马来语词缀检查、自动语法点 SRS 卡、历史）
// ============================================================
function renderDailyWriting(panel, lang) {
  const topics = DAILY_WRITING_TOPICS[lang] || [];
  const tIdx = (topicIdxByLang[lang] || 0) % Math.max(1, topics.length);
  const currentTopic = topics[tIdx] || '';
  const history = DB.state.writingHistory?.[lang] || [];

  panel.innerHTML = `
    <div class="card">
      <div class="between">
        <strong>✍️ 每日造句与短日记批改</strong>
        <div class="row">
          <button class="btn btn-sm wr-mode-btn ${writeMode === 'sentence' ? 'btn-primary' : ''}" data-m="sentence">每日造句</button>
          <button class="btn btn-sm wr-mode-btn ${writeMode === 'diary' ? 'btn-primary' : ''}" data-m="diary">短日记</button>
        </div>
      </div>

      <div class="mt8" style="padding:10px;background:var(--bg);border-radius:10px">
        <div class="between">
          <span class="muted">今日话题参考：</span>
          <button id="wr-next-topic" class="btn btn-sm">🔀 换一题</button>
        </div>
        <div style="font-weight:600;margin-top:4px">${escHtml(currentTopic)}</div>
      </div>

      ${lang === 'ms' ? `<div class="muted mt8" style="color:var(--warn)">🇲🇾 马来语批改将额外专项检查 meN-/ber-/ter-/di-/peN-/环缀 与 tidak/bukan 用法（带待核对标记）。</div>` : ''}

      <textarea id="wr-input" class="textarea mt8" style="min-height:${writeMode === 'diary' ? '130px' : '90px'}" placeholder="${writeMode === 'diary' ? '写 3–6 句短日记，记录今天的工作、学习或生活...' : '围绕话题或自由写 1–2 句目标语...'}">${escHtml(writeDraftText)}</textarea>
      <div class="row mt8">
        <button id="wr-read" class="btn">🔊 朗读原文</button>
        <button id="wr-submit" class="btn btn-primary" style="flex:1">✨ AI 批改并生成语法点 SRS 卡</button>
      </div>
      <div id="wr-status" class="mt8"></div>
    </div>

    <div id="wr-result-host">
      ${lastWriteResult && lastWriteResult.lang === lang ? renderWritingResultHtml(lastWriteResult, lang) : ''}
    </div>

    <div class="card">
      <div class="between">
        <strong>📜 写作历史（最近 ${history.length} 条）</strong>
        ${history.length ? `<button id="wr-clear-hist" class="btn btn-sm btn-danger">清空历史</button>` : ''}
      </div>
      ${history.length ? history.map((h, i) => `
        <div style="padding:10px 0;border-bottom:1px solid var(--border)">
          <div class="between">
            <span class="tag">${h.mode === 'diary' ? '短日记' : '造句'} · ${new Date(h.at).toLocaleString()}</span>
            <div class="row">
              <button class="btn btn-sm wr-load-h" data-hi="${i}">查看/重改</button>
              <button class="btn btn-sm btn-danger wr-del-h" data-hi="${i}">删</button>
            </div>
          </div>
          <div class="mt8" style="font-weight:600">${escHtml(h.original)}</div>
          <div class="muted mt8">修改版：${escHtml(h.corrected || '')}</div>
          <div class="muted">发现 ${(h.errors || []).length} 处错误${h.grammarCardsCreated ? ` · 已生成 ${h.grammarCardsCreated} 张语法点卡` : ''}</div>
        </div>
      `).join('') : '<div class="muted mt8">暂无写作记录，提交第一篇批改后会自动保存在本地。</div>'}
    </div>
  `;

  panel.querySelectorAll('.wr-mode-btn').forEach((b) => {
    b.onclick = () => {
      writeMode = b.dataset.m;
      renderDailyWriting(panel, lang);
    };
  });
  panel.querySelector('#wr-next-topic').onclick = () => {
    topicIdxByLang[lang] = (tIdx + 1) % Math.max(1, topics.length);
    renderDailyWriting(panel, lang);
  };
  panel.querySelector('#wr-input').oninput = (e) => { writeDraftText = e.target.value; };
  panel.querySelector('#wr-read').onclick = () => {
    const t = panel.querySelector('#wr-input').value.trim();
    if (t) AudioEngine.play({ text: t, lang, settings: DB.state.settings });
  };

  const runCorrection = async (forceRefresh = false) => {
    const text = panel.querySelector('#wr-input').value.trim();
    if (!text) { window.App.toast('请先输入造句或短日记内容'); return; }
    writeDraftText = text;
    const stEl = panel.querySelector('#wr-status');
    const subBtn = panel.querySelector('#wr-submit');
    subBtn.disabled = true;
    stEl.innerHTML = '<div class="muted">✨ 正在调用 Gemini 批改（已启用输入哈希缓存，支持超时重试）...</div>';

    try {
      const prompt = buildWritingCorrectionPrompt({ text, lang, mode: writeMode, topic: currentTopic });
      const inputHashKey = `${lang}|${writeMode}|${text}`;
      const res = await callGemini({
        prompt,
        mode: 'hash',
        cacheNamespace: `writing_corr_${lang}`,
        cacheKeyInput: inputHashKey,
        forceRefresh,
        retries: 1,
        timeoutMs: 25000
      });
      const parsed = parseJsonFromAi(res.text);
      if (!parsed || !parsed.corrected) {
        throw new Error('AI 批改 JSON 解析失败，请点击重试。');
      }

      const errors = Array.isArray(parsed.errors) ? parsed.errors : [];
      const createdGrammar = [];
      for (const err of errors) {
        const gramLx = createGrammarLexemeFromError(err, lang);
        if (!DB.state.customLexemes.some((c) => c.id === gramLx.id)) {
          DB.state.customLexemes.push(gramLx);
        }
        createdGrammar.push(gramLx);
      }
      if (createdGrammar.length) {
        rebuildLexemeRegistry(DB.state.customLexemes);
        createdGrammar.forEach((g) => addLexemeToSRS(g.id));
      }

      const record = {
        id: `wh_${hashText(inputHashKey)}`,
        lang,
        mode: writeMode,
        topic: currentTopic,
        original: text,
        corrected: parsed.corrected || '',
        natural: parsed.natural || '',
        overall: parsed.overall || '',
        affixCheck: parsed.affixCheck || '',
        errors,
        grammarCardsCreated: createdGrammar.length,
        cached: res.cached,
        at: Date.now()
      };

      const list = DB.state.writingHistory[lang] || [];
      const existIdx = list.findIndex((x) => x.id === record.id);
      if (existIdx >= 0) list.splice(existIdx, 1);
      list.unshift(record);
      DB.state.writingHistory[lang] = list.slice(0, 30);
      DB.recordStudy({ seconds: 45, correct: errors.length === 0 ? 1 : 0, total: 1, skill: 'write' });
      await DB.save();

      lastWriteResult = record;
      window.App.toast(res.cached ? '⚡ 命中批改缓存' : `批改完成，已自动生成 ${createdGrammar.length} 张语法点 SRS 卡片`);
      renderDailyWriting(panel, lang);
      bindWordClicks(panel, lang);
    } catch (err) {
      subBtn.disabled = false;
      stEl.innerHTML = `
        <div class="feedback-box bad">
          <div>${escHtml(err.message)}</div>
          <button id="wr-retry" class="btn btn-sm btn-primary mt8">🔄 重试批改</button>
        </div>`;
      stEl.querySelector('#wr-retry').onclick = () => runCorrection(true);
    }
  };

  panel.querySelector('#wr-submit').onclick = () => runCorrection(false);
  panel.querySelector('#wr-recheck')?.addEventListener('click', () => runCorrection(true));
  panel.querySelector('#wr-play-corr')?.addEventListener('click', () => {
    if (lastWriteResult?.corrected) AudioEngine.play({ text: lastWriteResult.corrected, lang, settings: DB.state.settings });
  });
  panel.querySelector('#wr-play-nat')?.addEventListener('click', () => {
    if (lastWriteResult?.natural) AudioEngine.play({ text: lastWriteResult.natural, lang, settings: DB.state.settings });
  });

  panel.querySelectorAll('.wr-load-h').forEach((btn) => {
    btn.onclick = () => {
      const item = history[Number(btn.dataset.hi)];
      if (!item) return;
      writeMode = item.mode || 'sentence';
      writeDraftText = item.original || '';
      lastWriteResult = item;
      renderDailyWriting(panel, lang);
      bindWordClicks(panel, lang);
    };
  });
  panel.querySelectorAll('.wr-del-h').forEach((btn) => {
    btn.onclick = async () => {
      const idx = Number(btn.dataset.hi);
      DB.state.writingHistory[lang].splice(idx, 1);
      await DB.save();
      renderDailyWriting(panel, lang);
    };
  });
  panel.querySelector('#wr-clear-hist')?.addEventListener('click', async () => {
    if (!confirm('确定清空当前语言的全部写作历史吗？')) return;
    DB.state.writingHistory[lang] = [];
    lastWriteResult = null;
    await DB.save();
    renderDailyWriting(panel, lang);
  });
}

function renderWritingResultHtml(res, lang) {
  const errors = res.errors || [];
  return `
    <div class="card">
      <div class="between">
        <strong>批改报告 ${res.cached ? '<span class="tag tag-ok">⚡ 命中缓存</span>' : ''}</strong>
        <button id="wr-recheck" class="btn btn-sm">🔄 强制重批</button>
      </div>
      ${res.overall ? `<p class="muted mt8">${escHtml(res.overall)}</p>` : ''}

      <div class="mt8" style="padding:10px;background:var(--success-soft);border-radius:12px">
        <div class="between">
          <strong>✅ 修改版</strong>
          <button id="wr-play-corr" class="btn btn-sm">🔊 朗读</button>
        </div>
        <div class="mt8" style="font-size:15px;font-weight:600">${linkifyWords(res.corrected, lang)}</div>
      </div>

      ${res.natural ? `
        <div class="mt8" style="padding:10px;background:var(--surface2);border-radius:12px">
          <div class="between">
            <strong>🌟 更地道表达</strong>
            <button id="wr-play-nat" class="btn btn-sm">🔊 朗读</button>
          </div>
          <div class="mt8" style="font-size:15px">${linkifyWords(res.natural, lang)}</div>
        </div>` : ''}

      ${lang === 'ms' && res.affixCheck ? `
        <div class="mt8" style="padding:10px;background:var(--warn-soft);border-radius:12px">
          <strong>🇲🇾 马来语词缀专项检查（待核对）：</strong>
          <div class="mt8" style="font-size:14px">${escHtml(res.affixCheck)}</div>
        </div>` : ''}

      <div class="mt12">
        <div class="between">
          <strong>错误清单（${errors.length} 处）</strong>
          ${res.grammarCardsCreated ? `<span class="tag tag-ok">已自动生成 ${res.grammarCardsCreated} 张「语法点」SRS 卡</span>` : ''}
        </div>
        ${errors.length ? errors.map((e) => `
          <div class="wr-err-card mt8">
            <div class="row">
              <span class="tag tag-warn">${escHtml(e.type || '语法')}</span>
              <span style="text-decoration:line-through;color:var(--danger)">${escHtml(e.original || '')}</span>
              <span>→</span>
              <strong style="color:var(--success)">${escHtml(e.fix || '')}</strong>
            </div>
            <div class="muted mt8">规则：${escHtml(e.rule || '')}</div>
          </div>
        `).join('') : '<div class="feedback-box ok mt8">🎉 本次写作无明显语法错误！</div>'}
      </div>
    </div>`;
}

// ============================================================
// 5. 拼写题：听音拼写、看中文拼写（带编辑距离容错提示 + 同步 SRS）
// ============================================================
function buildSpellQueue(lang, scope = 'srs', cefr = 'ALL') {
  const langLex = getLexemesByLang(lang).filter((l) => l.pos !== '语法点' && !(l.tags || []).includes('grammar-point'));
  let pool = [];
  if (scope === 'srs') {
    const byId = new Map(langLex.map((l) => [l.id, l]));
    pool = Object.values(DB.state.cards || {})
      .filter((c) => c && c.state !== 'mastered' && byId.has(c.lexemeId))
      .sort((a, b) => (a.due || 0) - (b.due || 0))
      .map((c) => byId.get(c.lexemeId));
  }
  if (!pool.length) {
    pool = cefr === 'ALL' ? [...langLex] : langLex.filter((l) => l.cefr === cefr);
  }
  const arr = [...pool];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, 12).map((l) => l.id);
}

function initSpellState(lang, mode = 'audio', scope = 'srs', cefr = 'ALL') {
  spellState = {
    lang,
    mode,
    scope,
    cefr,
    queue: buildSpellQueue(lang, scope, cefr),
    idx: 0,
    closeTried: false,
    solved: false,
    okCount: 0,
    doneCount: 0,
    feedbackHtml: ''
  };
}

function renderSpellingPractice(panel, lang) {
  if (!spellState || spellState.lang !== lang) initSpellState(lang);
  const st = spellState;
  const lid = st.queue[st.idx];
  const lx = lid ? getLexeme(lid) : null;
  const levels = ['ALL', ...(READING_LEVELS[lang] || ['A1', 'A2', 'B1'])];

  panel.innerHTML = `
    <div class="card">
      <div class="between">
        <strong>🔤 拼写专项训练（带容错提示）</strong>
        <span class="tag">${st.doneCount} / ${st.queue.length} · 正确 ${st.okCount}</span>
      </div>
      <div class="row mt8">
        <button class="btn btn-sm sp-mode-btn ${st.mode === 'audio' ? 'btn-primary' : ''}" data-m="audio">🔊 听音拼写</button>
        <button class="btn btn-sm sp-mode-btn ${st.mode === 'zh' ? 'btn-primary' : ''}" data-m="zh">🈶 看中文拼写</button>
        <select id="sp-scope" class="select" style="flex:1">
          <option value="srs" ${st.scope === 'srs' ? 'selected' : ''}>优先 SRS 在学词</option>
          ${levels.map((lv) => `<option value="cefr_${lv}" ${st.scope === 'cefr' && st.cefr === lv ? 'selected' : ''}>词库按等级：${lv === 'ALL' ? '全部等级' : lv}</option>`).join('')}
        </select>
      </div>
    </div>

    ${lx ? `
      <div class="card">
        <div class="between">
          <span class="tag">${escHtml(lx.cefr)} · ${escHtml(lx.pos)}</span>
          <span class="muted">第 ${st.idx + 1} / ${st.queue.length} 词</span>
        </div>

        <div style="text-align:center;padding:16px 6px">
          ${st.mode === 'audio' ? `
            <div class="muted">先听发音（可慢速），再拼出完整单词：</div>
            <div class="ipa mt8" style="font-size:18px">${escHtml(lx.ipa)}</div>
            <div class="row mt12" style="justify-content:center">
              <button id="sp-play" class="btn btn-audio">🔊 听目标词</button>
              <button id="sp-slow" class="btn">🐢 0.7x 慢速</button>
            </div>
          ` : `
            <div class="muted">根据中文释义与音标提示拼写目标语：</div>
            <div style="font-size:22px;font-weight:800;margin-top:8px">${escHtml(getMatchedGloss(lx))}</div>
            <div class="muted mt8">${escHtml(lx.pos)} · 长度 ${lx.lemma.length} 个字母 · <span class="ipa">${escHtml(lx.ipa)}</span></div>
            <div class="row mt12" style="justify-content:center">
              <button id="sp-play" class="btn btn-sm">🔊 辅助听读</button>
            </div>
          `}
        </div>

        <input id="sp-in" class="input" placeholder="输入单词拼写，回车提交..." autocomplete="off" autocapitalize="none" ${st.solved ? 'disabled' : ''} />
        <div class="row mt8">
          ${!st.solved ? `
            <button id="sp-submit" class="btn btn-primary" style="flex:1">✅ 提交拼写</button>
            <button id="sp-reveal" class="btn">👁️ 看答案</button>
          ` : `
            <button id="sp-next" class="btn btn-primary btn-block">${st.idx < st.queue.length - 1 ? '下一词 ▶' : '🔀 重新抽 12 词'}</button>
          `}
        </div>
        <div id="sp-fb" class="mt12">${st.feedbackHtml}</div>
      </div>
    ` : '<div class="card muted">当前词库为空。</div>'}
  `;

  panel.querySelectorAll('.sp-mode-btn').forEach((b) => {
    b.onclick = () => {
      initSpellState(lang, b.dataset.m, st.scope, st.cefr);
      renderSpellingPractice(panel, lang);
    };
  });
  panel.querySelector('#sp-scope').onchange = (e) => {
    const val = e.target.value;
    if (val === 'srs') initSpellState(lang, st.mode, 'srs', 'ALL');
    else initSpellState(lang, st.mode, 'cefr', val.replace('cefr_', ''));
    renderSpellingPractice(panel, lang);
  };

  if (!lx) return;

  const playWord = (rate = null) => AudioEngine.play({ lexemeId: lx.id, text: lx.lemma, lang: lx.lang, settings: DB.state.settings, rate });
  panel.querySelector('#sp-play')?.addEventListener('click', () => playWord());
  panel.querySelector('#sp-slow')?.addEventListener('click', () => playWord(0.7));
  if (st.mode === 'audio' && !st.solved && !st.feedbackHtml) playWord();

  const finishItem = async (isCorrect, evalRes) => {
    st.solved = true;
    st.doneCount += 1;
    if (isCorrect) st.okCount += 1;
    const srsRes = await syncLexemeSrsResult(lx.id, isCorrect, 'write');
    AudioEngine.chime(isCorrect ? 'ok' : 'bad');
    const ex = lx.examples?.[0];
    st.feedbackHtml = `
      <div class="feedback-box ${isCorrect ? 'ok' : 'bad'}">
        <strong>${isCorrect ? '✅ 拼写完全正确！' : `❌ 正确拼写：${escHtml(lx.lemma)}`}</strong>
        <div class="mt8">${escHtml(evalRes.hint)}</div>
        <div class="mt8" style="padding-top:8px;border-top:1px solid var(--border)">
          <div><strong>${escHtml(lx.lemma)}</strong> <span class="ipa">${escHtml(lx.ipa)}</span> · ${escHtml(getMatchedGloss(lx))}</div>
          ${ex ? `<div class="muted mt8">${escHtml(ex.text)}<br/>${escHtml(ex.translation || '')}</div>` : ''}
          <div class="muted mt8">🔄 已同步更新 SRS（${isCorrect ? 'Good' : 'Again'} · 下次复习约 ${srsRes?.intervalDays || 1} 天后）</div>
        </div>
      </div>`;
    renderSpellingPractice(panel, lang);
  };

  const handleCheck = async () => {
    const inp = panel.querySelector('#sp-in');
    const val = (inp?.value || '').trim();
    const res = evaluateSpelling(lx.lemma, val);
    if (res.status === 'empty') { window.App.toast('请先输入拼写'); return; }
    if (res.status === 'exact') {
      await finishItem(true, res);
      return;
    }
    if (res.status === 'close' && !st.closeTried) {
      st.closeTried = true;
      st.feedbackHtml = `
        <div class="feedback-box" style="background:var(--warn-soft);border-color:var(--warn)">
          <strong>🟡 ${escHtml(res.hint)}</strong>
          <div class="muted mt8">已保留你的输入，直接修改后再次提交即可（再错或点「看答案」则计入错词）。</div>
        </div>`;
      const fbEl = panel.querySelector('#sp-fb');
      if (fbEl) fbEl.innerHTML = st.feedbackHtml;
      inp.focus();
      return;
    }
    await finishItem(false, res);
  };

  panel.querySelector('#sp-submit')?.addEventListener('click', handleCheck);
  panel.querySelector('#sp-in')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !st.solved) handleCheck();
  });
  panel.querySelector('#sp-reveal')?.addEventListener('click', () => {
    finishItem(false, { hint: `已揭晓答案（音节：${lx.syllables}）。` });
  });
  panel.querySelector('#sp-next')?.addEventListener('click', () => {
    if (st.idx < st.queue.length - 1) {
      st.idx += 1;
      st.closeTried = false;
      st.solved = false;
      st.feedbackHtml = '';
      renderSpellingPractice(panel, lang);
    } else {
      initSpellState(lang, st.mode, st.scope, st.cefr);
      renderSpellingPractice(panel, lang);
    }
  });
}