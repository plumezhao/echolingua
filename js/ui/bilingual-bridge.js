// ============================================================
// UI: 英马双向对照页与借词快学路径（阶段 6）
// - 借词快学路径：5 大拼写映射规律 + 28 组英马同源借词 + 10 题双向快测
// - 英马双向对照表：6 大生活/职场场景实时检索、方向切换、双语发音与一键入 SRS
// ============================================================
import { DB } from '../storage.js';
import { AudioEngine } from '../audio.js';
import { findLexemeByText, getMatchedGloss } from '../model.js';
import { addLexemeToSRS } from './srs-view.js';
import { createCard, reviewCard } from '../fsrs.js';

const LOANWORD_RULES = [
  { id: 'all', name: '全部 28 词', desc: '用英语基础直接撬动马来语高频借词，零负担扩词' },
  { id: 'c2k', name: 'c / ck → k', desc: '英语硬 c / ck 在马来语中规律改写为 k（account→akaun, contract→kontrak, stock→stok）' },
  { id: 'tion2si', name: '-tion → -si', desc: '英语 -tion / -sion 词尾在马来语中规律变为 -si（promotion→promosi, application→aplikasi）' },
  { id: 'double', name: '双写简化', desc: '英语双辅音与不发音字母在马来语里按读音大幅简化（coffee→kopi, bill→bil, receipt→resit）' },
  { id: 'vowel', name: '元音/音译直拼', desc: '按马来语音节直拼改写（system→sistem, budget→bajet, bus→bas, ice→ais, discount→diskaun）' }
];

const LOANWORD_PAIRS = [
  { en: 'system', enIpa: '/ˈsɪstəm/', bm: 'sistem', bmIpa: '/sis.təm/', zh: '系统', rule: 'vowel', note: 'y 改拼 i，完全按读音直拼' },
  { en: 'account', enIpa: '/əˈkaʊnt/', bm: 'akaun', bmIpa: '/a.kaun/', zh: '账户；账号', rule: 'c2k', note: 'cc 简化为 k，ou→au，词尾省 t' },
  { en: 'receipt', enIpa: '/rɪˈsiːt/', bm: 'resit', bmIpa: '/re.sit/', zh: '收据；小票', rule: 'double', note: '去掉英语不发音的 p，e 读 e-taling /e/' },
  { en: 'traffic', enIpa: '/ˈtræfɪk/', bm: 'trafik', bmIpa: '/tra.fiʔ/', zh: '交通；车流', rule: 'c2k', note: 'ff 简化为 f，词尾 c→k（喉塞 /ʔ/）' },
  { en: 'station', enIpa: '/ˈsteɪʃən/', bm: 'stesen', bmIpa: '/ste.sen/', zh: '车站', rule: 'vowel', note: '两个 e 均读清晰 e-taling /e/' },
  { en: 'lobby', enIpa: '/ˈlɑːbi/', bm: 'lobi', bmIpa: '/lo.bi/', zh: '大堂', rule: 'double', note: 'bb 简化为 b，y 改拼 i' },
  { en: 'counter', enIpa: '/ˈkaʊntɚ/', bm: 'kaunter', bmIpa: '/kaun.tər/', zh: '柜台', rule: 'c2k', note: 'c→k，ou→au，er 读 /ər/' },
  { en: 'number', enIpa: '/ˈnʌmbɚ/', bm: 'nombor', bmIpa: '/nom.bor/', zh: '号码；数字', rule: 'vowel', note: '两音节统一用圆唇 o' },
  { en: 'telephone', enIpa: '/ˈtɛləfoʊn/', bm: 'telefon', bmIpa: '/te.le.fon/', zh: '电话；手机', rule: 'double', note: 'ph 直接改拼 f，去掉静音 e' },
  { en: 'contract', enIpa: '/ˈkɑːntrækt/', bm: 'kontrak', bmIpa: '/kon.traʔ/', zh: '合同；合约', rule: 'c2k', note: 'c→k，词尾 ct 简化为 k(/ʔ/)' },
  { en: 'invoice', enIpa: '/ˈɪnvɔɪs/', bm: 'invois', bmIpa: '/in.vois/', zh: '发票', rule: 'vowel', note: 'ce 直接按发音改写为 s' },
  { en: 'discount', enIpa: '/ˈdɪskaʊnt/', bm: 'diskaun', bmIpa: '/dis.kaun/', zh: '折扣', rule: 'c2k', note: 'c→k，ou→au，词尾省 t' },
  { en: 'promotion', enIpa: '/prəˈmoʊʃən/', bm: 'promosi', bmIpa: '/pro.mo.si/', zh: '促销；推广', rule: 'tion2si', note: '经典 -tion → -si 规律' },
  { en: 'application', enIpa: '/ˌæplɪˈkeɪʃən/', bm: 'aplikasi', bmIpa: '/a.pli.ka.si/', zh: '应用程序', rule: 'tion2si', note: 'pp→p，c→k，-tion→-si' },
  { en: 'campaign', enIpa: '/kæmˈpeɪn/', bm: 'kempen', bmIpa: '/kem.pen/', zh: '推广活动', rule: 'double', note: '去掉英语不发音的 g，双 e-taling' },
  { en: 'stock', enIpa: '/stɑːk/', bm: 'stok', bmIpa: '/stoʔ/', zh: '库存；现货', rule: 'c2k', note: 'ck 简化为单 k（喉塞 /ʔ/）' },
  { en: 'document', enIpa: '/ˈdɑːkjəmənt/', bm: 'dokumen', bmIpa: '/do.ku.mən/', zh: '文档；文件', rule: 'c2k', note: 'c→k，词尾省 t' },
  { en: 'budget', enIpa: '/ˈbʌdʒɪt/', bm: 'bajet', bmIpa: '/ba.dʒet/', zh: '预算', rule: 'vowel', note: 'dg 简化为 j，u 按发音写 a' },
  { en: 'commission', enIpa: '/kəˈmɪʃən/', bm: 'komisen', bmIpa: '/ko.mi.sən/', zh: '佣金；提成', rule: 'c2k', note: 'c→k，双写 mm/ss 全部简化' },
  { en: 'coffee', enIpa: '/ˈkɔːfi/', bm: 'kopi', bmIpa: '/ko.pi/', zh: '咖啡', rule: 'double', note: 'c→k，ff 变为 p，ee→i' },
  { en: 'bus', enIpa: '/bʌs/', bm: 'bas', bmIpa: '/bas/', zh: '公交车；大巴', rule: 'vowel', note: '英语短 u(/ʌ/) 在马来语常拼 a' },
  { en: 'minute', enIpa: '/ˈmɪnɪt/', bm: 'minit', bmIpa: '/mi.nit/', zh: '分钟', rule: 'vowel', note: '完全按 /ˈmɪnɪt/ 读音拼写' },
  { en: 'bill', enIpa: '/bɪl/', bm: 'bil', bmIpa: '/bil/', zh: '账单', rule: 'double', note: '词尾双写 ll 简化为单 l' },
  { en: 'deposit', enIpa: '/dɪˈpɑːzɪt/', bm: 'deposit', bmIpa: '/də.po.sit/', zh: '押金；定金', rule: 'vowel', note: '拼写相同，马来语首音节读 /də/' },
  { en: 'ice', enIpa: '/aɪs/', bm: 'ais', bmIpa: '/ais/', zh: '冰；加冰', rule: 'vowel', note: '直接用双元音 ai + s 拼写' },
  { en: 'technology', enIpa: '/tɛkˈnɑːlədʒi/', bm: 'teknologi', bmIpa: '/tɛk.no.lo.ɡi/', zh: '科技；技术', rule: 'c2k', note: 'ch→k，词尾 -gy 读硬音 /ɡi/' },
  { en: 'university', enIpa: '/ˌjuːnɪˈvɝsəɾi/', bm: 'universiti', bmIpa: '/u.ni.vər.si.ti/', zh: '大学', rule: 'vowel', note: '词尾 y 改拼 i，音节平稳清晰' },
  { en: 'post', enIpa: '/poʊst/', bm: 'pos', bmIpa: '/pos/', zh: '邮寄（派生 mengepos）', rule: 'double', note: '词尾省 t，加主动前缀变 mengepos' }
];

const BILINGUAL_SCENES = [
  {
    id: 'mamak',
    name: '☕ 餐饮点单',
    pairs: [
      { en: 'water', bm: 'air', zh: '水；饮料' },
      { en: 'coffee', bm: 'kopi', zh: '咖啡' },
      { en: 'tea', bm: 'teh', zh: '茶' },
      { en: 'hot', bm: 'panas', zh: '热的' },
      { en: 'cold', bm: 'sejuk', zh: '冷的' },
      { en: 'spicy', bm: 'pedas', zh: '辣的' },
      { en: 'sugar', bm: 'gula', zh: '糖' },
      { en: 'rice', bm: 'nasi', zh: '米饭' },
      { en: 'egg', bm: 'telur', zh: '鸡蛋' },
      { en: 'bread', bm: 'roti', zh: '面包；煎饼' }
    ]
  },
  {
    id: 'travel',
    name: '🚆 出行与 Grab',
    pairs: [
      { en: 'station', bm: 'stesen', zh: '车站' },
      { en: 'road', bm: 'jalan', zh: '路；街道' },
      { en: 'car', bm: 'kereta', zh: '汽车' },
      { en: 'bus', bm: 'bas', zh: '公交车；大巴' },
      { en: 'driver', bm: 'pemandu', zh: '司机' },
      { en: 'traffic', bm: 'trafik', zh: '交通；车流' },
      { en: 'stop', bm: 'berhenti', zh: '停下' },
      { en: 'arrive', bm: 'sampai', zh: '到达' },
      { en: 'near', bm: 'dekat', zh: '近的' },
      { en: 'fast', bm: 'cepat', zh: '快的' }
    ]
  },
  {
    id: 'rent',
    name: '🏠 租房居家',
    pairs: [
      { en: 'house', bm: 'rumah', zh: '房子；家' },
      { en: 'room', bm: 'bilik', zh: '房间' },
      { en: 'door', bm: 'pintu', zh: '门' },
      { en: 'key', bm: 'kunci', zh: '钥匙' },
      { en: 'table', bm: 'meja', zh: '桌子' },
      { en: 'chair', bm: 'kerusi', zh: '椅子' },
      { en: 'clean', bm: 'bersih', zh: '干净的' },
      { en: 'deposit', bm: 'deposit', zh: '押金' },
      { en: 'contract', bm: 'kontrak', zh: '合同；合约' },
      { en: 'fix', bm: 'baiki', zh: '修理' }
    ]
  },
  {
    id: 'delivery',
    name: '📦 物流派单',
    pairs: [
      { en: 'package', bm: 'bungkusan', zh: '包裹' },
      { en: 'deliver', bm: 'menghantar', zh: '派送；寄送' },
      { en: 'address', bm: 'alamat', zh: '地址' },
      { en: 'confirm', bm: 'mengesahkan', zh: '确认；核实' },
      { en: 'evidence', bm: 'bukti', zh: '凭证；证据' },
      { en: 'cancel', bm: 'batal', zh: '取消' },
      { en: 'check', bm: 'semak', zh: '核对；检查' },
      { en: 'inventory', bm: 'stok', zh: '库存' }
    ]
  },
  {
    id: 'work',
    name: '💼 职场商务',
    pairs: [
      { en: 'office', bm: 'pejabat', zh: '办公室' },
      { en: 'company', bm: 'syarikat', zh: '公司' },
      { en: 'supplier', bm: 'pembekal', zh: '供应商' },
      { en: 'customer', bm: 'pelanggan', zh: '顾客；客户' },
      { en: 'meeting', bm: 'mesyuarat', zh: '会议' },
      { en: 'schedule', bm: 'jadual', zh: '日程；时间表' },
      { en: 'report', bm: 'laporan', zh: '报告；报表' },
      { en: 'budget', bm: 'bajet', zh: '预算' },
      { en: 'commission', bm: 'komisen', zh: '佣金；提成' },
      { en: 'campaign', bm: 'kempen', zh: '推广活动' }
    ]
  },
  {
    id: 'daily',
    name: '🕒 高频日常',
    pairs: [
      { en: 'morning', bm: 'pagi', zh: '早上' },
      { en: 'night', bm: 'malam', zh: '晚上' },
      { en: 'tomorrow', bm: 'esok', zh: '明天' },
      { en: 'yesterday', bm: 'semalam', zh: '昨天' },
      { en: 'price', bm: 'harga', zh: '价格' },
      { en: 'cheap', bm: 'murah', zh: '便宜的' },
      { en: 'expensive', bm: 'mahal', zh: '贵的' },
      { en: 'help', bm: 'tolong', zh: '帮忙' },
      { en: 'buy', bm: 'beli', zh: '买' },
      { en: 'sell', bm: 'jual', zh: '卖' }
    ]
  }
];

let bridgeTab = 'loanwords'; // loanwords | compare | quiz
let activeRuleFilter = 'all';
let activeSceneId = 'all';
let compareDir = 'en2ms'; // en2ms | ms2en
let searchQuery = '';
let loanQuiz = null;

function escHtml(str = '') {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function shuffle(arr) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function buildLoanQuiz(dir = 'en2ms') {
  const picked = shuffle(LOANWORD_PAIRS).slice(0, 10);
  const questions = picked.map((p) => {
    const dists = shuffle(LOANWORD_PAIRS.filter((x) => x.bm !== p.bm)).slice(0, 3);
    const options = shuffle([
      { label: dir === 'en2ms' ? p.bm : p.en, sub: dir === 'en2ms' ? p.bmIpa : p.enIpa, ok: true },
      ...dists.map((d) => ({ label: dir === 'en2ms' ? d.bm : d.en, sub: dir === 'en2ms' ? d.bmIpa : d.enIpa, ok: false }))
    ]);
    return {
      pair: p,
      options,
      answer: options.findIndex((o) => o.ok)
    };
  });
  return { dir, questions, idx: 0, correct: 0, answered: false, pickedIdx: -1 };
}

export function renderBilingualBridge(container) {
  container.innerHTML = `
    <div class="pill-row" style="margin-bottom:10px">
      <button class="pill ${bridgeTab === 'loanwords' ? 'active' : ''}" data-bt="loanwords">⚡ 借词快学路径</button>
      <button class="pill ${bridgeTab === 'compare' ? 'active' : ''}" data-bt="compare">🌏 英马双向对照</button>
      <button class="pill ${bridgeTab === 'quiz' ? 'active' : ''}" data-bt="quiz">🎯 借词 10 题快测</button>
    </div>
    <div id="bridge-body"></div>`;

  container.querySelectorAll('.pill[data-bt]').forEach((b) => {
    b.onclick = () => {
      AudioEngine.stop();
      bridgeTab = b.dataset.bt;
      renderBilingualBridge(container);
    };
  });

  const body = container.querySelector('#bridge-body');
  if (bridgeTab === 'loanwords') renderLoanwordPath(body);
  else if (bridgeTab === 'compare') renderCompareTable(body);
  else renderLoanwordQuiz(body);
}

function renderLoanwordPath(body) {
  const curRule = LOANWORD_RULES.find((r) => r.id === activeRuleFilter) || LOANWORD_RULES[0];
  const list = activeRuleFilter === 'all'
    ? LOANWORD_PAIRS
    : LOANWORD_PAIRS.filter((p) => p.rule === activeRuleFilter);

  body.innerHTML = `
    <div class="card">
      <div class="between">
        <strong>⚡ 借词快学路径（EN → BM 迁移加速）</strong>
        <button id="lw-go-quiz" class="btn btn-sm btn-primary">🎯 立刻 10 题快测</button>
      </div>
      <p class="muted mt8">${escHtml(curRule.desc)}</p>
      <div class="pill-row mt8">
        ${LOANWORD_RULES.map((r) => `<button class="pill ${r.id === activeRuleFilter ? 'active' : ''}" data-rule="${r.id}">${escHtml(r.name)}</button>`).join('')}
      </div>
      <div class="row mt8">
        <button id="lw-add-all-bm" class="btn btn-sm btn-primary">+ 本组马来语借词全部入 SRS</button>
        <span class="muted">当前显示 ${list.length} 组</span>
      </div>
    </div>

    ${list.map((p, idx) => {
      const enLx = findLexemeByText(p.en, 'en');
      const bmLx = findLexemeByText(p.bm, 'ms');
      const bmInSrs = bmLx && !!DB.state.cards[bmLx.id];
      return `
      <div class="card" style="padding:12px">
        <div class="bridge-pair">
          <div class="bridge-col">
            <div class="muted" style="font-size:11px">EN 英语源词</div>
            <div>
              ${enLx ? `<span class="word-tap br-open" data-id="${enLx.id}">${escHtml(p.en)}</span>` : `<strong>${escHtml(p.en)}</strong>`}
              <button class="btn btn-sm br-play" data-lang="en" data-txt="${escHtml(p.en)}" data-lid="${enLx?.id || ''}" style="min-height:28px;padding:0 6px;margin-left:4px">🔊</button>
            </div>
            <div class="ipa" style="font-size:12px">${escHtml(enLx?.ipa || p.enIpa)}</div>
          </div>
          <div class="bridge-arrow">→</div>
          <div class="bridge-col">
            <div class="muted" style="font-size:11px">BM 马来语借词</div>
            <div>
              ${bmLx ? `<span class="word-tap br-open" data-id="${bmLx.id}">${escHtml(p.bm)}</span>` : `<strong>${escHtml(p.bm)}</strong>`}
              <button class="btn btn-sm btn-primary br-play" data-lang="ms" data-txt="${escHtml(p.bm)}" data-lid="${bmLx?.id || ''}" style="min-height:28px;padding:0 6px;margin-left:4px">🔊</button>
            </div>
            <div class="ipa" style="font-size:12px">${escHtml(bmLx?.ipa || p.bmIpa)}</div>
          </div>
        </div>
        <div class="between mt8" style="padding-top:8px;border-top:1px solid var(--border)">
          <div class="muted"><strong>${escHtml(p.zh)}</strong> · ${escHtml(p.note)}</div>
          ${bmLx ? `<button class="btn btn-sm br-srs" data-idx="${idx}" data-id="${bmLx.id}">${bmInSrs ? '已在SRS' : '+ BM入SRS'}</button>` : ''}
        </div>
      </div>`;
    }).join('')}
  `;

  body.querySelectorAll('.pill[data-rule]').forEach((b) => {
    b.onclick = () => { activeRuleFilter = b.dataset.rule; renderLoanwordPath(body); };
  });
  body.querySelector('#lw-go-quiz').onclick = () => {
    bridgeTab = 'quiz';
    loanQuiz = buildLoanQuiz('en2ms');
    renderBilingualBridge(body.parentElement);
  };
  body.querySelector('#lw-add-all-bm').onclick = async () => {
    let added = 0;
    list.forEach((p) => {
      const bmLx = findLexemeByText(p.bm, 'ms');
      if (bmLx && !DB.state.cards[bmLx.id]) {
        addLexemeToSRS(bmLx.id);
        added += 1;
      }
    });
    window.App.toast(added ? `已将 ${added} 个马来语借词加入 SRS` : '本组借词已全部在 SRS 队列中');
    renderLoanwordPath(body);
  };
  bindBridgeCommonEvents(body);
}

function renderCompareTable(body) {
  const q = searchQuery.trim().toLowerCase();
  const scenes = activeSceneId === 'all'
    ? BILINGUAL_SCENES
    : BILINGUAL_SCENES.filter((s) => s.id === activeSceneId);

  const flatRows = [];
  scenes.forEach((sc) => {
    sc.pairs.forEach((p) => {
      if (!q || p.en.toLowerCase().includes(q) || p.bm.toLowerCase().includes(q) || p.zh.includes(q)) {
        flatRows.push({ ...p, sceneName: sc.name });
      }
    });
  });

  body.innerHTML = `
    <div class="card">
      <div class="between">
        <strong>🌏 英马双向场景对照表</strong>
        <button id="cmp-flip" class="btn btn-sm btn-primary">${compareDir === 'en2ms' ? '方向：EN → BM' : '方向：BM → EN'}</button>
      </div>
      <input id="cmp-search" class="input mt8" value="${escHtml(searchQuery)}" placeholder="搜索英文、马来语或中文关键词..." />
      <div class="pill-row mt8">
        <button class="pill ${activeSceneId === 'all' ? 'active' : ''}" data-sc="all">全部场景</button>
        ${BILINGUAL_SCENES.map((sc) => `<button class="pill ${activeSceneId === sc.id ? 'active' : ''}" data-sc="${sc.id}">${escHtml(sc.name)}</button>`).join('')}
      </div>
    </div>

    <div class="card">
      <div class="between">
        <strong>对照词条（共 ${flatRows.length} 组）</strong>
        <span class="muted">点词查详情 · 点 🔊 对比发音</span>
      </div>
      ${flatRows.length ? flatRows.map((row) => {
        const enLx = findLexemeByText(row.en, 'en');
        const bmLx = findLexemeByText(row.bm, 'ms');
        const left = compareDir === 'en2ms'
          ? { lang: 'en', word: row.en, lx: enLx, tag: 'EN' }
          : { lang: 'ms', word: row.bm, lx: bmLx, tag: 'BM' };
        const right = compareDir === 'en2ms'
          ? { lang: 'ms', word: row.bm, lx: bmLx, tag: 'BM' }
          : { lang: 'en', word: row.en, lx: enLx, tag: 'EN' };

        return `
        <div class="cmp-row">
          <div class="between">
            <span class="tag">${escHtml(row.sceneName)}</span>
            <strong>${escHtml(row.zh)}</strong>
          </div>
          <div class="bridge-pair mt8">
            <div class="bridge-col">
              <div>
                <span class="muted" style="font-size:11px">${left.tag}</span>
                ${left.lx ? `<span class="word-tap br-open" data-id="${left.lx.id}">${escHtml(left.word)}</span>` : `<strong>${escHtml(left.word)}</strong>`}
                <button class="btn btn-sm br-play" data-lang="${left.lang}" data-txt="${escHtml(left.word)}" data-lid="${left.lx?.id || ''}" style="min-height:28px;padding:0 6px">🔊</button>
              </div>
              <div class="ipa" style="font-size:12px">${escHtml(left.lx?.ipa || '')}</div>
            </div>
            <div class="bridge-arrow">↔</div>
            <div class="bridge-col">
              <div>
                <span class="muted" style="font-size:11px">${right.tag}</span>
                ${right.lx ? `<span class="word-tap br-open" data-id="${right.lx.id}">${escHtml(right.word)}</span>` : `<strong>${escHtml(right.word)}</strong>`}
                <button class="btn btn-sm btn-primary br-play" data-lang="${right.lang}" data-txt="${escHtml(right.word)}" data-lid="${right.lx?.id || ''}" style="min-height:28px;padding:0 6px">🔊</button>
              </div>
              <div class="ipa" style="font-size:12px">${escHtml(right.lx?.ipa || '')}</div>
            </div>
          </div>
          ${bmLx?.morphology?.root ? `<div class="muted mt8" style="font-size:12px">🧩 BM 词根提示：${escHtml(getMatchedGloss(bmLx))}</div>` : ''}
        </div>`;
      }).join('') : '<div class="muted mt8">未找到匹配的英马对照词条。</div>'}
    </div>
  `;

  body.querySelector('#cmp-flip').onclick = () => {
    compareDir = compareDir === 'en2ms' ? 'ms2en' : 'en2ms';
    renderCompareTable(body);
  };
  body.querySelector('#cmp-search').oninput = (e) => {
    searchQuery = e.target.value;
    renderCompareTable(body);
    const inp = body.querySelector('#cmp-search');
    if (inp) { inp.focus(); inp.setSelectionRange(searchQuery.length, searchQuery.length); }
  };
  body.querySelectorAll('.pill[data-sc]').forEach((b) => {
    b.onclick = () => { activeSceneId = b.dataset.sc; renderCompareTable(body); };
  });
  bindBridgeCommonEvents(body);
}

function renderLoanwordQuiz(body) {
  if (!loanQuiz) loanQuiz = buildLoanQuiz('en2ms');
  const qz = loanQuiz;

  if (qz.idx >= qz.questions.length) {
    const acc = Math.round((qz.correct / qz.questions.length) * 100);
    body.innerHTML = `
      <div class="card" style="text-align:center">
        <div style="font-size:38px">⚡</div>
        <h3 style="margin:6px 0">借词快测完成：${qz.correct} / ${qz.questions.length}（${acc}%）</h3>
        <p class="muted">答错的借词已自动加入 SRS 队列，随时可以再来一轮或切换方向。</p>
        <div class="row mt12">
          <button id="lqz-again" class="btn btn-primary" style="flex:1">🔄 再来 10 题</button>
          <button id="lqz-flip" class="btn" style="flex:1">⇄ 切换${qz.dir === 'en2ms' ? 'BM → EN' : 'EN → BM'}</button>
        </div>
      </div>`;
    body.querySelector('#lqz-again').onclick = () => { loanQuiz = buildLoanQuiz(qz.dir); renderLoanwordQuiz(body); };
    body.querySelector('#lqz-flip').onclick = () => { loanQuiz = buildLoanQuiz(qz.dir === 'en2ms' ? 'ms2en' : 'en2ms'); renderLoanwordQuiz(body); };
    return;
  }

  const cur = qz.questions[qz.idx];
  const p = cur.pair;
  const stemWord = qz.dir === 'en2ms' ? p.en : p.bm;
  const stemLang = qz.dir === 'en2ms' ? 'en' : 'ms';
  const stemIpa = qz.dir === 'en2ms' ? p.enIpa : p.bmIpa;

  body.innerHTML = `
    <div class="card">
      <div class="between">
        <strong>🎯 借词双向快测（${qz.dir === 'en2ms' ? 'EN → BM' : 'BM → EN'}）</strong>
        <div class="row">
          <button id="lqz-dir" class="btn btn-sm">⇄ 换方向</button>
          <span class="tag">${qz.idx + 1} / ${qz.questions.length}</span>
        </div>
      </div>
      <div style="text-align:center;padding:16px 0">
        <div class="muted">选出对应的${qz.dir === 'en2ms' ? '马来语借词' : '英语源词'}：</div>
        <div style="font-size:28px;font-weight:800;margin-top:6px">${escHtml(stemWord)}</div>
        <div class="ipa mt8">${escHtml(stemIpa)}</div>
        <button id="lqz-play" class="btn btn-sm btn-primary mt8">🔊 听发音</button>
      </div>
      ${cur.options.map((opt, i) => {
        let cls = 'opt-btn';
        if (qz.answered) {
          if (i === cur.answer) cls += ' correct';
          else if (i === qz.pickedIdx) cls += ' wrong';
        }
        return `<button class="${cls}" data-i="${i}" ${qz.answered ? 'disabled' : ''}>
          <strong>${escHtml(opt.label)}</strong> <span class="ipa" style="margin-left:6px;font-size:13px">${escHtml(opt.sub)}</span>
        </button>`;
      }).join('')}
      ${qz.answered ? `
        <div class="feedback-box ${qz.pickedIdx === cur.answer ? 'ok' : 'bad'}">
          <strong>${qz.pickedIdx === cur.answer ? '✅ 正确！' : '❌ 答错了，对应词已自动入 SRS'}</strong>
          <div class="mt8"><strong>${escHtml(p.en)}</strong> ↔ <strong>${escHtml(p.bm)}</strong>（${escHtml(p.zh)}）</div>
          <div class="muted mt8">拼写规律：${escHtml(p.note)}</div>
          <button id="lqz-next" class="btn btn-primary btn-block mt12">${qz.idx < qz.questions.length - 1 ? '下一题 ▶' : '查看快测总结'}</button>
        </div>` : ''}
    </div>`;

  body.querySelector('#lqz-dir').onclick = () => {
    loanQuiz = buildLoanQuiz(qz.dir === 'en2ms' ? 'ms2en' : 'en2ms');
    renderLoanwordQuiz(body);
  };
  body.querySelector('#lqz-play').onclick = () => {
    AudioEngine.play({ text: stemWord, lang: stemLang, settings: DB.state.settings });
  };
  if (!qz.answered) {
    body.querySelectorAll('.opt-btn').forEach((btn) => {
      btn.onclick = async () => {
        const picked = Number(btn.dataset.i);
        const ok = picked === cur.answer;
        qz.answered = true;
        qz.pickedIdx = picked;
        if (ok) { qz.correct += 1; AudioEngine.chime('ok'); }
        else {
          AudioEngine.chime('bad');
          const targetLx = findLexemeByText(qz.dir === 'en2ms' ? p.bm : p.en, qz.dir === 'en2ms' ? 'ms' : 'en');
          if (targetLx) {
            if (!DB.state.cards[targetLx.id]) DB.state.cards[targetLx.id] = createCard(targetLx.id);
            else DB.state.cards[targetLx.id] = reviewCard(DB.state.cards[targetLx.id], 1, DB.state.settings).card;
          }
        }
        DB.recordStudy({ reviewDelta: 1, seconds: 6, correct: ok ? 1 : 0, total: 1, skill: 'read' });
        await DB.save();
        renderLoanwordQuiz(body);
      };
    });
  } else {
    body.querySelector('#lqz-next').onclick = () => {
      qz.idx += 1;
      qz.answered = false;
      qz.pickedIdx = -1;
      renderLoanwordQuiz(body);
    };
  }
}

function bindBridgeCommonEvents(scopeEl) {
  scopeEl.querySelectorAll('.br-open').forEach((el) => {
    el.onclick = () => window.App.openLexemeModal(el.dataset.id);
  });
  scopeEl.querySelectorAll('.br-play').forEach((btn) => {
    btn.onclick = () => AudioEngine.play({
      lexemeId: btn.dataset.lid || undefined,
      text: btn.dataset.txt,
      lang: btn.dataset.lang,
      settings: DB.state.settings
    });
  });
  scopeEl.querySelectorAll('.br-srs').forEach((btn) => {
    btn.onclick = () => {
      addLexemeToSRS(btn.dataset.id);
      btn.textContent = '已在SRS';
      window.App.toast('已加入 SRS 复习队列');
    };
  });
}