// ============================================================
// SRS: 内联 FSRS-5 算法 + 15 天速记预设 + 到期预测
// ============================================================

export const FSRS_W = [
  0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046,
  1.54575, 0.1192, 1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315,
  2.9898, 0.51655, 0.6621
];
const FACTOR = 19 / 81;
const DECAY = -0.5;
const DAY_MS = 86400000;

export function createCard(lexemeId) {
  return {
    lexemeId, state: 'new', stability: 0, difficulty: 5,
    due: Date.now(), lastReview: null, reps: 0, lapses: 0, sameDayPasses: 0, history: []
  };
}

export function forgettingCurve(elapsedDays, stability) {
  if (!stability || stability <= 0) return 0;
  return Math.pow(1 + FACTOR * (elapsedDays / stability), DECAY);
}

function nextInterval(stability, retention = 0.9, preset = 'standard') {
  const raw = (stability / FACTOR) * (Math.pow(retention, 1 / DECAY) - 1);
  return Math.max(1, Math.round(preset === 'fast15' ? raw * 0.55 : raw));
}

function initDifficulty(rating) {
  return Math.min(10, Math.max(1, FSRS_W[4] - Math.exp(FSRS_W[5] * (rating - 1)) + 1));
}

function computeNext(card, rating, rTarget, preset, now) {
  let { stability, difficulty, state, reps, lapses } = card;
  const elapsed = card.lastReview ? Math.max(0, (now - card.lastReview) / DAY_MS) : 0;

  if (state === 'new' || stability <= 0) {
    stability = FSRS_W[rating - 1];
    difficulty = initDifficulty(rating);
  } else {
    const r = forgettingCurve(elapsed, stability);
    const dNext = difficulty - FSRS_W[6] * (rating - 3);
    difficulty = Math.min(10, Math.max(1, FSRS_W[7] * initDifficulty(4) + (1 - FSRS_W[7]) * dNext));
    if (rating === 1) {
      lapses += 1;
      stability = Math.max(0.4, FSRS_W[11] * Math.pow(difficulty, -FSRS_W[12]) * (Math.pow(stability + 1, FSRS_W[13]) - 1) * Math.exp(FSRS_W[14] * (1 - r)));
    } else {
      const hardPenalty = rating === 2 ? FSRS_W[15] : 1;
      const easyBonus = rating === 4 ? FSRS_W[16] : 1;
      stability = stability * (1 + Math.exp(FSRS_W[8]) * (11 - difficulty) * Math.pow(stability, -FSRS_W[9]) * (Math.exp((1 - r) * FSRS_W[10]) - 1) * hardPenalty * easyBonus);
    }
  }

  const intervalDays = rating === 1 ? 1 : nextInterval(stability, rTarget, preset);
  const nextState = rating === 1 ? 'relearning' : (intervalDays >= (preset === 'fast15' ? 15 : 30) ? 'mastered' : 'review');
  return { stability: +stability.toFixed(2), difficulty: +difficulty.toFixed(2), intervalDays, state: nextState, reps: reps + 1, lapses };
}

export function previewIntervals(card, settings = {}) {
  const out = {};
  [1, 2, 3, 4].forEach((r) => { out[r] = computeNext(card, r, settings.targetRetention || 0.9, settings.srsPreset || 'standard', Date.now()).intervalDays; });
  return out;
}

export function reviewCard(card, rating, settings = {}) {
  const now = Date.now();
  const res = computeNext(card, rating, settings.targetRetention || 0.9, settings.srsPreset || 'standard', now);
  return {
    intervalDays: res.intervalDays,
    card: {
      ...card, stability: res.stability, difficulty: res.difficulty, state: res.state,
      reps: res.reps, lapses: res.lapses, lastReview: now, due: now + res.intervalDays * DAY_MS,
      history: [...(card.history || []).slice(-29), { at: now, rating, interval: res.intervalDays }]
    }
  };
}

export function forecastDue(cardsObj, days = 7) {
  const now = Date.now();
  const buckets = Array.from({ length: days }, (_, i) => ({ day: i + 1, count: 0 }));
  Object.values(cardsObj).forEach((c) => {
    if (c.state === 'mastered') return;
    const diff = Math.ceil((c.due - now) / DAY_MS);
    if (diff <= days) buckets[Math.max(0, Math.min(days - 1, diff <= 0 ? 0 : diff - 1))].count += 1;
  });
  return buckets;
}