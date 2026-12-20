// ============================================================
// UI: 百词斩式快刷（看图 / 听音 / 看词 / 混合，每轮 20 题，无次数限制）
// - Emoji + 原生 SVG 卡片配图，离线 100% 可用且自动规避同图歧义干扰项
// - 答错自动写入/更新 SRS（FSRS Again）并同步记录四维用时与正确率
// ============================================================
import { DB } from '../storage.js';
import { getLexeme, getLexemesByLang, getMatchedGloss, getDictLinks } from '../model.js';
import { createCard, reviewCard } from '../fsrs.js';
import { AudioEngine } from '../audio.js';

const ROUND_SIZE = 20;

const VISUAL_RULES = [
  { emoji: '💧', cat: '饮品', bg: '#e0f2fe', accent: '#0284c7', re: /\b(water|air|suam|drink|minum|minuman)\b|水|饮料|喝/i },
  { emoji: '☕', cat: '饮品', bg: '#fef3c7', accent: '#b45309', re: /\b(coffee|kopi|latte|cafe)\b|咖啡/i },
  { emoji: '🧋', cat: '饮品', bg: '#ffedd5', accent: '#c2410c', re: /\b(tea|teh|tarik)\b|茶/i },
  { emoji: '🥛', cat: '饮品', bg: '#f1f5f9', accent: '#475569', re: /\b(milk|susu)\b|牛奶|炼乳/i },
  { emoji: '🧊', cat: '温度', bg: '#e0f2fe', accent: '#0369a1', re: /\b(ice|ais|cold|sejuk)\b|冰|冷/i },
  { emoji: '🔥', cat: '温度', bg: '#fee2e2', accent: '#dc2626', re: /\b(hot|panas|warm)\b|热/i },
  { emoji: '🌶️', cat: '口味', bg: '#fee2e2', accent: '#b91c1c', re: /\b(spicy|pedas)\b|辣/i },
  { emoji: '🍬', cat: '口味', bg: '#fce7f3', accent: '#db2777', re: /\b(sweet|sugar|gula|manis)\b|甜|糖/i },
  { emoji: '🍚', cat: '餐饮', bg: '#fef9c3', accent: '#a16207', re: /\b(rice|nasi)\b|米饭/i },
  { emoji: '🍜', cat: '餐饮', bg: '#ffedd5', accent: '#ea580c', re: /\b(noodle|mi|soup|goreng)\b|面条|炒/i },
  { emoji: '🍞', cat: '餐饮', bg: '#fef3c7', accent: '#d97706', re: /\b(bread|roti|breakfast)\b|面包|早餐|煎饼/i },
  { emoji: '🍗', cat: '食材', bg: '#ffedd5', accent: '#c2410c', re: /\b(chicken|ayam)\b|鸡/i },
  { emoji: '🐟', cat: '食材', bg: '#dbeafe', accent: '#2563eb', re: /\b(fish|ikan)\b|鱼/i },
  { emoji: '🥚', cat: '食材', bg: '#fef9c3', accent: '#ca8a04', re: /\b(egg|telur)\b|鸡蛋/i },
  { emoji: '🥬', cat: '食材', bg: '#dcfce7', accent: '#16a34a', re: /\b(vegetable|sayur|fresh)\b|蔬菜|新鲜/i },
  { emoji: '🥭', cat: '水果', bg: '#fef3c7', accent: '#ea580c', re: /\b(fruit|buah|produce)\b|水果/i },
  { emoji: '🍽️', cat: '餐饮', bg: '#fef3c7', accent: '#d97706', re: /\b(food|eat|makan|makanan|dinner|lunch|masak|masakan|sedap)\b|食物|吃|晚饭|午饭|菜肴|好吃/i },
  { emoji: '🥤', cat: '器皿', bg: '#e0e7ff', accent: '#4f46e5', re: /\b(cup|bottle)\b|杯|瓶/i },
  { emoji: '🚆', cat: '交通', bg: '#e0e7ff', accent: '#4338ca', re: /\b(train|station|stesen|mrt|lrt|platform)\b|火车|地铁|车站|站台/i },
  { emoji: '🚌', cat: '交通', bg: '#dcfce7', accent: '#15803d', re: /\b(bus|bas)\b|公交|大巴/i },
  { emoji: '🚗', cat: '交通', bg: '#fee2e2', accent: '#dc2626', re: /\b(car|kereta|drive|driver|pandu|pemandu|memandu)\b|汽车|司机|驾驶/i },
  { emoji: '🚐', cat: '交通', bg: '#e0f2fe', accent: '#0284c7', re: /\b(van|transport|transportation)\b|货车|运输/i },
  { emoji: '✈️', cat: '出行', bg: '#dbeafe', accent: '#1d4ed8', re: /\b(flight|airport)\b|航班|机场/i },
  { emoji: '🚢', cat: '交通', bg: '#e0f2fe', accent: '#0369a1', re: /\b(ship|export|import)\b|船|出口|进口/i },
  { emoji: '🚦', cat: '交通', bg: '#fef3c7', accent: '#d97706', re: /\b(traffic|trafik|kesesakan|stop|berhenti)\b|交通|拥堵|停下/i },
  { emoji: '🛣️', cat: '道路', bg: '#f1f5f9', accent: '#475569', re: /\b(road|street|jalan|perjalanan)\b|路|街道|旅程/i },
  { emoji: '🌉', cat: '建筑', bg: '#e0e7ff', accent: '#4f46e5', re: /\b(bridge)\b|桥/i },
  { emoji: '🗺️', cat: '导航', bg: '#dcfce7', accent: '#15803d', re: /\b(map|alamat|address|direction)\b|地图|地址/i },
  { emoji: '🏠', cat: '居住', bg: '#ffedd5', accent: '#ea580c', re: /\b(house|home|rumah|sewa|menyewa|penyewa|penyewaan)\b|房子|家|租/i },
  { emoji: '🏨', cat: '住宿', bg: '#e0e7ff', accent: '#4f46e5', re: /\b(hotel|lobi|lobby|reception)\b|酒店|大堂|前台/i },
  { emoji: '🚪', cat: '居家', bg: '#fef3c7', accent: '#b45309', re: /\b(door|pintu|open|buka|tutup|masuk|keluar)\b|门|打开|关闭|进入|出去/i },
  { emoji: '🔑', cat: '居家', bg: '#fef9c3', accent: '#a16207', re: /\b(key|kunci)\b|钥匙/i },
  { emoji: '🛏️', cat: '居家', bg: '#ede9fe', accent: '#7c3aed', re: /\b(bed|room|bilik|sleep)\b|床|房间|睡/i },
  { emoji: '🪑', cat: '居家', bg: '#fef3c7', accent: '#b45309', re: /\b(chair|kerusi|desk|table|meja|sit|duduk|seat)\b|椅子|桌子|坐/i },
  { emoji: '🪜', cat: '建筑', bg: '#f1f5f9', accent: '#475569', re: /\b(tangga|tingkat|grade|upgrade)\b|楼梯|楼层|等级/i },
  { emoji: '🛁', cat: '生活', bg: '#e0f2fe', accent: '#0284c7', re: /\b(bath|bathe)\b|洗澡/i },
  { emoji: '🪟', cat: '居家', bg: '#e0f2fe', accent: '#0284c7', re: /\b(window)\b|窗户/i },
  { emoji: '💡', cat: '概念', bg: '#fef9c3', accent: '#ca8a04', re: /\b(light|concept|insight|idea|clear|jelas)\b|光|灯|概念|洞察|清晰/i },
  { emoji: '☀️', cat: '天气', bg: '#fef3c7', accent: '#d97706', re: /\b(sun|morning|pagi|day|hari)\b|太阳|早上|天/i },
  { emoji: '🌙', cat: '时间', bg: '#e0e7ff', accent: '#3730a3', re: /\b(night|malam|semalam|month|bulan)\b|夜|晚|月/i },
  { emoji: '🌧️', cat: '天气', bg: '#dbeafe', accent: '#1d4ed8', re: /\b(rain|hujan|kehujanan|weather|cuaca)\b|雨|天气/i },
  { emoji: '⏰', cat: '时间', bg: '#fee2e2', accent: '#dc2626', re: /\b(time|masa|hour|jam|minute|minit|deadline|early|wait|tunggu|kelewatan)\b|时间|小时|分钟|截止|等待|延误/i },
  { emoji: '📅', cat: '日程', bg: '#e0e7ff', accent: '#4f46e5', re: /\b(schedule|jadual|week|minggu|weekend|year|tahun|today|tomorrow|esok|yesterday|plan)\b|日程|星期|周|年|明天|昨天|计划/i },
  { emoji: '💰', cat: '财务', bg: '#fef9c3', accent: '#a16207', re: /\b(money|duit|price|harga|pay|bayar|bayaran|pembayaran|budget|bajet|revenue|margin|deposit|komisen|commission|cash)\b|钱|价格|付|预算|营收|押金|佣金|现金/i },
  { emoji: '🧾', cat: '单据', bg: '#f1f5f9', accent: '#334155', re: /\b(receipt|resit|bill|bil|invois|invoice|contract|kontrak)\b|收据|账单|发票|合同/i },
  { emoji: '💳', cat: '财务', bg: '#dbeafe', accent: '#1d4ed8', re: /\b(card|credit|akaun)\b|卡|信用|账户/i },
  { emoji: '🏷️', cat: '促销', bg: '#fce7f3', accent: '#db2777', re: /\b(discount|diskaun|promosi|promotion|promote|cheap|murah|mahal|expensive)\b|折扣|促销|便宜|贵/i },
  { emoji: '🎁', cat: '礼盒', bg: '#fce7f3', accent: '#be185d', re: /\b(gift|hadiah|present|cenderamata)\b|礼物|伴手礼/i },
  { emoji: '📦', cat: '物流', bg: '#ffedd5', accent: '#c2410c', re: /\b(box|package|bungkus|bungkusan|pack|deliver|hantar|menghantar|penghantar|penghantaran|pos|mengepos|gudang|barang|inventory|stok)\b|箱|包裹|打包|配送|邮寄|仓库|库存/i },
  { emoji: '👜', cat: '物品', bg: '#fef3c7', accent: '#b45309', re: /\b(bag|portable|portfolio)\b|包|便携|作品集/i },
  { emoji: '🏪', cat: '商店', bg: '#dcfce7', accent: '#15803d', re: /\b(shop|store|kedai|market|gerai|sell|jual|menjual|penjual|buy|beli|membeli|pembeli)\b|店|市场|档口|卖|买/i },
  { emoji: '🏢', cat: '办公', bg: '#e0e7ff', accent: '#4338ca', re: /\b(office|pejabat|company|syarikat|work|kerja|bekerja|worker|pekerja|job|pekerjaan)\b|办公室|公司|工作|员工/i },
  { emoji: '🏫', cat: '教育', bg: '#dbeafe', accent: '#1d4ed8', re: /\b(school|universiti|educate|education|student|study|graduate)\b|学校|大学|教育|学生|学习|毕业/i },
  { emoji: '👩‍🏫', cat: '人物', bg: '#ede9fe', accent: '#7c3aed', re: /\b(teacher|cikgu|instructor|manager|supervisor)\b|老师|教练|主管|经理/i },
  { emoji: '🩺', cat: '医疗', bg: '#dcfce7', accent: '#15803d', re: /\b(doctor|health|kesihatan|prescription|prescribe)\b|医生|健康|处方/i },
  { emoji: '📖', cat: '阅读', bg: '#e0f2fe', accent: '#0369a1', re: /\b(book|read|dictionary|transcript|manuscript|library)\b|书|读|词典|稿/i },
  { emoji: '✍️', cat: '写作', bg: '#ede9fe', accent: '#6d28d9', re: /\b(write|writer|tulis|menulis|penulis|tulisan|pen|note|script|signature|compose|describe)\b|写|作者|笔|笔记|脚本|签名/i },
  { emoji: '📄', cat: '文档', bg: '#f1f5f9', accent: '#334155', re: /\b(paper|file|borang|dokumen|report|laporan|form|format|list|senarai)\b|纸|文件|表格|报告|清单|格式/i },
  { emoji: '📱', cat: '数码', bg: '#dbeafe', accent: '#2563eb', re: /\b(phone|telefon|aplikasi|platform|remote|signal|nombor)\b|电话|手机|应用|平台|信号|号码/i },
  { emoji: '💻', cat: '科技', bg: '#e0e7ff', accent: '#4f46e5', re: /\b(sistem|teknologi|automate|optimize|workflow|version|kaunter)\b|系统|科技|自动化|优化|流程|版本|柜台/i },
  { emoji: '💬', cat: '沟通', bg: '#dcfce7', accent: '#16a34a', re: /\b(message|conversation|feedback|talk|speak|cakap|bercakap|voice|answer|jawab|menjawab|tanya|bertanya|ask|tell|explain|jelaskan)\b|消息|对话|反馈|说|声音|回答|问|解释/i },
  { emoji: '👂', cat: '听力', bg: '#fef3c7', accent: '#d97706', re: /\b(listen|dengar|dictation|dictate)\b|听/i },
  { emoji: '👁️', cat: '视觉', bg: '#e0f2fe', accent: '#0284c7', re: /\b(see|look|watch|lihat|melihat|tengok|vision|visual|visible|perspective|video)\b|看|视觉|可见|视频/i },
  { emoji: '🔍', cat: '查检', bg: '#ede9fe', accent: '#7c3aed', re: /\b(cari|mencari|find|inspect|inspection|check|semak|menyemak|verify|evidence|bukti)\b|找|检查|核对|证据|凭证/i },
  { emoji: '✋', cat: '身体', bg: '#ffedd5', accent: '#ea580c', re: /\b(hand|tangan|hold|take|ambil|mengambil|give|beri)\b|手|拿|给/i },
  { emoji: '❤️', cat: '情感', bg: '#fee2e2', accent: '#e11d48', re: /\b(love|kasih|like|prefer|emotion|happy|positive)\b|爱|喜欢|情绪|开心|积极/i },
  { emoji: '🐦', cat: '动物', bg: '#e0f2fe', accent: '#0284c7', re: /\b(bird)\b|鸟/i },
  { emoji: '🐑', cat: '动物', bg: '#f1f5f9', accent: '#475569', re: /\b(sheep)\b|羊/i },
  { emoji: '🐷', cat: '动物', bg: '#fce7f3', accent: '#db2777', re: /\b(pig)\b|猪/i },
  { emoji: '🌳', cat: '自然', bg: '#dcfce7', accent: '#15803d', re: /\b(park|bud)\b|公园|花蕾/i },
  { emoji: '🧢', cat: '服饰', bg: '#dbeafe', accent: '#2563eb', re: /\b(cap|vest|cloth|clothe|pakai|memakai|pakaian|uniform)\b|帽|背心|布|穿|服装|制服/i },
  { emoji: '🏃', cat: '动作', bg: '#dcfce7', accent: '#16a34a', re: /\b(run|walk|berjalan|fast|cepat|quick)\b|跑|走|快/i },
  { emoji: '🐢', cat: '速度', bg: '#fef3c7', accent: '#b45309', re: /\b(slow|lambat)\b|慢/i },
  { emoji: '✨', cat: '清洁', bg: '#e0f2fe', accent: '#0284c7', re: /\b(clean|bersih|kebersihan|membersihkan|sapu|menyapu)\b|干净|卫生|打扫/i },
  { emoji: '🤝', cat: '协作', bg: '#dcfce7', accent: '#15803d', re: /\b(collaborate|agree|negotiate|meeting|mesyuarat|conference|respect|support|help|tolong|bantu|membantu|bantuan)\b|合作|同意|谈判|会议|尊重|支持|帮助/i },
  { emoji: '👥', cat: '人群', bg: '#e0e7ff', accent: '#4f46e5', re: /\b(people|family|team|orang|customer|pelanggan|visitor|pembekal|supplier)\b|人|家庭|团队|客户|访客|供应商/i },
  { emoji: '🔒', cat: '安全', bg: '#dcfce7', accent: '#15803d', re: /\b(safe|keselamatan|selamat|save|simpan|menyimpan|retain|maintain)\b|安全|保存|保留|维护/i },
  { emoji: '🚫', cat: '否定', bg: '#fee2e2', accent: '#dc2626', re: /\b(illegal|reject|cancel|batal|membatalkan|impossible|unavailable|tidak|bukan|disagree|oppose|destroy)\b|非法|拒绝|取消|不可能|缺货|不|反对|破坏/i },
  { emoji: '⭐', cat: '评价', bg: '#fef9c3', accent: '#ca8a04', re: /\b(best|terbaik|good|baik|better|great|spectacular|impressive)\b|最好|好|更好|壮观|印象深刻/i },
  { emoji: '📈', cat: '成长', bg: '#dcfce7', accent: '#16a34a', re: /\b(progress|productivity|kenaikan|strategy|milestone|motivate|motivation|efficient)\b|进步|效率|上涨|策略|里程碑|激励|高效/i },
  { emoji: '🎯', cat: '目标', bg: '#fee2e2', accent: '#dc2626', re: /\b(goal|objective|purpose|criteria|accurate)\b|目标|目的|标准|准确/i },
  { emoji: '🏗️', cat: '结构', bg: '#ffedd5', accent: '#c2410c', re: /\b(structure|construct|construction|infrastructure|restructure|build|buat|membuat)\b|结构|建造|施工|重构|制作/i },
  { emoji: '🧲', cat: '吸引', bg: '#fce7f3', accent: '#be185d', re: /\b(attract|attractive|attraction|traction)\b|吸引|景点/i },
  { emoji: '🔧', cat: '维修', bg: '#f1f5f9', accent: '#475569', re: /\b(fix|baiki|membaiki|kerosakan|instrument)\b|修|故障|仪器/i },
  { emoji: '🎵', cat: '音乐', bg: '#ede9fe', accent: '#7c3aed', re: /\b(sing|tune|music|loud)\b|唱|曲调|大声/i },
  { emoji: '📷', cat: '记录', bg: '#e0f2fe', accent: '#0284c7', re: /\b(capture|record|camera|picture)\b|捕捉|记录/i },
  { emoji: '♻️', cat: '循环', bg: '#dcfce7', accent: '#15803d', re: /\b(reuse|convert|conversion|tukar|menukar|pertukaran|change|reverse)\b|复用|转换|换|改变|反转/i },
  { emoji: '📏', cat: '尺寸', bg: '#f1f5f9', accent: '#475569', re: /\b(big|besar|terbesar|small|kecil|long|short|near|dekat|jauh)\b|大|小|长|短|近|远/i }
];

let drillSession = null;

function escHtml(str = '') {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function getVisualForLexeme(lx) {
  if (!lx) return null;
  const hay = `${lx.lemma || ''} ${(lx.glosses || []).join(' ')} ${(lx.tags || []).join(' ')}`;
  for (const rule of VISUAL_RULES) {
    if (rule.re.test(hay)) return rule;
  }
  return null;
}

function renderVisualCardSvg(vis, pos = '') {
  const bg = vis?.bg || '#eef2ff';
  const accent = vis?.accent || '#4f46e5';
  const emoji = vis?.emoji || '💡';
  const cat = vis?.cat || '高频词';
  return `
    <div class="drill-svg-wrap">
      <svg viewBox="0 0 260 132" style="width:100%;max-width:280px;height:auto;display:block;margin:0 auto">
        <rect x="2" y="2" width="256" height="128" rx="18" fill="${bg}" stroke="${accent}" stroke-opacity="0.28" stroke-width="2"/>
        <circle cx="44" cy="34" r="24" fill="${accent}" fill-opacity="0.09"/>
        <circle cx="218" cy="100" r="30" fill="${accent}" fill-opacity="0.09"/>
        <circle cx="130" cy="60" r="38" fill="#ffffff" fill-opacity="0.86" stroke="${accent}" stroke-opacity="0.22" stroke-width="2"/>
        <text x="130" y="75" text-anchor="middle" font-size="42">${emoji}</text>
        <rect x="86" y="102" width="88" height="20" rx="10" fill="${accent}" fill-opacity="0.14"/>
        <text x="130" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="${accent}">${escHtml(cat)}${pos ? ` · ${escHtml(pos)}` : ''}</text>
      </svg>
    </div>`;
}

function shuffle(arr) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function getBasePool(lang, scope = 'all', focusQuery = '') {
  const all = getLexemesByLang(lang).filter((l) => l.pos !== '语法点' && !(l.tags || []).includes('grammar-point'));
  let filtered = all;

  if (focusQuery) {
    const q = focusQuery.toLowerCase();
    const focused = all.filter((l) => {
      const hay = `${l.lemma} ${l.ipa} ${(l.tags || []).join(' ')} ${l.morphology?.root || ''} ${l.morphology?.prefix || ''} ${l.morphology?.suffix || ''}`.toLowerCase();
      return hay.includes(q);
    });
    if (focused.length >= 4) filtered = focused;
  } else if (scope === 'srs') {
    const srsPool = all.filter((l) => DB.state.cards[l.id] && DB.state.cards[l.id].state !== 'mastered');
    if (srsPool.length >= 4) filtered = srsPool;
  } else if (['A1', 'A2', 'B1', 'B2'].includes(scope)) {
    const cefrPool = all.filter((l) => l.cefr === scope);
    if (cefrPool.length >= 4) filtered = cefrPool;
  }

  return { filtered, all };
}

function buildDrillRound({ lang, mode = 'mixed', scope = 'all', focusQuery = '' }) {
  const { filtered, all } = getBasePool(lang, scope, focusQuery);
  const visualPool = filtered.filter((l) => !!getVisualForLexeme(l));
  const fallbackVisualPool = all.filter((l) => !!getVisualForLexeme(l));

  const pickedTargets = [];
  const usedIds = new Set();

  const pickOne = (preferVisual) => {
    const pools = preferVisual
      ? [visualPool, fallbackVisualPool, filtered, all]
      : [filtered, all];
    for (const p of pools) {
      const candidates = p.filter((l) => !usedIds.has(l.id));
      if (candidates.length) {
        const chosen = candidates[Math.floor(Math.random() * candidates.length)];
        usedIds.add(chosen.id);
        return chosen;
      }
    }
    return all[Math.floor(Math.random() * all.length)];
  };

  const modesCycle = ['image', 'audio', 'word'];
  const questions = [];

  for (let i = 0; i < ROUND_SIZE; i++) {
    const qType = mode === 'mixed' ? modesCycle[i % 3] : mode;
    const lx = pickOne(qType === 'image');
    if (!lx) break;

    const vis = qType === 'image' ? getVisualForLexeme(lx) : null;
    const effectiveType = (qType === 'image' && !vis) ? 'word' : qType;
    const targetGloss = getMatchedGloss(lx);

    // 生成 3 个无歧义干扰项（看图题避开同 emoji，看词/听音题避开同释义）
    const distCandidates = shuffle(all.filter((d) => {
      if (d.id === lx.id) return false;
      if (effectiveType === 'image') {
        const dv = getVisualForLexeme(d);
        if (dv && vis && dv.emoji === vis.emoji) return false;
        return d.lemma.toLowerCase() !== lx.lemma.toLowerCase();
      }
      return getMatchedGloss(d) !== targetGloss;
    }));

    const distractors = [];
    const seenOpt = new Set([effectiveType === 'image' ? lx.lemma.toLowerCase() : targetGloss]);
    for (const d of distCandidates) {
      const label = effectiveType === 'image' ? d.lemma : getMatchedGloss(d);
      const key = effectiveType === 'image' ? label.toLowerCase() : label;
      if (seenOpt.has(key)) continue;
      seenOpt.add(key);
      distractors.push(d);
      if (distractors.length === 3) break;
    }

    const optionObjs = shuffle([
      { id: lx.id, label: effectiveType === 'image' ? lx.lemma : targetGloss, sub: effectiveType === 'image' ? lx.ipa : '', isTarget: true },
      ...distractors.map((d) => ({
        id: d.id,
        label: effectiveType === 'image' ? d.lemma : getMatchedGloss(d),
        sub: effectiveType === 'image' ? d.ipa : '',
        isTarget: false
      }))
    ]);

    const answerIdx = optionObjs.findIndex((o) => o.isTarget);
    pickedTargets.push(lx.id);
    questions.push({
      index: i + 1,
      qType: effectiveType,
      lexemeId: lx.id,
      vis,
      options: optionObjs,
      answer: answerIdx
    });
  }

  return {
    lang,
    mode,
    scope,
    focusQuery,
    questions,
    idx: 0,
    correctCount: 0,
    wrongIds: [],
    answered: false,
    pickedIdx: -1,
    startedAt: Date.now(),
    roundNo: (drillSession?.lang === lang ? (drillSession.roundNo || 0) : 0) + 1
  };
}

export function renderQuickDrill(container, lang, opts = {}) {
  const requestedMode = opts.mode || (drillSession?.lang === lang ? drillSession.mode : 'mixed');
  const requestedScope = opts.scope || (drillSession?.lang === lang ? drillSession.scope : 'all');
  const requestedFocus = opts.focusQuery !== undefined
    ? opts.focusQuery
    : (drillSession?.lang === lang ? drillSession.focusQuery : '');

  const needRebuild = !drillSession
    || drillSession.lang !== lang
    || (opts.mode && opts.mode !== drillSession.mode)
    || (opts.focusQuery !== undefined && opts.focusQuery !== drillSession.focusQuery);

  if (needRebuild) {
    drillSession = buildDrillRound({ lang, mode: requestedMode, scope: requestedScope, focusQuery: requestedFocus });
  }

  const s = drillSession;
  const modes = [
    ['mixed', '⚡ 三题混合'],
    ['image', '🖼️ 看图选词'],
    ['audio', '🔊 听音选义'],
    ['word', '🔤 看词选义']
  ];
  const cefrs = lang === 'en' ? ['A1', 'A2', 'B1', 'B2'] : ['A1', 'A2', 'B1'];

  // 渲染本轮 20 题完成总结页（无次数限制，可立即开启下一轮）
  if (s.idx >= s.questions.length) {
    const total = s.questions.length || 1;
    const acc = Math.round((s.correctCount / total) * 100);
    const elapsedSec = Math.max(5, Math.round((Date.now() - s.startedAt) / 1000));
    const wrongLexList = s.wrongIds.map(getLexeme).filter(Boolean);

    container.innerHTML = `
      <div class="card" style="text-align:center">
        <div style="font-size:40px">${acc >= 85 ? '🎉' : '💪'}</div>
        <h3 style="margin:6px 0">第 ${s.roundNo} 轮快刷完成（${total} 题）</h3>
        <div class="row mt8" style="justify-content:center">
          <span class="tag tag-ok">正确率 ${acc}%（${s.correctCount}/${total}）</span>
          <span class="tag">用时 ${elapsedSec} 秒</span>
          <span class="tag tag-warn">入 SRS 错词 ${wrongLexList.length} 个</span>
        </div>
        <div class="row mt12">
          <button id="qd-next-round" class="btn btn-primary btn-block" style="min-height:48px">⚡ 再来一轮 20 题（无次数限制）</button>
        </div>
        <div class="row mt8">
          <button id="qd-go-srs" class="btn" style="flex:1">🗂️ 去 FSRS 复习错词</button>
          <button id="qd-change-mode" class="btn" style="flex:1">🔀 切换模式再刷</button>
        </div>
      </div>
      ${wrongLexList.length ? `
      <div class="card">
        <div class="card-title">本轮答错词（已自动加入 SRS 复习）</div>
        ${wrongLexList.map((lx) => `
          <div class="between" style="padding:8px 0;border-bottom:1px solid var(--border)">
            <div>
              <span class="word-tap qd-open" data-id="${lx.id}">${escHtml(lx.lemma)}</span>
              <span class="ipa"> ${escHtml(lx.ipa)}</span>
              <div class="muted">${escHtml(lx.pos)} ${escHtml(getMatchedGloss(lx))}</div>
            </div>
            <button class="btn btn-sm btn-primary qd-play-one" data-id="${lx.id}">🔊</button>
          </div>
        `).join('')}
      </div>` : ''}
    `;

    container.querySelector('#qd-next-round').onclick = () => {
      drillSession = buildDrillRound({ lang, mode: s.mode, scope: s.scope, focusQuery: s.focusQuery });
      renderQuickDrill(container, lang);
    };
    container.querySelector('#qd-go-srs').onclick = () => window.App.navigate('srs', { tab: 'review' });
    container.querySelector('#qd-change-mode').onclick = () => {
      const nextMode = s.mode === 'mixed' ? 'image' : s.mode === 'image' ? 'audio' : s.mode === 'audio' ? 'word' : 'mixed';
      drillSession = buildDrillRound({ lang, mode: nextMode, scope: s.scope, focusQuery: s.focusQuery });
      renderQuickDrill(container, lang);
    };
    container.querySelectorAll('.qd-open').forEach((el) => {
      el.onclick = () => window.App.openLexemeModal(el.dataset.id);
    });
    container.querySelectorAll('.qd-play-one').forEach((b) => {
      b.onclick = () => {
        const lx = getLexeme(b.dataset.id);
        if (lx) AudioEngine.play({ lexemeId: lx.id, text: lx.lemma, lang: lx.lang, settings: DB.state.settings });
      };
    });
    return;
  }

  const q = s.questions[s.idx];
  const lx = getLexeme(q.lexemeId);
  const pct = Math.round((s.idx / s.questions.length) * 100);
  const typeTagMap = { image: '🖼️ 看图选词', audio: '🔊 听音选义', word: '🔤 看词选义' };

  container.innerHTML = `
    <div class="card">
      <div class="between">
        <strong>⚡ 百词斩式快刷（20 题/轮 · 无限刷）</strong>
        <span class="tag">${s.idx + 1} / ${s.questions.length}</span>
      </div>
      <div class="row mt8">
        ${modes.map(([k, label]) => `<button class="btn btn-sm drill-mode-btn ${s.mode === k ? 'btn-primary active' : ''}" data-m="${k}">${label}</button>`).join('')}
      </div>
      <div class="row mt8">
        <select id="qd-scope" class="select" style="flex:1">
          <option value="all" ${s.scope === 'all' ? 'selected' : ''}>词库范围：全部（${lang === 'en' ? 'EN' : 'BM'}）</option>
          <option value="srs" ${s.scope === 'srs' ? 'selected' : ''}>优先 SRS 在学词</option>
          ${cefrs.map((lv) => `<option value="${lv}" ${s.scope === lv ? 'selected' : ''}>按等级：CEFR ${lv}</option>`).join('')}
        </select>
        ${s.focusQuery ? `<button id="qd-clear-focus" class="btn btn-sm btn-warn">专项：${escHtml(s.focusQuery)} ✕</button>` : ''}
      </div>
      <div class="progress-bar mt8"><div class="progress-fill" style="width:${pct}%"></div></div>
    </div>

    <div class="card">
      <div class="between">
        <span class="tag">${typeTagMap[q.qType] || '快刷'}</span>
        <span class="muted">本轮已对 ${s.correctCount} 题 · 答错自动入 SRS</span>
      </div>

      <div style="text-align:center;padding:12px 0">
        ${q.qType === 'image' ? `
          <div class="muted" style="margin-bottom:8px">看下方配图，选出对应的${lang === 'en' ? '英语' : '马来语'}单词：</div>
          ${renderVisualCardSvg(q.vis, lx?.pos || '')}
        ` : q.qType === 'audio' ? `
          <div class="muted">听发音，选出正确的中文释义：</div>
          <div class="row mt12" style="justify-content:center">
            <button id="qd-play" class="btn btn-audio">🔊 听目标词</button>
            <button id="qd-slow" class="btn">🐢 0.7x 慢速</button>
          </div>
        ` : `
          <div class="muted">看单词，快速选出匹配的中文释义：</div>
          <div style="font-size:30px;font-weight:800;margin-top:8px">${escHtml(lx?.lemma || '')}</div>
          <div class="muted mt8">${escHtml(lx?.syllables || '')} · <span class="ipa">${escHtml(lx?.ipa || '')}</span> · ${escHtml(lx?.pos || '')}</div>
          <div class="row mt8" style="justify-content:center">
            <button id="qd-play" class="btn btn-sm btn-primary">🔊 听发音</button>
            <button id="qd-slow" class="btn btn-sm">🐢 慢速</button>
          </div>
        `}
      </div>

      <div id="qd-opts" class="mt8">
        ${q.options.map((opt, i) => {
          let cls = 'opt-btn';
          if (s.answered) {
            if (i === q.answer) cls += ' correct';
            else if (i === s.pickedIdx) cls += ' wrong';
          }
          return `<button class="${cls}" data-i="${i}" ${s.answered ? 'disabled' : ''}>
            <span>${escHtml(opt.label)}</span>
            ${opt.sub ? `<span class="ipa" style="margin-left:6px;font-size:13px">${escHtml(opt.sub)}</span>` : ''}
          </button>`;
        }).join('')}
      </div>

      ${s.answered && lx ? (() => {
        const ok = s.pickedIdx === q.answer;
        const ex = lx.examples?.[0];
        const links = getDictLinks(lx);
        return `
        <div class="feedback-box ${ok ? 'ok' : 'bad'}">
          <strong>${ok ? '✅ 答对了！' : '❌ 答错了，已自动加入 SRS 队列'}</strong>
          <div class="between mt8">
            <div><strong>${escHtml(lx.lemma)}</strong> <span class="ipa">${escHtml(lx.ipa)}</span> <span class="muted">${escHtml(lx.pos)}</span></div>
            <button id="qd-fb-play" class="btn btn-sm btn-primary">🔊 再听</button>
          </div>
          <div class="mt8"><strong>释义：</strong>${escHtml(getMatchedGloss(lx))}</div>
          ${ex ? `<div class="muted mt8">${escHtml(ex.text)}${ex.translation ? `<br/>${escHtml(ex.translation)}` : ''}</div>` : ''}
          <div class="row mt8">
            <button id="qd-detail" class="btn btn-sm">📖 词条详情</button>
            ${links.slice(0, 1).map((d) => `<a class="btn btn-sm" href="${d.url}" target="_blank" rel="noopener">🔗 ${d.name}</a>`).join('')}
          </div>
          <button id="qd-next" class="btn btn-primary btn-block mt12">${s.idx < s.questions.length - 1 ? '下一题 ▶' : '查看本轮 20 题总结'}</button>
        </div>`;
      })() : ''}
    </div>
  `;

  const playTarget = (rate = null) => {
    if (lx) AudioEngine.play({ lexemeId: lx.id, text: lx.lemma, lang: lx.lang, settings: DB.state.settings, rate });
  };

  container.querySelector('#qd-play')?.addEventListener('click', () => playTarget());
  container.querySelector('#qd-slow')?.addEventListener('click', () => playTarget(0.7));
  container.querySelector('#qd-fb-play')?.addEventListener('click', () => playTarget());
  container.querySelector('#qd-detail')?.addEventListener('click', () => lx && window.App.openLexemeModal(lx.id));

  if (q.qType === 'audio' && !s.answered) playTarget();

  container.querySelectorAll('.drill-mode-btn').forEach((b) => {
    b.onclick = () => {
      AudioEngine.stop();
      drillSession = buildDrillRound({ lang, mode: b.dataset.m, scope: s.scope, focusQuery: s.focusQuery });
      renderQuickDrill(container, lang);
    };
  });
  container.querySelector('#qd-scope').onchange = (e) => {
    AudioEngine.stop();
    drillSession = buildDrillRound({ lang, mode: s.mode, scope: e.target.value, focusQuery: s.focusQuery });
    renderQuickDrill(container, lang);
  };
  container.querySelector('#qd-clear-focus')?.addEventListener('click', () => {
    drillSession = buildDrillRound({ lang, mode: s.mode, scope: s.scope, focusQuery: '' });
    renderQuickDrill(container, lang);
  });

  if (!s.answered) {
    container.querySelectorAll('#qd-opts .opt-btn').forEach((btn) => {
      btn.onclick = async () => {
        const picked = Number(btn.dataset.i);
        const ok = picked === q.answer;
        s.answered = true;
        s.pickedIdx = picked;

        const skill = q.qType === 'audio' ? 'listen' : 'read';
        if (ok) {
          s.correctCount += 1;
          AudioEngine.chime('ok');
        } else {
          AudioEngine.chime('bad');
          if (lx) {
            if (!s.wrongIds.includes(lx.id)) s.wrongIds.push(lx.id);
            const existing = DB.state.cards[lx.id];
            if (!existing) {
              DB.state.cards[lx.id] = createCard(lx.id);
            } else {
              const { card: nextCard } = reviewCard(existing, 1, DB.state.settings);
              DB.state.cards[lx.id] = nextCard;
            }
            const wkKey = lx.morphology?.root || lx.cefr || '快刷错词';
            const wk = DB.state.weakPoints[wkKey] || { wrong: 0, total: 0, lang, label: wkKey };
            wk.total += 1;
            wk.wrong += 1;
            DB.state.weakPoints[wkKey] = wk;
          }
        }

        DB.recordStudy({ reviewDelta: 1, seconds: 6, correct: ok ? 1 : 0, total: 1, skill });
        await DB.save();
        renderQuickDrill(container, lang);
      };
    });
  } else {
    container.querySelector('#qd-next')?.addEventListener('click', () => {
      AudioEngine.stop();
      s.idx += 1;
      s.answered = false;
      s.pickedIdx = -1;
      renderQuickDrill(container, lang);
    });
  }
}