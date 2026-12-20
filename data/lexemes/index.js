// ============================================================
// LEXEMES INDEX: 汇总 data/lexemes/ 下的多批次词库源
// 后续每批词库在此 import 后追加到 LEXEME_SOURCES 数组
// 支持直接放词条数组（如 EN_A1_LEXEMES）或单个词条对象，model.js 会扁平合并并按 id 先到先得去重
// ============================================================
import { EN_A1_LEXEMES } from './en-a1.js';
import { EN_A2_LEXEMES } from './en-a2.js';
import { EN_B1_LEXEMES } from './en-b1.js';
import { EN_B2_LEXEMES } from './en-b2.js';
import { BM_A1_LEXEMES } from './bm-a1.js';
import { BM_A2_LEXEMES } from './bm-a2.js';
import { BM_B1_LEXEMES } from './bm-b1.js';

export const LEXEME_SOURCES = [
  EN_A1_LEXEMES,
  EN_A2_LEXEMES,
  EN_B1_LEXEMES,
  EN_B2_LEXEMES,
  BM_A1_LEXEMES,
  BM_A2_LEXEMES,
  BM_B1_LEXEMES
];