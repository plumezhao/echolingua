// ============================================================
// LEVELS: EN-B2 魔法 e 与元音字母组合（8 关，共 77 题）
// 规范：General American；统一 /ɛ/、保留长音 ː、闪音 t 标 /ɾ/；
//       EN-B2-02 重点讲清美音 t/d/n/s/l 后省 /j/（yod-dropping）；
//       听辨仅用完整单词；答题中不显示中文释义；所有 lexemeId 均已存在
// ============================================================

export const LEVEL_QUESTIONS = {
  // EN-B2-01: 魔法 e：a_e & i_e (qCount: 9)
  'EN-B2-01': [
    {
      qid: 'b201_1',
      type: 'audio_pick',
      prompt: '听目标词，选出符合魔法 e（a_e→/eɪ/）的单词：',
      lexemeId: 'en_make',
      phoneme: 'a_e→/eɪ/',
      options: ['make', 'mack', 'mock', 'mike'],
      answer: 0,
      explain: 'make /meɪk/ 词尾静音 e 让前面字母 a 读本音 /eɪ/。'
    },
    {
      qid: 'b201_2',
      type: 'audio_pick',
      prompt: '听目标词，辨认 a_e 发 /eɪ/：',
      lexemeId: 'en_name',
      phoneme: 'a_e→/eɪ/',
      options: ['man', 'name', 'nine', 'num'],
      answer: 1,
      explain: 'name /neɪm/ 中 a_e 发饱满双元音 /eɪ/，末尾 e 不发音。'
    },
    {
      qid: 'b201_3',
      type: 'audio_pick',
      prompt: '听目标词，选出符合魔法 e（i_e→/aɪ/）的单词：',
      lexemeId: 'en_time',
      phoneme: 'i_e→/aɪ/',
      options: ['team', 'tame', 'time', 'tin'],
      answer: 2,
      explain: 'time /taɪm/ 词尾静音 e 让字母 i 读字母本音 /aɪ/。'
    },
    {
      qid: 'b201_4',
      type: 'audio_pick',
      prompt: '听目标词，辨认 i_e 发 /aɪ/：',
      lexemeId: 'en_price',
      phoneme: 'i_e→/aɪ/',
      options: ['press', 'praise', 'prose', 'price'],
      answer: 3,
      explain: 'price /praɪs/ 同时体现 i_e→/aɪ/ 与软 ce→/s/。'
    },
    {
      qid: 'b201_5',
      type: 'audio_pick',
      prompt: '听目标词，辨认 a_e 发 /eɪ/：',
      lexemeId: 'en_save',
      phoneme: 'a_e→/eɪ/',
      options: ['save', 'serve', 'sieve', 'solve'],
      answer: 0,
      explain: 'save /seɪv/ 中 a_e 读双元音 /eɪ/，词尾 ve 发浊摩擦 /v/。'
    },
    {
      qid: 'b201_6',
      type: 'rule_choice',
      prompt: '在单音节词结尾加上不发音的“魔法 e”（如 cap→cape, rid→ride），元音会发生什么变化？',
      lexemeId: 'en_ride',
      phoneme: 'a_e / i_e',
      options: [
        '词尾 e 自身静音，但把前面的元音从短音变为字母本音（a→/eɪ/、i→/aɪ/）',
        '词尾 e 需要重重读成 /iː/',
        '前面的元音保持短音完全不变',
        '前面的辅音全部变为不发音'
      ],
      answer: 0,
      explain: 'Magic e（相对开音节）口诀：“词尾 e 沉默不发声，前面元音报本名”。'
    },
    {
      qid: 'b201_7',
      type: 'mapping_match',
      prompt: '下面哪一组单词虽以 -ive 结尾，却属于“不按 i_e→/aɪ/ 读长音”的高频例外？',
      lexemeId: 'en_give',
      phoneme: 'i_e 例外',
      options: [
        'give /ɡɪv/, live(v.) /lɪv/',
        'time /taɪm/, like /laɪk/',
        'drive /draɪv/, arrive /əˈraɪv/',
        'file /faɪl/, rice /raɪs/'
      ],
      answer: 0,
      explain: '英语词尾习惯不以单独 v 结尾，因此 give /ɡɪv/、动词 live /lɪv/（以及 have /hæv/）虽带 e 仍读短音。'
    },
    {
      qid: 'b201_8',
      type: 'dictation',
      prompt: '魔法 e 拼写听写（音标提示：/teɪk/）：',
      lexemeId: 'en_take',
      phoneme: 'a_e→/eɪ/',
      answerText: 'take',
      explain: 'take /teɪk/：t + a_e(/eɪ/) + k，词尾静音 e 不可漏写。'
    },
    {
      qid: 'b201_9',
      type: 'dictation',
      prompt: '魔法 e 拼写听写（音标提示：/laɪk/）：',
      lexemeId: 'en_like',
      phoneme: 'i_e→/aɪ/',
      answerText: 'like',
      explain: 'like /laɪk/：l + i_e(/aɪ/) + k。'
    }
  ],

  // EN-B2-02: 魔法 e：o_e & u_e（美音省 /j/） (qCount: 10)
  'EN-B2-02': [
    {
      qid: 'b202_1',
      type: 'audio_pick',
      prompt: '听目标词，选出符合 o_e→/oʊ/ 的单词：',
      lexemeId: 'en_home',
      phoneme: 'o_e→/oʊ/',
      options: ['home', 'ham', 'him', 'hum'],
      answer: 0,
      explain: 'home /hoʊm/ 中 o_e 发美式圆唇双元音 /oʊ/。'
    },
    {
      qid: 'b202_2',
      type: 'audio_pick',
      prompt: '听美音读法，选出保留半元音 /j/（读 /juː/）的单词：',
      lexemeId: 'en_cute',
      phoneme: 'u_e→/juː/',
      options: ['cute', 'rule', 'tune', 'cup'],
      answer: 0,
      explain: 'cute /kjuːt/ 在 /k/ 后保留半元音 /j/；rule /ruːl/ 与美音 tune /tuːn/ 均发纯长音 /uː/。'
    },
    {
      qid: 'b202_3',
      type: 'audio_pick',
      prompt: '听目标词，辨认 r 后不带 /j/ 的 u_e (/uː/)：',
      lexemeId: 'en_rule',
      phoneme: 'u_e→/uː/',
      options: ['roll', 'rule', 'cute', 'full'],
      answer: 1,
      explain: 'r 后发纯长音 /uː/，rule 读 /ruːl/（且词尾为暗 /ɫ/）。'
    },
    {
      qid: 'b202_4',
      type: 'audio_pick',
      prompt: '听美音 t 后省 /j/ 的读法，选出你听到的单词：',
      lexemeId: 'en_tune',
      phoneme: 't+u→/uː/',
      options: ['tone', 'ten', 'tune', 'tin'],
      answer: 2,
      explain: '英音常读 /tjuːn/，美音在 t 后常省略 /j/，直接读 /tuːn/。'
    },
    {
      qid: 'b202_5',
      type: 'audio_pick',
      prompt: '听美音 d 后省 /j/（兼含闪音 /ɾ/），选出你听到的单词：',
      lexemeId: 'en_duty',
      phoneme: 'd+u→/uː/',
      options: ['dirty', 'date', 'daily', 'duty'],
      answer: 3,
      flapHint: true,
      explain: '美音 duty /ˈduːɾi/ 在 d 后省去 /j/，且元音间非重读 t 弹成闪音 /ɾ/。'
    },
    {
      qid: 'b202_6',
      type: 'audio_pick',
      prompt: '听美音 n 后省 /j/ 的读法，选出你听到的单词：',
      lexemeId: 'en_news',
      phoneme: 'n+ew→/uː/',
      options: ['news', 'nose', 'nice', 'net'],
      answer: 0,
      explain: '美音 news /nuːz/ 在 n 后省略 /j/，读纯长音 /uː/ 加浊音 /z/。'
    },
    {
      qid: 'b202_7',
      type: 'rule_choice',
      prompt: '在美式英语中，齿龈音 t / d / n / s / l 后面接 u_e 或长 u 时，最常见什么现象？',
      lexemeId: 'en_student',
      phoneme: '美音省 /j/',
      options: [
        '常省略半元音 /j/ 直接读纯长音 /uː/（如 tune, duty, news, student, supervise）',
        '必须重重读出 /juː/，否则算错',
        '统一缩短成短元音 /ʌ/',
        '全部改成双元音 /oʊ/'
      ],
      answer: 0,
      explain: '这就是美式英语经典的“yod-dropping”：t/d/n/s/l 后常省 /j/；而在 p/b/f/k/m/v 后（cute, future）依然保留 /j/。'
    },
    {
      qid: 'b202_8',
      type: 'mapping_match',
      prompt: '下面哪一组是“美音保留 /j/”与“美音省 /j/”分类完全正确的组合？',
      lexemeId: 'en_supervise',
      phoneme: 'u_e→/juː,uː/',
      options: [
        '保留 /j/：cute, use, future ｜ 省 /j/ 读 /uː/：tune, duty, news, student, supervise',
        '保留 /j/：rule, tune, new ｜ 省 /j/ 读 /uː/：cute, use, future',
        '保留 /j/：duty, news, student ｜ 省 /j/ 读 /uː/：cute, rule',
        '以上词在美音里全部都发 /juː/'
      ],
      answer: 0,
      explain: '把“唇音/软腭音后留 /j/（cute, future）”与“t/d/n/s/l 及 r 后读 /uː/（tune, duty, news, student, supervise, rule）”分开记，美音立刻地道。'
    },
    {
      qid: 'b202_9',
      type: 'rule_choice',
      prompt: '以下哪个常见词虽然拼作 o_e，却是“不发 /oʊ/”的高频例外词？',
      lexemeId: 'en_love',
      phoneme: 'o_e 例外',
      options: [
        'love /lʌv/（以及 come /kʌm/、move /muːv/）',
        'home /hoʊm/',
        'phone /foʊn/',
        'note /noʊt/'
      ],
      answer: 0,
      explain: 'o_e 主规律发 /oʊ/，但 come /kʌm/、love /lʌv/ 读 /ʌ/，move /muːv/ 读 /uː/，需单独记牢。'
    },
    {
      qid: 'b202_10',
      type: 'dictation',
      prompt: '魔法 e 拼写听写（音标提示：/noʊt/）：',
      lexemeId: 'en_note',
      phoneme: 'o_e→/oʊ/',
      answerText: 'note',
      explain: 'note /noʊt/：o_e 发美式圆唇双元音 /oʊ/。'
    }
  ],

  // EN-B2-03: CVC vs 魔法 e 对比关 (qCount: 10)
  'EN-B2-03': [
    {
      qid: 'b203_1',
      type: 'minimal_pair',
      prompt: '听辨闭音节短音与魔法 e 长音（cap vs cape）：',
      lexemeId: 'en_cap',
      phoneme: 'a vs a_e',
      options: ['cap', 'cape'],
      answer: 0,
      explain: 'cap /kæp/ 无词尾 e 发短音 /æ/；cape /keɪp/ 有魔法 e 发双元音 /eɪ/。'
    },
    {
      qid: 'b203_2',
      type: 'minimal_pair',
      prompt: '听辨短音与魔法 e 长音（plan vs plane）：',
      lexemeId: 'en_plan',
      phoneme: 'a vs a_e',
      options: ['plan', 'plane'],
      answer: 0,
      explain: 'plan /plæn/ 为闭音节短音 /æ/；plane /pleɪn/ 加 e 变为 /eɪ/。'
    },
    {
      qid: 'b203_3',
      type: 'minimal_pair',
      prompt: '听辨短音与魔法 e 长音（sit vs site）：',
      lexemeId: 'en_sit',
      phoneme: 'i vs i_e',
      options: ['sit', 'site'],
      answer: 0,
      explain: 'sit /sɪt/ 发短音 /ɪ/；site /saɪt/ 加魔法 e 发双元音 /aɪ/。'
    },
    {
      qid: 'b203_4',
      type: 'minimal_pair',
      prompt: '听辨短音与魔法 e 长音（rid vs ride）：',
      lexemeId: 'en_ride',
      phoneme: 'i vs i_e',
      options: ['rid', 'ride'],
      answer: 1,
      explain: 'ride /raɪd/ 有词尾静音 e，发 /aɪ/；rid /rɪd/ 无 e 发短音 /ɪ/。'
    },
    {
      qid: 'b203_5',
      type: 'minimal_pair',
      prompt: '听辨短音与魔法 e 长音（fill vs file）：',
      lexemeId: 'en_file',
      phoneme: 'i vs i_e',
      options: ['fill', 'file'],
      answer: 1,
      explain: 'file /faɪl/ 中 i_e 发 /aɪ/；fill /fɪl/ 为闭音节短音 /ɪ/。'
    },
    {
      qid: 'b203_6',
      type: 'minimal_pair',
      prompt: '听辨美式短 o 与魔法 e 长音（cop vs cope）：',
      lexemeId: 'en_cop',
      phoneme: 'o vs o_e',
      options: ['cop', 'cope'],
      answer: 0,
      explain: '美音 cop /kɑːp/ 发开口 /ɑː/；cope /koʊp/ 加 e 变圆唇双元音 /oʊ/。'
    },
    {
      qid: 'b203_7',
      type: 'minimal_pair',
      prompt: '听辨美式短 o 与魔法 e 长音（not vs note）：',
      lexemeId: 'en_note',
      phoneme: 'o vs o_e',
      options: ['not', 'note'],
      answer: 1,
      explain: 'note /noʊt/ 加词尾 e 发双元音 /oʊ/；not /nɑːt/ 发开口 /ɑː/。'
    },
    {
      qid: 'b203_8',
      type: 'minimal_pair',
      prompt: '听辨短 u 与魔法 e 长音（cut vs cute）：',
      lexemeId: 'en_cute',
      phoneme: 'u vs u_e',
      options: ['cut', 'cute'],
      answer: 1,
      explain: 'cute /kjuːt/ 加魔法 e 变 /juː/；cut /kʌt/ 为短音 /ʌ/。'
    },
    {
      qid: 'b203_9',
      type: 'mapping_match',
      prompt: '下面哪一组全都是“相对开音节（魔法 e 读本音）”单词？',
      lexemeId: 'en_grade',
      phoneme: '短音 vs 长音',
      options: [
        'make, time, note, cute, grade',
        'cap, sit, hot, cup, bad',
        'give, live(v.), come, love',
        'bed, pen, big, box, bus'
      ],
      answer: 0,
      explain: 'make /meɪk/、time /taɪm/、note /noʊt/、cute /kjuːt/、grade /ɡreɪd/ 全部符合魔法 e 规则。'
    },
    {
      qid: 'b203_10',
      type: 'dictation',
      prompt: '听音判断是短音还是魔法 e 并拼写（音标提示：/faɪl/）：',
      lexemeId: 'en_file',
      phoneme: 'i vs i_e',
      answerText: 'file',
      explain: '听到双元音 /aɪ/ 就补上词尾魔法 e：file /faɪl/。'
    }
  ],

  // EN-B2-04: 元音组合：ai/ay & ee/ea (qCount: 9)
  'EN-B2-04': [
    {
      qid: 'b204_1',
      type: 'audio_pick',
      prompt: '听目标词，辨认字母组合 ai 发 /eɪ/：',
      lexemeId: 'en_pain',
      phoneme: 'ai→/eɪ/',
      options: ['pain', 'pen', 'pan', 'pin'],
      answer: 0,
      explain: 'pain /peɪn/ 中字母组合 ai 常出现在词中，发双元音 /eɪ/。'
    },
    {
      qid: 'b204_2',
      type: 'audio_pick',
      prompt: '听目标词，辨认词尾组合 ay 发 /eɪ/：',
      lexemeId: 'en_pay',
      phoneme: 'ay→/eɪ/',
      options: ['pie', 'pay', 'pea', 'paw'],
      answer: 1,
      explain: 'pay /peɪ/ 中 ay 常出现在词尾或音节尾，发 /eɪ/。'
    },
    {
      qid: 'b204_3',
      type: 'audio_pick',
      prompt: '听目标词，辨认组合 ee 发紧绷长音 /iː/：',
      lexemeId: 'en_sheep',
      phoneme: 'ee→/iː/',
      options: ['ship', 'shop', 'sheep', 'shape'],
      answer: 2,
      explain: 'sheep /ʃiːp/ 中双写 ee 高度稳定，几乎总是发长音 /iː/。'
    },
    {
      qid: 'b204_4',
      type: 'audio_pick',
      prompt: '听目标词，辨认组合 ea 发长音 /iː/：',
      lexemeId: 'en_seat',
      phoneme: 'ea→/iː/',
      options: ['sit', 'set', 'sat', 'seat'],
      answer: 3,
      explain: 'seat /siːt/ 中 ea 发主音长元音 /iː/。'
    },
    {
      qid: 'b204_5',
      type: 'audio_pick',
      prompt: '听目标词，辨认 ai 发 /eɪ/：',
      lexemeId: 'en_train',
      phoneme: 'ai→/eɪ/',
      options: ['train', 'trim', 'trend', 'try'],
      answer: 0,
      explain: 'train /treɪn/ 中词中 ai 稳定发双元音 /eɪ/。'
    },
    {
      qid: 'b204_6',
      type: 'rule_choice',
      prompt: '关于 ai 与 ay 在拼写位置上的常见分工，哪项正确？',
      lexemeId: 'en_day',
      phoneme: 'ai/ay→/eɪ/',
      options: [
        '两者都发 /eɪ/；ai 多用在词中辅音前（rain, wait），ay 多用在词尾（day, play）',
        'ai 发 /aɪ/，ay 发 /eɪ/',
        'ay 只能出现在单词开头',
        'ai 和 ay 都发短元音 /æ/'
      ],
      answer: 0,
      explain: '英语拼写习惯词尾不用 i 结尾，因此 /eɪ/ 在词中常拼 ai，在词尾常拼 ay。'
    },
    {
      qid: 'b204_7',
      type: 'mapping_match',
      prompt: '下面哪一组单词属于“拼作 ea，却不读 /iː/ 而读短音 /ɛ/”的高频例外？',
      lexemeId: 'en_bread',
      phoneme: 'ea 例外',
      options: [
        'bread, head, ready, breath',
        'seat, tea, clean, speak',
        'sheep, sleep, week, street',
        'pain, rain, wait, day'
      ],
      answer: 0,
      explain: 'ea 除主音 /iː/ 外，在 bread /brɛd/、head /hɛd/、ready /ˈrɛdi/、breath /brɛθ/ 中读短音 /ɛ/。'
    },
    {
      qid: 'b204_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/weɪt/，注意用 ai）：',
      lexemeId: 'en_wait',
      phoneme: 'ai→/eɪ/',
      answerText: 'wait',
      explain: 'wait /weɪt/：词中 /eɪ/ 用字母组合 ai。'
    },
    {
      qid: 'b204_9',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/sliːp/，注意用 ee）：',
      lexemeId: 'en_sleep',
      phoneme: 'ee→/iː/',
      answerText: 'sleep',
      explain: 'sleep /sliːp/：双写 ee 发紧绷长音 /iː/。'
    }
  ],

  // EN-B2-05: 元音组合：oa/ow & ie/igh (qCount: 9)
  'EN-B2-05': [
    {
      qid: 'b205_1',
      type: 'audio_pick',
      prompt: '听目标词，辨认字母组合 oa 发美式 /oʊ/：',
      lexemeId: 'en_road',
      phoneme: 'oa→/oʊ/',
      options: ['road', 'red', 'rid', 'rod'],
      answer: 0,
      explain: 'road /roʊd/ 中词中组合 oa 稳定发美式圆唇双元音 /oʊ/。'
    },
    {
      qid: 'b205_2',
      type: 'audio_pick',
      prompt: '听目标词，辨认 oa 发 /oʊ/：',
      lexemeId: 'en_goal',
      phoneme: 'oa→/oʊ/',
      options: ['girl', 'goal', 'gull', 'gill'],
      answer: 1,
      explain: 'goal /ɡoʊl/ 中 oa 发 /oʊ/，词尾接顶舌暗 /ɫ/。'
    },
    {
      qid: 'b205_3',
      type: 'audio_pick',
      prompt: '听目标词，辨认词尾组合 ow 发 /oʊ/：',
      lexemeId: 'en_slow',
      phoneme: 'ow→/oʊ/',
      options: ['slap', 'slip', 'slow', 'slum'],
      answer: 2,
      explain: 'slow /sloʊ/ 词尾 ow 发圆唇双元音 /oʊ/。'
    },
    {
      qid: 'b205_4',
      type: 'audio_pick',
      prompt: '听目标词，辨认组合 igh 发 /aɪ/（gh 静音）：',
      lexemeId: 'en_light',
      phoneme: 'igh→/aɪ/',
      options: ['late', 'lot', 'let', 'light'],
      answer: 3,
      explain: 'light /laɪt/ 中 igh 整体发 /aɪ/，gh 不发音。'
    },
    {
      qid: 'b205_5',
      type: 'audio_pick',
      prompt: '听目标词，辨认 igh 发 /aɪ/：',
      lexemeId: 'en_flight',
      phoneme: 'igh→/aɪ/',
      options: ['flight', 'flat', 'float', 'fleet'],
      answer: 0,
      explain: 'flight /flaɪt/ 中 igh 发双元音 /aɪ/，不要把 gh 读出来。'
    },
    {
      qid: 'b205_6',
      type: 'rule_choice',
      prompt: '关于字母组合 oa / ow 与 igh / ie 的拼读规律及例外，哪项正确？',
      lexemeId: 'en_window',
      phoneme: 'oa/ow & ie/igh',
      options: [
        'oa 多在词中、ow 多在词尾发 /oʊ/；igh 稳定发 /aɪ/；但需注意 ow 也可读 /aʊ/(now)，ie 在 friend 中读 /ɛ/',
        'igh 中的 gh 在美式英语中必须读成 /ɡh/',
        '词尾 ow 永远只读 /aʊ/，从不读 /oʊ/',
        'oa 组合在英语中一律读短音 /ɑː/'
      ],
      answer: 0,
      explain: '注意一形多音和例外：ow 有 /oʊ/(slow, window) 与 /aʊ/(now) 两读；ie 除 pie/tie(/aɪ/) 外，在 friend /frɛnd/ 中读 /ɛ/。'
    },
    {
      qid: 'b205_7',
      type: 'mapping_match',
      prompt: '下面哪一组单词全部包含发 /oʊ/ 的 oa / ow 组合？',
      lexemeId: 'en_tomorrow',
      phoneme: 'oa/ow→/oʊ/',
      options: [
        'road, goal, slow, window, tomorrow',
        'now, loud, house, discount',
        'light, right, night, flight',
        'friend, bread, head, ready'
      ],
      answer: 0,
      explain: 'road、goal（oa）与 slow、window、tomorrow（ow）均发美式圆唇 /oʊ/。'
    },
    {
      qid: 'b205_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/naɪt/，注意用 igh）：',
      lexemeId: 'en_night',
      phoneme: 'igh→/aɪ/',
      answerText: 'night',
      explain: 'night /naɪt/：igh 组合发 /aɪ/，gh 静音。'
    },
    {
      qid: 'b205_9',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/sloʊ/，注意用 ow）：',
      lexemeId: 'en_slow',
      phoneme: 'ow→/oʊ/',
      answerText: 'slow',
      explain: 'slow /sloʊ/：词尾 ow 发美式圆唇 /oʊ/。'
    }
  ],

  // EN-B2-06: 双 o 组合：长短 oo (qCount: 9)
  'EN-B2-06': [
    {
      qid: 'b206_1',
      type: 'audio_pick',
      prompt: '听目标词，辨认长 oo (/uː/)：',
      lexemeId: 'en_fool',
      phoneme: 'oo→/uː/',
      options: ['fool', 'full', 'fall', 'fill'],
      answer: 0,
      explain: 'fool /fuːl/ 中双 o 发紧小圆唇长音 /uː/。'
    },
    {
      qid: 'b206_2',
      type: 'audio_pick',
      prompt: '听目标词，辨认短 oo (/ʊ/)：',
      lexemeId: 'en_look',
      phoneme: 'oo→/ʊ/',
      options: ['loop', 'look', 'luck', 'lock'],
      answer: 1,
      explain: 'look /lʊk/ 中 oo 遇词尾 k 发短促松圆唇音 /ʊ/。'
    },
    {
      qid: 'b206_3',
      type: 'audio_pick',
      prompt: '听目标词，辨认长 oo (/uː/)：',
      lexemeId: 'en_food',
      phoneme: 'oo→/uː/',
      options: ['foot', 'fed', 'food', 'fold'],
      answer: 2,
      explain: 'food /fuːd/ 中 oo 发紧绷长音 /uː/，区别于短音 foot /fʊt/。'
    },
    {
      qid: 'b206_4',
      type: 'audio_pick',
      prompt: '听目标词，辨认短 oo (/ʊ/)：',
      lexemeId: 'en_good',
      phoneme: 'oo→/ʊ/',
      options: ['go', 'got', 'gold', 'good'],
      answer: 3,
      explain: 'good /ɡʊd/ 中 oo 发短促松弛的 /ʊ/。'
    },
    {
      qid: 'b206_5',
      type: 'audio_pick',
      prompt: '听目标词，辨认长 oo (/uː/)：',
      lexemeId: 'en_school',
      phoneme: 'oo→/uː/',
      options: ['school', 'skull', 'skill', 'scale'],
      answer: 0,
      explain: 'school /skuːl/ 中 oo 发长音 /uː/（同时注意 ch 在此读 /k/）。'
    },
    {
      qid: 'b206_6',
      type: 'rule_choice',
      prompt: '判断双写 oo 读长音 /uː/ 还是短音 /ʊ/，哪条规律最实用？',
      lexemeId: 'en_book',
      phoneme: 'oo→/uː/ vs /ʊ/',
      options: [
        'oo 大多数读长音 /uː/（food, room, school），但在 k 前几乎总读短音 /ʊ/（book, look），少数 d/t 前也读 /ʊ/（good）',
        '所有双写 oo 在美式英语中都只读长音 /uː/',
        '只要在词尾有 d 就一律读长音 /uː/',
        'oo 在 k 前必须读双元音 /oʊ/'
      ],
      answer: 0,
      explain: '记住“oo+k 稳读短 /ʊ/（book, look）”，其余优先试长音 /uː/，并单独记 good 等少量短音词。'
    },
    {
      qid: 'b206_7',
      type: 'mapping_match',
      prompt: '下面哪一组单词属于“双写 oo 既不读 /uː/ 也不读 /ʊ/”的高频例外？',
      lexemeId: 'en_door',
      phoneme: 'oo 例外',
      options: [
        'door /dɔːr/, floor /flɔːr/（遇 r 读 /ɔːr/）',
        'food, room, school, choose',
        'book, look, good',
        'fool, afternoon, room'
      ],
      answer: 0,
      explain: 'door /dɔːr/ 与 floor /flɔːr/ 因后接 r 读作 /ɔːr/（另有常见例外 blood 读 /ʌ/）。'
    },
    {
      qid: 'b206_8',
      type: 'dictation',
      prompt: '双 o 拼写听写（音标提示：/ruːm/）：',
      lexemeId: 'en_room',
      phoneme: 'oo→/uː/',
      answerText: 'room',
      explain: 'room /ruːm/：双写 oo 发长音 /uː/，词尾合唇 /m/。'
    },
    {
      qid: 'b206_9',
      type: 'dictation',
      prompt: '双 o 拼写听写（音标提示：/bʊk/）：',
      lexemeId: 'en_book',
      phoneme: 'oo→/ʊ/',
      answerText: 'book',
      explain: 'book /bʊk/：oo 在 k 前稳定发短音 /ʊ/。'
    }
  ],

  // EN-B2-07: 滑音组合：ou/ow, oi/oy, au/aw (qCount: 9)
  'EN-B2-07': [
    {
      qid: 'b207_1',
      type: 'audio_pick',
      prompt: '听目标词，辨认词中组合 ou 发 /aʊ/：',
      lexemeId: 'en_house',
      phoneme: 'ou→/aʊ/',
      options: ['house', 'hose', 'horse', 'hush'],
      answer: 0,
      explain: 'house /haʊs/ 中 ou 在词中发大口滑向圆唇的 /aʊ/。'
    },
    {
      qid: 'b207_2',
      type: 'audio_pick',
      prompt: '听目标词，辨认词尾组合 ow 发 /aʊ/：',
      lexemeId: 'en_now',
      phoneme: 'ow→/aʊ/',
      options: ['no', 'now', 'new', 'not'],
      answer: 1,
      explain: 'now /naʊ/ 中词尾 ow 发 /aʊ/，不要读成圆唇起点的 no /noʊ/。'
    },
    {
      qid: 'b207_3',
      type: 'audio_pick',
      prompt: '听目标词，辨认词中组合 oi 发 /ɔɪ/：',
      lexemeId: 'en_voice',
      phoneme: 'oi→/ɔɪ/',
      options: ['vice', 'vase', 'voice', 'verse'],
      answer: 2,
      explain: 'voice /vɔɪs/ 中 oi 在词中发 /ɔɪ/。'
    },
    {
      qid: 'b207_4',
      type: 'audio_pick',
      prompt: '听目标词，辨认词尾组合 oy 发 /ɔɪ/：',
      lexemeId: 'en_destroy',
      phoneme: 'oy→/ɔɪ/',
      options: ['distract', 'describe', 'decide', 'destroy'],
      answer: 3,
      explain: 'destroy /dɪˈstrɔɪ/ 词尾 oy 发饱满双元音 /ɔɪ/。'
    },
    {
      qid: 'b207_5',
      type: 'audio_pick',
      prompt: '听目标词，辨认词首组合 au 发美式 /ɔː/：',
      lexemeId: 'en_automate',
      phoneme: 'au→/ɔː/',
      options: ['automate', 'estimate', 'motivate', 'evaluate'],
      answer: 0,
      flapHint: true,
      explain: 'automate /ˈɔːɾəmeɪt/ 词首 au 发后长音 /ɔː/（同时美音 t 弹成闪音 /ɾ/）。'
    },
    {
      qid: 'b207_6',
      type: 'rule_choice',
      prompt: '关于 ou/ow、oi/oy、au/aw 三组配对的拼写位置规律，哪项正确？',
      lexemeId: 'en_choice',
      phoneme: 'ou/ow oi/oy au/aw',
      options: [
        'ou / oi / au 多用于词首或词中，ow / oy / aw 多用于词尾或音节尾',
        'ow / oy / aw 只能出现在词首，绝不能出现在词尾',
        'ou 与 oi 都发同一个长元音 /ɔː/',
        '这三组字母在美式英语中都只发短元音'
      ],
      answer: 0,
      explain: '英语词尾避免以 u/i 结束，因此词中常用 ou/oi/au，词尾改用 ow/oy/aw（如 house/now、choice/destroy）。'
    },
    {
      qid: 'b207_7',
      type: 'mapping_match',
      prompt: '下面哪一组包含 ou/ow 的高频例外读法（不发 /aʊ/）？',
      lexemeId: 'en_enough',
      phoneme: 'ou/ow 例外',
      options: [
        'enough(ou→/ʌ/) · slow(ow→/oʊ/) · know(ow→/oʊ/)',
        'house, loud, about, discount',
        'voice, choice, destroy, disappoint',
        'now, loud, house, hour'
      ],
      answer: 0,
      explain: 'ou 除主音 /aʊ/ 外，在 enough /ɪˈnʌf/ 中读 /ʌ/；ow 在 slow /sloʊ/、know /noʊ/ 中读 /oʊ/。'
    },
    {
      qid: 'b207_8',
      type: 'dictation',
      prompt: '滑音组合拼写听写（音标提示：/laʊd/，注意用 ou）：',
      lexemeId: 'en_loud',
      phoneme: 'ou→/aʊ/',
      answerText: 'loud',
      explain: 'loud /laʊd/：词中 /aʊ/ 用 ou 组合。'
    },
    {
      qid: 'b207_9',
      type: 'dictation',
      prompt: '滑音组合拼写听写（音标提示：/tʃɔɪs/，注意用 oi）：',
      lexemeId: 'en_choice',
      phoneme: 'oi→/ɔɪ/',
      answerText: 'choice',
      explain: 'choice /tʃɔɪs/：词中 /ɔɪ/ 用 oi，词尾 ce 发 /s/。'
    }
  ],

  // EN-B2-08: 单元复习：魔法 e 与元音组合 (qCount: 12)
  'EN-B2-08': [
    {
      qid: 'b208_1',
      type: 'audio_pick',
      prompt: '综合听辨（魔法 e）：选出你听到的单词：',
      lexemeId: 'en_make',
      phoneme: 'a_e→/eɪ/',
      options: ['make', 'mike', 'mack', 'mock'],
      answer: 0,
      explain: 'make /meɪk/ 为 a_e 魔法 e 结构，发 /eɪ/。'
    },
    {
      qid: 'b208_2',
      type: 'audio_pick',
      prompt: '综合听辨（u_e 留 /j/）：选出你听到的单词：',
      lexemeId: 'en_cute',
      phoneme: 'u_e→/juː/',
      options: ['cut', 'cute', 'coat', 'cool'],
      answer: 1,
      explain: 'cute /kjuːt/ 在 /k/ 后保留半元音 /j/。'
    },
    {
      qid: 'b208_3',
      type: 'audio_pick',
      prompt: '综合听辨（美音省 /j/）：选出你听到的单词：',
      lexemeId: 'en_tune',
      phoneme: 't+u→/uː/',
      options: ['tone', 'tan', 'tune', 'tin'],
      answer: 2,
      explain: '美音 tune /tuːn/ 在 t 后省去 /j/，读纯长音 /uː/。'
    },
    {
      qid: 'b208_4',
      type: 'audio_pick',
      prompt: '综合听辨（ai 组合）：选出你听到的单词：',
      lexemeId: 'en_rain',
      phoneme: 'ai→/eɪ/',
      options: ['ran', 'run', 'ring', 'rain'],
      answer: 3,
      explain: 'rain /reɪn/ 中词中 ai 发双元音 /eɪ/。'
    },
    {
      qid: 'b208_5',
      type: 'audio_pick',
      prompt: '综合听辨（ee/ea 组合）：选出你听到的单词：',
      lexemeId: 'en_clean',
      phoneme: 'ea→/iː/',
      options: ['clean', 'clan', 'clone', 'clown'],
      answer: 0,
      explain: 'clean /kliːn/ 中 ea 发长音 /iː/。'
    },
    {
      qid: 'b208_6',
      type: 'audio_pick',
      prompt: '综合听辨（oa 组合）：选出你听到的单词：',
      lexemeId: 'en_road',
      phoneme: 'oa→/oʊ/',
      options: ['red', 'road', 'rid', 'rod'],
      answer: 1,
      explain: 'road /roʊd/ 中 oa 发美式圆唇双元音 /oʊ/。'
    },
    {
      qid: 'b208_7',
      type: 'minimal_pair',
      prompt: '短音与魔法 e 综合对比（not vs note）：',
      lexemeId: 'en_note',
      phoneme: 'o vs o_e',
      options: ['not', 'note'],
      answer: 1,
      explain: 'note /noʊt/ 因词尾魔法 e 读 /oʊ/；not /nɑːt/ 读美式短 o /ɑː/。'
    },
    {
      qid: 'b208_8',
      type: 'minimal_pair',
      prompt: '长短 oo 综合对比（fool vs full）：',
      lexemeId: 'en_fool',
      pairId: 'en_full',
      phoneme: 'oo→/uː/ vs /ʊ/',
      options: ['fool', 'full'],
      answer: 0,
      explain: 'fool /fuːl/ 发紧圆唇长音 /uː/；full /fʊl/ 发松圆唇短音 /ʊ/。'
    },
    {
      qid: 'b208_9',
      type: 'mapping_match',
      prompt: '下列“元音字母组合 → 美式主音 → 例词”全部对应正确的一项是？',
      lexemeId: 'en_voice',
      phoneme: '7大元音组合',
      options: [
        'ai→/eɪ/(pain) · ea→/iː/(seat) · igh→/aɪ/(light) · ou→/aʊ/(house) · oi→/ɔɪ/(voice)',
        'ai→/aɪ/(pain) · ea→/eɪ/(seat) · igh→/ɪ/(light) · ou→/oʊ/(house) · oi→/uː/(voice)',
        'oa→/aʊ/(road) · oo→/oʊ/(food) · ay→/æ/(day) · ee→/ɛ/(sheep)',
        'u_e→/ʌ/(rule) · o_e→/ɑː/(home) · i_e→/ɪ/(time) · a_e→/æ/(make)'
      ],
      answer: 0,
      explain: '五大高频组合一次串通：ai/ay→/eɪ/、ee/ea→/iː/、oa/ow→/oʊ/、igh→/aɪ/、ou/ow→/aʊ/、oi/oy→/ɔɪ/、oo→/uː,ʊ/。'
    },
    {
      qid: 'b208_10',
      type: 'rule_choice',
      prompt: '下列哪一组全部属于本单元需要特别留意的“高频例外词”？',
      lexemeId: 'en_bread',
      phoneme: '元音组合例外',
      options: [
        'give(i_e→/ɪ/) · love(o_e→/ʌ/) · bread(ea→/ɛ/) · door(oo→/ɔːr/) · enough(ou→/ʌ/)',
        'make(a_e→/eɪ/) · time(i_e→/aɪ/) · home(o_e→/oʊ/) · rule(u_e→/uː/)',
        'pain(ai→/eɪ/) · sheep(ee→/iː/) · road(oa→/oʊ/) · light(igh→/aɪ/)',
        'house(ou→/aʊ/) · voice(oi→/ɔɪ/) · book(oo→/ʊ/) · food(oo→/uː/)'
      ],
      answer: 0,
      explain: '主规律解决 85% 生词，把 give/love/bread/door/enough 这批高频例外记牢就能大幅降低误读。'
    },
    {
      qid: 'b208_11',
      type: 'dictation',
      prompt: '单元综合听写（音标提示：/ruːl/）：',
      lexemeId: 'en_rule',
      phoneme: 'u_e→/uː/',
      answerText: 'rule',
      explain: 'rule /ruːl/：r 后发纯长音 /uː/，词尾暗 /ɫ/。'
    },
    {
      qid: 'b208_12',
      type: 'dictation',
      prompt: '单元综合听写（音标提示：/haʊs/）：',
      lexemeId: 'en_house',
      phoneme: 'ou→/aʊ/',
      answerText: 'house',
      explain: 'house /haʊs/：词中 ou 发 /aʊ/，词尾 se 发清音 /s/。'
    }
  ]
};