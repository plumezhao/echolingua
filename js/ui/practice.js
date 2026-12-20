// ============================================================
// UI: 听说读模块（情景对话 / 阶段4 读与写 / 阶段3 字幕精听 / 口语造句）
// 互动增强 1：情景对话支持 6 组内置切换 + 编辑/新建/删除/恢复 + Gemini 一键造情景 + 藏中文/角色扮演/连播
// 互动增强 2：字幕精听新增「🧠 听译猜意」模式（先藏中文 → 输入猜意 → 本地即时评判 + 可选 AI 语义细评 → 揭晓中文）
// 阶段 3/4 原有能力全部保留
// ============================================================
import { DB } from '../storage.js';
import { LEGACY_CONTENT } from '../../data/lexemes/seed-core.js';
import {
  findLexemeByText,
  getLexeme,
  normalizeLexeme,
  rebuildLexemeRegistry,
  getDictLinks
} from '../model.js';
import { AudioEngine } from '../audio.js';
import { callGemini } from '../ai.js';
import { addLexemeToSRS } from './srs-view.js';
import { renderReadingWriting } from './reading-writing.js';
import { parseJsonFromAi } from '../reading-writing-utils.js';
import {
  extractYouTubeId,
  formatTime,
  parseSubtitles,
  tokenizeWords,
  alignWords,
  loadYouTubeIframeAPI,
  isSpeechRecognitionSupported,
  buildPronunciationReviewPrompt,
  evaluateChineseTranslation,
  buildTranslationJudgePrompt
} from '../listening-utils.js';

const EXTRA_BUILTIN_SCENARIOS = {
  en: [
    {
      id: 'builtin_en_dispatch',
      title: '骑手派单 / 核对地址与送达凭证',
      lines: [
        { sp: '你', text: 'Hi, the parcel is ready at our Kuchai Lama warehouse. Can you pick it up around ten?', zh: '你好，包裹已经在旧古仔仓库准备好了。你十点左右能来取件吗？' },
        { sp: '骑手', text: 'Sure, I am nearby. Please confirm the receiver address and phone number.', zh: '没问题，我就在附近。请确认一下收件人地址和电话号码。' },
        { sp: '你', text: 'I just sent the pinned location. Please take a clear photo after delivery.', zh: '我刚把定位发过去了。送到后请拍一张清晰的送达凭证照片。' },
        { sp: '骑手', text: 'Got it. I will update you once the customer receives the box.', zh: '收到，客户签收礼盒后我马上通知你。' }
      ]
    },
    {
      id: 'builtin_en_rent',
      title: '租房沟通 / 押金与维修',
      lines: [
        { sp: '你', text: 'Hi, does the monthly rent include Wi-Fi and parking?', zh: '你好，月租包含无线网络和停车位吗？' },
        { sp: '房东', text: 'Wi-Fi is included, and the security deposit is two months of rent.', zh: '包含网络，押金是两个月房租。' },
        { sp: '你', text: 'By the way, the air conditioner in the bedroom is a bit loud. Could we fix it before move-in?', zh: '顺便问一下，卧室空调有点响。入住前可以修一下吗？' },
        { sp: '房东', text: 'No problem, I will schedule a technician this Thursday morning.', zh: '没问题，我安排维修师傅这周四上午过来。' }
      ]
    },
    {
      id: 'builtin_en_travel',
      title: '旅行出行 / 酒店入住与问路',
      lines: [
        { sp: '前台', text: 'Welcome! May I have your passport and booking confirmation?', zh: '欢迎光临！请问可以出示您的护照和预订确认单吗？' },
        { sp: '你', text: 'Here you go. Could I request a quiet room away from the elevator?', zh: '给您。我可以申请一间远离电梯的安静房间吗？' },
        { sp: '前台', text: 'Of course. Breakfast is served from seven to ten on the second floor.', zh: '当然可以。早餐在二楼，供应时间是七点到十点。' },
        { sp: '你', text: 'Thank you. How long does it take to walk to the nearest MRT station?', zh: '谢谢。走到最近的地铁站大概需要多久？' }
      ]
    },
    {
      id: 'builtin_en_support',
      title: '客户售后 / 延误致歉与确认',
      lines: [
        { sp: '你', text: 'Hello, heavy rain is causing traffic delays today. Your order may arrive thirty minutes late.', zh: '您好，今天大雨造成交通拥堵，您的订单可能会晚到三十分钟。' },
        { sp: '客户', text: 'Thanks for letting me know. Will it still arrive before six?', zh: '谢谢提前告诉我。六点之前还能送到吗？' },
        { sp: '你', text: 'Yes, the rider is already on the way and should reach your lobby by five thirty.', zh: '可以的，骑手已经在路上了，预计五点半前抵达您的大堂。' },
        { sp: '客户', text: 'Great, please ask the rider to call me at the guardhouse.', zh: '好的，请让骑手到保安亭时给我打电话。' }
      ]
    }
  ],
  ms: [
    {
      id: 'builtin_ms_dispatch',
      title: '骑手取件 / 核对地址与送达凭证',
      lines: [
        { sp: '你', text: 'Hai bang, bungkusan sudah siap di gudang Kuchai Lama. Boleh ambil pukul sepuluh?', zh: '大哥你好，包裹在旧古仔仓库准备好了。十点可以来取吗？' },
        { sp: '骑手', text: 'Boleh, saya dekat sini saja. Tolong sahkan alamat dan nombor pelanggan.', zh: '可以，我就在附近。请确认一下客户地址和电话号码。' },
        { sp: '你', text: 'Saya sudah hantar lokasi. Lepas sampai, tolong ambil gambar bukti penghantaran ya.', zh: '定位已经发你了。送到后麻烦拍一张送达凭证照片。' },
        { sp: '骑手', text: 'Baik, nanti pelanggan terima barang saya terus maklumkan.', zh: '好的，等客户收到货我立刻通知你。' }
      ]
    },
    {
      id: 'builtin_ms_rent',
      title: '租房沟通 / 押金与维修',
      lines: [
        { sp: '你', text: 'Selamat petang, sewa bulanan ini sudah termasuk bil internet ke?', zh: '下午好，这个月租已经包含网费了吗？' },
        { sp: '房东', text: 'Ya, internet percuma. Deposit sewa ialah dua bulan dan kontrak satu tahun.', zh: '是的，网络免费。押金两个月，合约一年。' },
        { sp: '你', text: 'Boleh tolong baiki lampu bilik mandi sebelum saya masuk minggu depan?', zh: '下周我入住前，可以帮忙把浴室的灯修一下吗？' },
        { sp: '房东', text: 'Boleh, saya akan suruh pekerja baiki esok pagi.', zh: '可以，我明天早上安排工人去修。' }
      ]
    },
    {
      id: 'builtin_ms_grab',
      title: '出行沟通 / Grab 上车与 MRT 换乘',
      lines: [
        { sp: '你', text: 'Bang, saya tunggu di depan lobi utama. Kereta sudah dekat ke?', zh: '大哥，我在主大堂前面等。车已经快到了吗？' },
        { sp: '司机', text: 'Ya, lagi dua minit sampai. Jalan depan sedikit sesak sebab hujan.', zh: '是的，还有两分钟到。前面下雨有点堵车。' },
        { sp: '你', text: 'Tak apa, boleh berhenti di tepi pintu masuk stesen MRT ya.', zh: '没关系，停在地铁站入口旁边就可以。' },
        { sp: '司机', text: 'Baik, nanti saya berhenti di kawasan turunkan penumpang.', zh: '好的，等下我停在落客区。' }
      ]
    },
    {
      id: 'builtin_ms_supplier',
      title: '供应商沟通 / 库存补货与发票',
      lines: [
        { sp: '你', text: 'Selamat pagi, stok cenderamata minggu ini masih mencukupi ke?', zh: '早上好，这周的伴手礼库存还充足吗？' },
        { sp: '供应商', text: 'Masih ada lima puluh kotak. Bila pasukan anda mahu kami menghantar?', zh: '还有五十盒现货。你们团队希望我们什么时候送货？' },
        { sp: '你', text: 'Tolong hantar esok sebelum tengah hari dan sertakan invois sekali.', zh: '请明天中午前送到，并把发票一起附上。' },
        { sp: '供应商', text: 'Baik, kami akan semak senarai pesanan dan hantar resit selepas bayaran.', zh: '好的，我们会核对订单清单，付款后把收据发给您。' }
      ]
    }
  ]
};

let subTab = 'scenario'; // scenario | reading | video | speak
let videoMode = 'browse'; // browse | translate | dictation | shadow | assess
let activeMaterialIdByLang = { en: 'builtin', ms: 'builtin' };
let activeCueIdx = 0;
let singleLoop = false;
let showImportBox = false;
let editingMaterialId = '';

// 情景对话交互状态
let activeScenarioIdByLang = { en: '', ms: '' };
let scenarioHideZh = false;
let scenarioRoleplay = false;
let scenarioRevealedLines = new Set();
let scenarioFormMode = ''; // '' | 'edit' | 'new' | 'ai'
let scenarioDraft = null;

// 字幕听译猜意状态
let translateShowSource = true;

const runtime = {
  mountEl: null,
  ytPlayer: null,
  ytReady: false,
  ytVideoId: '',
  pollTimer: null,
  ttsLoopActive: false,
  scenarioPlaying: false,
  shadowActive: false,
  shadowTimer: null,
  recognition: null,
  isRecording: false,
  micFallbackReason: '',
  manualSelfMode: false
};

function escHtml(str = '') {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function cleanupRuntime({ keepPlayer = false } = {}) {
  if (runtime.pollTimer) { clearInterval(runtime.pollTimer); runtime.pollTimer = null; }
  if (runtime.shadowTimer) { clearInterval(runtime.shadowTimer); runtime.shadowTimer = null; }
  runtime.shadowActive = false;
  runtime.ttsLoopActive = false;
  runtime.scenarioPlaying = false;
  if (runtime.recognition) {
    try { runtime.recognition.onresult = null; runtime.recognition.onerror = null; runtime.recognition.onend = null; runtime.recognition.abort(); } catch {}
    runtime.recognition = null;
  }
  runtime.isRecording = false;
  AudioEngine.stop();

  if (!keepPlayer && runtime.ytPlayer) {
    try { runtime.ytPlayer.destroy(); } catch {}
    runtime.ytPlayer = null;
    runtime.ytReady = false;
    runtime.ytVideoId = '';
  }
}

function linkifyWords(text, lang) {
  return String(text || '').split(/(\b[A-Za-z][A-Za-z'-]*\b)/).map((part) => {
    if (!/^[A-Za-z][A-Za-z'-]*$/.test(part)) return escHtml(part);
    const lx = findLexemeByText(part, lang);
    if (lx) return `<span class="word-tap" data-open-lex="${lx.id}">${escHtml(part)}</span>`;
    return `<span class="word-raw" data-lookup-word="${escHtml(part)}">${escHtml(part)}</span>`;
  }).join('');
}

function bindWordClicks(scopeEl, lang) {
  scopeEl.querySelectorAll('[data-open-lex]').forEach((el) => {
    el.onclick = (e) => { e.stopPropagation(); window.App.openLexemeModal(el.dataset.openLex); };
  });
  scopeEl.querySelectorAll('[data-lookup-word]').forEach((el) => {
    el.onclick = (e) => { e.stopPropagation(); openQuickWordAddModal(el.dataset.lookupWord, lang); };
  });
}

function openQuickWordAddModal(word, lang) {
  const clean = String(word || '').trim();
  if (!clean) return;
  const existing = findLexemeByText(clean, lang);
  if (existing) { window.App.openLexemeModal(existing.id); return; }
  const links = getDictLinks({ lemma: clean, lang });
  const root = window.App.openModal({ layer: 2, onClose: () => AudioEngine.stop() });
  root.innerHTML = `
    <div class="modal-sheet">
      <div class="between">
        <div><strong style="font-size:20px">${escHtml(clean)}</strong> <span class="tag">${lang === 'en' ? 'EN 未收录词' : 'BM 未收录词'}</span></div>
        <button id="qw-close" class="btn btn-sm">关闭</button>
      </div>
      <div class="row mt12">
        <button id="qw-play" class="btn btn-audio">🔊 听发音</button>
        ${links.map((d) => `<a class="btn btn-sm" href="${d.url}" target="_blank" rel="noopener">📖 ${d.name}</a>`).join('')}
      </div>
      <div class="mt12">
        <label class="muted">快速填一句中文释义并一键加入 SRS 词库：</label>
        <input id="qw-gloss" class="input mt8" placeholder="输入简短中文释义（可留空先记为待补充）" />
        <button id="qw-add" class="btn btn-primary btn-block mt8">+ 建卡并加入 SRS</button>
      </div>
    </div>`;
  root.querySelector('#qw-close').onclick = () => window.App.closeModal({ layer: 2 });
  root.querySelector('#qw-play').onclick = () => AudioEngine.play({ text: clean, lang, settings: DB.state.settings });
  root.querySelector('#qw-add').onclick = async () => {
    const gloss = root.querySelector('#qw-gloss').value.trim() || '精听生词（待补充释义）';
    await createCustomWordAndAddSRS(clean, lang, gloss);
    window.App.closeModal({ layer: 2 });
    window.App.toast(`已将 ${clean} 加入自定义词库与 SRS`);
  };
}

async function createCustomWordAndAddSRS(word, lang, gloss = '精听错词（待补充释义）', exampleText = '') {
  const existing = findLexemeByText(word, lang);
  if (existing) { addLexemeToSRS(existing.id); return { lexeme: existing, created: false }; }
  const norm = normalizeLexeme({
    lang,
    lemma: word,
    glosses: [gloss],
    examples: exampleText ? [{ text: exampleText, translation: '', gloss }] : [],
    source: 'custom',
    needsReview: lang === 'ms'
  });
  if (!DB.state.customLexemes.some((c) => c.id === norm.id)) DB.state.customLexemes.push(norm);
  rebuildLexemeRegistry(DB.state.customLexemes);
  addLexemeToSRS(norm.id);
  await DB.save();
  return { lexeme: norm, created: true };
}

function addErrorWordsToSRS(words, lang) {
  const added = [];
  const unknown = [];
  const seen = new Set();
  (words || []).forEach((w) => {
    const key = String(w || '').toLowerCase();
    if (!key || seen.has(key)) return;
    seen.add(key);
    const lx = findLexemeByText(w, lang);
    if (lx) { addLexemeToSRS(lx.id); added.push(lx); }
    else unknown.push(w);
  });
  return { added, unknown };
}

export function renderPractice(container) {
  cleanupRuntime();
  runtime.mountEl = container;
  const lang = DB.state.lang;

  container.innerHTML = `
    <div class="pill-row" style="margin-bottom:10px">
      <button class="pill ${subTab === 'scenario' ? 'active' : ''}" data-s="scenario">💬 情景对话</button>
      <button class="pill ${subTab === 'reading' ? 'active' : ''}" data-s="reading">📖 读与写</button>
      <button class="pill ${subTab === 'video' ? 'active' : ''}" data-s="video">🎬 字幕精听</button>
      <button class="pill ${subTab === 'speak' ? 'active' : ''}" data-s="speak">🎙️ 口语造句</button>
    </div>
    <div id="prac-body"></div>`;

  container.querySelectorAll('.pill[data-s]').forEach((b) => {
    b.onclick = () => {
      if (subTab !== b.dataset.s) {
        subTab = b.dataset.s;
        scenarioFormMode = '';
        scenarioDraft = null;
        renderPractice(container);
      }
    };
  });

  const body = container.querySelector('#prac-body');
  if (subTab === 'scenario') {
    renderScenario(body, lang);
    bindWordClicks(body, lang);
  } else if (subTab === 'reading') {
    renderReadingWriting(body, lang);
  } else if (subTab === 'video') {
    renderVideoWorkbench(body, lang);
    bindWordClicks(body, lang);
  } else {
    renderSpeak(body, lang);
    bindWordClicks(body, lang);
  }
}

// ============================================================
// 1. 情景对话（自由切换 + 6 组内置 + 编辑/新建/删除/恢复 + AI 一键生成 + 藏中文/角色扮演/连播）
// ============================================================
function getBuiltinScenarios(lang) {
  const legacy = (LEGACY_CONTENT.scenarios?.[lang] || []).map((sc, i) => ({
    id: `builtin_${lang}_legacy_${i}`,
    title: sc.title,
    lines: (sc.lines || []).map((l) => ({ sp: l.sp || '对方', text: l.text || '', zh: l.zh || '' })),
    isBuiltin: true
  }));
  const extra = (EXTRA_BUILTIN_SCENARIOS[lang] || []).map((sc) => ({
    ...sc,
    lines: sc.lines.map((l) => ({ ...l })),
    isBuiltin: true
  }));
  return [...legacy, ...extra];
}

function getAllScenariosForLang(lang) {
  const builtins = getBuiltinScenarios(lang);
  const customArr = Array.isArray(DB.state.customScenarios?.[lang]) ? DB.state.customScenarios[lang] : [];
  const overrideMap = new Map();
  const pureCustom = [];

  customArr.forEach((item) => {
    if (!item || !item.id) return;
    if (builtins.some((b) => b.id === item.id)) overrideMap.set(item.id, item);
    else pureCustom.push({ ...item, isBuiltin: false, isOverridden: false });
  });

  const mergedBuiltins = builtins.map((b) => {
    const ov = overrideMap.get(b.id);
    return ov
      ? { ...ov, id: b.id, isBuiltin: true, isOverridden: true }
      : { ...b, isBuiltin: true, isOverridden: false };
  });

  return [...pureCustom, ...mergedBuiltins];
}

function isUserRoleSpeaker(sp = '', idx = 0) {
  const clean = String(sp || '').trim().toLowerCase();
  if (clean === '你' || clean === '我' || clean === 'you' || clean === 'me' || clean === 'saya') return true;
  return idx % 2 === 1;
}

function renderScenario(body, lang) {
  const list = getAllScenariosForLang(lang);
  let activeId = activeScenarioIdByLang[lang];
  let current = list.find((s) => s.id === activeId) || list[0];
  if (current) activeScenarioIdByLang[lang] = current.id;

  const hasUserTag = (current?.lines || []).some((l) => {
    const c = String(l.sp || '').trim().toLowerCase();
    return c === '你' || c === '我' || c === 'you' || c === 'saya';
  });

  body.innerHTML = `
    <div class="card">
      <div class="between">
        <strong>💬 情景对话库（${lang === 'en' ? 'EN 英语' : 'BM 马来语'} · 共 ${list.length} 个）</strong>
        <div class="row">
          <button id="sc-btn-new" class="btn btn-sm ${scenarioFormMode === 'new' ? 'btn-primary' : ''}">➕ 新建</button>
          <button id="sc-btn-ai" class="btn btn-sm ${scenarioFormMode === 'ai' ? 'btn-primary' : ''}">✨ AI 造情景</button>
        </div>
      </div>

      <div class="row mt8">
        <select id="sc-select" class="select" style="flex:1">
          ${list.map((sc) => {
            const prefix = sc.isBuiltin
              ? (sc.isOverridden ? '【已修改】' : '【内置】')
              : (sc.source === 'ai' ? '【AI】' : '【自建】');
            return `<option value="${escHtml(sc.id)}" ${sc.id === current?.id ? 'selected' : ''}>${prefix}${escHtml(sc.title)} (${(sc.lines || []).length}句)</option>`;
          }).join('')}
        </select>
      </div>

      ${current ? `
        <div class="row mt8">
          <button id="sc-btn-edit" class="btn btn-sm ${scenarioFormMode === 'edit' ? 'btn-primary' : ''}">✏️ 编辑当前</button>
          ${current.isOverridden ? `<button id="sc-btn-reset" class="btn btn-sm">↩ 恢复默认</button>` : ''}
          ${!current.isBuiltin ? `<button id="sc-btn-del" class="btn btn-sm btn-danger">🗑️ 删除</button>` : ''}
          <button id="sc-play-all" class="btn btn-sm btn-primary" style="margin-left:auto">${runtime.scenarioPlaying ? '⏹️ 停止连播' : '▶️ 连播整段'}</button>
        </div>

        <div class="row mt8">
          <button id="sc-toggle-zh" class="btn btn-sm ${scenarioHideZh ? 'btn-primary' : ''}">${scenarioHideZh ? '🙈 中文已隐藏' : '👁️ 隐藏中文'}</button>
          <button id="sc-toggle-rp" class="btn btn-sm ${scenarioRoleplay ? 'btn-primary' : ''}">${scenarioRoleplay ? '🎭 角色扮演：开' : '🎭 角色扮演'}</button>
        </div>
      ` : ''}
    </div>

    ${scenarioFormMode === 'ai' ? renderScenarioAiForm(lang) : ''}
    ${(scenarioFormMode === 'edit' || scenarioFormMode === 'new') && scenarioDraft ? renderScenarioEditorForm() : ''}

    ${current && !scenarioFormMode ? `
      <div class="card">
        <div class="between">
          <div class="card-title" style="margin:0">${escHtml(current.title)}</div>
          ${lang === 'ms' && !current.isBuiltin ? '<span class="tag tag-warn">待核对</span>' : `<span class="tag">${(current.lines || []).length} 轮</span>`}
        </div>
        ${scenarioRoleplay ? `<div class="muted mt8">🎭 角色扮演已开启：轮到「你」发言时先自己开口说，再点「查看台词」核对并听读。</div>` : `<div class="muted mt8">点击对话中任意外文单词即可查释义并一键加入 SRS。</div>`}

        <div class="mt8">
          ${(current.lines || []).map((ln, idx) => {
            const isMyTurn = hasUserTag
              ? ['你', '我', 'you', 'me', 'saya'].includes(String(ln.sp || '').trim().toLowerCase())
              : isUserRoleSpeaker(ln.sp, idx);
            const hideTarget = scenarioRoleplay && isMyTurn && !scenarioRevealedLines.has(idx);
            const hideZhLine = scenarioHideZh && !scenarioRevealedLines.has(`zh_${idx}`);
            return `
              <div style="padding:10px 0;border-bottom:1px solid var(--border)">
                <div class="between">
                  <div class="row">
                    <strong>${escHtml(ln.sp || '说话人')}</strong>
                    ${scenarioRoleplay && isMyTurn ? '<span class="tag tag-warn">轮到你开口</span>' : ''}
                  </div>
                  <div class="row">
                    <button class="btn btn-sm play-line" data-txt="${escHtml(ln.text)}">🔊 朗读</button>
                    <button class="btn btn-sm slow-line" data-txt="${escHtml(ln.text)}">🐢</button>
                  </div>
                </div>

                ${hideTarget ? `
                  <div class="mt8" style="padding:8px 10px;background:var(--bg);border-radius:10px">
                    <div class="muted">先看着中文提示试着自己说出来：<strong>${escHtml(ln.zh || '（自由回应上一句）')}</strong></div>
                    <button class="btn btn-sm btn-primary mt8 sc-rev-line" data-idx="${idx}">👁️ 查看参考台词</button>
                  </div>
                ` : `
                  <div class="mt8" style="font-size:15px;line-height:1.65">${linkifyWords(ln.text, lang)}</div>
                  ${ln.zh ? (hideZhLine
                    ? `<button class="btn btn-sm mt8 sc-rev-zh" data-idx="${idx}">👁️ 点看中文</button>`
                    : `<div class="muted mt8">${escHtml(ln.zh)}</div>`) : ''}
                `}
              </div>`;
          }).join('')}
        </div>
      </div>
    ` : ''}
  `;

  body.querySelector('#sc-select').onchange = (e) => {
    runtime.scenarioPlaying = false;
    AudioEngine.stop();
    activeScenarioIdByLang[lang] = e.target.value;
    scenarioRevealedLines.clear();
    scenarioFormMode = '';
    scenarioDraft = null;
    renderScenario(body, lang);
    bindWordClicks(body, lang);
  };

  body.querySelector('#sc-btn-new').onclick = () => {
    if (scenarioFormMode === 'new') {
      scenarioFormMode = '';
      scenarioDraft = null;
    } else {
      scenarioFormMode = 'new';
      scenarioDraft = {
        id: '',
        title: '',
        lines: [
          { sp: '对方', text: '', zh: '' },
          { sp: '你', text: '', zh: '' }
        ]
      };
    }
    renderScenario(body, lang);
    bindWordClicks(body, lang);
  };

  body.querySelector('#sc-btn-ai').onclick = () => {
    scenarioFormMode = scenarioFormMode === 'ai' ? '' : 'ai';
    scenarioDraft = null;
    renderScenario(body, lang);
    bindWordClicks(body, lang);
  };

  body.querySelector('#sc-btn-edit')?.addEventListener('click', () => {
    if (!current) return;
    if (scenarioFormMode === 'edit') {
      scenarioFormMode = '';
      scenarioDraft = null;
    } else {
      scenarioFormMode = 'edit';
      scenarioDraft = {
        id: current.id,
        title: current.title,
        isBuiltin: current.isBuiltin,
        lines: (current.lines || []).map((l) => ({ sp: l.sp || '对方', text: l.text || '', zh: l.zh || '' }))
      };
    }
    renderScenario(body, lang);
    bindWordClicks(body, lang);
  });

  body.querySelector('#sc-btn-reset')?.addEventListener('click', async () => {
    if (!current || !confirm(`确定将「${current.title}」恢复为默认内置对话吗？`)) return;
    DB.state.customScenarios[lang] = (DB.state.customScenarios[lang] || []).filter((x) => x.id !== current.id);
    await DB.save();
    window.App.toast('已恢复默认对话');
    renderScenario(body, lang);
    bindWordClicks(body, lang);
  });

  body.querySelector('#sc-btn-del')?.addEventListener('click', async () => {
    if (!current || !confirm(`确定删除自建情景「${current.title}」吗？`)) return;
    DB.state.customScenarios[lang] = (DB.state.customScenarios[lang] || []).filter((x) => x.id !== current.id);
    activeScenarioIdByLang[lang] = '';
    await DB.save();
    window.App.toast('已删除该情景对话');
    renderScenario(body, lang);
    bindWordClicks(body, lang);
  });

  body.querySelector('#sc-toggle-zh')?.addEventListener('click', () => {
    scenarioHideZh = !scenarioHideZh;
    scenarioRevealedLines.clear();
    renderScenario(body, lang);
    bindWordClicks(body, lang);
  });

  body.querySelector('#sc-toggle-rp')?.addEventListener('click', () => {
    scenarioRoleplay = !scenarioRoleplay;
    scenarioRevealedLines.clear();
    renderScenario(body, lang);
    bindWordClicks(body, lang);
  });

  body.querySelector('#sc-play-all')?.addEventListener('click', async () => {
    if (!current) return;
    if (runtime.scenarioPlaying) {
      runtime.scenarioPlaying = false;
      AudioEngine.stop();
      renderScenario(body, lang);
      bindWordClicks(body, lang);
      return;
    }
    runtime.scenarioPlaying = true;
    const btn = body.querySelector('#sc-play-all');
    if (btn) btn.textContent = '⏹️ 停止连播';
    for (const ln of current.lines || []) {
      if (!runtime.scenarioPlaying || !body.isConnected || subTab !== 'scenario') break;
      await AudioEngine.play({ text: ln.text, lang, settings: DB.state.settings });
      if (!runtime.scenarioPlaying) break;
      await new Promise((r) => setTimeout(r, 550));
    }
    runtime.scenarioPlaying = false;
    if (body.isConnected && subTab === 'scenario') {
      const b = body.querySelector('#sc-play-all');
      if (b) b.textContent = '▶️ 连播整段';
    }
  });

  body.querySelectorAll('.play-line').forEach((b) => {
    b.onclick = () => {
      runtime.scenarioPlaying = false;
      AudioEngine.play({ text: b.dataset.txt, lang, settings: DB.state.settings });
    };
  });
  body.querySelectorAll('.slow-line').forEach((b) => {
    b.onclick = () => {
      runtime.scenarioPlaying = false;
      AudioEngine.play({ text: b.dataset.txt, lang, settings: DB.state.settings, rate: 0.75 });
    };
  });
  body.querySelectorAll('.sc-rev-line').forEach((b) => {
    b.onclick = () => {
      scenarioRevealedLines.add(Number(b.dataset.idx));
      renderScenario(body, lang);
      bindWordClicks(body, lang);
    };
  });
  body.querySelectorAll('.sc-rev-zh').forEach((b) => {
    b.onclick = () => {
      scenarioRevealedLines.add(`zh_${b.dataset.idx}`);
      renderScenario(body, lang);
      bindWordClicks(body, lang);
    };
  });

  if (scenarioFormMode === 'edit' || scenarioFormMode === 'new') {
    bindScenarioEditorEvents(body, lang);
  } else if (scenarioFormMode === 'ai') {
    bindScenarioAiEvents(body, lang);
  }
}

function renderScenarioEditorForm() {
  const d = scenarioDraft;
  return `
    <div class="card">
      <div class="between">
        <strong>${scenarioFormMode === 'new' ? '➕ 新建情景对话' : '✏️ 编辑情景对话'}</strong>
        <button id="sc-ed-cancel" class="btn btn-sm">取消</button>
      </div>
      <input id="sc-ed-title" class="input mt8" value="${escHtml(d.title)}" placeholder="情景标题（如：诊所挂号问诊 / 仓库清点货盘）" />

      <div id="sc-ed-lines" class="mt8">
        ${d.lines.map((ln, i) => `
          <div style="padding:10px;background:var(--bg);border-radius:12px;margin-top:8px">
            <div class="between">
              <strong>第 ${i + 1} 句</strong>
              ${d.lines.length > 1 ? `<button type="button" class="btn btn-sm btn-danger sc-ed-del-line" data-i="${i}">删行</button>` : ''}
            </div>
            <input class="input mt8 sc-ed-sp" data-i="${i}" value="${escHtml(ln.sp)}" placeholder="说话人（如：对方 / 你 / 店员 / 骑手）" />
            <input class="input mt8 sc-ed-txt" data-i="${i}" value="${escHtml(ln.text)}" placeholder="目标语台词（必填）" />
            <input class="input mt8 sc-ed-zh" data-i="${i}" value="${escHtml(ln.zh)}" placeholder="中文译文（选填，用于藏中文/角色扮演提示）" />
          </div>
        `).join('')}
      </div>

      <div class="row mt12">
        <button id="sc-ed-add-line" type="button" class="btn">+ 添加一句台词</button>
        <button id="sc-ed-save" type="button" class="btn btn-primary" style="flex:1">💾 保存情景对话</button>
      </div>
    </div>`;
}

function bindScenarioEditorEvents(body, lang) {
  const syncDraftFromDom = () => {
    scenarioDraft.title = body.querySelector('#sc-ed-title')?.value || '';
    body.querySelectorAll('.sc-ed-sp').forEach((el) => {
      const idx = Number(el.dataset.i);
      if (scenarioDraft.lines[idx]) scenarioDraft.lines[idx].sp = el.value;
    });
    body.querySelectorAll('.sc-ed-txt').forEach((el) => {
      const idx = Number(el.dataset.i);
      if (scenarioDraft.lines[idx]) scenarioDraft.lines[idx].text = el.value;
    });
    body.querySelectorAll('.sc-ed-zh').forEach((el) => {
      const idx = Number(el.dataset.i);
      if (scenarioDraft.lines[idx]) scenarioDraft.lines[idx].zh = el.value;
    });
  };

  body.querySelector('#sc-ed-cancel').onclick = () => {
    scenarioFormMode = '';
    scenarioDraft = null;
    renderScenario(body, lang);
    bindWordClicks(body, lang);
  };

  body.querySelector('#sc-ed-add-line').onclick = () => {
    syncDraftFromDom();
    const lastSp = scenarioDraft.lines[scenarioDraft.lines.length - 1]?.sp || '';
    const nextSp = lastSp === '你' ? '对方' : '你';
    scenarioDraft.lines.push({ sp: nextSp, text: '', zh: '' });
    renderScenario(body, lang);
    bindWordClicks(body, lang);
  };

  body.querySelectorAll('.sc-ed-del-line').forEach((btn) => {
    btn.onclick = () => {
      syncDraftFromDom();
      scenarioDraft.lines.splice(Number(btn.dataset.i), 1);
      renderScenario(body, lang);
      bindWordClicks(body, lang);
    };
  });

  body.querySelector('#sc-ed-save').onclick = async () => {
    syncDraftFromDom();
    const title = scenarioDraft.title.trim();
    const lines = scenarioDraft.lines
      .map((l) => ({ sp: (l.sp || '对方').trim(), text: (l.text || '').trim(), zh: (l.zh || '').trim() }))
      .filter((l) => l.text);
    if (!title) { window.App.toast('请先填写情景标题'); return; }
    if (!lines.length) { window.App.toast('请至少填写一句目标语台词'); return; }

    const id = scenarioDraft.id || `sc_${lang}_${Date.now()}`;
    const arr = Array.isArray(DB.state.customScenarios[lang]) ? DB.state.customScenarios[lang] : [];
    const entry = { id, title, lines, source: scenarioDraft.isBuiltin ? 'override' : 'custom', updatedAt: Date.now() };
    const idx = arr.findIndex((x) => x.id === id);
    if (idx >= 0) arr[idx] = entry;
    else arr.unshift(entry);
    DB.state.customScenarios[lang] = arr;
    activeScenarioIdByLang[lang] = id;
    scenarioFormMode = '';
    scenarioDraft = null;
    await DB.save();
    window.App.toast('情景对话已保存');
    renderScenario(body, lang);
    bindWordClicks(body, lang);
  };
}

function renderScenarioAiForm(lang) {
  return `
    <div class="card">
      <div class="between">
        <strong>✨ Gemini 一键生成实战情景对话</strong>
        <button id="sc-ai-cancel" class="btn btn-sm">收起</button>
      </div>
      <input id="sc-ai-topic" class="input mt8" placeholder="${lang === 'ms' ? '输入场景，如：在诊所看病、夜市砍价、跟快递员核对包裹、银行办卡' : '输入场景，如：跟供应商谈供货价格、酒店延迟退房、咖啡店点单、租房报修'}" />
      <div class="row mt8">
        <select id="sc-ai-cefr" class="select" style="flex:1">
          <option value="A1">难度：A1 基础</option>
          <option value="A2" selected>难度：A2 日常实用</option>
          <option value="B1">难度：B1 职场进阶</option>
          ${lang === 'en' ? '<option value="B2">难度：B2 商务流利</option>' : ''}
        </select>
        <select id="sc-ai-turns" class="select" style="flex:1">
          <option value="4">4 句（简短）</option>
          <option value="6" selected>6 句（标准）</option>
          <option value="8">8 句（完整）</option>
        </select>
      </div>
      <button id="sc-ai-run" class="btn btn-primary btn-block mt12">✨ 生成并保存到我的情景库</button>
      <div id="sc-ai-status" class="mt8"></div>
    </div>`;
}

function bindScenarioAiEvents(body, lang) {
  body.querySelector('#sc-ai-cancel').onclick = () => {
    scenarioFormMode = '';
    renderScenario(body, lang);
    bindWordClicks(body, lang);
  };
  body.querySelector('#sc-ai-run').onclick = async () => {
    const topic = body.querySelector('#sc-ai-topic').value.trim();
    if (!topic) { window.App.toast('请先输入想要生成的对话场景'); return; }
    const cefr = body.querySelector('#sc-ai-cefr').value;
    const turns = Number(body.querySelector('#sc-ai-turns').value) || 6;
    const stEl = body.querySelector('#sc-ai-status');
    const btn = body.querySelector('#sc-ai-run');
    btn.disabled = true;
    stEl.innerHTML = '<div class="muted">✨ 正在调用 Gemini 编写情景对话...</div>';

    try {
      const langDesc = lang === 'ms' ? '标准马来西亚日常马来语（Bahasa Melayu）' : '地道美式英语（General American）';
      const prompt = [
        `请围绕场景「${topic}」编写一段 ${turns} 句的 ${cefr} 难度${langDesc}实战双人对话。`,
        '要求：一方说话人标记为「你」，另一方按角色命名（如店员/房东/骑手/供应商/对方）；对话自然实用，可直接开口套用。',
        '请严格只输出纯 JSON（不要多余文字）：',
        '{',
        '  "title": "简短中文情景标题（6-16字）",',
        '  "lines": [',
        '    { "sp": "对方", "text": "目标语台词", "zh": "自然简体中文翻译" },',
        '    { "sp": "你", "text": "目标语台词", "zh": "自然简体中文翻译" }',
        '  ]',
        '}'
      ].join('\n');

      const res = await callGemini({ prompt, mode: 'realtime', retries: 1, timeoutMs: 24000 });
      const parsed = parseJsonFromAi(res.text);
      if (!parsed || !Array.isArray(parsed.lines) || !parsed.lines.length) {
        throw new Error('AI 返回格式解析失败，请再点一次生成。');
      }
      const lines = parsed.lines
        .map((l) => ({ sp: String(l.sp || '对方').trim(), text: String(l.text || '').trim(), zh: String(l.zh || '').trim() }))
        .filter((l) => l.text);
      if (!lines.length) throw new Error('生成结果中未包含有效台词，请重试。');

      const id = `sc_ai_${lang}_${Date.now()}`;
      const entry = {
        id,
        title: String(parsed.title || topic).trim(),
        lines,
        source: 'ai',
        updatedAt: Date.now()
      };
      const arr = Array.isArray(DB.state.customScenarios[lang]) ? DB.state.customScenarios[lang] : [];
      arr.unshift(entry);
      DB.state.customScenarios[lang] = arr;
      activeScenarioIdByLang[lang] = id;
      scenarioFormMode = '';
      await DB.save();
      window.App.toast(`已生成并保存情景：${entry.title}`);
      renderScenario(body, lang);
      bindWordClicks(body, lang);
    } catch (err) {
      btn.disabled = false;
      stEl.innerHTML = `<div class="feedback-box bad">${escHtml(err.message)}</div>`;
    }
  };
}

// ============================================================
// 3. 阶段 3 字幕精听与跟读工作台（新增「🧠 听译猜意」模式）
// ============================================================
function getMaterialsForLang(lang) {
  const builtinSrc = LEGACY_CONTENT.videos[lang];
  const builtin = {
    id: 'builtin',
    title: builtinSrc.title,
    youtubeId: '',
    hasTimestamps: false,
    isBuiltin: true,
    cues: builtinSrc.cues.map((c, idx) => ({ start: idx * 4, end: (idx + 1) * 4, text: c.text, zh: c.zh || '' })),
    rawSubtitles: builtinSrc.cues.map((c) => `${c.text}\t${c.zh || ''}`).join('\n')
  };
  const custom = (DB.state.listeningMaterials?.[lang] || []).map((m) => ({ ...m, isBuiltin: false }));
  return [builtin, ...custom];
}

function getCurrentMaterial(lang) {
  const list = getMaterialsForLang(lang);
  const chosenId = activeMaterialIdByLang[lang] || 'builtin';
  const found = list.find((m) => m.id === chosenId) || list[0];
  activeMaterialIdByLang[lang] = found.id;
  if (activeCueIdx >= found.cues.length) activeCueIdx = 0;
  return { material: found, list };
}

function renderVideoWorkbench(body, lang) {
  const prefs = DB.state.practicePrefs || { rate: 1.0, subMode: 'bi', shadowPauseSec: 3.0, shadowAutoNext: false };
  const { material, list } = getCurrentMaterial(lang);
  const cues = material.cues || [];
  const speeds = [0.5, 0.75, 1.0, 1.25, 1.5];
  const editingMat = editingMaterialId ? list.find((m) => m.id === editingMaterialId && !m.isBuiltin) : null;

  body.innerHTML = `
    <div class="card">
      <div class="between">
        <strong>🎬 精听素材库（${lang === 'en' ? 'EN 英语' : 'BM 马来语'}）</strong>
        <button id="yt-toggle-import" class="btn btn-sm btn-primary">${showImportBox ? '收起导入' : '➕ 导入视频/字幕'}</button>
      </div>
      <div class="row mt8">
        <select id="yt-mat-select" class="select" style="flex:1">
          ${list.map((m) => `<option value="${escHtml(m.id)}" ${m.id === material.id ? 'selected' : ''}>${m.isBuiltin ? '【内置】' : '【自建】'}${escHtml(m.title)}${m.youtubeId ? ' · ▶ YouTube' : ''} (${m.cues.length}句)</option>`).join('')}
        </select>
        ${!material.isBuiltin ? `
          <button id="yt-edit-mat" class="btn btn-sm">✏️ 编辑</button>
          <button id="yt-del-mat" class="btn btn-sm btn-danger">🗑️ 删除</button>
        ` : ''}
      </div>
      <div class="muted mt8">仅通过 YouTube IFrame API 嵌入播放；字幕由你粘贴保存在本地，不抓取不转存视频。</div>
      ${showImportBox ? `
        <div class="mt12" style="padding-top:12px;border-top:1px solid var(--border)">
          <div class="card-title">${editingMat ? '编辑自建精听素材' : '导入新精听素材'}</div>
          <input id="imp-title" class="input" placeholder="素材标题（如：KL Coffee Vlog / 商务英语对话）" value="${escHtml(editingMat?.title || '')}" />
          <input id="imp-yt" class="input mt8" placeholder="YouTube 链接或 11 位 Video ID（可选，留空则用本机 TTS 朗读）" value="${escHtml(editingMat?.youtubeId || '')}" />
          <textarea id="imp-sub" class="textarea mt8" style="min-height:130px" placeholder="粘贴字幕（支持 SRT / VTT / 带时间戳文本或外文<TAB>中文）">${escHtml(editingMat?.rawSubtitles || '')}</textarea>
          <div class="row mt8">
            <button id="imp-sample" type="button" class="btn btn-sm">📋 填入 SRT 示例</button>
            <button id="imp-save" type="button" class="btn btn-primary" style="flex:1">💾 解析并保存素材</button>
          </div>
        </div>` : ''}
    </div>

    ${material.youtubeId ? `
      <div class="card" style="padding:10px">
        <div class="yt-wrap"><div id="yt-player-host"></div></div>
        <div id="yt-status" class="muted mt8">正在初始化 YouTube 播放器...</div>
      </div>` : ''}

    <div class="card">
      <div class="row">
        <button id="ctl-play-cur" class="btn btn-sm btn-primary">🔊 播当前句</button>
        <button id="ctl-stop" class="btn btn-sm">⏹️ 停止</button>
        <button id="ctl-loop" class="btn btn-sm ${singleLoop ? 'btn-success' : ''}">🔁 单句循环：${singleLoop ? '开' : '关'}</button>
      </div>
      <div class="row mt8">
        <span class="muted">变速：</span>
        ${speeds.map((sp) => `<button class="btn btn-sm speed-btn ${Number(prefs.rate) === sp ? 'btn-primary active' : ''}" data-rate="${sp}">${sp}x</button>`).join('')}
      </div>
      <div class="row mt8">
        <span class="muted">字幕：</span>
        ${[['bi','双语'],['target','仅外文'],['zh','仅中文'],['hide','隐藏']].map(([k, label]) => `<button class="btn btn-sm submode-btn ${prefs.subMode === k ? 'btn-primary' : ''}" data-sub="${k}">${label}</button>`).join('')}
      </div>
    </div>

    <div class="pill-row" style="margin-bottom:10px">
      <button class="pill ${videoMode === 'browse' ? 'active' : ''}" data-vm="browse">🎧 精听字幕</button>
      <button class="pill ${videoMode === 'translate' ? 'active' : ''}" data-vm="translate">🧠 听译猜意</button>
      <button class="pill ${videoMode === 'dictation' ? 'active' : ''}" data-vm="dictation">✍️ 听写模式</button>
      <button class="pill ${videoMode === 'shadow' ? 'active' : ''}" data-vm="shadow">🗣️ 影子跟读</button>
      <button class="pill ${videoMode === 'assess' ? 'active' : ''}" data-vm="assess">🎤 跟读评分</button>
    </div>
    <div id="vid-mode-body"></div>
  `;

  const playCue = (idx, rateOverride = null, { loopOverride = null } = {}) => {
    const cue = cues[idx];
    if (!cue) return Promise.resolve(false);
    activeCueIdx = idx;
    const rate = rateOverride || DB.state.practicePrefs.rate || 1.0;
    const useLoop = loopOverride !== null ? loopOverride : singleLoop;

    if (material.youtubeId && runtime.ytPlayer && runtime.ytReady && material.hasTimestamps) {
      AudioEngine.stop();
      try { runtime.ytPlayer.setPlaybackRate(rate); runtime.ytPlayer.seekTo(cue.start, true); runtime.ytPlayer.playVideo(); } catch {}
      highlightActiveCue(body, idx);
      return Promise.resolve(true);
    }

    runtime.ttsLoopActive = false;
    AudioEngine.stop();
    highlightActiveCue(body, idx);
    if (useLoop && videoMode === 'browse') {
      runtime.ttsLoopActive = true;
      (async () => {
        while (runtime.ttsLoopActive && runtime.mountEl?.isConnected && subTab === 'video' && activeCueIdx === idx) {
          await AudioEngine.play({ text: cue.text, lang, settings: DB.state.settings, rate });
          if (!runtime.ttsLoopActive) break;
          await new Promise((r) => setTimeout(r, 650));
        }
      })();
      return Promise.resolve(true);
    }
    return AudioEngine.play({ text: cue.text, lang, settings: DB.state.settings, rate });
  };

  const stopAllPlayback = () => {
    runtime.ttsLoopActive = false;
    runtime.shadowActive = false;
    if (runtime.shadowTimer) { clearInterval(runtime.shadowTimer); runtime.shadowTimer = null; }
    AudioEngine.stop();
    if (runtime.ytPlayer && runtime.ytReady) { try { runtime.ytPlayer.pauseVideo(); } catch {} }
  };

  if (material.youtubeId) initYouTubeForMaterial(body, material, cues);

  body.querySelector('#yt-mat-select').onchange = (e) => {
    cleanupRuntime(); activeMaterialIdByLang[lang] = e.target.value; activeCueIdx = 0; editingMaterialId = '';
    renderVideoWorkbench(body, lang); bindWordClicks(body, lang);
  };
  body.querySelector('#yt-toggle-import').onclick = () => {
    showImportBox = !showImportBox; if (!showImportBox) editingMaterialId = '';
    cleanupRuntime(); renderVideoWorkbench(body, lang); bindWordClicks(body, lang);
  };
  body.querySelector('#yt-edit-mat')?.addEventListener('click', () => {
    editingMaterialId = material.id; showImportBox = true;
    cleanupRuntime(); renderVideoWorkbench(body, lang); bindWordClicks(body, lang);
  });
  body.querySelector('#yt-del-mat')?.addEventListener('click', async () => {
    if (!confirm(`确定删除自建素材「${material.title}」吗？`)) return;
    cleanupRuntime();
    DB.state.listeningMaterials[lang] = (DB.state.listeningMaterials[lang] || []).filter((m) => m.id !== material.id);
    activeMaterialIdByLang[lang] = 'builtin'; activeCueIdx = 0;
    await DB.save(); window.App.toast('已删除该精听素材');
    renderVideoWorkbench(body, lang); bindWordClicks(body, lang);
  });

  if (showImportBox) {
    body.querySelector('#imp-sample').onclick = () => {
      body.querySelector('#imp-sub').value = lang === 'en'
        ? `1\n00:00:01,000 --> 00:00:04,500\nEvery morning, I drink warm water before work.\n每天早上，我上班前都会喝温水。\n\n2\n00:00:05,000 --> 00:00:09,000\nPractice for ten minutes and your voice gets clearer.\n每天练十分钟，你的发音会越来越清晰。`
        : `1\n00:00:01,000 --> 00:00:04,500\nSelamat pagi, saya mahu teh tarik kurang manis satu.\n早上好，我要一杯少糖拉茶。\n\n2\n00:00:05,000 --> 00:00:09,000\nBoleh berhenti di depan lobi utama, bang?\n大哥，可以停在主大堂前面吗？`;
    };
    body.querySelector('#imp-save').onclick = async () => {
      const title = body.querySelector('#imp-title').value.trim() || `精听素材 ${new Date().toLocaleDateString()}`;
      const ytRaw = body.querySelector('#imp-yt').value.trim();
      const youtubeId = ytRaw ? extractYouTubeId(ytRaw) : '';
      if (ytRaw && !youtubeId) { window.App.toast('未识别到有效的 YouTube 链接或 11 位 Video ID，请检查'); return; }
      const rawSubtitles = body.querySelector('#imp-sub').value.trim();
      const parsed = parseSubtitles(rawSubtitles);
      if (!parsed.cues.length) { window.App.toast('请先粘贴有效的 SRT / VTT / 时间戳或文本字幕'); return; }
      const listArr = DB.state.listeningMaterials[lang] || [];
      if (editingMat) {
        const idx = listArr.findIndex((m) => m.id === editingMat.id);
        if (idx >= 0) { listArr[idx] = { ...listArr[idx], title, youtubeId, hasTimestamps: parsed.hasTimestamps, cues: parsed.cues, rawSubtitles, updatedAt: Date.now() }; activeMaterialIdByLang[lang] = editingMat.id; }
      } else {
        const id = `mat_${Date.now()}`;
        listArr.unshift({ id, title, youtubeId, hasTimestamps: parsed.hasTimestamps, cues: parsed.cues, rawSubtitles, createdAt: Date.now() });
        activeMaterialIdByLang[lang] = id;
      }
      DB.state.listeningMaterials[lang] = listArr;
      await DB.save(); showImportBox = false; editingMaterialId = ''; activeCueIdx = 0; cleanupRuntime();
      window.App.toast(`已导入 ${parsed.cues.length} 句字幕（格式：${parsed.format.toUpperCase()}）`);
      renderVideoWorkbench(body, lang); bindWordClicks(body, lang);
    };
  }

  body.querySelector('#ctl-play-cur').onclick = () => playCue(activeCueIdx);
  body.querySelector('#ctl-stop').onclick = stopAllPlayback;
  body.querySelector('#ctl-loop').onclick = () => {
    singleLoop = !singleLoop;
    const btn = body.querySelector('#ctl-loop');
    btn.textContent = `🔁 单句循环：${singleLoop ? '开' : '关'}`;
    btn.classList.toggle('btn-success', singleLoop);
    if (!singleLoop) runtime.ttsLoopActive = false;
  };
  body.querySelectorAll('.speed-btn').forEach((b) => {
    b.onclick = async () => {
      const rate = Number(b.dataset.rate);
      DB.state.practicePrefs.rate = rate; await DB.save();
      body.querySelectorAll('.speed-btn').forEach((x) => { const isOn = Number(x.dataset.rate) === rate; x.classList.toggle('btn-primary', isOn); x.classList.toggle('active', isOn); });
      if (runtime.ytPlayer && runtime.ytReady) { try { runtime.ytPlayer.setPlaybackRate(rate); } catch {} }
    };
  });
  body.querySelectorAll('.submode-btn').forEach((b) => {
    b.onclick = async () => {
      DB.state.practicePrefs.subMode = b.dataset.sub; await DB.save();
      body.querySelectorAll('.submode-btn').forEach((x) => x.classList.toggle('btn-primary', x.dataset.sub === b.dataset.sub));
      renderModePanel();
    };
  });
  body.querySelectorAll('.pill[data-vm]').forEach((b) => {
    b.onclick = () => {
      stopAllPlayback();
      if (runtime.recognition) { try { runtime.recognition.abort(); } catch {} runtime.recognition = null; runtime.isRecording = false; }
      videoMode = b.dataset.vm;
      body.querySelectorAll('.pill[data-vm]').forEach((x) => x.classList.toggle('active', x.dataset.vm === videoMode));
      renderModePanel();
    };
  });

  const modeHost = body.querySelector('#vid-mode-body');
  const renderModePanel = () => {
    const modePrefs = DB.state.practicePrefs;
    if (videoMode === 'browse') renderBrowseMode(modeHost, { lang, material, cues, subMode: modePrefs.subMode, playCue });
    else if (videoMode === 'translate') renderTranslateMode(modeHost, { lang, material, cues, playCue, onCueChange: renderModePanel });
    else if (videoMode === 'dictation') renderDictationMode(modeHost, { lang, material, cues, playCue, onCueChange: renderModePanel });
    else if (videoMode === 'shadow') renderShadowMode(modeHost, { lang, material, cues, playCue, stopAllPlayback, onCueChange: renderModePanel });
    else renderAssessMode(modeHost, { lang, material, cues, playCue, onCueChange: renderModePanel });
    bindWordClicks(modeHost, lang);
  };
  renderModePanel();
}

function highlightActiveCue(body, idx) {
  body.querySelectorAll('.cue-item').forEach((el) => el.classList.toggle('active', Number(el.dataset.idx) === idx));
}

function initYouTubeForMaterial(body, material, cues) {
  const statusEl = body.querySelector('#yt-status');
  const hostEl = body.querySelector('#yt-player-host');
  if (!hostEl) return;
  loadYouTubeIframeAPI().then((YT) => {
    if (!hostEl.isConnected) return;
    runtime.ytVideoId = material.youtubeId;
    runtime.ytReady = false;
    runtime.ytPlayer = new YT.Player(hostEl, {
      videoId: material.youtubeId,
      playerVars: { playsinline: 1, rel: 0, modestbranding: 1, cc_load_policy: 0 },
      events: {
        onReady: () => {
          runtime.ytReady = true;
          try { runtime.ytPlayer.setPlaybackRate(DB.state.practicePrefs?.rate || 1.0); } catch {}
          if (statusEl?.isConnected) {
            statusEl.textContent = material.hasTimestamps
              ? '✅ YouTube 已就绪：点击下方任意字幕跳转，支持单句循环与 0.5x–1.5x 变速。'
              : '✅ YouTube 已就绪（当前字幕无时间戳，点击字幕将用本机语音朗读）。';
          }
          startYouTubeSyncLoop(body, material, cues);
        },
        onError: () => {
          runtime.ytReady = false;
          if (statusEl?.isConnected) statusEl.textContent = '⚠️ 该视频暂无法嵌入播放（可能被禁止外链或网络受限），已自动降级为本机语音朗读。';
        }
      }
    });
  }).catch((err) => {
    runtime.ytReady = false;
    if (statusEl?.isConnected) statusEl.textContent = `⚠️ ${err.message}`;
  });
}

function startYouTubeSyncLoop(body, material, cues) {
  if (runtime.pollTimer) clearInterval(runtime.pollTimer);
  runtime.pollTimer = setInterval(() => {
    if (!runtime.mountEl?.isConnected || subTab !== 'video') { cleanupRuntime(); return; }
    if (!runtime.ytPlayer || !runtime.ytReady || !material.hasTimestamps || runtime.shadowActive) return;
    let state = -1; let t = 0;
    try { state = runtime.ytPlayer.getPlayerState(); t = runtime.ytPlayer.getCurrentTime(); } catch { return; }
    if (state !== 1) return;
    const cur = cues[activeCueIdx];
    if (singleLoop && cur && t >= cur.end - 0.08) { try { runtime.ytPlayer.seekTo(cur.start, true); } catch {} return; }
    if (!singleLoop && videoMode === 'browse') {
      const hitIdx = cues.findIndex((c) => t >= c.start && t < c.end);
      if (hitIdx >= 0 && hitIdx !== activeCueIdx) { activeCueIdx = hitIdx; highlightActiveCue(body, hitIdx); }
    }
  }, 180);
}

function renderBrowseMode(host, { lang, material, cues, subMode, playCue }) {
  if (!cues.length) { host.innerHTML = `<div class="card muted">暂无字幕句子，请点击上方「➕ 导入视频/字幕」。</div>`; return; }
  host.innerHTML = `
    <div class="card">
      <div class="between">
        <strong>逐句字幕（共 ${cues.length} 句）</strong>
        <span class="muted">点句跳转 · 点词查义入 SRS</span>
      </div>
      <div class="mt8">
        ${cues.map((c, idx) => {
          const showTarget = subMode === 'bi' || subMode === 'target';
          const showZh = subMode === 'bi' || subMode === 'zh';
          return `
            <div class="cue-item ${idx === activeCueIdx ? 'active' : ''}" data-idx="${idx}">
              <div style="flex:1;min-width:0">
                ${material.hasTimestamps ? `<div class="muted" style="font-size:11px">${formatTime(c.start)} - ${formatTime(c.end)}</div>` : ''}
                ${showTarget ? `<div style="margin-top:2px">${linkifyWords(c.text, lang)}</div>` : ''}
                ${showZh && c.zh ? `<div class="muted" style="margin-top:2px">${escHtml(c.zh)}</div>` : ''}
                ${subMode === 'hide' ? `<div class="muted">🙈 盲听模式：第 ${idx + 1} 句（点击右侧播放）</div>` : ''}
              </div>
              <button class="btn btn-sm btn-primary cue-play-btn" data-idx="${idx}">▶</button>
            </div>`;
        }).join('')}
      </div>
    </div>`;
  host.querySelectorAll('.cue-item').forEach((row) => { row.onclick = () => playCue(Number(row.dataset.idx)); });
  host.querySelectorAll('.cue-play-btn').forEach((btn) => { btn.onclick = (e) => { e.stopPropagation(); playCue(Number(btn.dataset.idx)); }; });
}

// ============================================================
// 新增模式：🧠 听译猜意（先藏中文 → 输入猜测 → 评判 → 揭晓中文 + AI 语义细评）
// ============================================================
function renderTranslateMode(host, { lang, material, cues, playCue, onCueChange }) {
  if (!cues.length) { host.innerHTML = `<div class="card muted">暂无字幕句子，请先导入字幕素材。</div>`; return; }
  const cue = cues[activeCueIdx] || { text: '', zh: '', start: 0, end: 4 };
  let userGuess = '';
  let judged = null; // { local, revealedOnly }
  let aiReport = null;
  let aiLoading = false;
  let aiError = '';

  const draw = () => {
    const showOrigin = translateShowSource || !!judged;
    host.innerHTML = `
      <div class="card">
        <div class="between">
          <button id="tr-prev" class="btn btn-sm" ${activeCueIdx <= 0 ? 'disabled' : ''}>◀ 上一句</button>
          <strong>🧠 听译猜意：第 ${activeCueIdx + 1} / ${cues.length} 句</strong>
          <button id="tr-next" class="btn btn-sm" ${activeCueIdx >= cues.length - 1 ? 'disabled' : ''}>下一句 ▶</button>
        </div>

        <div class="between mt8">
          <span class="muted">${material.hasTimestamps ? `时间段：${formatTime(cue.start)} - ${formatTime(cue.end)}` : '中文已隐藏，请先听读并猜意思'}</span>
          <button id="tr-toggle-src" class="btn btn-sm">${translateShowSource ? '🙈 切纯盲听' : '👀 显示原句'}</button>
        </div>

        <div class="mt12" style="padding:12px;background:var(--bg);border-radius:12px">
          ${showOrigin
            ? `<div style="font-size:16px;font-weight:600;line-height:1.65">${linkifyWords(cue.text, lang)}</div>`
            : `<div class="muted" style="text-align:center;padding:8px 0">🎧 纯盲听模式：先点下方播放听完整句，提交后再显示原句与中文</div>`}
        </div>

        <div class="row mt12">
          <button id="tr-play" class="btn btn-audio" style="flex:1">🔊 播放本句</button>
          <button id="tr-slow" class="btn">🐢 0.75x</button>
        </div>

        <textarea id="tr-in" class="textarea mt12" style="min-height:84px" placeholder="在这里输入你猜出的中文意思..." ${judged ? 'disabled' : ''}>${escHtml(userGuess)}</textarea>

        <div class="row mt8">
          ${!judged ? `
            <button id="tr-submit" class="btn btn-primary" style="flex:1">✅ 提交评判并揭晓中文</button>
            <button id="tr-reveal" class="btn">👁️ 直接看译文</button>
          ` : `
            <button id="tr-retry" class="btn">🔄 重猜本句</button>
            <button id="tr-ai-judge" class="btn btn-primary" style="flex:1" ${aiLoading ? 'disabled' : ''}>${aiLoading ? '⏳ AI 语义评判中...' : '✨ AI 语义细评'}</button>
          `}
        </div>

        ${judged ? `
          <div class="feedback-box ${judged.local?.status === 'ok' ? 'ok' : judged.local?.status === 'partial' || judged.local?.status === 'no_ref' ? '' : 'bad'} mt12" style="${judged.local?.status === 'partial' || judged.local?.status === 'no_ref' ? 'background:var(--warn-soft);border-color:var(--warn)' : ''}">
            <div class="between">
              <strong>${judged.revealedOnly ? '👁️ 已直接揭晓参考译文' : escHtml(judged.local.label)}</strong>
              ${judged.local?.score !== null && !judged.revealedOnly ? `<span class="tag ${judged.local.score >= 70 ? 'tag-ok' : 'tag-warn'}">匹配度 ${judged.local.score}%</span>` : ''}
            </div>

            ${userGuess && !judged.revealedOnly ? `<div class="muted mt8">你的猜测：${escHtml(userGuess)}</div>` : ''}
            ${judged.local?.missedChars?.length && !judged.revealedOnly ? `<div class="muted mt8">未命中的参考关键词：<strong>${escHtml(judged.local.missedChars.join('、'))}</strong></div>` : ''}

            <div class="mt12" style="padding-top:10px;border-top:1px solid var(--border)">
              <div><strong>📌 参考中文译文：</strong>${escHtml(cue.zh || '（本字幕未附中文译文，可点上方「✨ AI 语义细评」获取自然译文）')}</div>
              <div class="muted mt8">原句（点词可查义入 SRS）：${linkifyWords(cue.text, lang)}</div>
            </div>

            ${activeCueIdx < cues.length - 1 ? `<button id="tr-next-go" class="btn btn-primary btn-block mt12">下一句 ▶</button>` : ''}
          </div>
        ` : ''}

        ${aiError ? `<div class="feedback-box bad mt8">${escHtml(aiError)}</div>` : ''}

        ${aiReport ? `
          <div class="card mt12" style="background:var(--bg);margin-bottom:0">
            <div class="between">
              <strong>✨ AI 语义评判：${escHtml(aiReport.verdict || '')}</strong>
              <span class="tag ${Number(aiReport.score) >= 75 ? 'tag-ok' : 'tag-warn'}">${escHtml(String(aiReport.score ?? '-'))} 分</span>
            </div>
            <div class="mt8">${escHtml(aiReport.feedback || '')}</div>
            ${aiReport.referenceZh ? `<div class="muted mt8"><strong>自然参考译文：</strong>${escHtml(aiReport.referenceZh)}</div>` : ''}
            ${Array.isArray(aiReport.keyWords) && aiReport.keyWords.length ? `
              <div class="mt8">
                <span class="muted">本句关键词（点词入 SRS）：</span>
                ${aiReport.keyWords.map((w) => linkifyWords(w, lang)).join(' · ')}
              </div>` : ''}
          </div>
        ` : ''}
      </div>`;

    bindWordClicks(host, lang);

    host.querySelector('#tr-prev').onclick = () => { activeCueIdx = Math.max(0, activeCueIdx - 1); onCueChange(); };
    host.querySelector('#tr-next').onclick = () => { activeCueIdx = Math.min(cues.length - 1, activeCueIdx + 1); onCueChange(); };
    host.querySelector('#tr-next-go')?.addEventListener('click', () => { activeCueIdx = Math.min(cues.length - 1, activeCueIdx + 1); onCueChange(); });
    host.querySelector('#tr-toggle-src').onclick = () => { translateShowSource = !translateShowSource; draw(); };
    host.querySelector('#tr-play').onclick = () => playCue(activeCueIdx, null, { loopOverride: false });
    host.querySelector('#tr-slow').onclick = () => playCue(activeCueIdx, 0.75, { loopOverride: false });

    const inp = host.querySelector('#tr-in');
    if (inp) inp.oninput = (e) => { userGuess = e.target.value; };

    host.querySelector('#tr-submit')?.addEventListener('click', async () => {
      userGuess = (host.querySelector('#tr-in')?.value || '').trim();
      const local = evaluateChineseTranslation(cue.zh, userGuess);
      if (local.status === 'empty') { window.App.toast('请先输入你猜测的中文意思'); return; }
      judged = { local, revealedOnly: false };
      const isOk = local.status === 'ok' || local.status === 'no_ref';
      AudioEngine.chime(isOk ? 'ok' : 'bad');
      DB.recordStudy({ seconds: 15, correct: isOk ? 1 : 0, total: 1, skill: 'listen' });
      await DB.save();
      draw();
    });

    host.querySelector('#tr-reveal')?.addEventListener('click', () => {
      judged = { local: { status: 'no_ref', score: null, label: '', missedChars: [] }, revealedOnly: true };
      draw();
    });

    host.querySelector('#tr-retry')?.addEventListener('click', () => {
      userGuess = '';
      judged = null;
      aiReport = null;
      aiError = '';
      draw();
    });

    host.querySelector('#tr-ai-judge')?.addEventListener('click', async () => {
      aiLoading = true;
      aiError = '';
      draw();
      try {
        const prompt = buildTranslationJudgePrompt({
          sourceText: cue.text,
          referenceZh: cue.zh,
          userZh: userGuess || '（学习者直接查看译文，请给出地道参考译文与关键词讲解）',
          lang
        });
        const res = await callGemini({
          prompt,
          mode: 'hash',
          cacheNamespace: `tr_judge_${lang}`,
          cacheKeyInput: `${lang}|${cue.text}|${userGuess}`,
          retries: 1,
          timeoutMs: 22000
        });
        const parsed = parseJsonFromAi(res.text);
        if (!parsed) throw new Error('AI 语义评判返回解析失败，请点击重试。');
        aiReport = parsed;
      } catch (err) {
        aiError = err.message || 'AI 评判失败';
      }
      aiLoading = false;
      draw();
    });
  };

  draw();
}

function renderDictationMode(host, { lang, material, cues, playCue, onCueChange }) {
  const cue = cues[activeCueIdx] || { text: '', zh: '', start: 0, end: 4 };
  let revealZh = false;
  host.innerHTML = `
    <div class="card">
      <div class="between">
        <button id="dic-prev" class="btn btn-sm" ${activeCueIdx <= 0 ? 'disabled' : ''}>◀ 上一句</button>
        <strong>听写：第 ${activeCueIdx + 1} / ${cues.length} 句</strong>
        <button id="dic-next" class="btn btn-sm" ${activeCueIdx >= cues.length - 1 ? 'disabled' : ''}>下一句 ▶</button>
      </div>
      ${material.hasTimestamps ? `<div class="muted mt8" style="text-align:center">时间段：${formatTime(cue.start)} - ${formatTime(cue.end)}</div>` : ''}
      <div class="row mt12">
        <button id="dic-play" class="btn btn-audio" style="flex:1">🔊 播放本句</button>
        <button id="dic-slow" class="btn">🐢 0.75x</button>
        ${cue.zh ? `<button id="dic-hint" class="btn btn-sm">👁️ 译文提示</button>` : ''}
      </div>
      <div id="dic-zh-box" class="muted mt8 hidden">${escHtml(cue.zh)}</div>
      <textarea id="dic-in" class="textarea mt12" placeholder="听完后在这里输入完整句子（忽略大小写与标点）..."></textarea>
      <div class="row mt8">
        <button id="dic-check" class="btn btn-primary" style="flex:1">✅ 提交核对并把错词入 SRS</button>
        <button id="dic-clear" class="btn">清空</button>
      </div>
      <div id="dic-res" class="mt12"></div>
    </div>`;

  host.querySelector('#dic-prev').onclick = () => { activeCueIdx = Math.max(0, activeCueIdx - 1); onCueChange(); };
  host.querySelector('#dic-next').onclick = () => { activeCueIdx = Math.min(cues.length - 1, activeCueIdx + 1); onCueChange(); };
  host.querySelector('#dic-play').onclick = () => playCue(activeCueIdx, null, { loopOverride: false });
  host.querySelector('#dic-slow').onclick = () => playCue(activeCueIdx, 0.75, { loopOverride: false });
  host.querySelector('#dic-hint')?.addEventListener('click', () => { revealZh = !revealZh; host.querySelector('#dic-zh-box').classList.toggle('hidden', !revealZh); });
  host.querySelector('#dic-clear').onclick = () => { host.querySelector('#dic-in').value = ''; host.querySelector('#dic-res').innerHTML = ''; };
  host.querySelector('#dic-check').onclick = async () => {
    const val = host.querySelector('#dic-in').value.trim();
    if (!val) { window.App.toast('请先输入听写内容'); return; }
    const res = alignWords(cue.text, val);
    const { added, unknown } = addErrorWordsToSRS(res.errorWords, lang);
    DB.recordStudy({ seconds: 15, correct: res.matchedCount, total: res.targetCount, skill: 'listen' });
    await DB.save(); AudioEngine.chime(res.accuracy >= 80 ? 'ok' : 'bad');
    const resEl = host.querySelector('#dic-res');
    resEl.innerHTML = renderAlignmentCard({ title: '听写逐词核对结果', cue, lang, res, added, unknown });
    bindWordClicks(resEl, lang); bindUnknownBatchAdd(resEl, unknown, lang, cue.text);
  };
}

function renderShadowMode(host, { lang, material, cues, stopAllPlayback, onCueChange }) {
  const cue = cues[activeCueIdx] || { text: '', zh: '', start: 0, end: 4 };
  const prefs = DB.state.practicePrefs;
  let shadowLoopSingle = true;

  const draw = () => {
    const cur = cues[activeCueIdx] || cue;
    host.innerHTML = `
      <div class="card">
        <div class="between">
          <button id="sh-prev" class="btn btn-sm" ${activeCueIdx <= 0 ? 'disabled' : ''}>◀ 上一句</button>
          <strong>影子跟读：第 ${activeCueIdx + 1} / ${cues.length} 句</strong>
          <button id="sh-next" class="btn btn-sm" ${activeCueIdx >= cues.length - 1 ? 'disabled' : ''}>下一句 ▶</button>
        </div>
        <div class="mt12" style="padding:12px;background:var(--bg);border-radius:12px">
          <div style="font-size:16px;font-weight:600">${linkifyWords(cur.text, lang)}</div>
          ${cur.zh ? `<div class="muted mt8">${escHtml(cur.zh)}</div>` : ''}
        </div>
        <div class="mt12">
          <div class="between">
            <label for="sh-pause"><strong>复述停顿时长</strong></label>
            <span id="sh-pause-val" class="tag">${Number(prefs.shadowPauseSec).toFixed(1)} 秒</span>
          </div>
          <input id="sh-pause" type="range" min="1" max="8" step="0.5" value="${prefs.shadowPauseSec}" style="width:100%;margin-top:6px" />
          <div class="row mt8">
            <label class="row" style="font-size:13px;cursor:pointer"><input id="sh-autonext" type="checkbox" ${prefs.shadowAutoNext ? 'checked' : ''} /> 停顿后自动下一句</label>
            <label class="row" style="font-size:13px;cursor:pointer"><input id="sh-loop" type="checkbox" ${shadowLoopSingle && !prefs.shadowAutoNext ? 'checked' : ''} ${prefs.shadowAutoNext ? 'disabled' : ''} /> 本句循环跟读</label>
          </div>
        </div>
        <div id="sh-status" class="shadow-status mt12">
          <div id="sh-status-txt">点击下方开始：系统先播原句，再自动停顿留出复述时间。</div>
          <div class="progress-bar mt8"><div id="sh-bar" class="progress-fill" style="width:0%"></div></div>
        </div>
        <div class="row mt12">
          <button id="sh-start" class="btn btn-primary" style="flex:1">${runtime.shadowActive ? '🔄 重新开始本句' : '▶️ 开始影子跟读'}</button>
          <button id="sh-stop" class="btn btn-danger">⏹️ 停止</button>
        </div>
      </div>`;
    bindWordClicks(host, lang);
    host.querySelector('#sh-prev').onclick = () => { stopAllPlayback(); activeCueIdx = Math.max(0, activeCueIdx - 1); onCueChange(); };
    host.querySelector('#sh-next').onclick = () => { stopAllPlayback(); activeCueIdx = Math.min(cues.length - 1, activeCueIdx + 1); onCueChange(); };
    host.querySelector('#sh-pause').oninput = async (e) => { prefs.shadowPauseSec = Number(e.target.value); host.querySelector('#sh-pause-val').textContent = `${prefs.shadowPauseSec.toFixed(1)} 秒`; await DB.save(); };
    host.querySelector('#sh-autonext').onchange = async (e) => { prefs.shadowAutoNext = e.target.checked; await DB.save(); draw(); };
    host.querySelector('#sh-loop').onchange = (e) => { shadowLoopSingle = e.target.checked; };
    host.querySelector('#sh-stop').onclick = () => {
      stopAllPlayback();
      const st = host.querySelector('#sh-status-txt'); const bar = host.querySelector('#sh-bar');
      if (st) st.textContent = '已停止影子跟读。'; if (bar) bar.style.width = '0%';
    };
    host.querySelector('#sh-start').onclick = () => runShadowCycle();
  };

  const runShadowCycle = async () => {
    stopAllPlayback();
    runtime.shadowActive = true;
    const cur = cues[activeCueIdx];
    if (!cur) return;
    const setStatus = (txt, pct = 0) => {
      const st = host.querySelector('#sh-status-txt'); const bar = host.querySelector('#sh-bar');
      if (st) st.textContent = txt; if (bar) bar.style.width = `${Math.max(0, Math.min(100, pct))}%`;
    };
    const startPauseCountdown = () => {
      if (!runtime.shadowActive || !runtime.mountEl?.isConnected) return;
      AudioEngine.chime('ok');
      const totalMs = Math.max(1000, Math.round((prefs.shadowPauseSec || 3) * 1000));
      const startAt = Date.now();
      setStatus(`🗣️ 请大声复述本句（还剩 ${(totalMs / 1000).toFixed(1)} 秒）`, 0);
      runtime.shadowTimer = setInterval(() => {
        if (!runtime.shadowActive || !runtime.mountEl?.isConnected) { clearInterval(runtime.shadowTimer); runtime.shadowTimer = null; return; }
        const elapsed = Date.now() - startAt;
        const left = Math.max(0, totalMs - elapsed);
        setStatus(`🗣️ 请大声复述本句（还剩 ${(left / 1000).toFixed(1)} 秒）`, Math.round((elapsed / totalMs) * 100));
        if (left <= 0) {
          clearInterval(runtime.shadowTimer); runtime.shadowTimer = null;
          DB.recordStudy({ seconds: Math.round(totalMs / 1000), skill: 'speak' }); DB.save();
          if (prefs.shadowAutoNext && activeCueIdx < cues.length - 1) { activeCueIdx += 1; draw(); runShadowCycle(); }
          else if (!prefs.shadowAutoNext && shadowLoopSingle) { runShadowCycle(); }
          else { runtime.shadowActive = false; setStatus('✅ 本句影子跟读完成！可点击继续或切换下一句。', 100); }
        }
      }, 100);
    };

    setStatus('🔊 正在播放原句，请仔细听节奏与重音...', 15);
    const rate = prefs.rate || 1.0;
    if (material.youtubeId && runtime.ytPlayer && runtime.ytReady && material.hasTimestamps) {
      try { runtime.ytPlayer.setPlaybackRate(rate); runtime.ytPlayer.seekTo(cur.start, true); runtime.ytPlayer.playVideo(); } catch {}
      const safetyEndAt = Date.now() + Math.max(3000, ((cur.end - cur.start) / rate) * 1000 + 2500);
      runtime.shadowTimer = setInterval(() => {
        if (!runtime.shadowActive || !runtime.mountEl?.isConnected) { clearInterval(runtime.shadowTimer); runtime.shadowTimer = null; return; }
        let t = cur.start; try { t = runtime.ytPlayer.getCurrentTime(); } catch {}
        const pct = cur.end > cur.start ? ((t - cur.start) / (cur.end - cur.start)) * 100 : 50;
        setStatus('🔊 正在播放原句，请仔细听节奏与重音...', pct);
        if (t >= cur.end - 0.08 || Date.now() > safetyEndAt) {
          clearInterval(runtime.shadowTimer); runtime.shadowTimer = null;
          try { runtime.ytPlayer.pauseVideo(); } catch {}
          startPauseCountdown();
        }
      }, 100);
    } else {
      await AudioEngine.play({ text: cur.text, lang, settings: DB.state.settings, rate });
      if (runtime.shadowActive) startPauseCountdown();
    }
  };
  draw();
}

function renderAssessMode(host, { lang, cues, playCue, onCueChange }) {
  const cue = cues[activeCueIdx] || { text: '', zh: '' };
  const speechCheck = isSpeechRecognitionSupported();
  const useSelfFallback = !speechCheck.supported || !!runtime.micFallbackReason || runtime.manualSelfMode;
  const fallbackReason = !speechCheck.supported
    ? speechCheck.reason
    : (runtime.micFallbackReason || '你已切换为无麦自评打分模式（适合安静环境或无麦克风设备）。');

  let customTarget = '';
  let lastEval = null;
  let pickedSelfWords = new Set();
  const getTargetText = () => (customTarget.trim() || cue.text || '').trim();

  const draw = () => {
    const targetText = getTargetText();
    const tokens = tokenizeWords(targetText);
    host.innerHTML = `
      <div class="card">
        <div class="between">
          <button id="as-prev" class="btn btn-sm" ${activeCueIdx <= 0 ? 'disabled' : ''}>◀ 上一句</button>
          <strong>跟读评分：第 ${activeCueIdx + 1} / ${cues.length} 句</strong>
          <button id="as-next" class="btn btn-sm" ${activeCueIdx >= cues.length - 1 ? 'disabled' : ''}>下一句 ▶</button>
        </div>
        <div class="mt12" style="padding:12px;background:var(--bg);border-radius:12px">
          <div style="font-size:16px;font-weight:600">${linkifyWords(targetText, lang)}</div>
          ${!customTarget.trim() && cue.zh ? `<div class="muted mt8">${escHtml(cue.zh)}</div>` : ''}
        </div>
        <input id="as-custom" class="input mt8" placeholder="可选：输入自定义目标句覆盖本句（留空即使用当前精听句）" value="${escHtml(customTarget)}" />
        <div class="row mt8">
          <button id="as-play" class="btn btn-audio" style="flex:1">🔊 听目标句</button>
          <button id="as-slow" class="btn">🐢 0.75x</button>
          ${speechCheck.supported && !runtime.micFallbackReason ? `<button id="as-toggle-mode" class="btn btn-sm">${runtime.manualSelfMode ? '🎙️ 切回麦克风' : '📝 切自评打分'}</button>` : ''}
        </div>
      </div>

      ${useSelfFallback ? `
        <div class="card">
          <div class="tag tag-warn">麦克风降级 · 自评打分模式</div>
          <p class="muted mt8" style="color:var(--warn)">⚠️ ${escHtml(fallbackReason)}</p>
          <div class="mt8">
            <strong>1. 点击标记刚才跟读时卡壳或读错的单词（可选，将自动入 SRS）：</strong>
            <div class="row mt8">
              ${tokens.map((t) => `<button type="button" class="word-pick-chip ${pickedSelfWords.has(t.raw) ? 'picked' : ''}" data-w="${escHtml(t.raw)}">${escHtml(t.raw)}</button>`).join('') || '<span class="muted">暂无可标记单词</span>'}
            </div>
          </div>
          <div class="mt12">
            <strong>2. 给本次跟读打分：</strong>
            <div class="self-rate-grid mt8">
              <button class="btn btn-danger self-rate-btn" data-score="1">1 分<br/><span class="muted" style="color:inherit">需重练</span></button>
              <button class="btn btn-warn self-rate-btn" data-score="2">2 分<br/><span class="muted" style="color:inherit">勉强读出</span></button>
              <button class="btn self-rate-btn" data-score="3">3 分<br/><span class="muted" style="color:inherit">较流畅</span></button>
              <button class="btn btn-success self-rate-btn" data-score="4">4 分<br/><span class="muted" style="color:inherit">很地道</span></button>
            </div>
          </div>
          <div id="as-self-out" class="mt12"></div>
        </div>` : `
        <div class="card">
          <div class="between">
            <strong>🎙️ 语音识别评分（${lang === 'ms' ? 'ms-MY' : 'en-US'}）</strong>
            <span id="as-rec-state" class="tag">${runtime.isRecording ? '🔴 录音识别中...' : '待机'}</span>
          </div>
          <div class="row mt12">
            <button id="as-rec-btn" class="btn ${runtime.isRecording ? 'btn-danger' : 'btn-primary'} btn-block" style="min-height:48px">
              ${runtime.isRecording ? '⏹️ 停止录音并评分' : '🎙️ 点击开始跟读录音'}
            </button>
          </div>
          <div id="as-live" class="muted mt8">点击按钮后直接朗读上方目标句，系统将逐词对齐计算准确率。</div>
          <div id="as-result" class="mt12"></div>
        </div>`}
    `;

    bindWordClicks(host, lang);
    host.querySelector('#as-prev').onclick = () => { activeCueIdx = Math.max(0, activeCueIdx - 1); onCueChange(); };
    host.querySelector('#as-next').onclick = () => { activeCueIdx = Math.min(cues.length - 1, activeCueIdx + 1); onCueChange(); };
    host.querySelector('#as-custom').onchange = (e) => { customTarget = e.target.value; pickedSelfWords.clear(); draw(); };
    host.querySelector('#as-play').onclick = () => customTarget.trim()
      ? AudioEngine.play({ text: customTarget.trim(), lang, settings: DB.state.settings, rate: DB.state.practicePrefs.rate })
      : playCue(activeCueIdx, null, { loopOverride: false });
    host.querySelector('#as-slow').onclick = () => customTarget.trim()
      ? AudioEngine.play({ text: customTarget.trim(), lang, settings: DB.state.settings, rate: 0.75 })
      : playCue(activeCueIdx, 0.75, { loopOverride: false });
    host.querySelector('#as-toggle-mode')?.addEventListener('click', () => { runtime.manualSelfMode = !runtime.manualSelfMode; draw(); });

    if (useSelfFallback) {
      host.querySelectorAll('.word-pick-chip').forEach((chip) => {
        chip.onclick = () => {
          const w = chip.dataset.w;
          if (pickedSelfWords.has(w)) pickedSelfWords.delete(w); else pickedSelfWords.add(w);
          chip.classList.toggle('picked', pickedSelfWords.has(w));
        };
      });
      host.querySelectorAll('.self-rate-btn').forEach((btn) => {
        btn.onclick = async () => {
          const score = Number(btn.dataset.score);
          const { added, unknown } = addErrorWordsToSRS(Array.from(pickedSelfWords), lang);
          DB.recordStudy({ seconds: 15, correct: score >= 3 ? 1 : 0, total: 1, skill: 'speak' });
          await DB.save(); AudioEngine.chime(score >= 3 ? 'ok' : 'bad');
          const out = host.querySelector('#as-self-out');
          out.innerHTML = `
            <div class="feedback-box ${score >= 3 ? 'ok' : 'bad'}">
              <strong>已记录本次自评：${score} / 4 分</strong>
              <div class="mt8">${added.length ? `✅ 已自动将 ${added.length} 个词库生词加入 SRS：${added.map((x) => x.lemma).join(', ')}` : '本次未标记词库生词。'}</div>
              ${unknown.length ? `<div class="mt8">未收录标记词：${unknown.map((w) => `<span class="tag">${escHtml(w)}</span>`).join(' ')}<button id="self-add-unknown" class="btn btn-sm btn-primary mt8">+ 一键全部建卡入 SRS</button></div>` : ''}
            </div>`;
          bindUnknownBatchAdd(out, unknown, lang, targetText);
        };
      });
      return;
    }

    const recBtn = host.querySelector('#as-rec-btn');
    const liveEl = host.querySelector('#as-live');
    const stateEl = host.querySelector('#as-rec-state');
    const resEl = host.querySelector('#as-result');

    const renderSpeechEval = async (recognizedText) => {
      const target = getTargetText();
      const aligned = alignWords(target, recognizedText);
      const { added, unknown } = addErrorWordsToSRS(aligned.errorWords, lang);
      lastEval = { target, recognizedText, aligned };
      DB.recordStudy({ seconds: 15, correct: aligned.matchedCount, total: aligned.targetCount, skill: 'speak' });
      await DB.save(); AudioEngine.chime(aligned.accuracy >= 80 ? 'ok' : 'bad');
      resEl.innerHTML = `
        ${renderAlignmentCard({ title: '语音跟读逐词对齐结果', cue: { text: target, zh: !customTarget.trim() ? cue.zh : '' }, lang, res: aligned, added, unknown, recognizedText })}
        <div class="card mt8" style="margin-bottom:0">
          <div class="between"><strong>✨ 可选 AI 发音点评</strong><button id="as-ai-btn" class="btn btn-sm btn-primary">获取推测性点评</button></div>
          <div class="muted mt8">仅在点击后调用 Gemini，基于识别文字与目标句差异做推测（AI 无法听音频）。</div>
          <div id="as-ai-out" class="mt8"></div>
        </div>`;
      bindWordClicks(resEl, lang); bindUnknownBatchAdd(resEl, unknown, lang, target);
      resEl.querySelector('#as-ai-btn').onclick = async () => {
        if (!lastEval) return;
        const aiOut = resEl.querySelector('#as-ai-out');
        aiOut.innerHTML = '<div class="muted">AI 分析文字差异中...</div>';
        try {
          const prompt = buildPronunciationReviewPrompt({ targetText: lastEval.target, recognizedText: lastEval.recognizedText, missing: lastEval.aligned.missing, wrongPairs: lastEval.aligned.wrongPairs, lang });
          const aiRes = await callGemini({ mode: 'hash', cacheNamespace: `pron_ai_${lang}`, cacheKeyInput: `${lang}|${lastEval.target}|${lastEval.recognizedText}`, prompt });
          aiOut.innerHTML = `<div class="feedback-box ok" style="white-space:pre-wrap">${escHtml(aiRes.text)}</div>`;
        } catch (err) {
          aiOut.innerHTML = `<div class="feedback-box bad">${escHtml(err.message)}</div>`;
        }
      };
    };

    recBtn.onclick = () => {
      if (runtime.isRecording && runtime.recognition) { try { runtime.recognition.stop(); } catch {} return; }
      AudioEngine.stop();
      if (runtime.ytPlayer && runtime.ytReady) { try { runtime.ytPlayer.pauseVideo(); } catch {} }
      const rec = new speechCheck.Ctor();
      rec.lang = lang === 'ms' ? 'ms-MY' : 'en-US';
      rec.interimResults = true; rec.continuous = false; rec.maxAlternatives = 1;
      runtime.recognition = rec; runtime.isRecording = true;
      let finalTranscript = ''; let latestInterim = '';
      recBtn.textContent = '⏹️ 停止录音并评分'; recBtn.classList.remove('btn-primary'); recBtn.classList.add('btn-danger');
      stateEl.textContent = '🔴 正在聆听...'; liveEl.textContent = '请开始朗读上方目标句...';
      rec.onresult = (event) => {
        let f = ''; let inter = '';
        for (let i = 0; i < event.results.length; i++) {
          const txt = event.results[i][0]?.transcript || '';
          if (event.results[i].isFinal) f += `${txt} `; else inter += `${txt} `;
        }
        finalTranscript = f.trim(); latestInterim = inter.trim();
        liveEl.textContent = `实时识别：${finalTranscript || latestInterim || '...'}`;
      };
      rec.onerror = (event) => {
        const code = event.error || 'unknown';
        runtime.isRecording = false; runtime.recognition = null;
        if (code === 'not-allowed' || code === 'service-not-allowed' || code === 'audio-capture') {
          runtime.micFallbackReason = code === 'audio-capture' ? '未检测到可用麦克风设备，已自动降级为自评打分。' : '麦克风权限被拒绝或系统禁用语音识别服务，已自动降级为自评打分。';
          draw(); return;
        }
        recBtn.textContent = '🎙️ 点击开始跟读录音'; recBtn.classList.add('btn-primary'); recBtn.classList.remove('btn-danger');
        stateEl.textContent = '待机';
        liveEl.textContent = code === 'no-speech' ? '未检测到语音输入，请靠近麦克风重试，或点击上方「📝 切自评打分」。' : `语音识别中断（${code}），请重试或切换自评打分。`;
      };
      rec.onend = () => {
        const transcript = (finalTranscript || latestInterim).trim();
        runtime.isRecording = false; runtime.recognition = null;
        if (!host.isConnected || runtime.micFallbackReason) return;
        recBtn.textContent = '🎙️ 点击开始跟读录音'; recBtn.classList.add('btn-primary'); recBtn.classList.remove('btn-danger');
        stateEl.textContent = '已完成';
        if (transcript) renderSpeechEval(transcript);
        else liveEl.textContent = '未识别到有效文字，请再试一次，或点击上方「📝 切自评打分」。';
      };
      try { rec.start(); } catch { runtime.isRecording = false; runtime.micFallbackReason = '启动麦克风失败，已自动降级为自评打分。'; draw(); }
    };
  };
  draw();
}

function renderAlignmentCard({ title, cue, lang, res, added, unknown, recognizedText = '' }) {
  const tone = res.accuracy >= 85 ? 'ok' : 'bad';
  return `
    <div class="feedback-box ${tone}">
      <div class="between">
        <strong>${escHtml(title)}</strong>
        <span class="tag ${res.accuracy >= 85 ? 'tag-ok' : 'tag-warn'}">准确率 ${res.accuracy}%（${res.matchedCount}/${res.targetCount}）</span>
      </div>
      ${recognizedText ? `<div class="muted mt8">识别文本：${escHtml(recognizedText)}</div>` : ''}
      <div class="diff-wrap mt8">
        ${res.ops.map((op) => {
          if (op.type === 'ok') return `<span class="diff-tok diff-ok">${escHtml(op.target)}</span>`;
          if (op.type === 'sub') return `<span class="diff-tok diff-sub">${escHtml(op.target)} <small>(${escHtml(op.spoken)})</small></span>`;
          if (op.type === 'del') return `<span class="diff-tok diff-del">${escHtml(op.target)}</span>`;
          return `<span class="diff-tok diff-ins">+${escHtml(op.spoken)}</span>`;
        }).join('')}
      </div>
      <div class="mt8" style="padding-top:8px;border-top:1px solid var(--border)">
        <div><strong>漏读/漏写词：</strong>${res.missing.length ? res.missing.map((w) => escHtml(w)).join(', ') : '无'}</div>
        <div class="mt8"><strong>错读/拼错词：</strong>${res.wrongPairs.length ? res.wrongPairs.map((p) => `${escHtml(p.expected)} → ${escHtml(p.actual)}`).join('；') : '无'}</div>
        <div class="mt8"><strong>目标原句：</strong>${linkifyWords(cue.text, lang)}</div>
        ${cue.zh ? `<div class="muted">${escHtml(cue.zh)}</div>` : ''}
        <div class="mt8">
          ${added.length
            ? `✅ 已自动将 <strong>${added.length}</strong> 个错词加入 SRS：${added.map((lx) => `<span class="word-tap" data-open-lex="${lx.id}">${escHtml(lx.lemma)}</span>`).join('、')}`
            : (res.errorWords.length ? '本次错词暂未在内置词库命中，可点击下方一键建卡入 SRS。' : '🎉 全部准确，无错词需要入 SRS！')}
        </div>
        ${unknown.length ? `<div class="mt8"><span class="muted">未收录错词：</span>${unknown.map((w) => `<span class="word-raw" data-lookup-word="${escHtml(w)}">${escHtml(w)}</span>`).join(' · ')}<div><button class="btn btn-sm btn-primary mt8 batch-add-unknown">+ 将这 ${unknown.length} 个未收录错词建卡入 SRS</button></div></div>` : ''}
      </div>
    </div>`;
}

function bindUnknownBatchAdd(scopeEl, unknown, lang, exampleText) {
  const btn = scopeEl.querySelector('.batch-add-unknown, #self-add-unknown');
  if (!btn || !unknown.length) return;
  btn.onclick = async () => {
    for (const w of unknown) await createCustomWordAndAddSRS(w, lang, '精听跟读错词（待补充释义）', exampleText);
    btn.disabled = true;
    btn.textContent = `✅ 已将 ${unknown.length} 个错词建卡并加入 SRS`;
    window.App.toast(`已将 ${unknown.length} 个未收录错词加入 SRS`);
  };
}

// 4. 口语造句纠错（完整保留，并升级输入哈希缓存）
function renderSpeak(body, lang) {
  body.innerHTML = `
    <div class="card">
      <div class="card-title">🎙️ 口语造句纠错</div>
      <p class="muted">输入一句${lang === 'en' ? '英语' : '马来语'}（填写 Gemini API Key 后可实时 AI 纠错并按输入哈希缓存；长篇短日记与自动生成语法点卡片也可在「📖 读与写 → ✍️ 造句与日记」中使用）。</p>
      <textarea id="spk-in" class="textarea" placeholder="${lang === 'en' ? '例如：I very like drink warm water.' : '例如：Saya mahu beli kopi panas.'}"></textarea>
      <div class="row mt8">
        <button id="spk-read" class="btn">🔊 朗读我的句子</button>
        <button id="spk-check" class="btn btn-primary">✨ 纠错润色</button>
      </div>
      <div id="spk-out" class="mt12"></div>
    </div>`;

  body.querySelector('#spk-read').onclick = () => {
    const t = body.querySelector('#spk-in').value.trim();
    if (t) AudioEngine.play({ text: t, lang, settings: DB.state.settings });
  };
  body.querySelector('#spk-check').onclick = async () => {
    const t = body.querySelector('#spk-in').value.trim();
    const out = body.querySelector('#spk-out');
    if (!t) return;
    out.innerHTML = '<div class="muted">分析中...</div>';
    try {
      const res = await callGemini({
        mode: 'hash',
        cacheNamespace: `spk_check_${lang}`,
        cacheKeyInput: `${lang}|${t}`,
        prompt: `请作为${lang === 'en' ? '美式英语' : '马来语'}老师，用简体中文批改下面句子，输出：①修改后版本 ②错误清单与原因 ③更地道表达：\n${t}`
      });
      out.innerHTML = `<div class="feedback-box ok" style="white-space:pre-wrap">${res.cached ? '⚡ 命中本地缓存\n' : ''}${escHtml(res.text)}</div>`;
    } catch (err) {
      out.innerHTML = `<div class="feedback-box bad">${escHtml(err.message)}</div>`;
    }
  };
}