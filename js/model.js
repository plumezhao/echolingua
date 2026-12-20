// ============================================================
// MODEL: 统一词条模型（全站通过 lexemeId 引用，禁止重复副本）
// 支持合并 seed-core 与 data/lexemes/index.js 全部词条（按 id 先到先得去重）
// 阶段 6 增强：支持 reviewedLexemes 确认状态、deletedLexemeIds 软删除与 lemma+lang 去重
// ============================================================
import { SEED_LEXEMES } from '../data/lexemes/seed-core.js';
import { LEXEME_SOURCES } from '../data/lexemes/index.js';
import { DB } from './storage.js';

export const SCHEMA_VERSION = '4.1';
let registry = new Map();
let builtinIdSet = new Set();

export function rebuildLexemeRegistry(customLexemes = []) {
  registry = new Map();
  builtinIdSet = new Set();

  const deletedSet = new Set(Array.isArray(DB.state?.deletedLexemeIds) ? DB.state.deletedLexemeIds : []);
  const reviewedMap = DB.state?.reviewedLexemes || {};

  const extraBuiltin = Array.isArray(LEXEME_SOURCES) ? LEXEME_SOURCES.flat() : [];
  [...SEED_LEXEMES, ...extraBuiltin].forEach((raw) => {
    if (!raw) return;
    const norm = normalizeLexeme(raw);
    builtinIdSet.add(norm.id);
    if (deletedSet.has(norm.id)) return;
    if (reviewedMap[norm.id]) {
      norm.needsReview = false;
      norm.tags = (norm.tags || []).filter((t) => t !== '待核对');
    }
    if (!registry.has(norm.id)) {
      registry.set(norm.id, norm);
    }
  });

  (customLexemes || []).forEach((lx) => {
    if (!lx) return;
    const norm = normalizeLexeme(lx);
    if (deletedSet.has(norm.id)) return;
    if (reviewedMap[norm.id]) {
      norm.needsReview = false;
      norm.tags = (norm.tags || []).filter((t) => t !== '待核对');
    }
    registry.set(norm.id, norm);
  });
}

export function isBuiltinLexemeId(id) {
  return builtinIdSet.has(id);
}

export function normalizeLexeme(raw) {
  const lang = raw.lang || 'en';
  const lemma = String(raw.lemma || '').trim();
  const baseId = raw.id || `${lang === 'ms' ? 'bm' : lang}_${(lemma || 'word').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '')}`;
  return {
    id: baseId,
    lang,
    lemma,
    ipa: raw.ipa || '',
    syllables: raw.syllables || lemma || '',
    pos: raw.pos || '',
    glosses: Array.isArray(raw.glosses) && raw.glosses.length ? raw.glosses : [raw.gloss || '暂无释义'],
    morphology: raw.morphology || null,
    family: Array.isArray(raw.family) ? raw.family : [],
    examples: Array.isArray(raw.examples) ? raw.examples : [],
    audioKey: raw.audioKey || baseId,
    cefr: raw.cefr || 'A1',
    tags: Array.isArray(raw.tags) ? raw.tags : [],
    source: raw.source || 'builtin',
    needsReview: !!raw.needsReview
  };
}

function mergeCustomExamples(lex) {
  if (!lex) return null;
  const extra = DB.state?.customExamples?.[lex.id];
  if (!Array.isArray(extra) || !extra.length) return lex;
  const seen = new Set((lex.examples || []).map((e) => (e.text || '').trim().toLowerCase()));
  const merged = [...(lex.examples || [])];
  extra.forEach((e) => {
    if (!e || !e.text) return;
    const key = e.text.trim().toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      merged.push(e);
    }
  });
  return { ...lex, examples: merged };
}

export function getLexeme(id) { return mergeCustomExamples(registry.get(id) || null); }
export function getAllLexemes() { return Array.from(registry.values(), (lex) => mergeCustomExamples(lex)); }
export function getLexemesByLang(lang) { return getAllLexemes().filter((l) => l.lang === lang); }

export function findLexemeByText(text, lang) {
  const clean = (text || '').toLowerCase().replace(/[^a-z'-]/g, '');
  if (!clean) return null;
  return getAllLexemes().find((l) => l.lang === lang && l.lemma.toLowerCase() === clean) || null;
}

export function hasLexemeDuplicate(lemma, lang) {
  const clean = String(lemma || '').trim().toLowerCase();
  if (!clean) return false;
  return getAllLexemes().some((l) => l.lang === lang && l.lemma.trim().toLowerCase() === clean);
}

export function getMatchedGloss(lex, exampleIndex = 0) {
  if (!lex) return '';
  const ex = lex.examples?.[exampleIndex];
  let g = (ex && ex.gloss) ? ex.gloss : (lex.glosses?.[0] || '');
  if (lex.lang === 'ms' && lex.morphology?.root && !g.includes('词根')) {
    const rootWord = lex.morphology.root.split('(')[0];
    g = `${g}（词根 ${rootWord}）`;
  }
  return g;
}

export function getDictLinks(lex) {
  if (!lex) return [];
  const q = encodeURIComponent(lex.lemma);
  if (lex.lang === 'en') {
    return [
      { name: 'Cambridge 词典', url: `https://dictionary.cambridge.org/us/dictionary/english-chinese-simplified/${q}` },
      { name: 'Merriam-Webster', url: `https://www.merriam-webster.com/dictionary/${q}` }
    ];
  }
  return [{ name: 'Kamus Dewan (PRPM)', url: `https://prpm.dbp.gov.my/cari1?keyword=${q}` }];
}