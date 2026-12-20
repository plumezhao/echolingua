// ============================================================
// MIGRATION: v3 (echolingua_v3_state) → v4.0 → v4.1 无损迁移与自检
// ============================================================
import { DB, getApiKey, setApiKey } from './storage.js';
import { LEGACY_LEVEL_MAP, LEVEL_MAP } from '../data/curriculum-meta.js';
import { createCard } from './fsrs.js';

export const V3_KEY = 'echolingua_v3_state';

function mapStageToStability(stage = 0) {
  const table = [0.4, 1.2, 2.5, 5, 10, 20, 35];
  return table[Math.min(table.length - 1, Math.max(0, stage))];
}

export function applyMigrationToState(targetState, v3Raw) {
  const report = { fromVersion: targetState.schemaVersion || '4.0', v3Found: false, migratedCards: 0, migratedCustomLexemes: 0, mappedLevels: [], apiKeyPreserved: !!getApiKey() };

  if (v3Raw && !targetState._v3Migrated) {
    report.v3Found = true;
    const oldSrs = v3Raw.srs || v3Raw.cards || {};
    Object.entries(oldSrs).forEach(([id, c]) => {
      if (!targetState.cards[id]) {
        const card = createCard(id);
        const stg = c.stage ?? c.reps ?? 0;
        card.stability = c.stability || mapStageToStability(stg);
        card.difficulty = c.difficulty || 5;
        card.reps = c.reps || stg;
        card.lapses = c.lapses || 0;
        card.due = c.due || c.nextDue || Date.now();
        card.state = c.mastered || stg >= 6 ? 'mastered' : (stg > 0 ? 'review' : 'new');
        targetState.cards[id] = card;
        report.migratedCards += 1;
      }
    });

    const oldCustom = v3Raw.customWords || v3Raw.customLexemes || [];
    const existingKeys = new Set(targetState.customLexemes.map((x) => `${x.lang}:${x.lemma.toLowerCase()}`));
    oldCustom.forEach((w) => {
      const lang = w.lang || 'en';
      const lemma = (w.lemma || w.word || '').trim();
      if (!lemma) return;
      const k = `${lang}:${lemma.toLowerCase()}`;
      if (!existingKeys.has(k)) {
        targetState.customLexemes.push({
          id: w.id || `${lang}_imp_${lemma.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`,
          lang, lemma, ipa: w.ipa || '', syllables: w.syllables || lemma,
          pos: w.pos || '', glosses: w.glosses || [w.zh || w.meaning || '自定义词'],
          examples: w.examples || (w.example ? [{ text: w.example, translation: w.exampleZh || '' }] : []),
          source: 'import', needsReview: lang === 'ms'
        });
        existingKeys.add(k);
        report.migratedCustomLexemes += 1;
      }
    });

    const oldLevels = v3Raw.levels || v3Raw.levelProgress || {};
    Object.entries(oldLevels).forEach(([oldId, rec]) => {
      const isDone = rec === true || rec?.status === 'completed' || rec?.passed;
      if (!isDone) return;
      if (!targetState.legacyCompletedIds.includes(oldId)) targetState.legacyCompletedIds.push(oldId);
      const newId = LEGACY_LEVEL_MAP[oldId];
      if (newId && LEVEL_MAP[newId]) {
        targetState.levelProgress[newId] = {
          status: 'completed', unlockSource: 'migrated',
          stars: rec?.stars || 3, bestFirstPassAccuracy: rec?.bestFirstPassAccuracy || 0.9,
          attempts: rec?.attempts || 1, lastPlayedAt: rec?.lastPlayedAt || Date.now()
        };
        report.mappedLevels.push(`${oldId} → ${newId}`);
      }
    });

    if (v3Raw.apiKey && !getApiKey()) { setApiKey(v3Raw.apiKey); report.apiKeyPreserved = true; }
    targetState._v3Migrated = true;
  }

  Object.keys(targetState.levelProgress).forEach((lid) => {
    if (LEGACY_LEVEL_MAP[lid]) {
      const rec = targetState.levelProgress[lid];
      const newId = LEGACY_LEVEL_MAP[lid];
      if (rec?.status === 'completed' && !targetState.levelProgress[newId]) {
        targetState.levelProgress[newId] = { ...rec, unlockSource: 'migrated' };
        report.mappedLevels.push(`${lid} → ${newId}`);
      }
      if (!targetState.legacyCompletedIds.includes(lid)) targetState.legacyCompletedIds.push(lid);
      delete targetState.levelProgress[lid];
    }
  });

  if (!targetState.settings.speechRate) targetState.settings.speechRate = 0.9;
  targetState.schemaVersion = '4.1';
  return report;
}

export async function runMigrations() {
  let v3Raw = null;
  try { const str = localStorage.getItem(V3_KEY); if (str) v3Raw = JSON.parse(str); } catch {}
  if (DB.state.schemaVersion === '4.1' && (!v3Raw || DB.state._v3Migrated)) return null;
  await DB.createBackup('pre_migration_4_1');
  const report = applyMigrationToState(DB.state, v3Raw);
  await DB.save();
  return report;
}

export function runMigrationSelfTest() {
  const mockV3 = {
    srs: { en_important: { stage: 3, reps: 4, due: Date.now() + 86400000 }, bm_membeli: { stage: 2, reps: 2, due: Date.now() } },
    customWords: [{ lang: 'en', word: 'logistics', zh: '物流', ipa: '/ləˈdʒɪstɪks/' }],
    levels: {
      en_u1_1: { status: 'completed', stars: 3 }, en_u1_3: { status: 'completed', stars: 2 },
      en_u2_2: { status: 'completed', stars: 3 }, en_u2_3: { status: 'completed', stars: 3 },
      bm_u1_1: { status: 'completed', stars: 3 }, bm_u2_2: { status: 'completed', stars: 2 }
    }
  };
  const sandbox = JSON.parse(JSON.stringify(DB.state));
  sandbox._v3Migrated = false;
  const beforeCards = Object.keys(sandbox.cards).length;
  const beforeCustom = sandbox.customLexemes.length;
  const keyBefore = getApiKey();
  const report = applyMigrationToState(sandbox, mockV3);
  const checks = [
    { name: 'SRS 卡片无丢失', pass: Object.keys(sandbox.cards).length >= beforeCards && !!sandbox.cards.en_important && !!sandbox.cards.bm_membeli },
    { name: '自定义词单迁移', pass: sandbox.customLexemes.length >= beforeCustom && sandbox.customLexemes.some((x) => x.lemma === 'logistics') },
    { name: 'v2.1 修订旧关精确映射', pass: sandbox.levelProgress['EN-A2-07']?.status === 'completed' && sandbox.levelProgress['EN-A1-06']?.status === 'completed' && sandbox.levelProgress['EN-A4-08']?.status === 'completed' && sandbox.levelProgress['EN-B3-05']?.status === 'completed' && sandbox.levelProgress['BM-A1-04']?.status === 'completed' && sandbox.levelProgress['BM-B1-06']?.status === 'completed' },
    { name: 'API Key 独立槽未受影响', pass: getApiKey() === keyBefore },
    { name: 'Schema 升级至 4.1', pass: sandbox.schemaVersion === '4.1' }
  ];
  return { allPassed: checks.every((c) => c.pass), checks, mappedLevels: report.mappedLevels };
}