// ============================================================
// LEVELS: EN-B1 26 字母发音与 CVC 闭音节直拼（8 关，共 70 题）
// 规范：General American；统一 /ɛ/、保留长音 ː；听辨仅用完整单词；
//       最小对立对仅差一个音素；答题中不显示中文释义；所有 lexemeId 均已存在
// ============================================================

export const LEVEL_QUESTIONS = {
  // EN-B1-01: 字母音 A–G (qCount: 8)
  'EN-B1-01': [
    {
      qid: 'b101_1',
      type: 'audio_pick',
      prompt: '听目标词，选出词中字母 a 发短音 /æ/ 的单词：',
      lexemeId: 'en_bad',
      phoneme: 'a→/æ/',
      options: ['bad', 'bed', 'bud', 'bid'],
      answer: 0,
      explain: 'bad /bæd/ 中字母 a 在闭音节发大口短音 /æ/，b 发 /b/，d 发 /d/。'
    },
    {
      qid: 'b101_2',
      type: 'audio_pick',
      prompt: '听目标词，辨认字母 c 在 a 前发的硬音 /k/：',
      lexemeId: 'en_cap',
      phoneme: 'c→/k/',
      options: ['gap', 'cap', 'map', 'tap'],
      answer: 1,
      explain: 'cap /kæp/ 中字母 c 在 a/o/u 前默认发清爆破音 /k/。'
    },
    {
      qid: 'b101_3',
      type: 'audio_pick',
      prompt: '听目标词，辨认字母 e 的基础短音 /ɛ/：',
      lexemeId: 'en_egg',
      phoneme: 'e→/ɛ/',
      options: ['add', 'odd', 'egg', 'ask'],
      answer: 2,
      explain: 'egg /ɛɡ/ 词首字母 e 发短元音 /ɛ/，词尾 gg 发单个浊爆破音 /ɡ/。'
    },
    {
      qid: 'b101_4',
      type: 'audio_pick',
      prompt: '听目标词，选出以字母 f (/f/) 开头的单词：',
      lexemeId: 'en_fan',
      phoneme: 'f→/f/',
      options: ['van', 'ban', 'pan', 'fan'],
      answer: 3,
      explain: 'fan /fæn/ 中字母 f 发唇齿清摩擦音 /f/，a 发 /æ/。'
    },
    {
      qid: 'b101_5',
      type: 'audio_pick',
      prompt: '听目标词，辨认字母 g 发硬音 /ɡ/：',
      lexemeId: 'en_gap',
      phoneme: 'g→/ɡ/',
      options: ['gap', 'cap', 'nap', 'lap'],
      answer: 0,
      explain: 'gap /ɡæp/ 中字母 g 在 a/o/u 前默认发软腭浊爆破音 /ɡ/。'
    },
    {
      qid: 'b101_6',
      type: 'mapping_match',
      prompt: '下列“字母 → 基础发音 → 例词”对应完全正确的一项是？',
      lexemeId: 'en_bag',
      phoneme: 'A-G→IPA',
      options: [
        'a→/æ/ (bag) · c→/k/ (cap) · e→/ɛ/ (bed) · f→/f/ (fan)',
        'a→/eɪ/ (bad) · c→/s/ (cap) · e→/iː/ (bed) · g→/dʒ/ (gap)',
        'a→/ɑː/ (bag) · b→/p/ (bed) · d→/t/ (den) · f→/v/ (fan)',
        'a→/ʌ/ (bad) · c→/tʃ/ (cap) · e→/ɪ/ (egg) · g→/k/ (gap)'
      ],
      answer: 0,
      explain: 'A–G 基础拼读映射：a→/æ/、b→/b/、c→/k/、d→/d/、e→/ɛ/、f→/f/、g→/ɡ/。'
    },
    {
      qid: 'b101_7',
      type: 'rule_choice',
      prompt: '关于字母 a 在基础自然拼读中的规律及常见例外，哪项正确？',
      lexemeId: 'en_ask',
      phoneme: 'a→/æ/',
      options: [
        '单闭音节通常发 /æ/（如 bad, bag），但遇到 w 后常有例外（如 want 读 /ɑː/、water 读 /ɔː/）',
        '字母 a 在所有英语单词里都永远只读 /æ/',
        '字母 a 只能出现在词尾，不能在词首',
        '美式英语把所有字母 a 都读成 /eɪ/'
      ],
      answer: 0,
      explain: '先掌握核心规律 a→/æ/，再单独留意 w 后的高频例外（want /wɑːnt/、water /ˈwɔːɾɚ/）。'
    },
    {
      qid: 'b101_8',
      type: 'dictation',
      prompt: '听音按字母音直拼写出该单词（音标提示：/bæɡ/）：',
      lexemeId: 'en_bag',
      phoneme: 'A-G→IPA',
      answerText: 'bag',
      explain: 'bag /bæɡ/：b(/b/) + a(/æ/) + g(/ɡ/)，标准三字母直拼。'
    }
  ],

  // EN-B1-02: 字母音 H–N (qCount: 8)
  'EN-B1-02': [
    {
      qid: 'b102_1',
      type: 'audio_pick',
      prompt: '听目标词，选出以字母 h (/h/) 开头的单词：',
      lexemeId: 'en_hot',
      phoneme: 'h→/h/',
      options: ['hot', 'lot', 'not', 'cot'],
      answer: 0,
      explain: 'hot /hɑːt/ 词首 h 发轻声门摩擦音 /h/。'
    },
    {
      qid: 'b102_2',
      type: 'audio_pick',
      prompt: '听目标词，辨认字母 i 的短音 /ɪ/：',
      lexemeId: 'en_sit',
      phoneme: 'i→/ɪ/',
      options: ['set', 'sit', 'sat', 'seat'],
      answer: 1,
      explain: 'sit /sɪt/ 中字母 i 在闭音节发松弛短音 /ɪ/。'
    },
    {
      qid: 'b102_3',
      type: 'audio_pick',
      prompt: '听目标词，辨认字母 j 发浊破擦音 /dʒ/：',
      lexemeId: 'en_job',
      phoneme: 'j→/dʒ/',
      options: ['chop', 'shop', 'job', 'bob'],
      answer: 2,
      explain: 'job /dʒɑːb/ 词首字母 j 固定发浊破擦音 /dʒ/。'
    },
    {
      qid: 'b102_4',
      type: 'audio_pick',
      prompt: '听目标词，选出以字母 m (/m/) 开头的单词：',
      lexemeId: 'en_man',
      phoneme: 'm→/m/',
      options: ['fan', 'van', 'pan', 'man'],
      answer: 3,
      explain: 'man /mæn/ 词首 m 发双唇鼻音 /m/，词尾 n 发齿龈鼻音 /n/。'
    },
    {
      qid: 'b102_5',
      type: 'audio_pick',
      prompt: '听目标词，辨认字母 l (/l/) 与短元音 i (/ɪ/)：',
      lexemeId: 'en_list',
      phoneme: 'l→/l/',
      options: ['list', 'rest', 'mist', 'nest'],
      answer: 0,
      explain: 'list /lɪst/ 词首 l 发清晰边音 /l/，后接短音 i /ɪ/。'
    },
    {
      qid: 'b102_6',
      type: 'mapping_match',
      prompt: '下列 H–N 字母映射全部正确的一项是？',
      lexemeId: 'en_milk',
      phoneme: 'H-N→IPA',
      options: [
        'h→/h/ · i→/ɪ/ · j→/dʒ/ · k→/k/ · l→/l/ · m→/m/ · n→/n/',
        'h→/x/ · i→/iː/ · j→/j/ · k→/ɡ/ · l→/r/ · m→/n/ · n→/ŋ/',
        'h→/h/ · i→/aɪ/ · j→/ʒ/ · k→/s/ · l→/l/ · m→/m/ · n→/n/',
        'h→/f/ · i→/ɛ/ · j→/tʃ/ · k→/k/ · l→/w/ · m→/b/ · n→/d/'
      ],
      answer: 0,
      explain: '注意字母 j 发 /dʒ/（不是音标里的半元音 /j/），短 i 发松弛 /ɪ/。'
    },
    {
      qid: 'b102_7',
      type: 'rule_choice',
      prompt: '关于 H–N 字母发音的高频例外，哪项说法正确？',
      lexemeId: 'en_hour',
      phoneme: 'H-N→IPA',
      options: [
        'h 在 hour 等少数词首不发音；k 在 kn-（如 know）中不发音',
        '字母 m 和 n 在词尾全都不发音',
        '字母 j 在美式英语中全部读成 /y/',
        '字母 l 在所有单词里都不发音'
      ],
      answer: 0,
      explain: '牢记常见例外：hour /ˈaʊɚ/ 中 h 静音，know /noʊ/ 中 k 静音，walk /wɔːk/ 中 l 静音。'
    },
    {
      qid: 'b102_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/mæp/）：',
      lexemeId: 'en_map',
      phoneme: 'H-N→IPA',
      answerText: 'map',
      explain: 'map /mæp/：m(/m/) + a(/æ/) + p(/p/)。'
    }
  ],

  // EN-B1-03: 字母音 O–U (qCount: 8)
  'EN-B1-03': [
    {
      qid: 'b103_1',
      type: 'audio_pick',
      prompt: '听目标词，辨认美式短 o 发开口 /ɑː/：',
      lexemeId: 'en_box',
      phoneme: 'o→/ɑː/',
      options: ['box', 'bus', 'bags', 'books'],
      answer: 0,
      explain: 'box /bɑːks/ 中短 o 在美式英语读开口 /ɑː/（英音读圆唇 /ɒ/）。'
    },
    {
      qid: 'b103_2',
      type: 'audio_pick',
      prompt: '听目标词，辨认字母 q 与 u 绑定发 /kw/：',
      lexemeId: 'en_quick',
      phoneme: 'qu→/kw/',
      options: ['kick', 'quick', 'click', 'trick'],
      answer: 1,
      explain: 'quick /kwɪk/ 中字母 q 几乎总是与 u 绑定，组合发 /kw/。'
    },
    {
      qid: 'b103_3',
      type: 'audio_pick',
      prompt: '听目标词，辨认字母 u 的闭音节短音 /ʌ/：',
      lexemeId: 'en_bus',
      phoneme: 'u→/ʌ/',
      options: ['boss', 'base', 'bus', 'buzz'],
      answer: 2,
      explain: 'bus /bʌs/ 中字母 u 在闭音节发短促央元音 /ʌ/。'
    },
    {
      qid: 'b103_4',
      type: 'audio_pick',
      prompt: '听目标词，选出以字母 r (/r/) 开头的单词：',
      lexemeId: 'en_run',
      phoneme: 'r→/r/',
      options: ['fun', 'sun', 'bun', 'run'],
      answer: 3,
      explain: 'run /rʌn/ 词首 r 发美式卷舌 /r/，u 发短音 /ʌ/。'
    },
    {
      qid: 'b103_5',
      type: 'audio_pick',
      prompt: '听目标词，选出以字母 t (/t/) 开头的单词：',
      lexemeId: 'en_ten',
      phoneme: 't→/t/',
      options: ['ten', 'den', 'pen', 'men'],
      answer: 0,
      explain: 'ten /tɛn/ 词首 t 发清爆破音 /t/，e 发短音 /ɛ/。'
    },
    {
      qid: 'b103_6',
      type: 'mapping_match',
      prompt: '在美式自然拼读中，下列 O–U 映射全部正确的一项是？',
      lexemeId: 'en_sun',
      phoneme: 'O-U→IPA',
      options: [
        'o→/ɑː/ (hot) · p→/p/ (pen) · qu→/kw/ (quick) · u→/ʌ/ (sun)',
        'o→/oʊ/ (hot) · p→/b/ (pen) · qu→/k/ (quick) · u→/uː/ (sun)',
        'o→/ʌ/ (box) · r→/l/ (run) · s→/ʃ/ (sit) · u→/ɪ/ (cup)',
        'o→/ɔː/ (cop) · p→/f/ (pig) · t→/d/ (ten) · u→/æ/ (bus)'
      ],
      answer: 0,
      explain: '重点记美式短 o→/ɑː/、qu 绑定发 /kw/、短 u→/ʌ/。'
    },
    {
      qid: 'b103_7',
      type: 'rule_choice',
      prompt: '关于短元音 u→/ʌ/ 与 o→/ɑː/ 的高频例外，哪项正确？',
      lexemeId: 'en_full',
      phoneme: 'O-U→IPA',
      options: [
        'u 在 full /fʊl/ 中读 /ʊ/、在 busy /ˈbɪzi/ 中读 /ɪ/；o 在 love/come 中读 /ʌ/',
        '字母 u 和 o 在所有单音节词里都没有任何例外',
        '字母 q 后面经常单独跟字母 a 拼写',
        '美式英语中短 o 与短 u 读音完全相同'
      ],
      answer: 0,
      explain: '掌握主规律后记清几个高频例外：full /fʊl/、busy /ˈbɪzi/、come /kʌm/、love /lʌv/。'
    },
    {
      qid: 'b103_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/sʌn/）：',
      lexemeId: 'en_sun',
      phoneme: 'O-U→IPA',
      answerText: 'sun',
      explain: 'sun /sʌn/：s(/s/) + u(/ʌ/) + n(/n/)。'
    }
  ],

  // EN-B1-04: 字母音 V–Z 与软硬 c/g (qCount: 9)
  'EN-B1-04': [
    {
      qid: 'b104_1',
      type: 'audio_pick',
      prompt: '听目标词，选出以字母 v (/v/) 开头的单词：',
      lexemeId: 'en_van',
      phoneme: 'v→/v/',
      options: ['van', 'fan', 'ban', 'man'],
      answer: 0,
      explain: 'van /væn/ 词首 v 发上齿轻触下唇的浊摩擦音 /v/。'
    },
    {
      qid: 'b104_2',
      type: 'audio_pick',
      prompt: '听目标词，辨认字母 x 在词尾发 /ks/：',
      lexemeId: 'en_fix',
      phoneme: 'x→/ks/',
      options: ['fits', 'fix', 'figs', 'fish'],
      answer: 1,
      explain: 'fix /fɪks/ 中单字母 x 代表两个连贯辅音 /ks/。'
    },
    {
      qid: 'b104_3',
      type: 'audio_pick',
      prompt: '听目标词，辨认字母 y 在词首发半元音 /j/：',
      lexemeId: 'en_yes',
      phoneme: 'y→/j/',
      options: ['less', 'guess', 'yes', 'mess'],
      answer: 2,
      explain: 'yes /jɛs/ 中词首字母 y 当辅音使用，发半元音 /j/。'
    },
    {
      qid: 'b104_4',
      type: 'audio_pick',
      prompt: '听目标词，辨认字母 z (/z/) 开头的单词：',
      lexemeId: 'en_zip',
      phoneme: 'z→/z/',
      options: ['sip', 'ship', 'tip', 'zip'],
      answer: 3,
      explain: 'zip /zɪp/ 词首字母 z 固定发浊齿龈摩擦音 /z/。'
    },
    {
      qid: 'b104_5',
      type: 'audio_pick',
      prompt: '听目标词，辨认软 c（c 在 i 前发 /s/）：',
      lexemeId: 'en_city',
      phoneme: 'ce/ci→/s/',
      options: ['city', 'kitty', 'silly', 'sitting'],
      answer: 0,
      flapHint: true,
      explain: 'city /ˈsɪɾi/ 中 c 位于 i 前软化读 /s/（同时美音中间 t 读闪音 /ɾ/）。'
    },
    {
      qid: 'b104_6',
      type: 'audio_pick',
      prompt: '听目标词，辨认软 g（g 在 e 前发 /dʒ/）：',
      lexemeId: 'en_change',
      phoneme: 'ge/gi→/dʒ/',
      options: ['chain', 'change', 'chance', 'charge'],
      answer: 1,
      explain: 'change /tʃeɪndʒ/ 词尾 ge 软化发浊破擦音 /dʒ/。'
    },
    {
      qid: 'b104_7',
      type: 'rule_choice',
      prompt: '字母 c 和 g 在什么字母前最容易“软化”成 /s/ 和 /dʒ/？',
      lexemeId: 'en_price',
      phoneme: 'ce/ge',
      options: [
        '在字母 e、i、y 之前（如 price, city, manager），在 a、o、u 前保持硬音 /k/、/ɡ/',
        '在字母 a、o、u 之前软化，在 e、i 前读硬音',
        '只要出现在单词结尾就一律读硬音',
        '美式英语中 c 和 g 永不软化'
      ],
      answer: 0,
      explain: '记口诀“e/i/y 软化 c→/s/、g→/dʒ/”，如 price /praɪs/、city /ˈsɪɾi/、manager /ˈmænɪdʒɚ/。'
    },
    {
      qid: 'b104_8',
      type: 'mapping_match',
      prompt: '下面哪一组属于“虽然 g 在 e/i 前，却仍读硬音 /ɡ/”的高频例外词？',
      lexemeId: 'en_get',
      phoneme: 'ge/gi 例外',
      options: [
        'get, give',
        'change, manager',
        'package, message',
        'city, price'
      ],
      answer: 0,
      explain: '高频日耳曼源词 get /ɡɛt/、give /ɡɪv/ 是软 g 规则最著名的例外，依然读硬音 /ɡ/。'
    },
    {
      qid: 'b104_9',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/fɪks/）：',
      lexemeId: 'en_fix',
      phoneme: 'x→/ks/',
      answerText: 'fix',
      explain: 'fix /fɪks/：f(/f/) + i(/ɪ/) + x(/ks/)。'
    }
  ],

  // EN-B1-05: CVC 短元音 a / e (qCount: 8)
  'EN-B1-05': [
    {
      qid: 'b105_1',
      type: 'minimal_pair',
      prompt: 'CVC 闭音节听辨：区分 a (/æ/) 与 e (/ɛ/)（bad vs bed）：',
      lexemeId: 'en_bad',
      pairId: 'en_bed',
      phoneme: 'CaC vs CeC',
      options: ['bad', 'bed'],
      answer: 0,
      explain: 'bad /bæd/ 是 CaC 结构发大口 /æ/；bed /bɛd/ 是 CeC 结构发 /ɛ/。'
    },
    {
      qid: 'b105_2',
      type: 'minimal_pair',
      prompt: 'CVC 闭音节听辨：区分 a (/æ/) 与 e (/ɛ/)（bad vs bed）：',
      lexemeId: 'en_bed',
      pairId: 'en_bad',
      phoneme: 'CaC vs CeC',
      options: ['bad', 'bed'],
      answer: 1,
      explain: 'bed /bɛd/ 下巴微降约一指宽，对应闭音节短 e。'
    },
    {
      qid: 'b105_3',
      type: 'minimal_pair',
      prompt: 'CVC 闭音节听辨（pan vs pen）：',
      lexemeId: 'en_pen',
      phoneme: 'CaC vs CeC',
      options: ['pan', 'pen'],
      answer: 1,
      explain: 'pen /pɛn/ 中 CeC 发短元音 /ɛ/；pan /pæn/ 发大口 /æ/。'
    },
    {
      qid: 'b105_4',
      type: 'minimal_pair',
      prompt: 'CVC 闭音节听辨（man vs men）：',
      lexemeId: 'en_man',
      phoneme: 'CaC vs CeC',
      options: ['man', 'men'],
      answer: 0,
      explain: 'man /mæn/ 嘴巴明显压低拉宽；men /mɛn/ 开口更小。'
    },
    {
      qid: 'b105_5',
      type: 'minimal_pair',
      prompt: 'CVC 闭音节听辨（sat vs set）：',
      lexemeId: 'en_set',
      phoneme: 'CaC vs CeC',
      options: ['sat', 'set'],
      answer: 1,
      explain: 'set /sɛt/ 为 CeC 短 e；sat /sæt/ 为 CaC 短 a。'
    },
    {
      qid: 'b105_6',
      type: 'rule_choice',
      prompt: '为什么 cap、bag、pen、bed 这类 CVC 闭音节词中的元音都读短音？',
      lexemeId: 'en_cap',
      phoneme: 'CaC→/æ/ CeC→/ɛ/',
      options: [
        '单个元音被后面的辅音“关住”构成闭音节，因此默认发短元音（a→/æ/、e→/ɛ/）',
        '因为单词只有三个字母就必须读长音',
        '因为辅音字母在闭音节里不发音',
        '因为末尾没有字母 s'
      ],
      answer: 0,
      explain: 'CVC（辅音-元音-辅音）是英语最基础的闭音节模板，见词即可直拼短音。'
    },
    {
      qid: 'b105_7',
      type: 'dictation',
      prompt: 'CVC 直拼听写（音标提示：/kæp/）：',
      lexemeId: 'en_cap',
      phoneme: 'CaC→/æ/',
      answerText: 'cap',
      explain: 'cap /kæp/：c(/k/) + a(/æ/) + p(/p/)。'
    },
    {
      qid: 'b105_8',
      type: 'dictation',
      prompt: 'CVC 直拼听写（音标提示：/ɡɛt/）：',
      lexemeId: 'en_get',
      phoneme: 'CeC→/ɛ/',
      answerText: 'get',
      explain: 'get /ɡɛt/：硬 g(/ɡ/) + e(/ɛ/) + t(/t/)。'
    }
  ],

  // EN-B1-06: CVC 短元音 i / o (qCount: 8)
  'EN-B1-06': [
    {
      qid: 'b106_1',
      type: 'audio_pick',
      prompt: '听目标词，辨认 CiC 闭音节短音 i (/ɪ/)：',
      lexemeId: 'en_pig',
      phoneme: 'CiC→/ɪ/',
      options: ['pig', 'peg', 'pug', 'pop'],
      answer: 0,
      explain: 'pig /pɪɡ/ 是 CiC 结构，i 发短促松弛的 /ɪ/。'
    },
    {
      qid: 'b106_2',
      type: 'audio_pick',
      prompt: '听目标词，辨认 CoC 美式闭音节短音 o (/ɑː/)：',
      lexemeId: 'en_cop',
      phoneme: 'CoC→/ɑː/',
      options: ['cup', 'cop', 'cap', 'kip'],
      answer: 1,
      explain: 'cop /kɑːp/ 在美式英语中短 o 发开口 /ɑː/，下巴自然打开。'
    },
    {
      qid: 'b106_3',
      type: 'minimal_pair',
      prompt: 'CVC 听辨：区分 CiC 与 CeC（sit vs set）：',
      lexemeId: 'en_sit',
      pairId: 'en_set',
      phoneme: 'CiC→/ɪ/',
      options: ['sit', 'set'],
      answer: 0,
      explain: 'sit /sɪt/ 舌位高于 set /sɛt/，下巴不压低。'
    },
    {
      qid: 'b106_4',
      type: 'minimal_pair',
      prompt: 'CVC 听辨：区分 CoC 与 CuC（hot vs hut）：',
      lexemeId: 'en_hot',
      pairId: 'en_hut',
      phoneme: 'CoC→/ɑː/',
      options: ['hot', 'hut'],
      answer: 0,
      explain: '美音 hot /hɑːt/ 开口大发 /ɑː/；hut /hʌt/ 短促放松发 /ʌ/。'
    },
    {
      qid: 'b106_5',
      type: 'audio_pick',
      prompt: '听目标词，辨认 CiC 闭音节词：',
      lexemeId: 'en_sip',
      phoneme: 'CiC→/ɪ/',
      options: ['sap', 'sop', 'sip', 'sup'],
      answer: 2,
      explain: 'sip /sɪp/ 是典型的 CiC 结构：s(/s/) + i(/ɪ/) + p(/p/)。'
    },
    {
      qid: 'b106_6',
      type: 'rule_choice',
      prompt: '在美式英语 CVC 闭音节（hot, cop, box, job）中，短 o 的标准读音是什么？',
      lexemeId: 'en_hot',
      phoneme: 'CoC→/ɑː/',
      options: [
        '开口后长音 /ɑː/（下巴自然打开，双唇不收圆）',
        '双唇收圆向前的 /oʊ/',
        '微笑拉紧嘴角的 /iː/',
        '重读卷舌元音 /ɝ/'
      ],
      answer: 0,
      explain: '这是美式自然拼读与英式最直观的差别之一：CoC 短 o 在美音中读开口 /ɑː/。'
    },
    {
      qid: 'b106_7',
      type: 'dictation',
      prompt: 'CVC 直拼听写（音标提示：/bɪɡ/）：',
      lexemeId: 'en_big',
      phoneme: 'CiC→/ɪ/',
      answerText: 'big',
      explain: 'big /bɪɡ/：b(/b/) + i(/ɪ/) + g(/ɡ/)。'
    },
    {
      qid: 'b106_8',
      type: 'dictation',
      prompt: 'CVC 直拼听写（音标提示：/kɑːp/）：',
      lexemeId: 'en_cop',
      phoneme: 'CoC→/ɑː/',
      answerText: 'cop',
      explain: 'cop /kɑːp/：c(/k/) + 美式短 o(/ɑː/) + p(/p/)。'
    }
  ],

  // EN-B1-07: CVC 短元音 u 与混合对比 (qCount: 9)
  'EN-B1-07': [
    {
      qid: 'b107_1',
      type: 'audio_pick',
      prompt: '听目标词，辨认 CuC 闭音节短音 u (/ʌ/)：',
      lexemeId: 'en_cup',
      phoneme: 'CuC→/ʌ/',
      options: ['cup', 'cop', 'cap', 'kip'],
      answer: 0,
      explain: 'cup /kʌp/ 中短 u 发松弛短促的央元音 /ʌ/。'
    },
    {
      qid: 'b107_2',
      type: 'audio_pick',
      prompt: '听目标词，辨认 CuC 闭音节词：',
      lexemeId: 'en_hut',
      phoneme: 'CuC→/ʌ/',
      options: ['hot', 'hut', 'hat', 'hit'],
      answer: 1,
      explain: 'hut /hʌt/ 口腔放松短促发 /ʌ/，不要读成大口 /ɑː/（hot）或 /æ/（hat）。'
    },
    {
      qid: 'b107_3',
      type: 'minimal_pair',
      prompt: '听辨美式 CoC 与 CuC（cop vs cup）：',
      lexemeId: 'en_cup',
      pairId: 'en_cop',
      phoneme: 'CoC vs CuC',
      options: ['cop', 'cup'],
      answer: 1,
      explain: 'cup /kʌp/ 比 cop /kɑːp/ 开口更小、发音更短促。'
    },
    {
      qid: 'b107_4',
      type: 'minimal_pair',
      prompt: '听辨 CuC 与 CaC（bud vs bad）：',
      lexemeId: 'en_bud',
      pairId: 'en_bad',
      phoneme: 'CuC vs CaC',
      options: ['bud', 'bad'],
      answer: 0,
      explain: 'bud /bʌd/ 央元音自然放松；bad /bæd/ 嘴角向两侧拉宽压低。'
    },
    {
      qid: 'b107_5',
      type: 'minimal_pair',
      prompt: '听辨 CuC 与 CeC（bud vs bed）：',
      lexemeId: 'en_bud',
      pairId: 'en_bed',
      phoneme: 'CuC vs CeC',
      options: ['bed', 'bud'],
      answer: 1,
      explain: 'bud /bʌd/ 舌位居中后；bed /bɛd/ 舌位靠前。'
    },
    {
      qid: 'b107_6',
      type: 'audio_pick',
      prompt: '5 短元音混合听辨：选出你听到的 CVC 单词：',
      lexemeId: 'en_bus',
      phoneme: 'CuC→/ʌ/',
      options: ['bass', 'boss', 'bus', 'buss'],
      answer: 2,
      explain: 'bus /bʌs/ 为标准 CuC 短音 u，注意单 s 拼写。'
    },
    {
      qid: 'b107_7',
      type: 'mapping_match',
      prompt: '5 大 CVC 短元音“模板 → 美式音标 → 例词”完全对应的一项是？',
      lexemeId: 'en_run',
      phoneme: '5 短元音 CVC',
      options: [
        'a→/æ/(bad) · e→/ɛ/(bed) · i→/ɪ/(sit) · o→/ɑː/(hot) · u→/ʌ/(run)',
        'a→/eɪ/(bad) · e→/iː/(bed) · i→/aɪ/(sit) · o→/oʊ/(hot) · u→/uː/(run)',
        'a→/ɑː/(bad) · e→/ɪ/(bed) · i→/ɛ/(sit) · o→/ʌ/(hot) · u→/ʊ/(run)',
        'a→/æ/(bad) · e→/ɛ/(bed) · i→/ɪ/(sit) · o→/ɔː/(hot) · u→/ɝ/(run)'
      ],
      answer: 0,
      explain: '记牢这 5 个锚点词（bad, bed, sit, hot, run），就能立刻秒拼绝大多数闭音节短音词。'
    },
    {
      qid: 'b107_8',
      type: 'dictation',
      prompt: 'CVC 直拼听写（音标提示：/rʌn/）：',
      lexemeId: 'en_run',
      phoneme: 'CuC→/ʌ/',
      answerText: 'run',
      explain: 'run /rʌn/：r(/r/) + u(/ʌ/) + n(/n/)。'
    },
    {
      qid: 'b107_9',
      type: 'dictation',
      prompt: 'CVC 直拼听写（音标提示：/kʌp/）：',
      lexemeId: 'en_cup',
      phoneme: 'CuC→/ʌ/',
      answerText: 'cup',
      explain: 'cup /kʌp/：c(/k/) + u(/ʌ/) + p(/p/)。'
    }
  ],

  // EN-B1-08: 单元复习：26 字母与 CVC (qCount: 12)
  'EN-B1-08': [
    {
      qid: 'b108_1',
      type: 'audio_pick',
      prompt: '综合直拼听辨（CaC）：选出你听到的单词：',
      lexemeId: 'en_fan',
      phoneme: 'CaC→/æ/',
      options: ['fan', 'fin', 'fun', 'fen'],
      answer: 0,
      explain: 'fan /fæn/：f + 短 a(/æ/) + n。'
    },
    {
      qid: 'b108_2',
      type: 'audio_pick',
      prompt: '综合直拼听辨（CeC）：选出你听到的单词：',
      lexemeId: 'en_den',
      phoneme: 'CeC→/ɛ/',
      options: ['dan', 'den', 'din', 'don'],
      answer: 1,
      explain: 'den /dɛn/：d + 短 e(/ɛ/) + n。'
    },
    {
      qid: 'b108_3',
      type: 'audio_pick',
      prompt: '综合直拼听辨（CiC）：选出你听到的单词：',
      lexemeId: 'en_zip',
      phoneme: 'CiC→/ɪ/',
      options: ['zap', 'zep', 'zip', 'zop'],
      answer: 2,
      explain: 'zip /zɪp/：z + 短 i(/ɪ/) + p。'
    },
    {
      qid: 'b108_4',
      type: 'audio_pick',
      prompt: '综合直拼听辨（美式 CoC）：选出你听到的单词：',
      lexemeId: 'en_job',
      phoneme: 'CoC→/ɑː/',
      options: ['jab', 'jib', 'jug', 'job'],
      answer: 3,
      explain: 'job /dʒɑːb/：j(/dʒ/) + 美式短 o(/ɑː/) + b。'
    },
    {
      qid: 'b108_5',
      type: 'audio_pick',
      prompt: '综合直拼听辨（CuC）：选出你听到的单词：',
      lexemeId: 'en_hut',
      phoneme: 'CuC→/ʌ/',
      options: ['hut', 'hot', 'hat', 'hit'],
      answer: 0,
      explain: 'hut /hʌt/：h + 短 u(/ʌ/) + t。'
    },
    {
      qid: 'b108_6',
      type: 'minimal_pair',
      prompt: 'CVC 最小对立对验收（bad vs bed）：',
      lexemeId: 'en_bed',
      pairId: 'en_bad',
      phoneme: 'CaC vs CeC',
      options: ['bad', 'bed'],
      answer: 1,
      explain: 'bed /bɛd/ 发短音 /ɛ/；bad /bæd/ 发大口 /æ/。'
    },
    {
      qid: 'b108_7',
      type: 'minimal_pair',
      prompt: 'CVC 最小对立对验收（cop vs cup）：',
      lexemeId: 'en_cop',
      pairId: 'en_cup',
      phoneme: 'CoC vs CuC',
      options: ['cop', 'cup'],
      answer: 0,
      explain: '美音 cop /kɑːp/ 发开口 /ɑː/；cup /kʌp/ 发短央音 /ʌ/。'
    },
    {
      qid: 'b108_8',
      type: 'mapping_match',
      prompt: '下面哪一组单词全部符合“软 c / 软 g”变音规律？',
      lexemeId: 'en_office',
      phoneme: 'ce/ge',
      options: [
        'city, office, change, manager',
        'cap, cup, get, give',
        'box, fix, quick, yes',
        'bad, bed, sit, hot'
      ],
      answer: 0,
      explain: 'city(/s/)、office(/s/) 与 change(/dʒ/)、manager(/dʒ/) 均因后接 e/i 而软化。'
    },
    {
      qid: 'b108_9',
      type: 'rule_choice',
      prompt: '下面哪一组词全部包含 26 字母常规发音的“高频例外”？',
      lexemeId: 'en_busy',
      phoneme: '26字母例外',
      options: [
        'busy(u→/ɪ/) · full(u→/ʊ/) · get(ge→/ɡ/) · hour(h静音)',
        'bad(a→/æ/) · pen(e→/ɛ/) · sit(i→/ɪ/) · cup(u→/ʌ/)',
        'fan(f→/f/) · van(v→/v/) · zip(z→/z/) · map(m→/m/)',
        'hot(o→/ɑː/) · box(x→/ks/) · quick(qu→/kw/) · yes(y→/j/)'
      ],
      answer: 0,
      explain: '自然拼读是 80%+ 的大规律 + 少量高频例外词，把 busy/full/get/hour 这类例外单独记牢即可。'
    },
    {
      qid: 'b108_10',
      type: 'dictation',
      prompt: 'CVC 综合听写（音标提示：/bɑːks/）：',
      lexemeId: 'en_box',
      phoneme: 'CoC+x',
      answerText: 'box',
      explain: 'box /bɑːks/：b(/b/) + 美式短 o(/ɑː/) + x(/ks/)。'
    },
    {
      qid: 'b108_11',
      type: 'dictation',
      prompt: 'CVC 综合听写（音标提示：/pɛn/）：',
      lexemeId: 'en_pen',
      phoneme: 'CeC→/ɛ/',
      answerText: 'pen',
      explain: 'pen /pɛn/：p(/p/) + 短 e(/ɛ/) + n(/n/)。'
    },
    {
      qid: 'b108_12',
      type: 'dictation',
      prompt: 'CVC 综合听写（音标提示：/sɪt/）：',
      lexemeId: 'en_sit',
      phoneme: 'CiC→/ɪ/',
      answerText: 'sit',
      explain: 'sit /sɪt/：s(/s/) + 短 i(/ɪ/) + t(/t/)。'
    }
  ]
};