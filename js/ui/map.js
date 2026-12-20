// ============================================================
// UI: 多邻国式蛇形闯关地图（3阶段切换 + Unit折叠 + 300ms防抖局部搜索 + 精准滚动定位）
// ============================================================
import { STAGES, UNITS, ALL_LEVELS } from '../../data/curriculum-meta.js';
import { DB } from '../storage.js';
import { isLevelUnlocked, getActiveLevelForPath, openLevelSession } from '../quiz-engine.js';

const mapUIState = {
  stageByLang: { en: '', ms: '' },
  openUnits: new Set(),
  search: '',
  filter: 'all' // all | todo3 | completed | placement
};

let searchDebounceTimer = null;
let locateRetryTimer = null;

function scrollToLevelNode(levelId) {
  if (!levelId) return;
  clearTimeout(locateRetryTimer);
  const doScroll = () => {
    const el = document.getElementById(`node-${levelId}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };
  requestAnimationFrame(() => {
    requestAnimationFrame(doScroll);
  });
  // 定级弹窗关闭触发 history.back() 后补一次对齐，防止浏览器视口回弹
  locateRetryTimer = setTimeout(doScroll, 140);
}

export function renderMap(container, params = {}) {
  const lang = DB.state.lang;
  clearTimeout(searchDebounceTimer);

  if (params.search !== undefined) {
    mapUIState.search = params.search;
  } else if (params.locateLevelId) {
    // 定位指定关卡时清空之前的搜索和筛选，确保目标节点一定处于展开可见状态
    mapUIState.search = '';
    mapUIState.filter = 'all';
  }

  const activeLv = getActiveLevelForPath(lang);
  const stages = STAGES[lang];
  if (!mapUIState.stageByLang[lang] || !stages.some((s) => s.id === mapUIState.stageByLang[lang])) {
    mapUIState.stageByLang[lang] = activeLv.stageId;
  }
  if (params.locateLevelId) {
    const lv = ALL_LEVELS.find((l) => l.id === params.locateLevelId);
    if (lv && lv.path === lang) {
      mapUIState.stageByLang[lang] = lv.stageId;
      mapUIState.openUnits.add(lv.unitId);
    }
  }
  const hasOpenUnitForLang = UNITS.some((u) => u.path === lang && mapUIState.openUnits.has(u.id));
  if (!hasOpenUnitForLang) mapUIState.openUnits.add(activeLv.unitId);

  const stageDoneCount = (sid) => {
    const lvs = ALL_LEVELS.filter((l) => l.stageId === sid);
    const done = lvs.filter((l) => DB.state.levelProgress[l.id]?.status === 'completed').length;
    return { done, total: lvs.length };
  };

  container.innerHTML = `
    <div class="between" style="margin-bottom:8px">
      <strong>🗺️ ${lang === 'en' ? '英语路径（111 关）' : '马来语路径（47 关）'}</strong>
      <button id="map-placement-btn" class="btn btn-sm">🎯 ${DB.state.placementDone[lang] ? '重测定位' : '定级测验'}</button>
    </div>

    <div class="stage-tabs">
      ${stages.map((s) => {
        const st = stageDoneCount(s.id);
        const locked = s.gateStage && stageDoneCount(s.gateStage).done < stageDoneCount(s.gateStage).total;
        return `<button class="stage-tab" data-sid="${s.id}">
          <span>${locked ? '🔒 ' : ''}${s.short}</span>
          <span style="font-size:11px;opacity:.85">${st.done}/${st.total}</span>
        </button>`;
      }).join('')}
    </div>

    <div class="card" style="padding:10px">
      <input id="map-search" class="input" value="${mapUIState.search.replace(/"/g, '&quot;')}" placeholder="搜索音素、规则或关号（如 /θ/、闪音、u_e、meN-）" />
      <div class="pill-row mt8">
        ${[['all', '全部'], ['todo3', '待补三星'], ['completed', '已完成'], ['placement', '定级跳过']].map(([k, lbl]) =>
          `<button class="pill ${mapUIState.filter === k ? 'active' : ''}" data-f="${k}">${lbl}</button>`
        ).join('')}
      </div>
    </div>

    <div id="map-units"></div>
    <button id="map-locate-fab" class="fab-locate">📍 定位当前关</button>`;

  const unitsEl = container.querySelector('#map-units');
  const searchIn = container.querySelector('#map-search');

  const syncStageTabs = () => {
    const kw = mapUIState.search.trim();
    const curStageId = mapUIState.stageByLang[lang];
    container.querySelectorAll('.stage-tab').forEach((b) => {
      b.classList.toggle('active', !kw && b.dataset.sid === curStageId);
    });
  };

  const syncFilterPills = () => {
    container.querySelectorAll('.pill[data-f]').forEach((b) => {
      b.classList.toggle('active', b.dataset.f === mapUIState.filter);
    });
  };

  const renderUnitsOnly = () => {
    const curStageId = mapUIState.stageByLang[lang];
    const kw = mapUIState.search.trim().toLowerCase();
    const unitsToShow = kw
      ? UNITS.filter((u) => u.path === lang)
      : UNITS.filter((u) => u.path === lang && u.stageId === curStageId);

    const matchesFilter = (lv) => {
      const p = DB.state.levelProgress[lv.id];
      if (kw && !lv.searchText.includes(kw)) return false;
      if (mapUIState.filter === 'completed') return p?.status === 'completed';
      if (mapUIState.filter === 'placement') return p?.unlockSource === 'placement';
      if (mapUIState.filter === 'todo3') return p?.status === 'completed' && (p.stars || 0) < 3;
      return true;
    };

    const html = unitsToShow.map((u) => {
      const lvs = ALL_LEVELS.filter((l) => l.unitId === u.id);
      const filtered = lvs.filter(matchesFilter);
      if (!filtered.length) return '';
      const doneN = lvs.filter((l) => DB.state.levelProgress[l.id]?.status === 'completed').length;
      const isOpen = !!kw || mapUIState.openUnits.has(u.id);
      return `
        <div class="unit-box">
          <button class="unit-header" data-uid="${u.id}">
            <div>
              <div style="font-weight:700">${u.title}</div>
              <div class="muted">${u.sub} · ${doneN}/${lvs.length} 关</div>
            </div>
            <span>${isOpen ? '▾' : '▸'}</span>
          </button>
          ${isOpen ? `<div class="unit-body">
            ${filtered.map((lv, idx) => {
              const prog = DB.state.levelProgress[lv.id];
              const unlocked = isLevelUnlocked(lv);
              const isAct = lv.id === activeLv.id;
              const cls = prog?.unlockSource === 'placement' ? 'placement'
                : prog?.status === 'completed' ? 'completed'
                : isAct ? 'active'
                : unlocked ? 'active' : 'locked';
              const off = idx % 3 === 1 ? 'off-l' : idx % 3 === 2 ? 'off-r' : '';
              const stars = prog?.status === 'completed'
                ? (prog.unlockSource === 'placement' ? '定级跳过' : '★'.repeat(prog.stars || 0) + '☆'.repeat(3 - (prog.stars || 0)))
                : (isAct ? '▶ 当前进度' : '');
              return `
                <div class="node-wrap ${off}" id="node-${lv.id}">
                  <button class="level-node ${cls}" data-lid="${lv.id}" data-unlocked="${unlocked ? '1' : '0'}">
                    <span>${unlocked ? lv.order : '🔒'}</span>
                  </button>
                  <div class="node-label">${lv.id} · ${lv.title}</div>
                  <div class="node-stars">${stars}</div>
                </div>`;
            }).join('')}
          </div>` : ''}
        </div>`;
    }).join('');

    unitsEl.innerHTML = html || '<div class="card muted" style="text-align:center">当前筛选或搜索条件下暂无匹配关卡。</div>';

    unitsEl.querySelectorAll('.unit-header').forEach((hdr) => {
      hdr.onclick = () => {
        const uid = hdr.dataset.uid;
        if (mapUIState.openUnits.has(uid)) mapUIState.openUnits.delete(uid);
        else mapUIState.openUnits.add(uid);
        renderUnitsOnly();
      };
    });

    unitsEl.querySelectorAll('.level-node').forEach((btn) => {
      btn.onclick = () => {
        const lid = btn.dataset.lid;
        const lv = ALL_LEVELS.find((l) => l.id === lid);
        if (!lv) return;
        if (btn.dataset.unlocked !== '1') {
          if (lv.stageGateRequires) {
            window.App.toast('请先完成上一阶段全部关卡（含毕业考）解锁本阶段');
          } else {
            window.App.toast(`请先完成前置关卡 ${lv.unlockRequires.join('、')} 后解锁`);
          }
          return;
        }
        openLevelSession(lid, () => renderMap(container));
      };
    });
  };

  container.querySelector('#map-placement-btn').onclick = () => {
    window.App.startPlacement(lang);
  };

  container.querySelectorAll('.stage-tab').forEach((tab) => {
    tab.onclick = () => {
      const sid = tab.dataset.sid;
      mapUIState.stageByLang[lang] = sid;
      mapUIState.search = '';
      searchIn.value = '';
      const stageUnits = UNITS.filter((u) => u.path === lang && u.stageId === sid);
      if (stageUnits.length && !stageUnits.some((u) => mapUIState.openUnits.has(u.id))) {
        mapUIState.openUnits.add(stageUnits[0].id);
      }
      syncStageTabs();
      renderUnitsOnly();
    };
  });

  searchIn.oninput = () => {
    clearTimeout(searchDebounceTimer);
    searchDebounceTimer = setTimeout(() => {
      mapUIState.search = searchIn.value;
      syncStageTabs();
      renderUnitsOnly();
    }, 300);
  };

  container.querySelectorAll('.pill[data-f]').forEach((pill) => {
    pill.onclick = () => {
      mapUIState.filter = pill.dataset.f;
      syncFilterPills();
      renderUnitsOnly();
    };
  });

  container.querySelector('#map-locate-fab').onclick = () => {
    const latestActive = getActiveLevelForPath(lang);
    mapUIState.search = '';
    mapUIState.filter = 'all';
    searchIn.value = '';
    mapUIState.stageByLang[lang] = latestActive.stageId;
    mapUIState.openUnits.add(latestActive.unitId);
    syncStageTabs();
    syncFilterPills();
    renderUnitsOnly();
    scrollToLevelNode(latestActive.id);
  };

  syncStageTabs();
  syncFilterPills();
  renderUnitsOnly();

  if (params.locateLevelId) {
    scrollToLevelNode(params.locateLevelId);
  }
}