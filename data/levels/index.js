// ============================================================
// LEVELS INDEX: 关卡题库按需加载映射表（按 unitId 映射动态 import）
// 每个模块需导出 LEVEL_QUESTIONS 对象：{ [levelId]: Question[] }
// ============================================================

export const LEVEL_LOADERS = {
  'EN-A1': () => import('./en-ipa-u1.js'),
  'EN-A2': () => import('./en-ipa-u2.js'),
  'EN-A3': () => import('./en-ipa-u3.js'),
  'EN-A4': () => import('./en-ipa-u4.js'),
  'EN-A5': () => import('./en-ipa-u5.js'),
  'EN-A6': () => import('./en-ipa-u6.js'),
  'EN-B1': () => import('./en-phonics-u1.js'),
  'EN-B2': () => import('./en-phonics-u2.js'),
  'EN-B3': () => import('./en-phonics-u3.js'),
  'EN-B4': () => import('./en-phonics-u4.js'),
  'EN-B5': () => import('./en-phonics-u5.js'),
  'EN-C1': () => import('./en-vocab-u1.js'),
  'EN-C2': () => import('./en-vocab-u2.js'),
  'EN-C3': () => import('./en-vocab-u3.js'),
  'EN-C4': () => import('./en-vocab-u4.js'),
  'BM-A1': () => import('./bm-pron-u1.js'),
  'BM-A2': () => import('./bm-pron-u2.js'),
  'BM-B1': () => import('./bm-affix-u1.js'),
  'BM-B2': () => import('./bm-affix-u2.js'),
  'BM-B3': () => import('./bm-affix-u3.js'),
  'BM-B4': () => import('./bm-affix-u4.js'),
  'BM-C1': () => import('./bm-vocab-u1.js'),
  'BM-C2': () => import('./bm-vocab-u2.js'),
  'BM-C3': () => import('./bm-vocab-u3.js')
};