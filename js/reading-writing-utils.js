// ============================================================
// READING & WRITING UTILS: 阶段 4 读与写纯逻辑引擎
// - 分级阅读（英 A1-B2 / 马 A1-B1）离线种子 + Gemini 生成 Prompt + JSON 容错解析
// - 长句结构拆解 Prompt、任意文章 AI / 本地降级难度判断与生词提取
// - 混排猜词阅读：4 档难度分级 + SRS/CEFR 范围抽词 + 例句挖空互动构造
// - 造句/短日记批改 Prompt（马来语额外检查词缀）+ 语法点 SRS 卡片构造
// - 拼写容错评估（Levenshtein 字符编辑距离 + 邻位颠倒检测）
// ============================================================
import { hashText } from './ai.js';
import { getMatchedGloss, normalizeLexeme } from './model.js';

export const READING_LEVELS = {
  en: ['A1', 'A2', 'B1', 'B2'],
  ms: ['A1', 'A2', 'B1']
};

export const CLOZE_DIFFICULTIES = {
  easy: {
    id: 'easy',
    label: '🟢 简单',
    name: '简单 · 点选词池',
    desc: '5 题 · 听发音 + 语境提示 + 词池点选，适合熟悉新词',
    count: 5,
    inputMode: 'choice',
    allowAudio: true,
    allowHint: true,
    showPos: true,
    allowCloseRetry: false,
    preferCefr: { en: ['A1', 'A2'], ms: ['A1', 'A2'] }
  },
  standard: {
    id: 'standard',
    label: '🔵 标准',
    name: '标准 · 听音拼写',
    desc: '5 题 · 听发音 + 语境手打拼写，支持差 1 字母容错提示',
    count: 5,
    inputMode: 'input',
    allowAudio: true,
    allowHint: true,
    showPos: true,
    allowCloseRetry: true,
    preferCefr: { en: ['A1', 'A2', 'B1'], ms: ['A1', 'A2', 'B1'] }
  },
  advanced: {
    id: 'advanced',
    label: '🟠 进阶',
    name: '进阶 · 高频长词',
    desc: '8 题 · 优先 A2–B1 长词与词缀词，隐藏提示，严格听音拼写',
    count: 8,
    inputMode: 'input',
    allowAudio: true,
    allowHint: false,
    showPos: false,
    allowCloseRetry: false,
    preferCefr: { en: ['A2', 'B1'], ms: ['A2', 'B1'] }
  },
  challenge: {
    id: 'challenge',
    label: '🔴 挑战',
    name: '挑战 · 纯语境盲填',
    desc: '8 题 · 优先高阶词与派生词，提交前禁用听音与提示，纯靠语境还原',
    count: 8,
    inputMode: 'input',
    allowAudio: false,
    allowHint: false,
    showPos: false,
    allowCloseRetry: false,
    preferCefr: { en: ['B1', 'B2'], ms: ['A2', 'B1'] }
  }
};

export const DAILY_WRITING_TOPICS = {
  en: [
    'Describe your morning routine in Kuala Lumpur.',
    'Write a short message confirming a delivery pickup with a rider.',
    'Compare taking the MRT versus riding a motorcycle on a rainy day.',
    'Share one small study habit that helped you this week.',
    'Recommend a quiet cafe or local snack to a friend.'
  ],
  ms: [
    'Ceritakan rutin pagi anda sebelum pergi kerja.',
    'Tulis mesej ringkas kepada pemandu Grab tentang lokasi lobi.',
    'Pesan minuman dan makanan di kedai mamak dengan kurang manis.',
    'Tanya tuan rumah tentang deposit dan syarat sewa bilik.',
    'Sahkan alamat penghantaran bungkusan dengan pembekal atau rider.'
  ]
};

// 开箱即用的离线分级示范短文（用户点击「✨ Gemini 生成新短文」后自动缓存替换/新增）
export const STARTER_GRADED_PASSAGES = {
  en: {
    A1: {
      id: 'starter_en_A1',
      title: 'A Calm Morning Before Work',
      level: 'A1',
      lang: 'en',
      needsReview: false,
      source: 'starter',
      paragraphs: [
        {
          text: 'Every morning, I wake up at seven and drink a cup of warm water. Then I open my study app and review ten words before breakfast.',
          zh: '每天早上我七点起床，喝一杯温水。然后我在吃早饭前打开学习应用复习十个单词。'
        },
        {
          text: 'At eight o’clock, I walk to the train station near my home. The station is clean, and the morning train is always fast and quiet.',
          zh: '八点钟我步行去家附近的地铁站。车站很干净，早班地铁总是又快又安静。'
        }
      ],
      quiz: [
        { q: 'What does the writer drink after waking up?', options: ['Warm water', 'Iced tea', 'Black coffee', 'Orange juice'], answer: 0, explain: '第一段明确提到 drink a cup of warm water。' },
        { q: 'How many words does the writer review before breakfast?', options: ['Five', 'Ten', 'Fifteen', 'Twenty'], answer: 1, explain: '文中提到 review ten words before breakfast。' },
        { q: 'How does the writer go to the train station?', options: ['By bus', 'By taxi', 'On foot', 'By bike'], answer: 2, explain: 'walk to the train station 表示步行前往。' }
      ]
    },
    A2: {
      id: 'starter_en_A2',
      title: 'Packing Holiday Gift Boxes',
      level: 'A2',
      lang: 'en',
      needsReview: false,
      source: 'starter',
      paragraphs: [
        {
          text: 'This week our small team is busy preparing local souvenir gift boxes for graduation season. Before we pack each order, we inspect every snack item and confirm the customer address.',
          zh: '这周我们的小团队忙着为毕业季准备本地伴手礼礼盒。在打包每笔订单前，我们会检查每款零食并确认客户地址。'
        },
        {
          text: 'Because afternoon rain often slows down city traffic, we schedule riders early in the morning. When a parcel arrives safely, the rider sends a photo and we keep the receipt in our sheet.',
          zh: '因为午后大雨经常让市区交通变慢，我们会在一大早就安排骑手。包裹安全送达后，骑手会发来照片，我们把单据记录在表格里。'
        }
      ],
      quiz: [
        { q: 'Why is the team busy this week?', options: ['Moving to a new office', 'Preparing graduation gift boxes', 'Opening a cafe', 'Fixing the delivery van'], answer: 1, explain: '第一句说明团队正在筹备毕业季伴手礼礼盒。' },
        { q: 'Why do they schedule riders in the morning?', options: ['Morning riders are cheaper', 'The warehouse closes at noon', 'Afternoon rain slows down traffic', 'Customers only answer in the morning'], answer: 2, explain: '第二段开头给出原因：afternoon rain often slows down city traffic。' },
        { q: 'What does the rider send after delivery?', options: ['A voice note', 'A delivery photo', 'A paper map', 'A new order'], answer: 1, explain: '最后一句提到 the rider sends a photo。' }
      ]
    },
    B1: {
      id: 'starter_en_B1',
      title: 'Building a Sustainable Study Habit',
      level: 'B1',
      lang: 'en',
      needsReview: false,
      source: 'starter',
      paragraphs: [
        {
          text: 'Many busy workers intend to study English for two hours every night, yet they quickly feel frustrated when overtime interrupts their schedule. A flexible routine that lasts ten or fifteen minutes is much easier to maintain.',
          zh: '许多忙碌的上班族打算每晚学两小时英语，但一旦加班打乱计划，他们很快就会感到挫败。一个灵活的十到十五分钟日常安排其实更容易坚持下去。'
        },
        {
          text: 'Instead of chasing strict daily streaks that create unnecessary pressure, learners should focus on steady review and real context. When you connect new vocabulary to messages you actually send at work, memory retention improves naturally.',
          zh: '与其追逐制造不必要压力的严苛连续打卡，学习者更应专注稳定复习与真实语境。当你把新词汇与工作里真正会发送的消息联系起来时，记忆留存率会自然提高。'
        }
      ],
      quiz: [
        { q: 'Why do two-hour nightly plans often fail for busy workers?', options: ['Books are too expensive', 'Overtime easily interrupts long schedules', 'English grammar changes too fast', 'Apps delete old notes'], answer: 1, explain: '第一段指出 overtime interrupts their schedule 导致长计划难以维持。' },
        { q: 'What problem do strict daily streaks cause according to the passage?', options: ['They slow down Wi-Fi', 'They hide Chinese translations', 'They create unnecessary pressure', 'They cost extra money'], answer: 2, explain: '第二段提到 strict daily streaks that create unnecessary pressure。' },
        { q: 'How can learners improve memory retention naturally?', options: ['By memorizing dictionary pages in order', 'By connecting words to real work context', 'By skipping all listening practice', 'By studying only on weekends'], answer: 1, explain: '文中指出将词汇与真实工作场景消息结合能自然提升记忆留存。' }
      ]
    },
    B2: {
      id: 'starter_en_B2',
      title: 'Why Offline-First Tools Win Everyday Workflows',
      level: 'B2',
      lang: 'en',
      needsReview: false,
      source: 'starter',
      paragraphs: [
        {
          text: 'Although cloud platforms promise seamless collaboration, small operational teams often discover that unstable mobile signals can disrupt time-sensitive tasks such as warehouse dispatch and inventory checks.',
          zh: '尽管云端平台承诺无缝协作，小型运营团队常常发现不稳定的手机信号会打断像仓库派单和库存盘点这类对时效敏感的任务。'
        },
        {
          text: 'By adopting an offline-first architecture that stores core data locally and synchronizes only when connectivity returns, teams preserve both speed and reliability. Transparent export snapshots further ensure that users retain complete ownership of their records without recurring subscription barriers.',
          zh: '通过采用优先离线架构——将核心数据存储在本地并仅在恢复联网时同步——团队既保留了速度又保障了可靠性。透明的导出快照进一步确保用户完全掌握自己的数据记录，无需面对持续的订阅门槛。'
        }
      ],
      quiz: [
        { q: 'What operational risk do small teams face with cloud-only tools?', options: ['Unstable signals can disrupt time-sensitive tasks', 'Screens become too bright', 'Files cannot be printed', 'Keyboards stop responding'], answer: 0, explain: '第一段点明 unstable mobile signals can disrupt time-sensitive tasks。' },
        { q: 'What two benefits of an offline-first architecture are highlighted?', options: ['Larger icons and louder audio', 'Speed and reliability', 'Free hardware and faster flights', 'Automatic video editing and ads'], answer: 1, explain: '第二段指出 teams preserve both speed and reliability。' },
        { q: 'What do transparent export snapshots guarantee?', options: ['Unlimited cloud storage', 'Zero spelling errors', 'Complete user ownership of records', 'Automatic translation into ten languages'], answer: 2, explain: '最后一句明确提到 retain complete ownership of their records。' }
      ]
    }
  },
  ms: {
    A1: {
      id: 'starter_ms_A1',
      title: 'Sarapan Pagi di Kedai Mamak',
      level: 'A1',
      lang: 'ms',
      needsReview: true,
      source: 'starter',
      paragraphs: [
        {
          text: 'Setiap pagi sebelum kerja, saya singgah di kedai mamak dekat stesen MRT. Saya selalu pesan teh tarik kurang manis satu dan roti bakar panas.',
          zh: '每天早上上班前，我都会顺路去地铁站附近的 Mamak 档。我常点一杯少糖拉茶和一份热烤面包。'
        },
        {
          text: 'Makanan di kedai ini sangat sedap dan harga pun murah. Selepas makan, saya bayar guna kod QR di kaunter dan terus jalan kaki ke pejabat.',
          zh: '这家店的食物很好吃，价格也实惠。吃完后我在柜台扫码付款，然后直接步行去办公室。'
        }
      ],
      quiz: [
        { q: 'Di manakah kedai mamak itu terletak?', options: ['Dekat stesen MRT', 'Di dalam lapangan terbang', 'Di tingkat lima pejabat', 'Di tepi pantai'], answer: 0, explain: '第一句提到 kedai mamak dekat stesen MRT。' },
        { q: 'Apakah minuman yang dipesan oleh penulis?', options: ['Kopi ais manis', 'Teh tarik kurang manis', 'Air suam kosong', 'Susu sejuk'], answer: 1, explain: '文中明确写明 teh tarik kurang manis satu。' },
        { q: 'Bagaimanakah penulis membayar makanan itu?', options: ['Guna wang tunai', 'Pindahan bank esok', 'Guna kod QR di kaunter', 'Tidak perlu bayar'], answer: 2, explain: '第二段写到 bayar guna kod QR di kaunter。' }
      ]
    },
    A2: {
      id: 'starter_ms_A2',
      title: 'Menyewa Bilik Dekat Pengangkutan Awam',
      level: 'A2',
      lang: 'ms',
      needsReview: true,
      source: 'starter',
      paragraphs: [
        {
          text: 'Bulan lepas, saya mencari bilik sewa baru di kawasan Cheras yang dekat dengan stesen MRT. Sebelum menandatangani kontrak penyewaan, saya datang melihat keadaan bilik dan menyemak kemudahan asas.',
          zh: '上个月我在蕉赖一带寻找靠近地铁站的新出租房。签租赁合约前，我先来看了房间状况并核对了基础配套设施。'
        },
        {
          text: 'Tuan rumah menjelaskan bahawa sewa bulanan sudah termasuk bil internet, tetapi deposit sewa ialah dua bulan. Saya menyimpan resit bayaran dengan baik untuk rujukan pada masa depan.',
          zh: '房东说明月租已经包含网费，但租房押金是两个月。我妥善保存了付款收据以便日后查核。'
        }
      ],
      quiz: [
        { q: 'Apakah keutamaan penulis semasa mencari bilik sewa?', options: ['Ada kolam besar', 'Dekat dengan stesen MRT', 'Tingkat paling tinggi', 'Tiada kontrak'], answer: 1, explain: '第一句指出要找 dekat dengan stesen MRT 的房间。' },
        { q: 'Apakah yang sudah termasuk dalam sewa bulanan?', options: ['Makanan harian', 'Tambang Grab', 'Bil internet', 'Perabot baru'], answer: 2, explain: '第二段提到 sewa bulanan sudah termasuk bil internet。' },
        { q: 'Berapakah deposit sewa yang diminta oleh tuan rumah?', options: ['Satu bulan', 'Dua bulan', 'Tiga bulan', 'Tiada deposit'], answer: 1, explain: '文中明确说明 deposit sewa ialah dua bulan。' }
      ]
    },
    B1: {
      id: 'starter_ms_B1',
      title: 'Menguruskan Penghantaran Gudang Kuchai Lama',
      level: 'B1',
      lang: 'ms',
      needsReview: true,
      source: 'starter',
      paragraphs: [
        {
          text: 'Pada musim promosi, pasukan gudang perlu menyemak senarai pesanan dan memastikan stok cenderamata mencukupi sebelum penghantar datang mengambil bungkusan. Setiap alamat penerima disahkan lebih awal bagi mengelakkan kelewatan.',
          zh: '在促销季期间，仓库团队在配送员来取包裹前必须核对订单清单并确保伴手礼库存充足。每个收件人地址都会提前核实，以避免延误。'
        },
        {
          text: 'Apabila hujan lebat menyebabkan kesesakan lalu lintas, khidmat pelanggan segera menghubungi pembeli untuk memaklumkan status terkini. Setelah barang diterima dalam keadaan baik, gambar bukti penghantaran dimuat naik ke dalam sistem laporan.',
          zh: '当大雨造成交通拥堵时，客服会立刻联系买家告知最新配送状态。货物完好签收后，送达凭证照片会上传至报表系统中。'
        }
      ],
      quiz: [
        { q: 'Mengapakah alamat penerima disahkan lebih awal?', options: ['Untuk menambah harga', 'Untuk mengelakkan kelewatan', 'Untuk membatalkan pesanan', 'Untuk menukar pembekal'], answer: 1, explain: '第一段末句说明 bagi mengelakkan kelewatan（为了避免延误）。' },
        { q: 'Apakah tindakan khidmat pelanggan jika berlaku kesesakan kerana hujan?', options: ['Menutup gudang awal', 'Menghubungi pembeli untuk maklumkan status', 'Memulangkan semua stok', 'Tidak melakukan apa-apa'], answer: 1, explain: '第二段提到 segera menghubungi pembeli untuk memaklumkan status terkini。' },
        { q: 'Apakah yang dimuat naik ke dalam sistem selepas barang diterima?', options: ['Resit makanan', 'Kontrak sewa', 'Gambar bukti penghantaran', 'Jadual mesyuarat'], answer: 2, explain: '最后一句明确写到 gambar bukti penghantaran dimuat naik ke dalam sistem laporan。' }
      ]
    }
  }
};

export function parseJsonFromAi(rawText = '') {
  const s = String(rawText || '').trim();
  if (!s) return null;
  const fenced = s.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : s;
  try { return JSON.parse(candidate); } catch {}
  const firstObj = candidate.indexOf('{');
  const lastObj = candidate.lastIndexOf('}');
  if (firstObj >= 0 && lastObj > firstObj) {
    try { return JSON.parse(candidate.slice(firstObj, lastObj + 1)); } catch {}
  }
  const firstArr = candidate.indexOf('[');
  const lastArr = candidate.lastIndexOf(']');
  if (firstArr >= 0 && lastArr > firstArr) {
    try { return JSON.parse(candidate.slice(firstArr, lastArr + 1)); } catch {}
  }
  return null;
}

export function splitIntoSentences(text = '') {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  const parts = clean.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [clean];
  return parts.map((p) => p.trim()).filter((p) => p.length > 0);
}

export function buildGradedReadingPrompt({ lang = 'en', level = 'A1', topic = '' }) {
  const isMs = lang === 'ms';
  const langName = isMs ? '标准马来西亚马来语（Bahasa Melayu）' : '地道美式英语（General American）';
  const wordRange = level === 'A1' ? '70-100 词' : level === 'A2' ? '100-135 词' : level === 'B1' ? '135-175 词' : '170-220 词';
  const topicLine = topic ? `指定主题：${topic}` : '主题请贴近马来西亚日常生活、职场协作、咖啡馆或旅行场景。';

  return [
    `请编写一篇 CEFR ${level} 难度的${langName}分级阅读短文（总长度约 ${wordRange}，分 2-3 段），并附 4 道阅读理解单选题。`,
    topicLine,
    isMs ? '注意：使用规范马来西亚日常用词（如 kedai mamak, stesen MRT, penghantaran, sewa），自然融入常用词缀。' : '注意：使用美式拼写与日常高频表达。',
    '请严格只输出纯 JSON（不要额外解释），格式如下：',
    '{',
    '  "title": "短文标题",',
    `  "level": "${level}",`,
    '  "paragraphs": [',
    '    { "text": "第一段目标语原文", "zh": "第一段简体中文翻译" }',
    '  ],',
    '  "quiz": [',
    '    { "q": "目标语理解题干", "options": ["选项A", "选项B", "选项C", "选项D"], "answer": 0, "explain": "简体中文解析" }',
    '  ]',
    '}'
  ].join('\n');
}

export function buildSentenceBreakdownPrompt({ sentence, lang = 'en' }) {
  const isMs = lang === 'ms';
  return [
    `请用简体中文对下面这句${isMs ? '马来语' : '英语'}做清晰的结构拆解，帮助中级学习者一眼看懂句子骨架：`,
    `原句：${sentence}`,
    '',
    '请按以下 4 项简洁输出：',
    '1. 句子主干（主语 / 谓语 / 宾语或表语）；',
    isMs
      ? '2. 修饰成分与关键词缀拆解（标明词根 + meN-/ber-/ter-/di-/peN-/-kan/-i/环缀）；'
      : '2. 修饰成分、从句或时态/语态拆解；',
    '3. 高频短语或地道用法提示；',
    '4. 忠实意译（简体中文）。'
  ].join('\n');
}

export function buildArticleAnalysisPrompt({ text, lang = 'en', knownSample = [] }) {
  const isMs = lang === 'ms';
  const knownLine = knownSample.length ? `用户已掌握部分词例（提取生词时尽量避开）：${knownSample.slice(0, 30).join(', ')}` : '';
  return [
    `请分析下面这篇${isMs ? '马来语' : '英语'}文章，完成难度评估、核心生词提取与 4 道理解测验题。`,
    knownLine,
    '文章内容：',
    text.slice(0, 2600),
    '',
    '请严格只输出纯 JSON（不要额外说明）：',
    '{',
    `  "cefr": "${isMs ? 'A1 或 A2 或 B1' : 'A1 或 A2 或 B1 或 B2'}",`,
    '  "reason": "一句话说明难度判断依据（简体中文）",',
    '  "summary": "2-3 句简体中文大意总结",',
    '  "vocab": [',
    '    { "word": "词形原形", "ipa": "音标（英语美音/马来语音标）", "pos": "词性", "gloss": "匹配语境的简体中文释义", "example": "摘自或改写自文章的简短例句" }',
    '  ],',
    '  "quiz": [',
    '    { "q": "目标语理解题", "options": ["A", "B", "C", "D"], "answer": 0, "explain": "简体中文解析" }',
    '  ]',
    '}'
  ].join('\n');
}

const STOP_WORDS_EN = new Set(['the','a','an','and','or','but','in','on','at','to','for','of','with','is','are','was','were','be','been','am','i','you','he','she','it','we','they','my','your','our','their','this','that','these','those','not','do','does','did','have','has','had','can','will','would','as','by','from','if','so','then','when','what','who','all','one','two']);
const STOP_WORDS_MS = new Set(['yang','dan','di','ke','dari','untuk','dengan','ini','itu','pada','adalah','ialah','saya','anda','awak','dia','kami','kita','mereka','ada','tidak','bukan','sudah','akan','juga','lagi','satu','dua','tiga','oleh','atau','dalam','atas','jika','kalau']);

export function estimateArticleLocally({ text = '', lang = 'en', allLexemes = [], cards = {} }) {
  const sentences = splitIntoSentences(text);
  const rawTokens = (text.match(/[A-Za-z]+(?:['-][A-Za-z]+)*/g) || []);
  const avgSentLen = sentences.length ? rawTokens.length / sentences.length : rawTokens.length;
  const avgWordLen = rawTokens.length ? rawTokens.reduce((s, w) => s + w.length, 0) / rawTokens.length : 4;

  const lexMap = new Map();
  allLexemes.filter((l) => l.lang === lang).forEach((l) => lexMap.set(l.lemma.toLowerCase(), l));

  const stopSet = lang === 'ms' ? STOP_WORDS_MS : STOP_WORDS_EN;
  const cefrRank = { A1: 1, A2: 2, B1: 3, B2: 4 };
  let rankSum = 0;
  let rankCount = 0;
  const freq = new Map();

  rawTokens.forEach((tok) => {
    const low = tok.toLowerCase();
    if (low.length <= 2 || stopSet.has(low)) return;
    freq.set(low, (freq.get(low) || 0) + 1);
    const hit = lexMap.get(low);
    if (hit && cefrRank[hit.cefr]) {
      rankSum += cefrRank[hit.cefr];
      rankCount += 1;
    }
  });

  const avgRank = rankCount ? rankSum / rankCount : (avgWordLen > 5.6 ? 3.2 : avgWordLen > 4.7 ? 2.2 : 1.4);
  const score = avgRank + (avgSentLen > 18 ? 0.6 : avgSentLen > 12 ? 0.2 : -0.2);
  let cefr = 'A2';
  if (score < 1.65) cefr = 'A1';
  else if (score < 2.45) cefr = 'A2';
  else if (score < 3.25 || lang === 'ms') cefr = 'B1';
  else cefr = 'B2';

  const vocab = [];
  const sortedWords = Array.from(freq.entries()).sort((a, b) => {
    const la = lexMap.get(a[0]);
    const lb = lexMap.get(b[0]);
    const sa = (la ? 1 : 0) + (a[0].length >= 6 ? 1 : 0);
    const sb = (lb ? 1 : 0) + (b[0].length >= 6 ? 1 : 0);
    return sb - sa || b[1] - a[1];
  });

  for (const [w] of sortedWords) {
    if (vocab.length >= 10) break;
    const lx = lexMap.get(w);
    if (lx && cards[lx.id]?.state === 'mastered') continue;
    const hitSent = sentences.find((s) => new RegExp(`\\b${w}\\b`, 'i').test(s)) || '';
    vocab.push({
      word: lx ? lx.lemma : w,
      lexemeId: lx ? lx.id : '',
      ipa: lx ? lx.ipa : '',
      pos: lx ? lx.pos : '',
      gloss: lx ? getMatchedGloss(lx) : '未收录生词（点击可查词典并建卡）',
      example: hitSent
    });
  }

  return {
    cefr,
    reason: `本地估算：共 ${rawTokens.length} 词、平均句长 ${avgSentLen.toFixed(1)} 词、平均词长 ${avgWordLen.toFixed(1)} 字母（填写 Gemini API Key 可生成深度释义与理解测验）。`,
    summary: `共识别 ${sentences.length} 个句子，已自动对照词库提取 ${vocab.length} 个候选生词。`,
    vocab,
    quiz: []
  };
}

function shuffleList(arr) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function escapeRegExp(str = '') {
  return String(str || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// 按难度与范围抽取混排猜词目标（支持 SRS 优先 / 全词库 / 指定 CEFR 等级，并随机轮换）
export function pickSrsWordsForCloze({
  lang = 'en',
  count = 5,
  scope = 'srs',
  difficulty = 'standard',
  cards = {},
  allLexemes = []
}) {
  const cfg = CLOZE_DIFFICULTIES[difficulty] || CLOZE_DIFFICULTIES.standard;
  const targetCount = count || cfg.count || 5;
  const preferCefrs = cfg.preferCefr?.[lang] || ['A1', 'A2', 'B1'];
  const preferHard = difficulty === 'advanced' || difficulty === 'challenge';

  const langLex = allLexemes.filter((l) => l.lang === lang && l.pos !== '语法点' && !(l.tags || []).includes('grammar-point'));
  const byId = new Map(langLex.map((l) => [l.id, l]));

  const scoreForDiff = (lx) => {
    let s = 0;
    if (preferCefrs.includes(lx.cefr)) s += 3;
    if (preferHard && (lx.lemma.length >= 6 || lx.morphology?.root)) s += 2;
    if (difficulty === 'easy' && lx.lemma.length <= 7) s += 1;
    return s;
  };

  const picked = [];
  const used = new Set();
  let fromSrsCount = 0;

  // 1. 优先从 SRS 在学词抽取（当 scope === 'srs'）
  if (scope === 'srs') {
    const activeSrs = Object.values(cards || {})
      .filter((c) => c && c.state !== 'mastered' && byId.has(c.lexemeId))
      .map((c) => ({ lexeme: byId.get(c.lexemeId), due: c.due || 0, fromSrs: true }));

    // 到期与难度匹配的优先，并在前 18 个候选中适度洗牌保证每次“换一批”不重复
    activeSrs.sort((a, b) => scoreForDiff(b.lexeme) - scoreForDiff(a.lexeme) || a.due - b.due);
    const srsCandidates = [...shuffleList(activeSrs.slice(0, Math.min(18, activeSrs.length))), ...activeSrs.slice(18)];

    for (const item of srsCandidates) {
      if (picked.length >= targetCount) break;
      if (used.has(item.lexeme.id)) continue;
      picked.push(item);
      used.add(item.lexeme.id);
      fromSrsCount += 1;
    }
  }

  // 2. 按指定 CEFR 或难度偏好池补齐
  if (picked.length < targetCount) {
    let primaryPool = langLex.filter((l) => !used.has(l.id));
    if (['A1', 'A2', 'B1', 'B2'].includes(scope)) {
      primaryPool = primaryPool.filter((l) => l.cefr === scope);
    } else {
      const matched = primaryPool.filter((l) => preferCefrs.includes(l.cefr));
      if (matched.length >= targetCount) primaryPool = matched;
    }

    if (preferHard) {
      const rich = primaryPool.filter((l) => l.lemma.length >= 6 || l.morphology?.root);
      const rest = primaryPool.filter((l) => !(l.lemma.length >= 6 || l.morphology?.root));
      primaryPool = [...shuffleList(rich), ...shuffleList(rest)];
    } else {
      primaryPool = shuffleList(primaryPool);
    }

    for (const lx of primaryPool) {
      if (picked.length >= targetCount) break;
      if (used.has(lx.id)) continue;
      picked.push({ lexeme: lx, fromSrs: false });
      used.add(lx.id);
    }
  }

  // 3. 最终兜底（避免某等级词数不足）
  if (picked.length < targetCount) {
    for (const lx of shuffleList(langLex)) {
      if (picked.length >= targetCount) break;
      if (used.has(lx.id)) continue;
      picked.push({ lexeme: lx, fromSrs: false });
      used.add(lx.id);
    }
  }

  return { items: picked, fromSrsCount };
}

export function buildLocalClozeExercise({ items = [], lang = 'en', difficulty = 'standard' }) {
  const isHard = difficulty === 'advanced' || difficulty === 'challenge';
  const snippets = items.map((item, idx) => {
    const lx = item.lexeme;
    const gloss = getMatchedGloss(lx);
    const ex = lx.examples?.[0];
    const blankTag = `[${idx + 1}]`;

    // 进阶/挑战模式下优先展示原语境挖空例句 + 中文语义线索，确保纯靠语境也可推导
    let maskedTarget = '';
    if (ex?.text) {
      const re = new RegExp(`\\b${escapeRegExp(lx.lemma)}\\b`, 'i');
      if (re.test(ex.text)) {
        maskedTarget = ex.text.replace(re, blankTag);
      }
    }

    let hintText = '';
    if (isHard && maskedTarget) {
      hintText = `${maskedTarget}${ex.translation ? `（语境含义：${ex.translation}）` : `（提示：${gloss}）`}`;
    } else if (ex?.translation) {
      hintText = `场景语境：「${ex.translation}」里的核心词对应 ${blankTag}${difficulty === 'challenge' ? `（${gloss}，${lx.lemma.length} 字母）` : ''}`;
    } else {
      hintText = `日常表达中表示“${gloss}”的目标词是 ${blankTag}${difficulty === 'challenge' ? `（${lx.lemma.length} 字母）` : ''}`;
    }

    return {
      index: idx + 1,
      lexemeId: lx.id,
      lemma: lx.lemma,
      ipa: lx.ipa,
      pos: lx.pos,
      cefr: lx.cefr,
      gloss,
      fromSrs: item.fromSrs,
      maskedTarget,
      sentenceHtml: hintText
    };
  });

  const introMap = {
    easy: lang === 'ms'
      ? '【简单模式】先点上方数字听马来语发音，再结合中文语境从下拉词池中选出正确的目标词：'
      : '【简单模式】先点上方数字听英语发音，再结合中文语境从下拉词池中选出正确的目标词：',
    standard: lang === 'ms'
      ? '【标准模式】先听目标词发音，再结合语境手打拼写（差 1 个字母会有容错提示）：'
      : '【标准模式】先听目标词发音，再结合语境手打拼写（差 1 个字母会有容错提示）：',
    advanced: lang === 'ms'
      ? '【进阶模式】共 8 个高频长词/词缀词，已隐藏词性与首字母提示，请听音结合语境准确拼写：'
      : '【进阶模式】共 8 个高频长词，已隐藏词性与首字母提示，请听音结合语境准确拼写：',
    challenge: lang === 'ms'
      ? '【挑战模式】已锁定音频与提示！请纯靠上下文挖空语境还原 8 个马来语词（提交后解锁发音）：'
      : '【挑战模式】已锁定音频与提示！请纯靠上下文挖空语境还原 8 个英语词（提交后解锁发音）：'
  };

  return {
    intro: introMap[difficulty] || introMap.standard,
    items: snippets,
    source: 'local'
  };
}

export function buildAiClozePrompt({ items = [], lang = 'en', difficulty = 'standard' }) {
  const wordsDesc = items.map((it, i) => `[${i + 1}] ${it.lexeme.lemma}（${getMatchedGloss(it.lexeme)}）`).join('\n');
  const lenHint = items.length >= 7 ? '180-240 字' : '120-160 字';
  const diffHint = difficulty === 'challenge' || difficulty === 'advanced'
    ? '难度要求：请用自然流畅的上下文语义引导出每个空位，不要在空位旁边直接照抄死板释义，让学习者需要动脑结合语境判断。'
    : '难度要求：语境自然清晰，贴近日常生活或职场工作。';

  return [
    `请写一段 ${lenHint}的流畅简体中文生活/职场短文，自然地把下面 ${items.length} 个${lang === 'ms' ? '马来语' : '英语'}目标词嵌入文中，并在正文里严格用占位符 [1]、[2]... 代替这些目标词（绝对不要把原词直接写进正文里！）。`,
    diffHint,
    wordsDesc,
    '请严格只输出纯 JSON：',
    '{ "passage": "包含 [1] [2] ... 的连贯中文短文" }'
  ].join('\n');
}

export function buildWritingCorrectionPrompt({ text = '', lang = 'en', mode = 'sentence', topic = '' }) {
  const isMs = lang === 'ms';
  const modeLabel = mode === 'diary' ? '短日记' : '每日造句';
  return [
    `你是一位专业严谨的${isMs ? '马来西亚标准马来语（Bahasa Melayu）' : '美式英语（General American）'}写作导师。请批改学习者的${modeLabel}。`,
    topic ? `参考话题：${topic}` : '',
    `学习者原文：${text}`,
    isMs
      ? '额外要求（极其重要）：请专项检查马来语词缀使用（meN- 鼻音同化与 p/t/k/s 脱落、ber-/ter-/di-、peN-、-kan/-i/-an 及 peN-...-an / ke-...-an 环缀），以及 tidak/bukan 否定与量词搭配，并在 affixCheck 字段详细说明。'
      : '请重点检查时态、主谓一致、介词搭配、冠词、词性、语序与中式直译问题。',
    '请严格只输出纯 JSON（不要额外文字）：',
    '{',
    '  "corrected": "语法完全正确的修改版",',
    '  "natural": "更地道自然的母语者表达",',
    '  "overall": "1-2 句简体中文总体鼓励与核心改进点",',
    `  "affixCheck": "${isMs ? '马来语词缀使用专项检查结果（若无错也要肯定其词缀亮点）' : ''}",`,
    '  "errors": [',
    '    { "type": "错误类型（如：时态/介词/词缀/搭配/语序/拼写）", "original": "原句错误片段", "fix": "正确写法", "rule": "简明规则说明（简体中文）", "grammarTitle": "简短语法点标题（6-16字，便于制卡复习）" }',
    '  ]',
    '}'
  ].filter(Boolean).join('\n');
}

export function createGrammarLexemeFromError(err, lang = 'en') {
  const type = String(err?.type || '语法').trim();
  const original = String(err?.original || '').trim();
  const fix = String(err?.fix || '').trim();
  const rule = String(err?.rule || '写作易错点').trim();
  const title = String(err?.grammarTitle || `${type}：${fix || rule.slice(0, 14)}`).trim();
  const keyHash = hashText(`${lang}|${type}|${fix}|${rule}`);
  return normalizeLexeme({
    id: `gram_${lang}_${keyHash}`,
    lang,
    lemma: title,
    ipa: `[${type}]`,
    syllables: original && fix ? `${original} → ${fix}` : title,
    pos: '语法点',
    glosses: [rule],
    examples: [
      {
        text: fix || title,
        translation: original ? `原错写：${original} ｜ 规则：${rule}` : rule,
        gloss: rule
      }
    ],
    cefr: lang === 'ms' ? 'A2' : 'B1',
    tags: ['grammar-point', type, ...(lang === 'ms' ? ['待核对'] : [])],
    source: 'custom',
    needsReview: lang === 'ms'
  });
}

// 字符级编辑距离与拼写容错提示
export function charLevenshtein(a = '', b = '') {
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j - 1] + cost, dp[i - 1][j] + 1, dp[i][j - 1] + 1);
    }
  }
  return dp[m][n];
}

function isSingleTransposition(a, b) {
  if (a.length !== b.length || a.length < 2) return false;
  const diffs = [];
  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) diffs.push(i);
  }
  return diffs.length === 2 && diffs[1] === diffs[0] + 1 && a[diffs[0]] === b[diffs[1]] && a[diffs[1]] === b[diffs[0]];
}

export function evaluateSpelling(targetRaw = '', inputRaw = '') {
  const target = String(targetRaw || '').trim().replace(/[’‘]/g, "'");
  const input = String(inputRaw || '').trim().replace(/[’‘]/g, "'");
  const tLow = target.toLowerCase();
  const iLow = input.toLowerCase();

  if (!iLow) return { status: 'empty', distance: tLow.length, hint: '请输入单词拼写。' };
  if (iLow === tLow) {
    return { status: 'exact', distance: 0, hint: '拼写完全正确！' };
  }

  const dist = charLevenshtein(tLow, iLow);
  const transposed = isSingleTransposition(tLow, iLow);

  if (transposed) {
    return {
      status: 'close',
      distance: 1,
      hint: `非常接近！有相邻两个字母顺序颠倒了（长度 ${target.length}，首字母 ${target[0]}），再检查一下试试。`
    };
  }

  if (dist === 1) {
    let reason = '有 1 个字母拼错了';
    if (iLow.length < tLow.length) reason = '少写了 1 个字母';
    else if (iLow.length > tLow.length) reason = '多写了 1 个字母';
    let firstDiff = 0;
    while (firstDiff < Math.min(tLow.length, iLow.length) && tLow[firstDiff] === iLow[firstDiff]) firstDiff++;
    return {
      status: 'close',
      distance: 1,
      hint: `容错提示：非常接近！${reason}（大约在第 ${firstDiff + 1} 个字母附近，共 ${target.length} 个字母，首尾为 ${target[0]}...${target[target.length - 1]}）。`
    };
  }

  const mask = target.length <= 2
    ? target
    : `${target[0]}${'·'.repeat(target.length - 2)}${target[target.length - 1]}`;
  return {
    status: 'wrong',
    distance: dist,
    hint: `偏差 ${dist} 处（正确长度 ${target.length}，轮廓：${mask}）。`
  };
}