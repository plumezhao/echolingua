// ============================================================
// QUIZ ENGINE: 无限制闯关状态机（规则卡 → 混合题 → 错题排尾重考 → 1-3星总结）
// 支持 data/levels/index.js 按需动态加载 → SAMPLE_LEVEL_QUESTIONS → 自动生成器三级回退
// 支持题型：audio_pick / minimal_pair / dictation / rule_choice / mapping_match /
//          syllable_build / stress_pick / sentence_order / fill_blank /
//          affix_fill / root_restore
// 接入统一双层弹窗 openModal / closeModal（闯关位于 Layer 1，词条详情叠加于 Layer 2）
// ============================================================
import { LEVEL_MAP, ALL_LEVELS } from '../data/curriculum-meta.js';
import { LEVEL_LOADERS } from '../data/levels/index.js';
import { SAMPLE_LEVEL_QUESTIONS } from '../data/lexemes/seed-core.js';
import { getLexeme, getLexemesByLang, getMatchedGloss, getDictLinks } from './model.js';
import { AudioEngine } from './audio.js';
import { createCard } from './fsrs.js';
import { DB } from './storage.js';

export function isStageCleared(stageId) {
  const levels = ALL_LEVELS.filter((l) => l.stageId === stageId);
  return levels.length > 0 && levels.every((l) => DB.state.levelProgress[l.id]?.status === 'completed');
}

export function isLevelUnlocked(level) {
  if (!level) return false;
  if (DB.state.levelProgress[level.id]?.status === 'completed') return true;
  if (level.stageGateRequires && !isStageCleared(level.stageGateRequires)) return false;
  if (!level.unlockRequires.length) return true;
  return level.unlockRequires.every((reqId) => DB.state.levelProgress[reqId]?.status === 'completed');
}

export function getActiveLevelForPath(path) {
  const list = ALL_LEVELS.filter((l) => l.path === path);
  const firstUnfinished = list.find((l) => isLevelUnlocked(l) && DB.state.levelProgress[l.id]?.status !== 'completed');
  return firstUnfinished || list[list.length - 1];
}

function normalizeAnswer(str = '') {
  return String(str)
    .trim()
    .replace(/[’‘]/g, "'")
    .replace(/\s+([.,?!;:])/g, '$1')
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

function matchesAcceptedText(input, q) {
  const norm = normalizeAnswer(input);
  if (!norm) return false;
  const accepted = [q.answerText, ...(Array.isArray(q.acceptTexts) ? q.acceptTexts : [])]
    .filter(Boolean)
    .map(normalizeAnswer);
  return accepted.includes(norm);
}

async function buildQuestionsForLevel(level) {
  const loader = LEVEL_LOADERS[level.unitId] || LEVEL_LOADERS[level.unitId?.toLowerCase()];
  if (typeof loader === 'function') {
    try {
      const mod = await loader();
      const loaded = mod?.LEVEL_QUESTIONS?.[level.id];
      if (Array.isArray(loaded) && loaded.length) {
        return { questions: loaded.map((q) => ({ ...q })), source: 'level', isSampleFull: true };
      }
    } catch (err) {
      console.warn('[quiz-engine] 动态加载关卡题库失败，已回退：', level.unitId, err);
    }
  }

  const preset = SAMPLE_LEVEL_QUESTIONS[level.id];
  if (preset && preset.length) {
    return { questions: preset.map((q) => ({ ...q })), source: 'sample', isSampleFull: true };
  }

  const pool = level.lexemeIds.map(getLexeme).filter(Boolean);
  const allLang = getLexemesByLang(level.path);
  const base = pool.length ? pool : allLang.slice(0, 4);
  const qs = [];
  base.forEach((lx, i) => {
    const distractors = allLang.filter((d) => d.id !== lx.id).slice(i % 4, (i % 4) + 3);
    const opts = [lx.lemma, ...distractors.map((d) => d.lemma)];
    qs.push({
      qid: `${level.id}_fb_a${i}`,
      type: 'audio_pick',
      prompt: `听目标词，选出你听到的${level.path === 'en' ? '英语' : '马来语'}单词：`,
      lexemeId: lx.id,
      phoneme: level.coreRule,
      options: opts,
      answer: 0,
      flapHint: level.requiresPregeneratedAudio,
      explain: `${lx.lemma} ${lx.ipa}（核心规则：${level.coreRule}）`
    });
    qs.push({
      qid: `${level.id}_fb_d${i}`,
      type: 'dictation',
      prompt: `听音拼写该单词（音标提示：${lx.ipa}）：`,
      lexemeId: lx.id,
      phoneme: level.coreRule,
      answerText: lx.lemma,
      flapHint: level.requiresPregeneratedAudio,
      explain: `正确拼写为 ${lx.lemma}（音节：${lx.syllables}）。`
    });
  });
  return { questions: qs.slice(0, Math.min(8, qs.length)), source: 'fallback', isSampleFull: false };
}

export async function openLevelSession(levelId, onComplete) {
  const level = LEVEL_MAP[levelId];
  if (!level) return;

  let closed = false;
  const root = window.App.openModal({
    layer: 1,
    onClose: () => {
      closed = true;
      AudioEngine.stop();
    }
  });

  root.innerHTML = `
    <div class="modal-sheet modal-full">
      <div class="between">
        <strong>${level.id} · ${level.title}</strong>
        <button id="qz-close" class="btn btn-sm">退出</button>
      </div>
      <div class="card mt12" style="text-align:center;padding:28px 14px">
        <div class="muted">正在加载本关题目...</div>
      </div>
    </div>`;
  root.querySelector('#qz-close').onclick = () => window.App.closeModal({ layer: 1 });

  const { questions: initialQs, source, isSampleFull } = await buildQuestionsForLevel(level);
  if (closed) return;

  let queue = initialQs.map((q) => ({ ...q, firstAttempted: false }));
  const totalUnique = initialQs.length;
  let cleared = 0;
  let firstPassCorrect = 0;
  let streak = 0;
  let maxStreak = 0;
  const startAt = Date.now();
  const wrongLexemes = new Set();

  const renderRuleCard = () => {
    const lexList = level.lexemeIds.map(getLexeme).filter(Boolean);
    const badgeHtml = source === 'level'
      ? '<span class="tag tag-ok">完整题库关</span>'
      : isSampleFull
        ? '<span class="tag tag-ok">精编样例关</span>'
        : '<span class="tag tag-warn">演示回退题 · 完整题库见批次 2.4–2.12</span>';

    root.innerHTML = `
      <div class="modal-sheet modal-full">
        <div class="between">
          <strong>${level.id} · ${level.title}</strong>
          <button id="qz-close" class="btn btn-sm">退出</button>
        </div>
        <div class="card mt12">
          <div class="row">
            <span class="tag">${level.coreRule}</span>
            ${badgeHtml}
          </div>
          <h3 style="margin:8px 0">${level.goal}</h3>
          <p class="muted">${level.ruleCard.tip}</p>
          ${level.ruleCard.mappings?.length ? `
          <div class="mt8">
            <strong>核心规则 → 映射 → 例词：</strong>
            ${level.ruleCard.mappings.map(([g, ipa, lid]) => {
              const lx = getLexeme(lid);
              return `<div class="between mt8" style="padding:6px 8px;background:var(--bg);border-radius:10px">
                <span><strong>${g}</strong> → <span class="ipa">${ipa}</span> → ${lx ? `${lx.lemma}（${getMatchedGloss(lx)}）` : lid}</span>
                ${lx ? `<button class="btn btn-sm btn-primary play-mini" data-lid="${lx.id}">🔊</button>` : ''}
              </div>`;
            }).join('')}
          </div>` : ''}
        </div>
        ${lexList.length ? `
        <div class="card">
          <div class="card-title">本关核心例词（含中文释义）</div>
          ${lexList.map((lx) => `
          <div class="between" style="padding:8px 0;border-bottom:1px solid var(--border)">
            <div>
              <span class="word-tap" data-open-lex="${lx.id}">${lx.lemma}</span>
              <span class="ipa"> ${lx.ipa}</span>
              <span class="muted"> ${lx.pos} ${getMatchedGloss(lx)}</span>
            </div>
            <button class="btn btn-sm btn-primary play-mini" data-lid="${lx.id}">🔊 听</button>
          </div>`).join('')}
        </div>` : ''}
        <button id="qz-start" class="btn btn-primary btn-block mt12" style="min-height:50px">开始闯关（共 ${totalUnique} 题 · 无限制重考）</button>
      </div>`;

    root.querySelector('#qz-close').onclick = () => window.App.closeModal({ layer: 1 });
    root.querySelectorAll('.play-mini').forEach((b) => {
      b.onclick = () => {
        const lx = getLexeme(b.dataset.lid);
        if (lx) AudioEngine.play({ lexemeId: lx.id, text: lx.lemma, lang: lx.lang, settings: DB.state.settings });
      };
    });
    root.querySelectorAll('[data-open-lex]').forEach((el) => {
      el.onclick = () => window.App?.openLexemeModal(el.dataset.openLex);
    });
    root.querySelector('#qz-start').onclick = () => renderQuestion();
  };

  const renderQuestion = () => {
    const q = queue[0];
    const lx = getLexeme(q.lexemeId);
    const pct = Math.round((cleared / totalUnique) * 100);
    const hasAudio = q.type === 'audio_pick' || q.type === 'minimal_pair' || q.type === 'dictation' || !!q.audioText;
    const isChoiceMode = Array.isArray(q.options) && q.options.length > 0 && q.type !== 'sentence_order';
    const isFillBlankChoice = q.type === 'fill_blank' && isChoiceMode;
    const isFillBlankInput = q.type === 'fill_blank' && !isChoiceMode;
    const isAffixChoice = (q.type === 'affix_fill' || q.type === 'root_restore') && isChoiceMode;
    const isAffixInput = (q.type === 'affix_fill' || q.type === 'root_restore') && !isChoiceMode;

    let inputAreaHtml = '';
    if (q.type === 'dictation') {
      inputAreaHtml = `
        <input id="qz-dict-in" class="input" placeholder="输入你听到的单词..." autocomplete="off" autocapitalize="none" />
        <button id="qz-dict-submit" class="btn btn-primary btn-block mt8">提交答案</button>`;
    } else if (q.type === 'sentence_order') {
      inputAreaHtml = `
        <div id="qz-order-tray" class="order-tray"></div>
        <div id="qz-order-bank" class="order-bank mt8"></div>
        <div class="row mt12">
          <button id="qz-order-clear" type="button" class="btn" style="flex:1">清空重排</button>
          <button id="qz-order-submit" type="button" class="btn btn-primary" style="flex:2" disabled>提交答案</button>
        </div>`;
    } else if (isFillBlankInput) {
      inputAreaHtml = `
        <input id="qz-blank-in" class="input" placeholder="输入空缺处的词或短语..." autocomplete="off" autocapitalize="none" />
        <button id="qz-blank-submit" class="btn btn-primary btn-block mt8">提交答案</button>`;
    } else if (isAffixInput) {
      const ph = q.type === 'root_restore' ? '输入还原后的词根（如 hantar）...' : '输入变形后的词（如 menghantar）...';
      inputAreaHtml = `
        <input id="qz-affix-in" class="input" placeholder="${ph}" autocomplete="off" autocapitalize="none" />
        <button id="qz-affix-submit" class="btn btn-primary btn-block mt8">提交答案</button>`;
    } else {
      inputAreaHtml = (q.options || []).map((opt, i) => `<button class="opt-btn" data-i="${i}">${opt}</button>`).join('');
    }

    const blankSentenceHtml = q.type === 'fill_blank' && q.sentence
      ? `<div class="blank-sentence mt8">${q.sentence.replace('___', '<span id="qz-blank-slot" class="blank-slot">_____</span>')}</div>`
      : '';

    const affixBannerHtml = (q.type === 'affix_fill' || q.type === 'root_restore') && (q.targetWord || q.rootHint)
      ? `<div class="blank-sentence mt8">
          ${q.targetWord ? `<div><strong>目标词：</strong><span class="ipa" style="font-size:18px">${q.targetWord}</span></div>` : ''}
          ${q.rootHint ? `<div class="muted mt8">${q.rootHint}</div>` : ''}
        </div>`
      : '';

    root.innerHTML = `
      <div class="modal-sheet modal-full">
        <div class="between">
          <button id="qz-close" class="btn btn-sm">退出</button>
          <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
          <span class="tag">${streak >= 2 ? `🔥 ${streak} 连击` : `${cleared}/${totalUnique}`}</span>
        </div>
        <div class="card mt12">
          <div class="between">
            <span class="tag">${q.phoneme || level.coreRule}</span>
            ${hasAudio ? `<button id="qz-flag-audio" class="btn btn-sm">🚩 标记发音不对</button>` : ''}
          </div>
          <h3 style="margin:10px 0">${q.prompt}</h3>
          ${blankSentenceHtml}
          ${affixBannerHtml}
          ${q.flapHint ? `<div class="muted" style="padding:6px 10px;background:var(--warn-soft);color:var(--warn);border-radius:10px;margin-bottom:8px">⚠️ 本题依赖预生成音频（TTS 仅兜底）；若听不出闪音，请在设置里选择更自然的 en-US 语音。</div>` : ''}
          ${hasAudio && (lx || q.audioText) ? `
          <div class="row mt8">
            <button id="qz-play" class="btn btn-audio">🔊 ${q.audioText ? '听目标句' : '听目标词'}</button>
            <button id="qz-slow" class="btn">🐢 0.7x 慢速</button>
          </div>` : ''}
        </div>

        <div id="qz-input-area" class="mt8">${inputAreaHtml}</div>
        <div id="qz-feedback"></div>
      </div>`;

    const playTarget = (rate = null) => {
      if (q.audioText) {
        AudioEngine.play({ text: q.audioText, lang: level.path, settings: DB.state.settings, rate });
      } else if (lx) {
        AudioEngine.play({ lexemeId: lx.id, text: lx.lemma, lang: lx.lang, settings: DB.state.settings, rate });
      }
    };

    if (hasAudio && (lx || q.audioText)) {
      root.querySelector('#qz-play').onclick = () => playTarget();
      root.querySelector('#qz-slow').onclick = () => playTarget(0.7);
      playTarget();
      root.querySelector('#qz-flag-audio').onclick = async () => {
        DB.state.flaggedAudio.unshift({ qid: q.qid, lexemeId: lx?.id || '', levelId: level.id, note: '用户标记发音不准', at: Date.now() });
        await DB.save();
        window.App?.toast('已标记发音问题，可在设置中查看');
      };
    }
    root.querySelector('#qz-close').onclick = () => window.App.closeModal({ layer: 1 });

    const handleAnswer = async (isCorrect, pickedBtn = null) => {
      root.querySelectorAll('.opt-btn, .order-chip, #qz-dict-submit, #qz-dict-in, #qz-blank-submit, #qz-blank-in, #qz-affix-submit, #qz-affix-in, #qz-order-submit, #qz-order-clear')
        .forEach((el) => { el.disabled = true; });
      if (pickedBtn) pickedBtn.classList.add(isCorrect ? 'correct' : 'wrong');

      if (!q.firstAttempted) {
        q.firstAttempted = true;
        if (isCorrect) firstPassCorrect += 1;
      }

      const wkKey = q.phoneme || level.coreRule;
      const wk = DB.state.weakPoints[wkKey] || { wrong: 0, total: 0, lang: level.path, label: wkKey };
      wk.total += 1;
      if (!isCorrect) wk.wrong += 1;
      DB.state.weakPoints[wkKey] = wk;

      if (isCorrect) {
        AudioEngine.chime('ok');
        streak += 1;
        maxStreak = Math.max(maxStreak, streak);
        cleared += 1;
        queue.shift();
      } else {
        AudioEngine.chime('bad');
        streak = 0;
        const missed = queue.shift();
        queue.push(missed);
        if (lx) {
          wrongLexemes.add(lx.id);
          if (!DB.state.cards[lx.id]) DB.state.cards[lx.id] = createCard(lx.id);
        }
      }

      const solvedSentence = q.type === 'sentence_order'
        ? (q.answerText || '')
        : (q.type === 'fill_blank' && q.sentence
          ? q.sentence.replace('___', isFillBlankChoice ? q.options[q.answer] : (q.answerText || ''))
          : '');
      const answerRevealHtml = q.type === 'sentence_order'
        ? `<div class="between mt8" style="padding:8px 10px;background:var(--surface);border-radius:10px">
            <span><strong>标准语序：</strong>${q.answerText}</span>
            <button id="fb-play-sent" class="btn btn-sm">🔊 听整句</button>
          </div>`
        : (q.type === 'fill_blank' && solvedSentence
          ? `<div class="between mt8" style="padding:8px 10px;background:var(--surface);border-radius:10px">
              <span><strong>完整例句：</strong>${solvedSentence}</span>
              <button id="fb-play-sent" class="btn btn-sm">🔊 听整句</button>
            </div>`
          : ((q.type === 'affix_fill' || q.type === 'root_restore') && q.answerText
            ? `<div class="mt8" style="padding:8px 10px;background:var(--surface);border-radius:10px">
                <strong>参考答案：</strong>${q.answerText}
              </div>`
            : ''));

      const ex = lx?.examples?.[0];
      const dictLinks = lx ? getDictLinks(lx) : [];
      const fb = root.querySelector('#qz-feedback');
      fb.innerHTML = `
        <div class="feedback-box ${isCorrect ? 'ok' : 'bad'}">
          <strong>${isCorrect ? '✅ 回答正确！' : '❌ 答错了，本题已排到末尾重考（词条已自动加入 SRS）'}</strong>
          ${answerRevealHtml}
          <p style="margin:6px 0">${q.explain || ''}</p>
          ${lx ? `
          <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border)">
            <div class="between">
              <div><strong>${lx.lemma}</strong> <span class="ipa">${lx.ipa}</span> <span class="muted">${lx.pos}</span></div>
              <button id="fb-play" class="btn btn-sm btn-primary">🔊 再听</button>
            </div>
            <div style="margin-top:4px"><strong>释义：</strong>${getMatchedGloss(lx)}</div>
            ${ex ? `<div class="muted mt8">${ex.text}<br/>${ex.translation}</div>` : ''}
            <div class="row mt8">
              ${dictLinks.map((d) => `<a class="btn btn-sm" href="${d.url}" target="_blank" rel="noopener">📖 ${d.name}</a>`).join('')}
            </div>
          </div>` : ''}
          <button id="qz-next" class="btn btn-primary btn-block mt12">${queue.length ? '下一题' : '查看通关总结'}</button>
        </div>`;

      const sentBtn = fb.querySelector('#fb-play-sent');
      if (sentBtn && solvedSentence) {
        sentBtn.onclick = () => AudioEngine.play({ text: solvedSentence, lang: level.path, settings: DB.state.settings });
      }
      if (lx) {
        fb.querySelector('#fb-play').onclick = () => AudioEngine.play({ lexemeId: lx.id, text: lx.lemma, lang: lx.lang, settings: DB.state.settings });
      }
      fb.querySelector('#qz-next').onclick = () => (queue.length ? renderQuestion() : finishLevel());
    };

    if (q.type === 'dictation') {
      const inp = root.querySelector('#qz-dict-in');
      const submit = () => {
        const val = (inp.value || '').trim();
        if (!val) return;
        handleAnswer(matchesAcceptedText(val, q));
      };
      root.querySelector('#qz-dict-submit').onclick = submit;
      inp.onkeydown = (e) => { if (e.key === 'Enter') submit(); };
    } else if (q.type === 'sentence_order') {
      const trayEl = root.querySelector('#qz-order-tray');
      const bankEl = root.querySelector('#qz-order-bank');
      const submitBtn = root.querySelector('#qz-order-submit');
      const clearBtn = root.querySelector('#qz-order-clear');
      const chunks = Array.isArray(q.options) ? q.options : [];
      let selectedIdxs = [];

      const drawOrderUI = () => {
        if (!selectedIdxs.length) {
          trayEl.innerHTML = '<span class="muted">点击下方词块，按正确语序组句...</span>';
        } else {
          trayEl.innerHTML = selectedIdxs.map((optIdx, pos) =>
            `<button type="button" class="order-chip placed" data-pos="${pos}">${chunks[optIdx]}</button>`
          ).join('');
          trayEl.querySelectorAll('.order-chip.placed').forEach((btn) => {
            btn.onclick = () => {
              selectedIdxs.splice(Number(btn.dataset.pos), 1);
              drawOrderUI();
            };
          });
        }

        bankEl.innerHTML = chunks.map((word, idx) => {
          const used = selectedIdxs.includes(idx);
          return `<button type="button" class="order-chip ${used ? 'used' : ''}" data-idx="${idx}" ${used ? 'disabled' : ''}>${word}</button>`;
        }).join('');
        bankEl.querySelectorAll('.order-chip:not(.used)').forEach((btn) => {
          btn.onclick = () => {
            selectedIdxs.push(Number(btn.dataset.idx));
            drawOrderUI();
          };
        });
        submitBtn.disabled = selectedIdxs.length !== chunks.length;
      };

      clearBtn.onclick = () => { selectedIdxs = []; drawOrderUI(); };
      submitBtn.onclick = () => {
        const built = selectedIdxs.map((i) => chunks[i]).join(' ');
        const ok = matchesAcceptedText(built, q);
        trayEl.classList.add(ok ? 'ok' : 'bad');
        handleAnswer(ok);
      };
      drawOrderUI();
    } else if (isFillBlankInput) {
      const inp = root.querySelector('#qz-blank-in');
      const slot = root.querySelector('#qz-blank-slot');
      inp.oninput = () => {
        if (slot) slot.textContent = inp.value.trim() || '_____';
      };
      const submit = () => {
        const val = (inp.value || '').trim();
        if (!val) return;
        const ok = matchesAcceptedText(val, q);
        if (slot) {
          slot.textContent = val;
          slot.classList.add(ok ? 'ok' : 'bad');
        }
        handleAnswer(ok);
      };
      root.querySelector('#qz-blank-submit').onclick = submit;
      inp.onkeydown = (e) => { if (e.key === 'Enter') submit(); };
    } else if (isAffixInput) {
      const inp = root.querySelector('#qz-affix-in');
      const submit = () => {
        const val = (inp.value || '').trim();
        if (!val) return;
        handleAnswer(matchesAcceptedText(val, q));
      };
      root.querySelector('#qz-affix-submit').onclick = submit;
      inp.onkeydown = (e) => { if (e.key === 'Enter') submit(); };
    } else {
      const slot = root.querySelector('#qz-blank-slot');
      root.querySelectorAll('.opt-btn').forEach((btn) => {
        btn.onclick = () => {
          const picked = Number(btn.dataset.i);
          const ok = picked === q.answer;
          if (slot) {
            slot.textContent = q.options[picked];
            slot.classList.add(ok ? 'ok' : 'bad');
          }
          if (!ok) {
            const rightBtn = root.querySelector(`.opt-btn[data-i="${q.answer}"]`);
            rightBtn?.classList.add('correct');
          }
          handleAnswer(ok, btn);
        };
      });
    }
  };

  const finishLevel = async () => {
    AudioEngine.chime('win');
    const acc = totalUnique ? firstPassCorrect / totalUnique : 1;
    const stars = acc >= 0.9 ? 3 : acc >= 0.7 ? 2 : 1;
    const elapsedSec = Math.max(10, Math.round((Date.now() - startAt) / 1000));
    const prev = DB.state.levelProgress[level.id];
    DB.state.levelProgress[level.id] = {
      status: 'completed',
      unlockSource: 'completed',
      stars: Math.max(stars, prev?.stars || 0),
      bestFirstPassAccuracy: Math.max(acc, prev?.bestFirstPassAccuracy || 0),
      attempts: (prev?.attempts || 0) + 1,
      lastPlayedAt: Date.now()
    };
    const nextLv = getActiveLevelForPath(level.path);
    DB.state.lastActivity[level.path] = { levelId: nextLv.id };
    DB.recordStudy({ seconds: elapsedSec, correct: firstPassCorrect, total: totalUnique });
    await DB.save();
    await DB.createBackup(`通关 ${level.id}`);

    root.innerHTML = `
      <div class="modal-sheet">
        <div style="text-align:center;padding:12px 0">
          <div style="font-size:44px">🎉</div>
          <h2 style="margin:6px 0">${level.id} 通关成功！</h2>
          <div style="font-size:28px;color:#f59e0b;letter-spacing:4px">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
          <p class="muted">首次通过正确率 <strong>${Math.round(acc * 100)}%</strong>（星级仅用于回顾，不影响解锁）</p>
        </div>
        <div class="card">
          <div class="between"><span>最高连击</span><strong>🔥 ${maxStreak}</strong></div>
          <div class="between mt8"><span>本次用时</span><strong>${elapsedSec} 秒</strong></div>
          <div class="between mt8"><span>自动入 SRS 错词</span><strong>${wrongLexemes.size} 个</strong></div>
        </div>
        <button id="qz-done" class="btn btn-primary btn-block mt12">返回闯关地图</button>
      </div>`;
    root.querySelector('#qz-done').onclick = () => {
      window.App.closeModal({ layer: 1 });
      onComplete?.();
    };
  };

  renderRuleCard();
}