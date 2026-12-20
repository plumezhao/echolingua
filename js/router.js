// ============================================================
// ROUTER: 应用启动入口、PWA 离线提示与 SW 版本更新控制、双层弹窗栈、路由
// ============================================================
import { DB } from './storage.js';
import { runMigrations } from './migration.js';
import { rebuildLexemeRegistry, getLexeme, getAllLexemes, getMatchedGloss, getDictLinks } from './model.js';
import { AudioEngine } from './audio.js';
import { openPlacementModal } from './placement.js';
import { renderHome } from './ui/home.js';
import { renderMap } from './ui/map.js';
import { renderSRS, addLexemeToSRS } from './ui/srs-view.js';
import { renderStats } from './ui/stats.js';
import { renderPractice } from './ui/practice.js';
import { renderSettings } from './ui/settings.js';

let currentRoute = 'home';
let currentParams = {};
let swRegistration = null;
let waitingWorker = null;
let isReloadingForSw = false;

const MODAL_ROOT_IDS = { 1: 'modal-root', 2: 'modal-root-2' };
const modalStack = [];
let pendingBackCount = 0;

function getModalRoot(layer = 1) {
  return document.getElementById(MODAL_ROOT_IDS[layer] || 'modal-root');
}

function openModal({ onClose = null, layer = 1 } = {}) {
  const root = getModalRoot(layer);
  const existing = modalStack.find((item) => item.layer === layer);
  if (existing) {
    try { existing.onClose?.(); } catch {}
    existing.onClose = onClose;
    root.classList.remove('hidden');
    return root;
  }
  modalStack.push({ layer, onClose, pushedHistory: true });
  history.pushState({ echoModal: true, layer, depth: modalStack.length }, '');
  root.classList.remove('hidden');
  return root;
}

function closeModal({ fromPopState = false, layer = null } = {}) {
  if (!modalStack.length) return;
  const idx = layer === null
    ? modalStack.length - 1
    : modalStack.findIndex((item) => item.layer === layer);
  if (idx < 0) return;

  const [entry] = modalStack.splice(idx, 1);
  const root = getModalRoot(entry.layer);
  root.classList.add('hidden');
  root.innerHTML = '';
  try { entry.onClose?.(); } catch {}

  if (!fromPopState && entry.pushedHistory) {
    pendingBackCount += 1;
    history.back();
  }
}

window.addEventListener('popstate', () => {
  if (pendingBackCount > 0) {
    pendingBackCount -= 1;
    return;
  }
  if (modalStack.length > 0) {
    closeModal({ fromPopState: true });
  }
});

function syncOfflineBanner() {
  const el = document.getElementById('offline-banner');
  if (!el) return;
  if (navigator.onLine) {
    el.classList.add('hidden');
    el.textContent = '';
  } else {
    el.textContent = '📡 当前处于离线模式：本地词库、已缓存关卡、FSRS 复习与本机语音可正常使用；AI 与 YouTube 需联网。';
    el.classList.remove('hidden');
  }
}

function showUpdateBanner(version = '') {
  let el = document.getElementById('sw-update-banner');
  if (!el) {
    el = document.createElement('button');
    el.id = 'sw-update-banner';
    el.type = 'button';
    el.className = 'banner';
    el.style.cssText = 'width:100%;border:none;cursor:pointer;background:var(--primary);color:#fff;font-weight:700;min-height:44px;';
    el.onclick = () => {
      if (waitingWorker) {
        el.textContent = '⏳ 正在激活新版本...';
        waitingWorker.postMessage({ type: 'SKIP_WAITING' });
      } else {
        location.reload();
      }
    };
    document.body.prepend(el);
  }
  el.textContent = `🆕 发现新版本${version ? ` (v${version})` : ''}，点击立即刷新生效`;
}

async function checkAppUpdate() {
  if (!('serviceWorker' in navigator) || !swRegistration) {
    return { ok: false, message: '当前环境未启用 Service Worker（需 HTTPS 或 localhost）。' };
  }
  if (!navigator.onLine) {
    return { ok: false, message: '当前处于离线状态，恢复联网后再检查更新。' };
  }
  try {
    await swRegistration.update();
    if (swRegistration.waiting) {
      waitingWorker = swRegistration.waiting;
      showUpdateBanner();
      return { ok: true, message: '🆕 已检测到新版本，点击顶部蓝色横幅即可刷新更新。' };
    }
    return { ok: true, message: '✅ 当前已是最新版本。' };
  } catch (err) {
    return { ok: false, message: `检查更新失败：${err.message}` };
  }
}

async function precacheOfflinePack() {
  if (!('serviceWorker' in navigator)) {
    return { ok: false, message: '当前浏览器不支持 Service Worker 离线缓存。' };
  }
  if (!navigator.onLine) {
    return { ok: false, message: '当前处于离线状态，请在联网时下载离线包。' };
  }
  const worker = navigator.serviceWorker.controller || swRegistration?.active;
  if (!worker) {
    return { ok: false, message: 'Service Worker 尚未接管页面，请刷新一次页面后重试。' };
  }
  return new Promise((resolve) => {
    const channel = new MessageChannel();
    const timer = setTimeout(() => resolve({ ok: false, message: '预缓存超时，请重试。' }), 30000);
    channel.port1.onmessage = (e) => {
      clearTimeout(timer);
      resolve(e.data || { ok: false, message: '未知返回结果' });
    };
    worker.postMessage({ type: 'PRECACHE_OFFLINE_PACK' }, [channel.port2]);
  });
}

function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.add('hidden'), 2600);
}

function applyTheme() {
  document.documentElement.dataset.theme = DB.state.theme;
  document.getElementById('btn-theme').textContent = DB.state.theme === 'dark' ? '☀️' : '🌙';
}

function syncLangButtons() {
  document.getElementById('btn-lang-en').classList.toggle('active', DB.state.lang === 'en');
  document.getElementById('btn-lang-ms').classList.toggle('active', DB.state.lang === 'ms');
}

function navigate(route, params = {}) {
  currentRoute = route;
  currentParams = params;
  document.querySelectorAll('.nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.route === route));
  const view = document.getElementById('app-view');
  if (!params.locateLevelId) window.scrollTo({ top: 0 });
  if (route === 'home') renderHome(view);
  else if (route === 'map') renderMap(view, params);
  else if (route === 'srs') renderSRS(view, params);
  else if (route === 'practice') renderPractice(view);
  else if (route === 'stats') renderStats(view);
  else if (route === 'settings') renderSettings(view);
}

function openLexemeModal(lexemeId) {
  const lx = getLexeme(lexemeId);
  if (!lx) return;
  const root = openModal({ layer: 2, onClose: () => AudioEngine.stop() });
  const examples = lx.examples || [];
  const links = getDictLinks(lx);
  const fam = (lx.family || []).map(getLexeme).filter(Boolean);

  root.innerHTML = `
    <div class="modal-sheet">
      <div class="between">
        <div><strong style="font-size:20px">${lx.lemma}</strong> <span class="ipa">${lx.ipa}</span></div>
        <button id="lx-close" class="btn btn-sm">关闭</button>
      </div>
      <div class="muted mt8">${lx.syllables} · ${lx.pos} · ${lx.cefr}${lx.needsReview ? ' · 待核对' : ''}</div>
      <div class="mt8"><strong>释义：</strong>${getMatchedGloss(lx)}</div>
      ${lx.morphology ? `<div class="mt8"><strong>词根词缀：</strong>${[lx.morphology.prefix, lx.morphology.root, lx.morphology.suffix].filter(Boolean).join(' + ')}</div>` : ''}
      ${fam.length ? `<div class="row mt8">${fam.map((f) => `<button class="btn btn-sm lx-fam" data-id="${f.id}">🌳 ${f.lemma}</button>`).join('')}</div>` : ''}
      ${examples.length ? examples.map((ex, i) => `<div class="muted mt8">${examples.length > 1 ? `例句 ${i + 1}：` : ''}${ex.text}${ex.translation ? `<br/>${ex.translation}` : ''}</div>`).join('') : ''}
      <div class="row mt12">
        <button id="lx-play" class="btn btn-audio">🔊 听发音</button>
        <button id="lx-srs" class="btn btn-primary">${DB.state.cards[lx.id] ? '已在 SRS' : '+ 加入 SRS'}</button>
      </div>
      <div class="row mt8">
        ${links.map((d) => `<a class="btn btn-sm" href="${d.url}" target="_blank" rel="noopener">📖 ${d.name}</a>`).join('')}
      </div>
    </div>`;

  root.querySelector('#lx-close').onclick = () => closeModal({ layer: 2 });
  root.querySelector('#lx-play').onclick = () => AudioEngine.play({ lexemeId: lx.id, text: lx.lemma, lang: lx.lang, settings: DB.state.settings });
  root.querySelector('#lx-srs').onclick = (e) => { addLexemeToSRS(lx.id); e.target.textContent = '已在 SRS'; toast('已加入 SRS 队列'); };
  root.querySelectorAll('.lx-fam').forEach((b) => { b.onclick = () => openLexemeModal(b.dataset.id); });
}

function openQuickSearch() {
  const root = openModal({ layer: 1 });
  root.innerHTML = `
    <div class="modal-sheet">
      <div class="between"><strong>🔍 全站快速查词</strong><button id="qs-close" class="btn btn-sm">关闭</button></div>
      <input id="qs-in" class="input mt8" placeholder="输入英文、马来语或中文释义..." />
      <div id="qs-res" class="mt8"></div>
    </div>`;
  root.querySelector('#qs-close').onclick = () => closeModal({ layer: 1 });
  const inp = root.querySelector('#qs-in');
  const resEl = root.querySelector('#qs-res');
  inp.oninput = () => {
    const q = inp.value.trim().toLowerCase();
    if (!q) { resEl.innerHTML = ''; return; }
    const hits = getAllLexemes().filter((l) => l.lemma.toLowerCase().includes(q) || l.glosses.join(' ').toLowerCase().includes(q)).slice(0, 12);
    resEl.innerHTML = hits.map((l) => `
      <div class="between" style="padding:8px 0;border-bottom:1px solid var(--border)">
        <div><strong>${l.lemma}</strong> <span class="ipa">${l.ipa}</span> <span class="muted">${getMatchedGloss(l)}</span></div>
        <button class="btn btn-sm qs-open" data-id="${l.id}">详情</button>
      </div>`).join('') || '<div class="muted">未命中本地词条</div>';
    resEl.querySelectorAll('.qs-open').forEach((b) => { b.onclick = () => openLexemeModal(b.dataset.id); });
  };
  inp.focus();
}

window.App = {
  navigate,
  refresh: () => navigate(currentRoute, currentParams),
  toast,
  openModal,
  closeModal,
  openLexemeModal,
  checkAppUpdate,
  precacheOfflinePack,
  startPlacement: (lang) => openPlacementModal(lang, (targetLevelId) => navigate('map', targetLevelId ? { locateLevelId: targetLevelId } : {}))
};

async function boot() {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  await DB.init();
  const migReport = await runMigrations();
  rebuildLexemeRegistry(DB.state.customLexemes);

  if (DB.degraded) {
    const b = document.getElementById('storage-banner');
    b.textContent = '⚠️ 当前环境禁用 IndexedDB，已自动降级为 localStorage 存储，建议定期在设置页导出 JSON 备份。';
    b.classList.remove('hidden');
  }
  if (migReport?.v3Found) {
    toast(`已无损迁移 v3 数据：${migReport.migratedCards} 张卡片、${migReport.mappedLevels.length} 个关卡`);
  }

  syncOfflineBanner();
  window.addEventListener('online', () => {
    syncOfflineBanner();
    toast('🟢 网络已恢复在线');
  });
  window.addEventListener('offline', () => {
    syncOfflineBanner();
    toast('📡 已进入离线模式，本地学习功能不受影响');
  });

  applyTheme();
  syncLangButtons();

  document.querySelectorAll('.lang-btn').forEach((b) => {
    b.onclick = async () => {
      DB.state.lang = b.dataset.lang;
      await DB.save();
      syncLangButtons();
      navigate(currentRoute);
    };
  });
  document.querySelectorAll('.nav-btn').forEach((b) => { b.onclick = () => navigate(b.dataset.route); });
  document.getElementById('btn-quick-search').onclick = openQuickSearch;
  document.getElementById('btn-stats').onclick = () => navigate('stats');
  document.getElementById('btn-settings').onclick = () => navigate('settings');
  document.getElementById('btn-theme').onclick = async () => {
    DB.state.theme = DB.state.theme === 'dark' ? 'light' : 'dark';
    await DB.save();
    applyTheme();
  };

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    const hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('message', (e) => {
      if (e.data?.type === 'SW_UPDATED') showUpdateBanner(e.data.version);
    });
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (hadController && !isReloadingForSw) {
        isReloadingForSw = true;
        location.reload();
      }
    });
    navigator.serviceWorker.register('./sw.js').then((reg) => {
      swRegistration = reg;
      if (reg.waiting) {
        waitingWorker = reg.waiting;
        showUpdateBanner();
      }
      reg.addEventListener('updatefound', () => {
        const next = reg.installing;
        if (!next) return;
        next.addEventListener('statechange', () => {
          if (next.state === 'installed' && navigator.serviceWorker.controller) {
            waitingWorker = next;
            showUpdateBanner();
          }
        });
      });
    }).catch(() => {});
  }
  navigate('home');
}

boot();