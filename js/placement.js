// ============================================================
// PLACEMENT: 首次定级测验（英/马各 15 题：A阶段5 + B阶段5 + C阶段5）
// 规则：跳过阶段 A 需 ≥4/5；跳过阶段 B 需 5/5 且弹窗二次确认；可跳过、可重测
// ============================================================
import { ALL_LEVELS } from '../data/curriculum-meta.js';
import { AudioEngine } from './audio.js';
import { DB } from './storage.js';

export const PLACEMENT_BANK = {
  en: [
    // Q1-5 Stage A (美式音标)
    { stage:'A', tag:'/iː/ vs /ɪ/', audio:'sheep', lexemeId:'en_sheep', prompt:'听美音，选出你听到的单词：', options:['sheep','ship'], answer:0 },
    { stage:'A', tag:'/æ/ vs /ɛ/', audio:'bed', lexemeId:'en_bed', prompt:'听美音，选出含短元音 /ɛ/ 的词：', options:['bad','bed'], answer:1 },
    { stage:'A', tag:'/θ/ vs /ð/', audio:'breathe', lexemeId:'en_breathe', prompt:'听美音，选出你听到的单词：', options:['breath','breathe'], answer:1 },
    { stage:'A', tag:'/l/ vs /r/', audio:'right', lexemeId:'en_right', prompt:'听美音，选出你听到的单词：', options:['light','right'], answer:1 },
    { stage:'A', tag:'/ɑː/ vs /ʌ/', audio:'hot', lexemeId:'en_hot', prompt:'听美音 /ɑː/ vs /ʌ/，选出听到的词：', options:['hot','hut'], answer:0 },
    // Q6-10 Stage B (自然拼读)
    { stage:'B', tag:'魔法 e (u_e)', prompt:'标准美音中，tune 的元音与下列哪个词一致？', options:['rule','cute','cup','look'], answer:0 },
    { stage:'B', tag:'CVC vs 魔法 e', prompt:'哪组单词里的字母 a 读双元音 /eɪ/？', options:['make / pain','cap / bad','hot / cop','bath / fan'], answer:0 },
    { stage:'B', tag:'r 控制元音', prompt:'bird 与 work 的核心重读卷舌元音是？', options:['/ɝ/','/ɑː/','/ɪ/','/oʊ/'], answer:0 },
    { stage:'B', tag:'静音字母', prompt:'单词 know 的正确美式音标是？', options:['/noʊ/','/knoʊ/','/naʊ/','/knɑː/'], answer:0 },
    { stage:'B', tag:'词性重音', prompt:'present 作动词“展示”时重音在第几音节？', options:['第 2 音节 pre·SENT','第 1 音节 PRE·sent'], answer:0 },
    // Q11-15 Stage C (词汇与词根)
    { stage:'C', tag:'词根 port', prompt:'词根 port 的核心含义是？', options:['搬运 / 承载','观看','说话','建造'], answer:0 },
    { stage:'C', tag:'CEFR A2', prompt:'Mind the ___ when boarding the train.', options:['gap','cap','cup','hut'], answer:0 },
    { stage:'C', tag:'CEFR B1', prompt:'She has a clear ___ for the product.', options:['vision','vest','van','voice'], answer:0 },
    { stage:'C', tag:'CEFR B1', prompt:'Export your backup ___ to avoid data loss.', options:['regularly','regular','regulate','regulation'], answer:0 },
    { stage:'C', tag:'CEFR B2', prompt:'He will ___ the quarterly report tomorrow.', options:['present','presence','presently','pleasant'], answer:0 }
  ],
  ms: [
    // Q1-5 Stage A (马来语发音)
    { stage:'A', tag:'e-pepet vs e-taling', audio:'besar', lexemeId:'bm_besar', prompt:'besar 中的字母 e 读作？', options:['弱音 e-pepet /ə/','清晰音 e-taling /e/'], answer:0 },
    { stage:'A', tag:'特殊辅音 c', audio:'cari', lexemeId:'bm_cari', prompt:'cari 中的字母 c 发音接近？', options:['/tʃ/（似英语 ch）','/k/','/s/'], answer:0 },
    { stage:'A', tag:'鼻音 ny', audio:'banyak', lexemeId:'bm_banyak', prompt:'听读音，选出你听到的马来语词：', options:['banyak','besar','beli','belajar'], answer:0 },
    { stage:'A', tag:'外来组合 sy', audio:'syarikat', lexemeId:'bm_syarikat', prompt:'syarikat 中 sy 的发音接近？', options:['/ʃ/（似英语 sh）','/s/','/tʃ/'], answer:0 },
    { stage:'A', tag:'e-taling', audio:'meja', lexemeId:'bm_meja', prompt:'meja 中的 e 读作？', options:['清晰 e-taling /e/','弱音 /ə/'], answer:0 },
    // Q6-10 Stage B (词缀引擎)
    { stage:'B', tag:'meN- 同化', prompt:'beli 加主动前缀 meN- 变成？', options:['membeli','menbeli','mebeli','mengbeli'], answer:0 },
    { stage:'B', tag:'ber- 特例', prompt:'belajar 的词根（Kata Dasar）是？', options:['ajar','lajar','jar','bela'], answer:0 },
    { stage:'B', tag:'后缀 -an', prompt:'makanan 由 makan 加后缀什么构成？', options:['-an','-kan','-i','pe-'], answer:0 },
    { stage:'B', tag:'peN- 前缀', prompt:'pelajar 的意思是？', options:['学生','老师','课程','教室'], answer:0 },
    { stage:'B', tag:'环缀 pe-...-an', prompt:'pelajaran 属于哪种词缀？', options:['环缀 pe-...-an','仅前缀 pe-','仅后缀 -an'], answer:0 },
    // Q11-15 Stage C (借词与句型)
    { stage:'C', tag:'英语借词', prompt:'teknologi 对应的中文是？', options:['科技','技术员','大学','公司'], answer:0 },
    { stage:'C', tag:'名词修饰语序', prompt:'“热咖啡”在马来语中的正确语序是？', options:['kopi panas','panas kopi'], answer:0 },
    { stage:'C', tag:'点餐高频', prompt:'点拉茶时想要“少糖”应说？', options:['kurang manis','tambah manis','makan sini'], answer:0 },
    { stage:'C', tag:'日常礼貌', prompt:'“能帮忙送到大堂吗？”开头礼貌词是？', options:['Boleh tolong','Tidak mahu','Sudah makan'], answer:0 },
    { stage:'C', tag:'否定词辨析', prompt:'否定名词（“这不是我的书”）应用？', options:['bukan','tidak'], answer:0 }
  ]
};

export function scorePlacement(lang, answers) {
  const bank = PLACEMENT_BANK[lang];
  const score = { A: 0, B: 0, C: 0 };
  const wrongTags = [];
  bank.forEach((q, i) => {
    if (answers[i] === q.answer) score[q.stage] += 1;
    else wrongTags.push(q.tag);
  });
  return { score, wrongTags };
}

export function evaluatePlacement(lang, answers, { confirmSkipB = false } = {}) {
  const { score, wrongTags } = scorePlacement(lang, answers);
  wrongTags.forEach((tag) => {
    const wk = DB.state.weakPoints[tag] || { wrong: 0, total: 0, lang, label: tag };
    wk.wrong += 1;
    wk.total += 1;
    DB.state.weakPoints[tag] = wk;
  });

  const stageIds = lang === 'en' ? ['en-ipa', 'en-phonics', 'en-vocab'] : ['ms-pron', 'ms-affix', 'ms-vocab'];
  let targetLevelId = ALL_LEVELS.find((l) => l.path === lang).id;
  const skippedStages = [];

  // 跳过阶段 A 要求 >=4/5；跳过阶段 B 要求 5/5 且用户二次确认
  if (score.A >= 4) {
    skippedStages.push(stageIds[0]);
    ALL_LEVELS.filter((l) => l.stageId === stageIds[0]).forEach((l) => {
      if (!DB.state.levelProgress[l.id]) {
        DB.state.levelProgress[l.id] = { status: 'completed', unlockSource: 'placement', stars: 0, bestFirstPassAccuracy: 0, attempts: 0, lastPlayedAt: Date.now() };
      }
    });
    targetLevelId = ALL_LEVELS.find((l) => l.stageId === stageIds[1]).id;

    if (score.B === 5 && confirmSkipB) {
      skippedStages.push(stageIds[1]);
      ALL_LEVELS.filter((l) => l.stageId === stageIds[1]).forEach((l) => {
        if (!DB.state.levelProgress[l.id]) {
          DB.state.levelProgress[l.id] = { status: 'completed', unlockSource: 'placement', stars: 0, bestFirstPassAccuracy: 0, attempts: 0, lastPlayedAt: Date.now() };
        }
      });
      targetLevelId = ALL_LEVELS.find((l) => l.stageId === stageIds[2]).id;
    }
  }

  DB.state.placementDone[lang] = true;
  DB.state.lastActivity[lang] = { levelId: targetLevelId };
  return { score, skippedStages, targetLevelId };
}

export function openPlacementModal(lang, onDone) {
  const root = window.App.openModal({ onClose: () => AudioEngine.stop() });
  const bank = PLACEMENT_BANK[lang];
  let idx = 0;
  const answers = [];

  const showResult = async (confirmSkipB) => {
    const res = evaluatePlacement(lang, answers, { confirmSkipB });
    await DB.save();
    AudioEngine.chime('win');
    root.innerHTML = `
      <div class="modal-sheet">
        <h3>🎉 定级测验完成</h3>
        <p>阶段 A：<strong>${res.score.A}/5</strong> · 阶段 B：<strong>${res.score.B}/5</strong> · 阶段 C：<strong>${res.score.C}/5</strong></p>
        <p class="muted">${res.skippedStages.length
          ? `已将确认跳过的阶段标记为「定级跳过（可随时补刷）」，推荐从 <strong>${res.targetLevelId}</strong> 起步。${res.score.A >= 4 && res.score.B < 5 ? '（阶段 B 需满分 5/5 才允许跳过）' : ''}`
          : `阶段 A 尚有薄弱项（需 ≥4/5 才跳过），为保证音标/发音地基完整，推荐从 <strong>${res.targetLevelId}</strong> 开始，错题已同步至薄弱点。`}</p>
        <button id="pl-finish" class="btn btn-primary btn-block mt12">定位到推荐关卡</button>
      </div>`;
    root.querySelector('#pl-finish').onclick = () => {
      window.App.closeModal();
      onDone?.(res.targetLevelId);
    };
  };

  const showConfirmSkipB = (score) => {
    const stageBName = lang === 'en' ? 'B. 自然拼读' : 'B. 词缀引擎';
    root.innerHTML = `
      <div class="modal-sheet">
        <h3>🏆 阶段 B 满分达标（5/5）</h3>
        <p>你的成绩：阶段 A <strong>${score.A}/5</strong>、阶段 B <strong>${score.B}/5</strong>、阶段 C <strong>${score.C}/5</strong>。</p>
        <p class="muted">是否确认跳过「${stageBName}」全部关卡，直接进入阶段 C？如果希望系统巩固拼读/词缀规则，也可以选择暂不跳过（已跳过关卡随时可补刷）。</p>
        <button id="pl-confirm-skip-b" class="btn btn-primary btn-block mt12">确认跳过阶段 B，直达阶段 C</button>
        <button id="pl-keep-b" class="btn btn-block mt8">暂不跳过，从阶段 B 起步</button>
      </div>`;
    root.querySelector('#pl-confirm-skip-b').onclick = () => showResult(true);
    root.querySelector('#pl-keep-b').onclick = () => showResult(false);
  };

  const render = () => {
    const q = bank[idx];
    const pct = Math.round((idx / bank.length) * 100);
    root.innerHTML = `
      <div class="modal-sheet modal-full">
        <div class="between">
          <strong>🎯 ${lang === 'en' ? '英语' : '马来语'}定级测验 (${idx + 1}/${bank.length})</strong>
          <button id="pl-skip" class="btn btn-sm">跳过定级</button>
        </div>
        <div class="row mt8"><div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div></div>
        <div class="card mt12">
          <div class="tag">阶段 ${q.stage} · ${q.tag}</div>
          <h3 style="margin:10px 0">${q.prompt}</h3>
          ${q.audio ? `<button id="pl-play" class="btn btn-audio mt8">🔊 听目标词</button>` : ''}
        </div>
        <div class="mt8">
          ${q.options.map((o, i) => `<button class="opt-btn" data-idx="${i}">${o}</button>`).join('')}
        </div>
        <p class="muted mt12">前置保全规则：阶段 A ≥4/5 可跳过；阶段 B 需满分 5/5 且二次确认才跳过；跳过关卡随时可补刷。</p>
      </div>`;

    const playNow = () => q.audio && AudioEngine.play({ lexemeId: q.lexemeId, text: q.audio, lang, settings: DB.state.settings });
    if (q.audio) {
      root.querySelector('#pl-play').onclick = playNow;
      playNow();
    }
    root.querySelector('#pl-skip').onclick = async () => {
      DB.state.placementDone[lang] = true;
      await DB.save();
      window.App.closeModal();
      onDone?.();
    };
    root.querySelectorAll('.opt-btn').forEach((btn) => {
      btn.onclick = () => {
        answers[idx] = Number(btn.dataset.idx);
        idx += 1;
        if (idx < bank.length) {
          render();
        } else {
          const { score } = scorePlacement(lang, answers);
          if (score.A >= 4 && score.B === 5) showConfirmSkipB(score);
          else showResult(false);
        }
      };
    });
  };
  render();
}