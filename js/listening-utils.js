// ============================================================
// LISTENING UTILS: 阶段 3 听与说核心纯逻辑工具
// - YouTube URL / ID 解析与 IFrame API 按需加载（不抓取不转存视频）
// - SRT / VTT / 带时间戳文本 / 双语字幕解析
// - 基于编辑距离（Levenshtein DP）的逐词对齐与准确率统计
// - SpeechRecognition 能力检测与 AI 推测性发音点评提示词构建
// - 互动增强：中文听译猜意本地评判 + AI 语义细评提示词构建
// ============================================================

export function extractYouTubeId(input = '') {
  const raw = String(input || '').trim();
  if (!raw) return '';
  if (/^[A-Za-z0-9_-]{11}$/.test(raw)) return raw;
  const patterns = [
    /[?&]v=([A-Za-z0-9_-]{11})/,
    /youtu\.be\/([A-Za-z0-9_-]{11})/,
    /youtube\.com\/embed\/([A-Za-z0-9_-]{11})/,
    /youtube\.com\/shorts\/([A-Za-z0-9_-]{11})/,
    /youtube\.com\/live\/([A-Za-z0-9_-]{11})/
  ];
  for (const re of patterns) {
    const m = raw.match(re);
    if (m && m[1]) return m[1];
  }
  return '';
}

export function parseTimecode(str = '') {
  const clean = String(str || '').trim().replace(',', '.');
  const m = clean.match(/^(?:(\d{1,2}):)?(\d{1,2}):(\d{1,2})(?:\.(\d{1,3}))?$/);
  if (!m) return null;
  const h = m[1] ? Number(m[1]) : 0;
  const min = Number(m[2]);
  const sec = Number(m[3]);
  const ms = m[4] ? Number(m[4].padEnd(3, '0')) / 1000 : 0;
  return h * 3600 + min * 60 + sec + ms;
}

export function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const total = Math.floor(sec);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const mm = String(m).padStart(2, '0');
  const ss = String(s).padStart(2, '0');
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

function stripCueTags(line = '') {
  return String(line)
    .replace(/<[^>]+>/g, '')
    .replace(/\{\\[^}]+\}/g, '')
    .trim();
}

function hasCJK(str = '') {
  return /[\u3400-\u9fff]/.test(str);
}

function splitBilingualLines(lines) {
  const cleaned = lines.map(stripCueTags).filter(Boolean);
  if (!cleaned.length) return { text: '', zh: '' };
  if (cleaned.length === 1) {
    const one = cleaned[0];
    if (one.includes('\t')) {
      const [a, ...rest] = one.split('\t');
      return { text: a.trim(), zh: rest.join(' ').trim() };
    }
    if (one.includes(' | ')) {
      const [a, ...rest] = one.split(' | ');
      return { text: a.trim(), zh: rest.join(' | ').trim() };
    }
    if (one.includes('｜')) {
      const [a, ...rest] = one.split('｜');
      return { text: a.trim(), zh: rest.join('｜').trim() };
    }
    return { text: one, zh: '' };
  }
  const targetParts = [];
  const zhParts = [];
  cleaned.forEach((ln) => {
    if (hasCJK(ln)) zhParts.push(ln);
    else targetParts.push(ln);
  });
  if (!targetParts.length) return { text: cleaned[0], zh: cleaned.slice(1).join(' ') };
  return { text: targetParts.join(' '), zh: zhParts.join(' ') };
}

export function parseSubtitles(rawText = '') {
  const normalized = String(rawText || '').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').trim();
  if (!normalized) return { cues: [], hasTimestamps: false, format: 'empty' };

  // 1. 优先识别 SRT / WebVTT（含 --> 时间轴）
  if (normalized.includes('-->')) {
    const blocks = normalized.split(/\n{2,}/);
    const cues = [];
    for (const block of blocks) {
      const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
      if (!lines.length) continue;
      if (/^(WEBVTT|NOTE|STYLE|REGION)\b/i.test(lines[0])) continue;
      const arrowIdx = lines.findIndex((l) => l.includes('-->'));
      if (arrowIdx < 0) continue;
      const timeParts = lines[arrowIdx].split('-->');
      const start = parseTimecode(timeParts[0].trim().split(/\s+/)[0]);
      const end = parseTimecode((timeParts[1] || '').trim().split(/\s+/)[0]);
      if (start === null) continue;
      const { text, zh } = splitBilingualLines(lines.slice(arrowIdx + 1));
      if (!text && !zh) continue;
      const safeEnd = (end !== null && end > start) ? end : start + Math.max(2.5, Math.min(8, (text.length || 20) * 0.08));
      cues.push({ start, end: safeEnd, text: text || zh, zh: text ? zh : '' });
    }
    if (cues.length) {
      return {
        cues: cues.sort((a, b) => a.start - b.start),
        hasTimestamps: true,
        format: /^WEBVTT\b/i.test(normalized) ? 'vtt' : 'srt'
      };
    }
  }

  // 2. 带时间戳文本：[00:12] / [00:12.5 - 00:16.0] / 00:12 文本
  const tsLineRe = /^[\[(]?((?:\d{1,2}:)?\d{1,2}:\d{1,2}(?:[.,]\d{1,3})?)(?:\s*[-–~]\s*((?:\d{1,2}:)?\d{1,2}:\d{1,2}(?:[.,]\d{1,3})?))?[\])]?\s+(.*)$/;
  const rawLines = normalized.split('\n');
  const tsCues = [];
  let matchedTsCount = 0;

  for (const rawLine of rawLines) {
    const line = rawLine.trim();
    if (!line) continue;
    const m = line.match(tsLineRe);
    if (m) {
      const start = parseTimecode(m[1]);
      const end = m[2] ? parseTimecode(m[2]) : null;
      if (start !== null) {
        matchedTsCount += 1;
        const { text, zh } = splitBilingualLines([m[3]]);
        if (text || zh) {
          tsCues.push({ start, end, text: text || zh, zh: text ? zh : '' });
        }
        continue;
      }
    }
    if (tsCues.length && hasCJK(line) && !tsCues[tsCues.length - 1].zh) {
      tsCues[tsCues.length - 1].zh = stripCueTags(line);
    } else if (tsCues.length && !hasCJK(line)) {
      tsCues[tsCues.length - 1].text = `${tsCues[tsCues.length - 1].text} ${stripCueTags(line)}`.trim();
    }
  }

  if (matchedTsCount > 0 && tsCues.length) {
    tsCues.sort((a, b) => a.start - b.start);
    for (let i = 0; i < tsCues.length; i++) {
      const cur = tsCues[i];
      if (cur.end === null || cur.end <= cur.start) {
        const nextStart = tsCues[i + 1]?.start;
        const est = cur.start + Math.max(2.5, Math.min(8, (cur.text.length || 20) * 0.08));
        cur.end = (nextStart !== undefined && nextStart > cur.start) ? Math.min(nextStart, cur.start + 15) : est;
      }
    }
    return { cues: tsCues, hasTimestamps: true, format: 'timestamped' };
  }

  // 3. 无时间戳文本回退（支持“外文<TAB>中文”、“外文 | 中文”或交替双行）
  const plainCues = [];
  let cursor = 0;
  for (const rawLine of rawLines) {
    const line = rawLine.trim();
    if (!line) continue;
    if (plainCues.length && hasCJK(line) && !plainCues[plainCues.length - 1].zh && !line.includes('\t') && !line.includes(' | ')) {
      plainCues[plainCues.length - 1].zh = stripCueTags(line);
      continue;
    }
    const { text, zh } = splitBilingualLines([line]);
    if (!text && !zh) continue;
    const dur = Math.max(3, Math.min(8, Math.round((text.length || 20) * 0.09)));
    plainCues.push({ start: cursor, end: cursor + dur, text: text || zh, zh: text ? zh : '' });
    cursor += dur;
  }
  return { cues: plainCues, hasTimestamps: false, format: 'plain' };
}

export function normalizeWordToken(word = '') {
  return String(word || '')
    .replace(/[’‘]/g, "'")
    .toLowerCase()
    .replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, '');
}

export function tokenizeWords(text = '') {
  const matches = String(text || '').replace(/[’‘]/g, "'").match(/[A-Za-z0-9]+(?:['-][A-Za-z0-9]+)*/g) || [];
  return matches
    .map((raw) => ({ raw, norm: normalizeWordToken(raw) }))
    .filter((t) => t.norm.length > 0);
}

// 基于动态规划编辑距离（Levenshtein）做逐词对齐
export function alignWords(targetText = '', spokenText = '') {
  const target = tokenizeWords(targetText);
  const spoken = tokenizeWords(spokenText);
  const m = target.length;
  const n = spoken.length;

  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = target[i - 1].norm === spoken[j - 1].norm ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j - 1] + cost,
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1
      );
    }
  }

  const ops = [];
  let i = m;
  let j = n;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && target[i - 1].norm === spoken[j - 1].norm && dp[i][j] === dp[i - 1][j - 1]) {
      ops.push({ type: 'ok', target: target[i - 1].raw, norm: target[i - 1].norm, spoken: spoken[j - 1].raw });
      i -= 1;
      j -= 1;
    } else if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + 1) {
      ops.push({ type: 'sub', target: target[i - 1].raw, norm: target[i - 1].norm, spoken: spoken[j - 1].raw });
      i -= 1;
      j -= 1;
    } else if (i > 0 && dp[i][j] === dp[i - 1][j] + 1) {
      ops.push({ type: 'del', target: target[i - 1].raw, norm: target[i - 1].norm, spoken: '' });
      i -= 1;
    } else {
      ops.push({ type: 'ins', target: '', norm: spoken[j - 1].norm, spoken: spoken[j - 1].raw });
      j -= 1;
    }
  }
  ops.reverse();

  const missing = [];
  const wrongPairs = [];
  const extra = [];
  let matchedCount = 0;
  const errSet = new Map();

  ops.forEach((op) => {
    if (op.type === 'ok') {
      matchedCount += 1;
    } else if (op.type === 'del') {
      missing.push(op.target);
      if (!errSet.has(op.norm)) errSet.set(op.norm, op.target);
    } else if (op.type === 'sub') {
      wrongPairs.push({ expected: op.target, actual: op.spoken });
      if (!errSet.has(op.norm)) errSet.set(op.norm, op.target);
    } else if (op.type === 'ins') {
      extra.push(op.spoken);
    }
  });

  const accuracy = m > 0 ? Math.round((matchedCount / m) * 100) : 0;
  return {
    accuracy,
    matchedCount,
    targetCount: m,
    spokenCount: n,
    ops,
    missing,
    wrongPairs,
    extra,
    errorWords: Array.from(errSet.values())
  };
}

let ytApiPromise = null;

export function loadYouTubeIframeAPI(timeoutMs = 9000) {
  if (window.YT && typeof window.YT.Player === 'function') {
    return Promise.resolve(window.YT);
  }
  if (!navigator.onLine) {
    return Promise.reject(new Error('当前处于离线状态，无法加载 YouTube 播放器（仍可使用本机语音精听与跟读）。'));
  }
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve, reject) => {
    let settled = false;
    const finish = (ok, val) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      if (ok) resolve(val);
      else {
        ytApiPromise = null;
        reject(val);
      }
    };

    const timer = setTimeout(() => {
      finish(false, new Error('YouTube IFrame API 加载超时，请检查网络连接或改用本机语音精听。'));
    }, timeoutMs);

    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      try { prevReady?.(); } catch {}
      if (window.YT && typeof window.YT.Player === 'function') {
        finish(true, window.YT);
      }
    };

    if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      tag.onerror = () => finish(false, new Error('无法加载 YouTube IFrame API，已降级为本机语音朗读。'));
      document.head.appendChild(tag);
    }
  });

  return ytApiPromise;
}

export function isSpeechRecognitionSupported() {
  const Ctor = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  if (!Ctor) {
    return {
      supported: false,
      Ctor: null,
      reason: '当前浏览器不支持 Web SpeechRecognition 语音识别（建议使用 Chrome / Edge），已自动降级为自评打分。'
    };
  }
  if (!window.isSecureContext && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
    return {
      supported: false,
      Ctor: null,
      reason: '当前页面非 HTTPS 安全环境，浏览器禁止调用麦克风，已自动降级为自评打分。'
    };
  }
  return { supported: true, Ctor, reason: '' };
}

export function buildPronunciationReviewPrompt({ targetText, recognizedText, missing = [], wrongPairs = [], lang = 'en' }) {
  const langLabel = lang === 'ms' ? '马来语（Bahasa Melayu）' : '美式英语（General American）';
  const focusHint = lang === 'ms'
    ? '重点关注 e-pepet(/ə/) 与 e-taling(/e/)、词尾喉塞 k(/ʔ/)、ng/ny/c 发音以及词缀完整性。'
    : '重点关注美式元音长短/紧张度（/iː/ vs /ɪ/、/æ/ vs /ɛ/）、咬舌音 /θ, ð/、词尾辅音与连读弱读。';

  return [
    `你是一位耐心、严谨的${langLabel}发音教练，请用简体中文点评下面这次跟读结果。`,
    '重要前提：你只能看到文字，不能听音频，必须严格基于目标文本与语音识别文字之间的差异做推测，并在点评开头和具体分析中明确标明这些发音原因属于“基于文字差异的推测”（也可能是识别引擎误判或环境噪音所致），切勿假装听到了实际录音。',
    '',
    `目标句：${targetText}`,
    `语音识别结果：${recognizedText || '（未识别出有效文字）'}`,
    `漏读词：${missing.length ? missing.join(', ') : '无'}`,
    `错读对照：${wrongPairs.length ? wrongPairs.map((p) => `${p.expected} → 识别为 ${p.actual}`).join('；') : '无'}`,
    '',
    '请简洁输出 3 点：',
    '1. 总体评价（先写明“以下为基于文字差异的推测”）；',
    `2. 针对漏读词/错读词推测可能存在的发音或连读原因（${focusHint}）；`,
    '3. 给出 1-2 条可直接照做的口型或拆词慢读练习建议。'
  ].join('\n');
}

// ============================================================
// 中文听译猜意：离线本地即时评判 + 可选 AI 语义细评
// ============================================================
const ZH_FILLER_RE = /[的了呢吧啊呀哦嗯啦嘛哈地得着]/g;

function normalizeZhForJudge(str = '') {
  return String(str || '')
    .toLowerCase()
    .replace(/您/g, '你')
    .replace(/咱们/g, '我们')
    .replace(/咱/g, '我')
    .replace(/[^\u3400-\u9fffa-z0-9]/g, '');
}

function multisetOverlapScore(arrA, arrB) {
  if (!arrA.length || !arrB.length) return 0;
  const counts = new Map();
  arrB.forEach((x) => counts.set(x, (counts.get(x) || 0) + 1));
  let hits = 0;
  arrA.forEach((x) => {
    const c = counts.get(x) || 0;
    if (c > 0) {
      hits += 1;
      counts.set(x, c - 1);
    }
  });
  const recall = hits / arrA.length;
  const precision = hits / arrB.length;
  if (recall + precision === 0) return 0;
  return (2 * recall * precision) / (recall + precision);
}

function toBigrams(str) {
  const out = [];
  for (let i = 0; i < str.length - 1; i++) out.push(str.slice(i, i + 2));
  return out;
}

export function evaluateChineseTranslation(referenceZh = '', userZh = '') {
  const refRaw = String(referenceZh || '').trim();
  const usrRaw = String(userZh || '').trim();

  if (!usrRaw) {
    return { status: 'empty', score: 0, label: '请先输入你猜测的中文意思', missedChars: [], noReference: !refRaw };
  }
  if (!refRaw) {
    return {
      status: 'no_ref',
      score: null,
      label: '本句未附参考译文，可点击「✨ AI 语义细评」自动判分，或查看原句自评。',
      missedChars: [],
      noReference: true
    };
  }

  const refNorm = normalizeZhForJudge(refRaw);
  const usrNorm = normalizeZhForJudge(usrRaw);
  const refCore = refNorm.replace(ZH_FILLER_RE, '') || refNorm;
  const usrCore = usrNorm.replace(ZH_FILLER_RE, '') || usrNorm;

  if (!refCore) {
    return { status: 'ok', score: 100, label: '已记录你的译文', missedChars: [], noReference: false };
  }

  if (usrNorm === refNorm || usrCore === refCore) {
    return { status: 'ok', score: 100, label: '✅ 非常准确！与参考译文高度一致', missedChars: [], noReference: false };
  }

  const refChars = Array.from(refCore);
  const usrChars = Array.from(usrCore);
  const uniF1 = multisetOverlapScore(refChars, usrChars);
  const biF1 = refCore.length >= 2 && usrCore.length >= 2
    ? multisetOverlapScore(toBigrams(refCore), toBigrams(usrCore))
    : uniF1;

  // 若用户完整包含了核心译文或反之，给予合理保底分
  const containmentBoost = (usrCore.includes(refCore) || refCore.includes(usrCore)) ? 0.85 : 0;
  const combined = Math.max(uniF1 * 0.62 + biF1 * 0.38, containmentBoost);
  const score = Math.max(0, Math.min(100, Math.round(combined * 100)));

  const usrSet = new Set(usrChars);
  const missedChars = Array.from(new Set(refChars.filter((ch) => !usrSet.has(ch)))).slice(0, 6);

  let status = 'low';
  let label = '❌ 与参考译文偏差较大（如为自由意译，可点下方 AI 语义细评）';
  if (score >= 70) {
    status = 'ok';
    label = '✅ 理解基本准确！';
  } else if (score >= 42) {
    status = 'partial';
    label = '🟡 抓住了部分意思，对照参考译文核对一下细节';
  }

  return { status, score, label, missedChars, noReference: false };
}

export function buildTranslationJudgePrompt({ sourceText = '', referenceZh = '', userZh = '', lang = 'en' }) {
  const langLabel = lang === 'ms' ? '马来语（Bahasa Melayu）' : '美式英语（General American）';
  return [
    `你是一位耐心的${langLabel}听力教练，请评判学习者对下面原句的中文听译是否正确。`,
    '评判原则：重语义而非逐字死译，只要意思准确自然就给高分（80-100）。',
    `原句：${sourceText}`,
    referenceZh ? `参考译文：${referenceZh}` : '参考译文：（字幕未提供，请自行给出最自然的简体中文译文）',
    `学习者的中文猜测：${userZh}`,
    '',
    '请严格只输出纯 JSON（不要多余解释）：',
    '{',
    '  "score": 85,',
    '  "verdict": "准确 / 基本正确 / 部分偏差 / 理解有误",',
    '  "feedback": "1-2 句简体中文点评：先肯定答对的部分，再指出漏译或误解的关键词",',
    '  "referenceZh": "最贴合语境的自然简体中文译文",',
    '  "keyWords": ["原句中值得记住的 1-3 个核心单词或短语"]',
    '}'
  ].join('\n');
}