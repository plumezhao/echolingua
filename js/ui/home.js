// ============================================================
// UI: 无焦虑首页仪表盘（阶段 5 增强版，在现有结构上增量升级）
// - 保留：累计学习天数（断一天不清零）、三环目标、定级测验提示、薄弱点提示
// - 增强：推荐任务按「到期卡片 → 薄弱点 → 未完成单元」排序且最多 3 个；
//         薄弱点点击一键进入针对性练习；新增百词斩式 20 题快刷入口
// ============================================================
import { DB } from '../storage.js';
import { getActiveLevelForPath, openLevelSession, isLevelUnlocked } from '../quiz-engine.js';
import { getLexeme } from '../model.js';
import { UNITS, ALL_LEVELS } from '../../data/curriculum-meta.js';

function escHtml(str = '') {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function ringSvg(val, goal, color, label, unit) {
  const pct = Math.min(1, goal > 0 ? val / goal : 0);
  const r = 28;
  const c = 2 * Math.PI * r;
  const off = c * (1 - pct);
  return `
  <div>
    <svg width="74" height="74" viewBox="0 0 74 74">
      <circle cx="37" cy="37" r="${r}" fill="none" stroke="var(--border)" stroke-width="7"/>
      <circle cx="37" cy="37" r="${r}" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round"
        stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 37 37)"/>
      <text x="37" y="41" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text)">${val}/${goal}</text>
    </svg>
    <div class="muted">${label}(${unit})</div>
  </div>`;
}

// 查找最匹配某个薄弱点的关卡（优先当前已解锁且规则/标题精确命中的关卡）
function findLevelForWeakPoint(label = '', lang = 'en') {
  const raw = String(label || '').trim().toLowerCase();
  if (!raw) return null;
  const pathLevels = ALL_LEVELS.filter((l) => l.path === lang);
  const tokens = raw.split(/[\s,，/()（）\-—·]+/).filter((t) => t.length >= 1);

  let best = null;
  let bestScore = 0;

  for (const lv of pathLevels) {
    const core = (lv.coreRule || '').toLowerCase();
    const title = (lv.title || '').toLowerCase();
    const text = (lv.searchText || '').toLowerCase();
    let score = 0;
    if (core === raw) score += 100;
    else if (core.includes(raw) || raw.includes(core)) score += 65;
    if (title.includes(raw)) score += 50;
    else if (text.includes(raw)) score += 30;
    else if (tokens.length) {
      const hits = tokens.filter((tk) => tk.length >= 2 && (core.includes(tk) || title.includes(tk))).length;
      if (hits > 0) score += hits * 18;
    }
    if (score > 0 && isLevelUnlocked(lv)) score += 10;
    if (score > bestScore) {
      bestScore = score;
      best = lv;
    }
  }
  return bestScore >= 25 ? best : null;
}

// 一键进入薄弱点针对性练习：命中关卡直接开练，否则直达百词斩专项快刷
function launchWeakPointPractice(weakLabel, lang) {
  const targetLv = findLevelForWeakPoint(weakLabel, lang);
  if (targetLv) {
    window.App.toast(`已为你直达针对性关卡：${targetLv.id} · ${targetLv.title}`);
    openLevelSession(targetLv.id, () => window.App.refresh());
    return;
  }
  window.App.toast(`已开启「${weakLabel}」针对性 20 题快刷`);
  window.App.navigate('srs', { tab: 'drill', mode: 'mixed', focusQuery: weakLabel });
}

// 统计当前语言未完成单元，按课程推进顺序排列
function getUnfinishedUnits(lang) {
  const langUnits = UNITS.filter((u) => u.path === lang);
  const result = [];
  for (const unit of langUnits) {
    const levels = ALL_LEVELS.filter((l) => l.unitId === unit.id);
    if (!levels.length) continue;
    const completed = levels.filter((l) => DB.state.levelProgress[l.id]?.status === 'completed').length;
    if (completed < levels.length) {
      const nextLevel = levels.find((l) => DB.state.levelProgress[l.id]?.status !== 'completed') || levels[0];
      result.push({
        unit,
        completed,
        total: levels.length,
        nextLevel,
        unlocked: isLevelUnlocked(nextLevel)
      });
    }
  }
  return result;
}

export function renderHome(container) {
  const lang = DB.state.lang;
  const today = DB.state.logs[DB.todayKey()] || { newCount: 0, reviewCount: 0, seconds: 0 };
  const totalDays = Object.keys(DB.state.logs).length;
  const { dailyNewLimit, dailyReviewLimit, dailyMinutesGoal } = DB.state.settings;
  const mins = Math.round((today.seconds || 0) / 60);

  const now = Date.now();
  const dueCards = Object.values(DB.state.cards).filter((c) => {
    const lx = getLexeme(c.lexemeId);
    return lx && lx.lang === lang && c.state !== 'mastered' && c.due <= now;
  });

  const activeLv = getActiveLevelForPath(lang);
  const weakList = Object.values(DB.state.weakPoints)
    .filter((w) => w.lang === lang && w.wrong > 0)
    .sort((a, b) => (b.wrong / Math.max(1, b.total)) - (a.wrong / Math.max(1, a.total)) || b.wrong - a.wrong)
    .slice(0, 3);

  const unfinishedUnits = getUnfinishedUnits(lang);

  // 严格按「1. 到期卡片 → 2. 薄弱点 → 3. 未完成单元」排序，最多 3 个推荐任务
  const tasks = [];

  if (dueCards.length > 0) {
    tasks.push({
      id: 'rec-due',
      badge: '优先 1 · 到期卡片',
      badgeCls: 'tag-warn',
      title: `到期 SRS 复习（${dueCards.length} 张）`,
      sub: '按 FSRS-5 遗忘临界点及时巩固，保持长期留存',
      btnText: '去复习',
      btnCls: 'btn-primary',
      run: () => window.App.navigate('srs', { tab: 'review' })
    });
  }

  // 当存在薄弱点时，优先排在未完成单元之前；若同时有到期卡片与未完成单元则取最薄弱 1 项，保留 1 席给未完成单元
  const maxWeakInTasks = (dueCards.length > 0 && unfinishedUnits.length > 0) ? 1 : 2;
  weakList.slice(0, maxWeakInTasks).forEach((w, idx) => {
    if (tasks.length >= 3) return;
    const rate = Math.round((w.wrong / Math.max(1, w.total)) * 100);
    const matchedLv = findLevelForWeakPoint(w.label, lang);
    tasks.push({
      id: `rec-weak-${idx}`,
      badge: '优先 2 · 薄弱点',
      badgeCls: 'tag-warn',
      title: `专项巩固：${w.label}`,
      sub: `错误率 ${rate}%（${w.wrong}/${w.total}）· ${matchedLv ? `一键直达 ${matchedLv.id}` : '一键进入专项 20 题快刷'}`,
      btnText: '针对练习',
      btnCls: 'btn-primary',
      run: () => launchWeakPointPractice(w.label, lang)
    });
  });

  for (let i = 0; i < unfinishedUnits.length && tasks.length < 3; i++) {
    const u = unfinishedUnits[i];
    tasks.push({
      id: `rec-unit-${i}`,
      badge: '优先 3 · 未完成单元',
      badgeCls: '',
      title: `${u.unit.title}`,
      sub: `已完成 ${u.completed}/${u.total} 关 · 下一关 ${u.nextLevel.id} ${u.nextLevel.title}`,
      btnText: u.unlocked ? '直接开练' : '看地图',
      btnCls: 'btn-primary',
      run: () => {
        if (u.unlocked) openLevelSession(u.nextLevel.id, () => window.App.refresh());
        else window.App.navigate('map', { locateLevelId: u.nextLevel.id });
      }
    });
  }

  // 若全部任务不足 3 个（例如已通关全部单元且无到期/薄弱点），补一条无压力百词斩快刷
  if (tasks.length < 3) {
    tasks.push({
      id: 'rec-drill',
      badge: '随时巩固',
      badgeCls: 'tag-ok',
      title: '百词斩式 20 题快刷',
      sub: '看图 / 听音 / 看词三题混合，答错自动入 SRS，无次数限制',
      btnText: '开始快刷',
      btnCls: 'btn-primary',
      run: () => window.App.navigate('srs', { tab: 'drill', mode: 'mixed' })
    });
  }

  const finalTasks = tasks.slice(0, 3);

  container.innerHTML = `
    <div class="card">
      <div class="between">
        <div>
          <div class="muted">累计学习天数（断一天不清零）</div>
          <div style="font-size:28px;font-weight:800;color:var(--primary)">${totalDays} <span style="font-size:14px;color:var(--muted)">天</span></div>
        </div>
        <button id="home-edit-goal" class="btn btn-sm">调整今日目标</button>
      </div>
      <div class="rings-grid mt12">
        ${ringSvg(today.newCount, dailyNewLimit, '#4f46e5', '新学', '词')}
        ${ringSvg(today.reviewCount, dailyReviewLimit, '#16a34a', '复习', '词')}
        ${ringSvg(mins, dailyMinutesGoal, '#f59e0b', '时长', '分')}
      </div>
      <div class="home-quick-row mt12">
        <button id="home-quick-drill" class="btn btn-sm btn-primary" style="flex:1">⚡ 百词斩 20 题快刷</button>
        <button id="home-quick-practice" class="btn btn-sm" style="flex:1">🎧 听说读写</button>
        <button id="home-quick-map" class="btn btn-sm" style="flex:1">🗺️ ${escHtml(activeLv.id)}</button>
      </div>
    </div>

    ${!DB.state.placementDone[lang] ? `
    <div class="card" style="border-color:var(--primary)">
      <div class="card-title">🎯 尚未完成${lang === 'en' ? '英语' : '马来语'}定级测验</div>
      <p class="muted">花 2 分钟做 15 题，判断你的音标/发音起点，避免重复学已掌握的内容（也可直接跳过从第 1 关开始）。</p>
      <button id="home-placement" class="btn btn-primary btn-block mt8">开始首次定级测验</button>
    </div>` : ''}

    <div class="card">
      <div class="between">
        <div class="card-title" style="margin:0">✨ 今日推荐任务（最多 3 项）</div>
        <span class="muted">到期 → 薄弱 → 单元</span>
      </div>
      <div class="mt8">
        ${finalTasks.map((t, idx) => `
          <div class="between task-item" style="padding:10px 0;${idx < finalTasks.length - 1 ? 'border-bottom:1px solid var(--border)' : ''}">
            <div style="flex:1;min-width:0">
              <span class="tag ${t.badgeCls}" style="font-size:11px">${escHtml(t.badge)}</span>
              <div style="font-weight:700;margin-top:4px">${escHtml(t.title)}</div>
              <div class="muted">${escHtml(t.sub)}</div>
            </div>
            <button id="${t.id}" class="btn btn-sm ${t.btnCls}">${escHtml(t.btnText)}</button>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="card">
      <div class="card-title">🔎 薄弱点提示（点击一键针对性练习）</div>
      ${weakList.length ? weakList.map((w) => {
        const rate = Math.round((w.wrong / Math.max(1, w.total)) * 100);
        const matchLv = findLevelForWeakPoint(w.label, lang);
        return `<div class="between" style="padding:8px 0;border-bottom:1px solid var(--border)">
          <div style="flex:1;min-width:0">
            <strong>${escHtml(w.label)}</strong>
            <span class="muted"> 错误率 ${rate}%（${w.wrong}/${w.total}）</span>
            <div class="muted" style="font-size:12px">${matchLv ? `对应关卡：${matchLv.id} · ${escHtml(matchLv.title)}` : '专项模式：百词斩 20 题快刷'}</div>
          </div>
          <button class="btn btn-sm btn-primary weak-jump" data-q="${escHtml(w.label)}">针对练习</button>
        </div>`;
      }).join('') : '<p class="muted">暂无错题记录。完成几轮闯关、快刷或定级测验后，这里会自动归纳你的易错音素与词缀，并支持一键针对性练习。</p>'}
    </div>`;

  container.querySelector('#home-edit-goal').onclick = () => window.App.navigate('settings');
  container.querySelector('#home-quick-drill').onclick = () => window.App.navigate('srs', { tab: 'drill', mode: 'mixed' });
  container.querySelector('#home-quick-practice').onclick = () => window.App.navigate('practice');
  container.querySelector('#home-quick-map').onclick = () => window.App.navigate('map', { locateLevelId: activeLv.id });

  const plBtn = container.querySelector('#home-placement');
  if (plBtn) plBtn.onclick = () => window.App.startPlacement(lang);

  finalTasks.forEach((t) => {
    const btn = container.querySelector(`#${t.id}`);
    if (btn) btn.onclick = t.run;
  });

  container.querySelectorAll('.weak-jump').forEach((b) => {
    b.onclick = () => launchWeakPointPractice(b.dataset.q, lang);
  });
}