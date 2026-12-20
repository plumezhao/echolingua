// ============================================================
// UI: 原生 SVG 统计页（阶段 5 增强版，在现有图表基础上增量升级）
// - 保留：7/30天学习时长柱图、FSRS 状态分布、7/30天到期预测、FSRS-5 幂律留存曲线
// - 增强：听说读写用时占比环形图、四维能力雷达图、升级版正确率趋势图
// ============================================================
import { DB } from '../storage.js';
import { forecastDue, forgettingCurve } from '../fsrs.js';
import { ALL_LEVELS } from '../../data/curriculum-meta.js';

let rangeDays = 7;
let forecastDays = 7;

const SKILL_META = [
  { key: 'listen', label: '听', full: '👂 听力', color: '#4f46e5' },
  { key: 'speak', label: '说', full: '🎙️ 口语', color: '#0ea5e9' },
  { key: 'read', label: '读', full: '📖 阅读', color: '#16a34a' },
  { key: 'write', label: '写', full: '✍️ 写作', color: '#f59e0b' }
];

function computeStageCompletionRatio(lang, stageId) {
  const list = ALL_LEVELS.filter((l) => l.path === lang && l.stageId === stageId);
  if (!list.length) return 0;
  const done = list.filter((l) => DB.state.levelProgress[l.id]?.status === 'completed').length;
  return done / list.length;
}

function buildSkillDonutSvg(skillSecs, totalSec) {
  const r = 44;
  const c = 2 * Math.PI * r;
  if (totalSec <= 0) {
    return `
      <svg width="116" height="116" viewBox="0 0 116 116" style="flex:0 0 auto">
        <circle cx="58" cy="58" r="${r}" fill="none" stroke="var(--border)" stroke-width="14"/>
        <text x="58" y="56" text-anchor="middle" font-size="13" font-weight="700" fill="var(--muted)">0 分钟</text>
        <text x="58" y="71" text-anchor="middle" font-size="10" fill="var(--muted)">待记录</text>
      </svg>`;
  }

  let offset = 0;
  const segs = SKILL_META.map((sk) => {
    const val = skillSecs[sk.key] || 0;
    const frac = val / totalSec;
    const len = frac * c;
    const seg = len > 0.2
      ? `<circle cx="58" cy="58" r="${r}" fill="none" stroke="${sk.color}" stroke-width="14"
           stroke-dasharray="${len.toFixed(2)} ${(c - len).toFixed(2)}"
           stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 58 58)"/>`
      : '';
    offset += len;
    return seg;
  }).join('');

  const totalMins = Math.round(totalSec / 60);
  return `
    <svg width="116" height="116" viewBox="0 0 116 116" style="flex:0 0 auto">
      <circle cx="58" cy="58" r="${r}" fill="none" stroke="var(--border)" stroke-width="14"/>
      ${segs}
      <text x="58" y="55" text-anchor="middle" font-size="16" font-weight="800" fill="var(--text)">${totalMins}</text>
      <text x="58" y="70" text-anchor="middle" font-size="10" fill="var(--muted)">总分钟</text>
    </svg>`;
}

function buildRadarSvg(scores) {
  const cx = 140;
  const cy = 104;
  const maxR = 70;
  const axes = [
    { key: 'listen', label: '听', angle: -Math.PI / 2, lx: 140, ly: 20, anchor: 'middle' },
    { key: 'speak', label: '说', angle: 0, lx: 224, ly: 108, anchor: 'start' },
    { key: 'read', label: '读', angle: Math.PI / 2, lx: 140, ly: 192, anchor: 'middle' },
    { key: 'write', label: '写', angle: Math.PI, lx: 56, ly: 108, anchor: 'end' }
  ];

  const ringPolys = [0.33, 0.66, 1].map((lv) => {
    const pts = axes.map((a) => `${(cx + Math.cos(a.angle) * maxR * lv).toFixed(1)},${(cy + Math.sin(a.angle) * maxR * lv).toFixed(1)}`).join(' ');
    return `<polygon points="${pts}" fill="none" stroke="var(--border)" stroke-width="1" stroke-dasharray="${lv < 1 ? '3 2' : ''}"/>`;
  }).join('');

  const axisLines = axes.map((a) => {
    const x2 = (cx + Math.cos(a.angle) * maxR).toFixed(1);
    const y2 = (cy + Math.sin(a.angle) * maxR).toFixed(1);
    return `<line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="var(--border)" stroke-width="1"/>`;
  }).join('');

  const dataCoords = axes.map((a) => {
    const s = Math.max(8, Math.min(100, scores[a.key] || 0)) / 100;
    return {
      x: cx + Math.cos(a.angle) * maxR * s,
      y: cy + Math.sin(a.angle) * maxR * s,
      score: Math.round(scores[a.key] || 0),
      ...a
    };
  });

  const dataPoly = dataCoords.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return `
    <svg viewBox="0 0 280 206" style="width:100%;max-width:300px;height:auto;display:block;margin:0 auto">
      ${ringPolys}
      ${axisLines}
      <polygon points="${dataPoly}" fill="var(--primary)" fill-opacity="0.22" stroke="var(--primary)" stroke-width="2.5"/>
      ${dataCoords.map((p) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4" fill="var(--primary)"/>`).join('')}
      ${dataCoords.map((p) => `<text x="${p.lx}" y="${p.ly}" text-anchor="${p.anchor}" font-size="12" font-weight="700" fill="var(--text)">${p.label} ${p.score}</text>`).join('')}
    </svg>`;
}

export function renderStats(container) {
  const lang = DB.state.lang;
  const daysArr = [];
  const skillSecs = { listen: 0, speak: 0, read: 0, write: 0 };
  const skillAcc = {
    listen: { c: 0, t: 0 },
    speak: { c: 0, t: 0 },
    read: { c: 0, t: 0 },
    write: { c: 0, t: 0 }
  };
  let legacyUntaggedSecs = 0;

  for (let i = rangeDays - 1; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400000);
    const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const log = DB.state.logs[k] || { seconds: 0, correct: 0, total: 0 };

    if (log.skills) {
      let taggedSum = 0;
      SKILL_META.forEach(({ key }) => {
        const v = Number(log.skills[key] || 0);
        skillSecs[key] += v;
        taggedSum += v;
      });
      if ((log.seconds || 0) > taggedSum) {
        legacyUntaggedSecs += (log.seconds - taggedSum);
      }
    } else if (log.seconds > 0) {
      legacyUntaggedSecs += log.seconds;
    }

    if (log.skillAcc) {
      SKILL_META.forEach(({ key }) => {
        const rec = log.skillAcc[key];
        if (rec && rec.t > 0) {
          skillAcc[key].c += rec.c || 0;
          skillAcc[key].t += rec.t || 0;
        }
      });
    }

    daysArr.push({
      label: `${d.getMonth() + 1}/${d.getDate()}`,
      mins: Math.round((log.seconds || 0) / 60),
      total: log.total || 0,
      correct: log.correct || 0,
      acc: log.total ? Math.round((log.correct / log.total) * 100) : null
    });
  }

  // 若仅有旧版未分类历史时长，按 0.35 读 / 0.35 听 / 0.15 说 / 0.15 写温和兜底展示占比并附说明
  const taggedTotalSec = Object.values(skillSecs).reduce((a, b) => a + b, 0);
  const displaySkillSecs = { ...skillSecs };
  let usedLegacyEstimate = false;
  if (taggedTotalSec === 0 && legacyUntaggedSecs > 0) {
    displaySkillSecs.listen = Math.round(legacyUntaggedSecs * 0.35);
    displaySkillSecs.read = Math.round(legacyUntaggedSecs * 0.35);
    displaySkillSecs.speak = Math.round(legacyUntaggedSecs * 0.15);
    displaySkillSecs.write = Math.max(0, legacyUntaggedSecs - displaySkillSecs.listen - displaySkillSecs.read - displaySkillSecs.speak);
    usedLegacyEstimate = true;
  }
  const totalSkillSec = Object.values(displaySkillSecs).reduce((a, b) => a + b, 0);

  // 1. 学习时长柱图（保留既有）
  const maxMin = Math.max(15, ...daysArr.map((d) => d.mins));
  const barW = Math.floor(280 / daysArr.length);
  const durSvg = `
    <svg viewBox="0 0 320 120" style="width:100%;height:auto">
      ${daysArr.map((d, i) => {
        const h = Math.round((d.mins / maxMin) * 84);
        const x = 20 + i * barW;
        return `<rect x="${x}" y="${96 - h}" width="${Math.max(4, barW - 4)}" height="${Math.max(2, h)}" rx="3" fill="var(--primary)"/>`;
      }).join('')}
      <line x1="16" y1="96" x2="306" y2="96" stroke="var(--border)"/>
      <text x="18" y="112" font-size="10" fill="var(--muted)">${daysArr[0].label}</text>
      <text x="274" y="112" font-size="10" fill="var(--muted)">${daysArr[daysArr.length - 1].label}</text>
    </svg>`;

  // 2. 增强版正确率趋势图（忽略无答题日，显示参考虚线、数据圆点、均值与走势）
  const activeAccDays = daysArr
    .map((d, i) => ({ ...d, x: 24 + i * (276 / Math.max(1, daysArr.length - 1)) }))
    .filter((d) => d.acc !== null);
  const totalCorrectInRange = daysArr.reduce((s, d) => s + d.correct, 0);
  const totalAnsInRange = daysArr.reduce((s, d) => s + d.total, 0);
  const avgAcc = totalAnsInRange ? Math.round((totalCorrectInRange / totalAnsInRange) * 100) : null;

  let trendBadge = '暂无答题记录';
  if (activeAccDays.length >= 2) {
    const mid = Math.floor(activeAccDays.length / 2);
    const early = activeAccDays.slice(0, mid);
    const recent = activeAccDays.slice(mid);
    const earlyAvg = early.reduce((s, d) => s + d.acc, 0) / early.length;
    const recentAvg = recent.reduce((s, d) => s + d.acc, 0) / recent.length;
    const delta = Math.round(recentAvg - earlyAvg);
    trendBadge = `均值 ${avgAcc}% · 趋势 ${delta >= 0 ? `+${delta}%` : `${delta}%`}`;
  } else if (avgAcc !== null) {
    trendBadge = `均值 ${avgAcc}%（共 ${totalAnsInRange} 题）`;
  }

  const accPts = activeAccDays.map((d) => `${d.x.toFixed(1)},${(96 - Math.round((d.acc / 100) * 76)).toFixed(1)}`).join(' ');
  const accSvg = `
    <svg viewBox="0 0 320 120" style="width:100%;height:auto">
      <line x1="20" y1="20" x2="306" y2="20" stroke="var(--border)" stroke-dasharray="3 3"/>
      <line x1="20" y1="58" x2="306" y2="58" stroke="var(--border)" stroke-dasharray="3 3"/>
      <line x1="20" y1="96" x2="306" y2="96" stroke="var(--border)"/>
      <text x="2" y="23" font-size="9" fill="var(--muted)">100</text>
      <text x="6" y="61" font-size="9" fill="var(--muted)">50</text>
      <text x="10" y="99" font-size="9" fill="var(--muted)">0</text>
      ${activeAccDays.length >= 2 ? `<polyline fill="none" stroke="var(--success)" stroke-width="2.5" stroke-linejoin="round" points="${accPts}"/>` : ''}
      ${activeAccDays.map((d) => {
        const y = 96 - Math.round((d.acc / 100) * 76);
        return `<circle cx="${d.x.toFixed(1)}" cy="${y}" r="3.5" fill="var(--success)"/>`;
      }).join('')}
      ${activeAccDays.length === 0 ? `<text x="160" y="62" text-anchor="middle" font-size="11" fill="var(--muted)">近 ${rangeDays} 天暂无答题数据</text>` : ''}
      <text x="22" y="112" font-size="10" fill="var(--muted)">${daysArr[0].label}</text>
      <text x="274" y="112" font-size="10" fill="var(--muted)">${daysArr[daysArr.length - 1].label}</text>
    </svg>`;

  // 3. 四维能力雷达图综合分（听 / 说 / 读 / 写，范围 0-100）
  const stageListen = computeStageCompletionRatio(lang, lang === 'en' ? 'en-ipa' : 'ms-pron');
  const stageMid = computeStageCompletionRatio(lang, lang === 'en' ? 'en-phonics' : 'ms-affix');
  const stageTop = computeStageCompletionRatio(lang, lang === 'en' ? 'en-vocab' : 'ms-vocab');
  const writingCount = (DB.state.writingHistory?.[lang] || []).length;
  const readingMatCount = (DB.state.readingMaterials?.[lang] || []).length;

  const calcSkillScore = (key, stageBaseRatio, extraBonus = 0) => {
    const accRec = skillAcc[key];
    const mins = (skillSecs[key] || 0) / 60;
    const volumeScore = Math.min(100, mins * 4);
    const stageScore = Math.min(100, Math.round(stageBaseRatio * 100) + extraBonus);
    if (accRec.t > 0) {
      const accPct = (accRec.c / accRec.t) * 100;
      return Math.round(accPct * 0.65 + volumeScore * 0.2 + stageScore * 0.15);
    }
    if (mins > 0) {
      return Math.round(Math.min(85, 25 + volumeScore * 0.45 + stageScore * 0.3));
    }
    return Math.round(stageScore * 0.65);
  };

  const radarScores = {
    listen: calcSkillScore('listen', stageListen),
    speak: calcSkillScore('speak', (stageListen + stageTop) / 2),
    read: calcSkillScore('read', (stageMid + stageTop) / 2, Math.min(20, readingMatCount * 5)),
    write: calcSkillScore('write', stageTop, Math.min(25, writingCount * 6))
  };

  // 4. FSRS 卡片状态与未来到期预测（保留既有）
  const cards = Object.values(DB.state.cards);
  const counts = { new: 0, learning: 0, review: 0, relearning: 0, mastered: 0 };
  cards.forEach((c) => { counts[c.state] = (counts[c.state] || 0) + 1; });

  const fc = forecastDue(DB.state.cards, forecastDays);
  const maxFc = Math.max(5, ...fc.map((b) => b.count));
  const fcBarW = Math.floor(280 / fc.length);
  const fcSvg = `
    <svg viewBox="0 0 320 110" style="width:100%;height:auto">
      ${fc.map((b, i) => {
        const h = Math.round((b.count / maxFc) * 80);
        return `<rect x="${20 + i * fcBarW}" y="${92 - h}" width="${Math.max(4, fcBarW - 3)}" height="${Math.max(2, h)}" rx="2" fill="#0ea5e9"/>`;
      }).join('')}
      <line x1="16" y1="92" x2="306" y2="92" stroke="var(--border)"/>
      <text x="20" y="106" font-size="10" fill="var(--muted)">明天</text>
      <text x="268" y="106" font-size="10" fill="var(--muted)">第 ${forecastDays} 天</text>
    </svg>`;

  const curvePts = Array.from({ length: 31 }, (_, d) => `${20 + d * 9.3},${96 - Math.round(forgettingCurve(d, 7) * 80)}`).join(' ');
  const curveSvg = `
    <svg viewBox="0 0 320 115" style="width:100%;height:auto">
      <polyline fill="none" stroke="#f59e0b" stroke-width="2.5" points="${curvePts}"/>
      <line x1="16" y1="96" x2="306" y2="96" stroke="var(--border)"/>
      <text x="18" y="14" font-size="10" fill="var(--muted)">FSRS-5 幂律留存曲线（S=7天示例）</text>
    </svg>`;

  container.innerHTML = `
    <div class="card">
      <div class="card-title">
        <span>📊 学习时长与正确率趋势</span>
        <div class="row">
          <button class="btn btn-sm ${rangeDays === 7 ? 'btn-primary' : ''}" id="st-7d">周(7天)</button>
          <button class="btn btn-sm ${rangeDays === 30 ? 'btn-primary' : ''}" id="st-30d">月(30天)</button>
        </div>
      </div>
      <div class="muted">每日学习时长（分钟）</div>
      ${durSvg}
      <div class="between mt8">
        <span class="muted">正确率趋势（%）</span>
        <span class="tag ${avgAcc !== null && avgAcc >= 80 ? 'tag-ok' : ''}">${trendBadge}</span>
      </div>
      ${accSvg}
    </div>

    <div class="card">
      <div class="between">
        <div class="card-title" style="margin:0">⏱️ 听说读写用时占比（近 ${rangeDays} 天）</div>
        <span class="muted">${Math.round(totalSkillSec / 60)} 分钟</span>
      </div>
      <div class="stat-split mt12">
        ${buildSkillDonutSvg(displaySkillSecs, totalSkillSec)}
        <div style="flex:1;min-width:0">
          ${SKILL_META.map((sk) => {
            const sec = displaySkillSecs[sk.key] || 0;
            const pct = totalSkillSec > 0 ? Math.round((sec / totalSkillSec) * 100) : 0;
            const m = (sec / 60).toFixed(1).replace(/\.0$/, '');
            return `
              <div style="margin-bottom:8px">
                <div class="between" style="font-size:13px">
                  <span><strong>${sk.full}</strong></span>
                  <span class="muted">${m} 分 (${pct}%)</span>
                </div>
                <div class="skill-bar-track">
                  <div class="skill-bar-fill" style="width:${pct}%;background:${sk.color}"></div>
                </div>
              </div>`;
          }).join('')}
        </div>
      </div>
      ${usedLegacyEstimate ? '<div class="muted mt8">注：当前区间仅含旧版未分维度时长，后续新练习将按听说读写精确累计。</div>' : ''}
    </div>

    <div class="card">
      <div class="between">
        <div class="card-title" style="margin:0">🕸️ 听说读写能力雷达图</div>
        <span class="tag">${lang === 'en' ? 'EN 英语' : 'BM 马来语'}</span>
      </div>
      ${buildRadarSvg(radarScores)}
      <div class="muted" style="text-align:center">综合近 ${rangeDays} 天各维正确率、练习时长与对应关卡进度计算（仅供参考，不排名不催促）</div>
    </div>

    <div class="card">
      <div class="card-title">🗂️ FSRS 卡片状态分布（总计 ${cards.length} 张）</div>
      <div class="row">
        <span class="tag">新词 ${counts.new}</span>
        <span class="tag tag-warn">学习中 ${counts.learning + counts.relearning}</span>
        <span class="tag">复习中 ${counts.review}</span>
        <span class="tag tag-ok">已掌握 ${counts.mastered}</span>
      </div>
    </div>

    <div class="card">
      <div class="card-title">
        <span>📅 未来到期预测</span>
        <div class="row">
          <button class="btn btn-sm ${forecastDays === 7 ? 'btn-primary' : ''}" id="fc-7">7 天</button>
          <button class="btn btn-sm ${forecastDays === 30 ? 'btn-primary' : ''}" id="fc-30">30 天</button>
        </div>
      </div>
      ${fcSvg}
      ${curveSvg}
    </div>`;

  container.querySelector('#st-7d').onclick = () => { rangeDays = 7; renderStats(container); };
  container.querySelector('#st-30d').onclick = () => { rangeDays = 30; renderStats(container); };
  container.querySelector('#fc-7').onclick = () => { forecastDays = 7; renderStats(container); };
  container.querySelector('#fc-30').onclick = () => { forecastDays = 30; renderStats(container); };
}