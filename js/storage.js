// ============================================================
// STORAGE: IndexedDB 主库 + localStorage 自动降级 + API Key 独立存储 + 自动备份
// 阶段 6 追加：reviewedLexemes / deletedLexemeIds（待核对确认与词条删除持久化）
// 互动增强：新增 customScenarios（情景对话自定义/编辑持久化）
// ============================================================
export const DB_NAME = 'EchoLinguaV4DB';
export const DB_VERSION = 2;
export const API_KEY_STORAGE = 'echolingua_v4_apikey';
export const FALLBACK_KEY = 'echolingua_v4_fallback_state';

export function getDefaultState() {
  return {
    schemaVersion: '4.1',
    lang: 'en',
    theme: 'light',
    settings: {
      dailyNewLimit: 15,
      dailyReviewLimit: 100,
      dailyMinutesGoal: 15,
      targetRetention: 0.9,
      srsPreset: 'standard',
      audioOnlineFallback: false,
      speechRate: 0.9,
      voices: { en: '', ms: '' },
      geminiModel: 'gemini-3.8-flash',
      geminiEndpoint: 'https://generativelanguage.googleapis.com/v1beta/interactions'
    },
    cards: {},
    levelProgress: {},
    legacyCompletedIds: [],
    customLexemes: [],
    customExamples: {},
    flaggedLexemes: {},
    flaggedAudio: [],
    reviewedLexemes: {},
    deletedLexemeIds: [],
    weakPoints: {},
    placementDone: { en: false, ms: false },
    aiCache: {},
    logs: {},
    lastActivity: { en: { levelId: 'EN-A1-01' }, ms: { levelId: 'BM-A1-01' } },
    listeningMaterials: { en: [], ms: [] },
    customScenarios: { en: [], ms: [] },
    practicePrefs: {
      rate: 1.0,
      subMode: 'bi',
      shadowPauseSec: 3.0,
      shadowAutoNext: false
    },
    readingMaterials: { en: [], ms: [] },
    gradedReadingCache: {},
    writingHistory: { en: [], ms: [] }
  };
}

export function getApiKey() { try { return localStorage.getItem(API_KEY_STORAGE) || ''; } catch { return ''; } }
export function setApiKey(key) { try { localStorage.setItem(API_KEY_STORAGE, (key || '').trim()); } catch {} }
export function clearApiKey() { try { localStorage.removeItem(API_KEY_STORAGE); } catch {} }

function inferSkillFromUI() {
  if (typeof document === 'undefined') return 'read';
  const activeRoute = document.querySelector('.nav-btn.active')?.dataset?.route || '';
  if (activeRoute === 'practice') {
    const sub = document.querySelector('.pill.active[data-s]')?.dataset?.s || '';
    if (sub === 'video') {
      const vm = document.querySelector('.pill.active[data-vm]')?.dataset?.vm || '';
      if (vm === 'shadow' || vm === 'assess') return 'speak';
      return 'listen';
    }
    if (sub === 'reading') {
      const rw = document.querySelector('.pill.active[data-rw]')?.dataset?.rw || '';
      if (rw === 'write' || rw === 'spell') return 'write';
      return 'read';
    }
    if (sub === 'speak' || sub === 'scenario') return 'speak';
  }
  if (activeRoute === 'map') {
    const stageBtn = document.querySelector('.stage-tab.active')?.textContent || '';
    if (stageBtn.includes('音标') || stageBtn.includes('发音')) return 'listen';
    return 'read';
  }
  return 'read';
}

class StorageEngine {
  constructor() {
    this.db = null;
    this.degraded = false;
    this.state = getDefaultState();
  }

  async init() {
    if (!('indexedDB' in window)) {
      this.degraded = true;
      return this.loadFallback();
    }
    try {
      this.db = await new Promise((resolve, reject) => {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = () => {
          const d = req.result;
          if (!d.objectStoreNames.contains('kv')) d.createObjectStore('kv');
          if (!d.objectStoreNames.contains('backups')) d.createObjectStore('backups', { keyPath: 'id' });
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
      const saved = await this.getKV('app_state');
      this.state = saved ? this.mergeDefaults(saved) : getDefaultState();
    } catch {
      this.degraded = true;
      this.loadFallback();
    }
    return this.state;
  }

  mergeDefaults(saved) {
    const def = getDefaultState();
    return {
      ...def,
      ...saved,
      settings: { ...def.settings, ...(saved.settings || {}), voices: { ...def.settings.voices, ...(saved.settings?.voices || {}) } },
      customExamples: { ...(saved.customExamples || {}) },
      flaggedLexemes: { ...(saved.flaggedLexemes || {}) },
      reviewedLexemes: { ...(saved.reviewedLexemes || {}) },
      deletedLexemeIds: Array.isArray(saved.deletedLexemeIds) ? saved.deletedLexemeIds : [],
      placementDone: { ...def.placementDone, ...(saved.placementDone || {}) },
      lastActivity: { ...def.lastActivity, ...(saved.lastActivity || {}) },
      listeningMaterials: {
        en: Array.isArray(saved.listeningMaterials?.en) ? saved.listeningMaterials.en : [],
        ms: Array.isArray(saved.listeningMaterials?.ms) ? saved.listeningMaterials.ms : []
      },
      customScenarios: {
        en: Array.isArray(saved.customScenarios?.en) ? saved.customScenarios.en : [],
        ms: Array.isArray(saved.customScenarios?.ms) ? saved.customScenarios.ms : []
      },
      practicePrefs: { ...def.practicePrefs, ...(saved.practicePrefs || {}) },
      readingMaterials: {
        en: Array.isArray(saved.readingMaterials?.en) ? saved.readingMaterials.en : [],
        ms: Array.isArray(saved.readingMaterials?.ms) ? saved.readingMaterials.ms : []
      },
      gradedReadingCache: { ...(saved.gradedReadingCache || {}) },
      writingHistory: {
        en: Array.isArray(saved.writingHistory?.en) ? saved.writingHistory.en : [],
        ms: Array.isArray(saved.writingHistory?.ms) ? saved.writingHistory.ms : []
      }
    };
  }

  loadFallback() {
    try {
      const raw = localStorage.getItem(FALLBACK_KEY);
      this.state = raw ? this.mergeDefaults(JSON.parse(raw)) : getDefaultState();
    } catch {
      this.state = getDefaultState();
    }
    return this.state;
  }

  async getKV(key) {
    if (this.degraded || !this.db) return null;
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction('kv', 'readonly');
      const req = tx.objectStore('kv').get(key);
      req.onsuccess = () => resolve(req.result ?? null);
      req.onerror = () => reject(req.error);
    });
  }

  async setKV(key, val) {
    if (this.degraded || !this.db) {
      try { localStorage.setItem(FALLBACK_KEY, JSON.stringify(val)); } catch {}
      return;
    }
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction('kv', 'readwrite');
      tx.objectStore('kv').put(val, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async save() { await this.setKV('app_state', this.state); }

  async createBackup(label = '自动备份') {
    const snap = { id: `bk_${Date.now()}`, label, at: Date.now(), schemaVersion: this.state.schemaVersion, payload: JSON.parse(JSON.stringify(this.state)) };
    if (this.degraded || !this.db) {
      try {
        const list = JSON.parse(localStorage.getItem('echolingua_v4_backups') || '[]');
        list.unshift(snap);
        localStorage.setItem('echolingua_v4_backups', JSON.stringify(list.slice(0, 5)));
      } catch {}
      return snap;
    }
    await new Promise((resolve, reject) => {
      const tx = this.db.transaction('backups', 'readwrite');
      tx.objectStore('backups').put(snap);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    const all = await this.listBackups();
    if (all.length > 5) {
      const toDel = all.slice(5);
      await new Promise((resolve, reject) => {
        const tx = this.db.transaction('backups', 'readwrite');
        toDel.forEach((b) => tx.objectStore('backups').delete(b.id));
        tx.oncomplete = () => resolve();
      });
    }
    return snap;
  }

  async listBackups() {
    if (this.degraded || !this.db) {
      try { return JSON.parse(localStorage.getItem('echolingua_v4_backups') || '[]'); } catch { return []; }
    }
    const items = await new Promise((resolve) => {
      const tx = this.db.transaction('backups', 'readonly');
      const req = tx.objectStore('backups').getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => resolve([]);
    });
    return items.sort((a, b) => b.at - a.at);
  }

  async restoreBackup(id) {
    const list = await this.listBackups();
    const target = list.find((b) => b.id === id);
    if (!target) return false;
    this.state = this.mergeDefaults(target.payload);
    await this.save();
    return true;
  }

  todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  recordStudy({ newDelta = 0, reviewDelta = 0, seconds = 0, correct = 0, total = 0, skill = '' }) {
    const k = this.todayKey();
    const log = this.state.logs[k] || {
      newCount: 0,
      reviewCount: 0,
      seconds: 0,
      correct: 0,
      total: 0,
      skills: { listen: 0, speak: 0, read: 0, write: 0 },
      skillAcc: {
        listen: { c: 0, t: 0 },
        speak: { c: 0, t: 0 },
        read: { c: 0, t: 0 },
        write: { c: 0, t: 0 }
      }
    };
    if (!log.skills) log.skills = { listen: 0, speak: 0, read: 0, write: 0 };
    if (!log.skillAcc) {
      log.skillAcc = {
        listen: { c: 0, t: 0 },
        speak: { c: 0, t: 0 },
        read: { c: 0, t: 0 },
        write: { c: 0, t: 0 }
      };
    }

    log.newCount += newDelta;
    log.reviewCount += reviewDelta;
    log.seconds += seconds;
    log.correct += correct;
    log.total += total;

    const validSkills = ['listen', 'speak', 'read', 'write'];
    const sk = validSkills.includes(skill) ? skill : inferSkillFromUI();
    log.skills[sk] = (log.skills[sk] || 0) + seconds;
    if (total > 0) {
      log.skillAcc[sk] = log.skillAcc[sk] || { c: 0, t: 0 };
      log.skillAcc[sk].c += correct;
      log.skillAcc[sk].t += total;
    }

    this.state.logs[k] = log;
  }
}

export const DB = new StorageEngine();