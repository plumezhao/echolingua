// ============================================================
// LEVELS: EN-A3 美式 5 大双元音（7 关，共 62 题）
// 规范：General American；统一 /ɛ/、保留长音 ː；听辨仅用完整单词；
//       最小对立对仅差一个音素；答题中不显示中文释义；所有 lexemeId 均已存在
// ============================================================

export const LEVEL_QUESTIONS = {
  // EN-A3-01: 双元音 /eɪ/ (qCount: 8)
  'EN-A3-01': [
    {
      qid: 'a301_1',
      type: 'audio_pick',
      prompt: '听目标词，选出含双元音 /eɪ/ 的单词：',
      lexemeId: 'en_make',
      phoneme: '/eɪ/',
      options: ['make', 'mack', 'mock', 'mike'],
      answer: 0,
      explain: 'make /meɪk/ 包含清晰滑动的双元音 /eɪ/，不是短元音 /æ/ 或 /ɑː/。'
    },
    {
      qid: 'a301_2',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_pain',
      phoneme: '/eɪ/',
      options: ['pen', 'pain', 'pan', 'pine'],
      answer: 1,
      explain: 'pain /peɪn/ 有明显的向上滑动，不要与短促的 pen /pɛn/ 混淆。'
    },
    {
      qid: 'a301_3',
      type: 'audio_pick',
      prompt: '听目标词，辨认 /eɪ/ 音：',
      lexemeId: 'en_wait',
      phoneme: '/eɪ/',
      options: ['wet', 'white', 'wait', 'wit'],
      answer: 2,
      explain: 'wait /weɪt/ 中字母组合 ai 发双元音 /eɪ/，口型从半开滑向略闭。'
    },
    {
      qid: 'a301_4',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_train',
      phoneme: '/eɪ/',
      options: ['trim', 'try', 'trend', 'train'],
      answer: 3,
      explain: 'train /treɪn/ 的核心元音是饱满的双元音 /eɪ/。'
    },
    {
      qid: 'a301_5',
      type: 'rule_choice',
      prompt: '关于美式双元音 /eɪ/ 的发音要点，哪项正确？',
      lexemeId: 'en_pay',
      phoneme: '/eɪ/',
      options: [
        '从半开前元音起点清晰滑向 /ɪ/，口型由半开变略闭',
        '像汉语“诶”一样保持嘴型完全不动读平',
        '双唇全程收圆并用力向前撅起',
        '发音末尾必须卷舌带出 /r/ 音'
      ],
      answer: 0,
      explain: '/eɪ/ 是双元音，关键在于清晰滑动收尾至 /ɪ/，如 pay /peɪ/。'
    },
    {
      qid: 'a301_6',
      type: 'mapping_match',
      prompt: '下面哪一组单词全都包含双元音 /eɪ/？',
      lexemeId: 'en_name',
      phoneme: '/eɪ/',
      options: [
        'bed, pen, set',
        'make, name, rain',
        'time, light, buy',
        'now, loud, house'
      ],
      answer: 1,
      explain: 'make /meɪk/、name /neɪm/、rain /reɪn/ 全部发 /eɪ/。'
    },
    {
      qid: 'a301_7',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/deɪ/）：',
      lexemeId: 'en_day',
      phoneme: '/eɪ/',
      answerText: 'day',
      explain: 'day /deɪ/：字母组合 ay 在词尾常发双元音 /eɪ/。'
    },
    {
      qid: 'a301_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/teɪk/）：',
      lexemeId: 'en_take',
      phoneme: '/eɪ/',
      answerText: 'take',
      explain: 'take /teɪk/：魔法 e 结构 a_e 发双元音 /eɪ/。'
    }
  ],

  // EN-A3-02: 双元音 /aɪ/ (qCount: 8)
  'EN-A3-02': [
    {
      qid: 'a302_1',
      type: 'audio_pick',
      prompt: '听目标词，选出含双元音 /aɪ/ 的单词：',
      lexemeId: 'en_time',
      phoneme: '/aɪ/',
      options: ['team', 'time', 'tame', 'tom'],
      answer: 1,
      explain: 'time /taɪm/ 从大口低位滑向高位 /ɪ/，口型幅度明显大于 tame /teɪm/。'
    },
    {
      qid: 'a302_2',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_light',
      phoneme: '/aɪ/',
      options: ['light', 'late', 'lot', 'let'],
      answer: 0,
      explain: 'light /laɪt/ 中 igh 组合发 /aɪ/，词尾 gh 不发音。'
    },
    {
      qid: 'a302_3',
      type: 'audio_pick',
      prompt: '听目标词，辨认 /aɪ/ 音：',
      lexemeId: 'en_rice',
      phoneme: '/aɪ/',
      options: ['race', 'rest', 'rice', 'rose'],
      answer: 2,
      explain: 'rice /raɪs/ 包含双元音 /aɪ/，清辅音 /s/ 前滑动略短而干脆。'
    },
    {
      qid: 'a302_4',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_price',
      phoneme: '/aɪ/',
      options: ['press', 'praise', 'prose', 'price'],
      answer: 3,
      explain: 'price /praɪs/ 发大口滑动双元音 /aɪ/。'
    },
    {
      qid: 'a302_5',
      type: 'rule_choice',
      prompt: '发美式双元音 /aɪ/ 时，口型和舌位应如何变化？',
      lexemeId: 'en_like',
      phoneme: '/aɪ/',
      options: [
        '双唇始终收圆保持不变',
        '先大口压低舌位发 /a/，再迅速收小滑向高前位 /ɪ/',
        '舌尖卷起抵住硬腭发卷舌音',
        '全程拉紧嘴角只发单一长音 /iː/'
      ],
      answer: 1,
      explain: '/aɪ/ 起点下巴充分打开，随后快速滑向 /ɪ/，如 like /laɪk/。'
    },
    {
      qid: 'a302_6',
      type: 'mapping_match',
      prompt: '下面哪一组单词全都包含双元音 /aɪ/？',
      lexemeId: 'en_night',
      phoneme: '/aɪ/',
      options: [
        'time, light, night',
        'make, wait, day',
        'no, cold, home',
        'voice, choice, destroy'
      ],
      answer: 0,
      explain: 'time /taɪm/、light /laɪt/、night /naɪt/ 均发双元音 /aɪ/。'
    },
    {
      qid: 'a302_7',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/faɪnd/）：',
      lexemeId: 'en_find',
      phoneme: '/aɪ/',
      answerText: 'find',
      explain: 'find /faɪnd/：字母 i 在 -nd 前常发双元音 /aɪ/。'
    },
    {
      qid: 'a302_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/baɪ/）：',
      lexemeId: 'en_buy',
      phoneme: '/aɪ/',
      answerText: 'buy',
      explain: 'buy /baɪ/：双元音 /aɪ/ 在词尾开音节滑动更加舒展。'
    }
  ],

  // EN-A3-03: 双元音 /ɔɪ/ (qCount: 8)
  'EN-A3-03': [
    {
      qid: 'a303_1',
      type: 'audio_pick',
      prompt: '听目标词，选出含双元音 /ɔɪ/ 的单词：',
      lexemeId: 'en_voice',
      phoneme: '/ɔɪ/',
      options: ['vice', 'voice', 'vase', 'verse'],
      answer: 1,
      explain: 'voice /vɔɪs/ 先圆唇发 /ɔ/ 再展唇滑向 /ɪ/，不要读成 vice /vaɪs/。'
    },
    {
      qid: 'a303_2',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_choice',
      phoneme: '/ɔɪ/',
      options: ['chase', 'cheese', 'choice', 'chose'],
      answer: 2,
      explain: 'choice /tʃɔɪs/ 中的 oi 发圆唇滑向扁唇的 /ɔɪ/。'
    },
    {
      qid: 'a303_3',
      type: 'audio_pick',
      prompt: '听目标词，辨认重读音节中的 /ɔɪ/：',
      lexemeId: 'en_destroy',
      phoneme: '/ɔɪ/',
      options: ['destroy', 'distract', 'describe', 'decide'],
      answer: 0,
      explain: 'destroy /dɪˈstrɔɪ/ 重音在第二音节，词尾 oy 发饱满的 /ɔɪ/。'
    },
    {
      qid: 'a303_4',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_disappoint',
      phoneme: '/ɔɪ/',
      options: ['disappear', 'disagree', 'disconnect', 'disappoint'],
      answer: 3,
      explain: 'disappoint /ˌdɪsəˈpɔɪnt/ 主重音在第三音节 -point /pɔɪnt/。'
    },
    {
      qid: 'a303_5',
      type: 'rule_choice',
      prompt: '发双元音 /ɔɪ/ 时，最关键的口型动作是什么？',
      lexemeId: 'en_voice',
      phoneme: '/ɔɪ/',
      options: [
        '先将双唇收圆发后元音 /ɔ/，再迅速展平滑向 /ɪ/',
        '双唇全程保持扁平拉宽不动',
        '先大口发 /a/ 再将双唇收圆',
        '舌尖伸到上下齿之间轻咬送气'
      ],
      answer: 0,
      explain: '/ɔɪ/ 是从圆唇后元音滑向扁唇前元音，起点圆唇要到位。'
    },
    {
      qid: 'a303_6',
      type: 'mapping_match',
      prompt: '在英语拼写中，美式双元音 /ɔɪ/ 最常对应哪组字母组合？',
      lexemeId: 'en_choice',
      phoneme: '/ɔɪ/',
      options: ['ai / ay', 'oi / oy', 'ou / ow', 'ee / ea'],
      answer: 1,
      explain: 'oi 常出现在词中（voice, choice），oy 常出现在词尾（destroy）。'
    },
    {
      qid: 'a303_7',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/vɔɪs/）：',
      lexemeId: 'en_voice',
      phoneme: '/ɔɪ/',
      answerText: 'voice',
      explain: 'voice /vɔɪs/：oi 发 /ɔɪ/，词尾 ce 发 /s/。'
    },
    {
      qid: 'a303_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/tʃɔɪs/）：',
      lexemeId: 'en_choice',
      phoneme: '/ɔɪ/',
      answerText: 'choice',
      explain: 'choice /tʃɔɪs/：ch 发 /tʃ/，oi 发 /ɔɪ/，ce 发 /s/。'
    }
  ],

  // EN-A3-04: 双元音 /aʊ/ (qCount: 8)
  'EN-A3-04': [
    {
      qid: 'a304_1',
      type: 'audio_pick',
      prompt: '听目标词，选出含双元音 /aʊ/ 的单词：',
      lexemeId: 'en_now',
      phoneme: '/aʊ/',
      options: ['no', 'now', 'new', 'near'],
      answer: 1,
      explain: 'now /naʊ/ 起点大口发 /a/，末尾双唇收圆滑向 /ʊ/。'
    },
    {
      qid: 'a304_2',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_house',
      phoneme: '/aʊ/',
      options: ['house', 'hose', 'horse', 'hats'],
      answer: 0,
      explain: 'house /haʊs/ 中 ou 发双元音 /aʊ/，词尾 se 发清音 /s/。'
    },
    {
      qid: 'a304_3',
      type: 'audio_pick',
      prompt: '听目标词，辨认 /aʊ/ 音：',
      lexemeId: 'en_loud',
      phoneme: '/aʊ/',
      options: ['load', 'lid', 'loud', 'lead'],
      answer: 2,
      explain: 'loud /laʊd/ 先大口再收圆，区别于圆唇起点的 load /loʊd/。'
    },
    {
      qid: 'a304_4',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_about',
      phoneme: '/aʊ/',
      options: ['above', 'aboard', 'abroad', 'about'],
      answer: 3,
      explain: 'about /əˈbaʊt/ 首音节弱读 /ə/，重读音节发双元音 /aʊ/。'
    },
    {
      qid: 'a304_5',
      type: 'audio_pick',
      prompt: '听目标词，辨认第二音节中的 /aʊ/：',
      lexemeId: 'en_discount',
      phoneme: '/aʊ/',
      options: ['discount', 'discuss', 'dislike', 'distance'],
      answer: 0,
      explain: 'discount /ˈdɪskaʊnt/ 的 -count 清晰发双元音 /aʊ/。'
    },
    {
      qid: 'a304_6',
      type: 'rule_choice',
      prompt: '发双元音 /aʊ/ 时，为什么容易被误听成 /ɑː/ 或 /oʊ/？',
      lexemeId: 'en_now',
      phoneme: '/aʊ/',
      options: [
        '因为没有发卷舌音',
        '起点张口不够大，或末尾双唇没有收圆收紧滑向 /ʊ/',
        '因为声带没有震动',
        '因为没有发鼻音'
      ],
      answer: 1,
      explain: '/aʊ/ 必须做到“起点大口打开、终点双唇收圆”，缺一不可。'
    },
    {
      qid: 'a304_7',
      type: 'mapping_match',
      prompt: '下面哪一组单词全都包含双元音 /aʊ/？',
      lexemeId: 'en_hour',
      phoneme: '/aʊ/',
      options: [
        'no, road, cold',
        'now, house, loud',
        'time, rice, find',
        'make, rain, pay'
      ],
      answer: 1,
      explain: 'now /naʊ/、house /haʊs/、loud /laʊd/ 都包含双元音 /aʊ/。'
    },
    {
      qid: 'a304_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/haʊs/）：',
      lexemeId: 'en_house',
      phoneme: '/aʊ/',
      answerText: 'house',
      explain: 'house /haʊs/：字母组合 ou 发 /aʊ/。'
    }
  ],

  // EN-A3-05: 双元音 /oʊ/ (qCount: 8)
  'EN-A3-05': [
    {
      qid: 'a305_1',
      type: 'audio_pick',
      prompt: '听目标词，选出含美式双元音 /oʊ/ 的单词：',
      lexemeId: 'en_no',
      phoneme: '/oʊ/',
      options: ['now', 'no', 'new', 'not'],
      answer: 1,
      explain: 'no /noʊ/ 从圆唇 /o/ 进一步收紧滑向 /ʊ/，美音起点比英音更圆。'
    },
    {
      qid: 'a305_2',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_home',
      phoneme: '/oʊ/',
      options: ['home', 'ham', 'him', 'hum'],
      answer: 0,
      explain: 'home /hoʊm/ 中魔法 e 结构 o_e 发圆唇双元音 /oʊ/。'
    },
    {
      qid: 'a305_3',
      type: 'audio_pick',
      prompt: '听目标词，辨认 /oʊ/ 音：',
      lexemeId: 'en_road',
      phoneme: '/oʊ/',
      options: ['red', 'rid', 'road', 'rod'],
      answer: 2,
      explain: 'road /roʊd/ 中 oa 组合发双元音 /oʊ/，不要读平。'
    },
    {
      qid: 'a305_4',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_clothe',
      phoneme: '/oʊ/',
      options: ['cloth', 'clean', 'cloud', 'clothe'],
      answer: 3,
      explain: 'clothe /kloʊð/ 元音为 /oʊ/ 且词尾浊化为 /ð/；cloth /klɔːθ/ 为 /ɔː/ + /θ/。'
    },
    {
      qid: 'a305_5',
      type: 'audio_pick',
      prompt: '听目标词，辨认 /oʊ/ 音：',
      lexemeId: 'en_cold',
      phoneme: '/oʊ/',
      options: ['called', 'cold', 'card', 'cloud'],
      answer: 1,
      explain: 'cold /koʊld/ 包含圆唇滑动 /oʊ/，不同于后长音 called /kɔːld/。'
    },
    {
      qid: 'a305_6',
      type: 'rule_choice',
      prompt: '关于美式双元音 /oʊ/ 与英音 /əʊ/ 的核心差异，哪项正确？',
      lexemeId: 'en_no',
      phoneme: '/oʊ/',
      options: [
        '美音起点双唇更圆写作 /oʊ/，英音起点更靠中央写作 /əʊ/',
        '美音把 /oʊ/ 全部读成单元音 /ɔː/',
        '美音在 /oʊ/ 末尾必须额外加卷舌 /r/',
        '英音和美音在 /oʊ/ 起点口型上毫无差别'
      ],
      answer: 0,
      explain: 'General American 的 /oʊ/ 起点唇形更圆更靠后，与英式 /əʊ/ 区分明显。'
    },
    {
      qid: 'a305_7',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/hoʊm/）：',
      lexemeId: 'en_home',
      phoneme: '/oʊ/',
      answerText: 'home',
      explain: 'home /hoʊm/：o_e 发美式圆唇双元音 /oʊ/。'
    },
    {
      qid: 'a305_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/foʊn/）：',
      lexemeId: 'en_phone',
      phoneme: '/oʊ/',
      answerText: 'phone',
      explain: 'phone /foʊn/：ph 发 /f/，o_e 发 /oʊ/。'
    }
  ],

  // EN-A3-06: 易混对比：/eɪ/ vs /ɛ/ & /aʊ/ vs /oʊ/ (qCount: 10)
  'EN-A3-06': [
    {
      qid: 'a306_1',
      type: 'minimal_pair',
      prompt: '听音区分双元音 /eɪ/ 与短元音 /ɛ/：',
      lexemeId: 'en_pain',
      pairId: 'en_pen',
      phoneme: '/eɪ/-/ɛ/',
      options: ['pain', 'pen'],
      answer: 0,
      explain: 'pain /peɪn/ 有清晰向上滑动；pen /pɛn/ 短促平稳不滑动。'
    },
    {
      qid: 'a306_2',
      type: 'minimal_pair',
      prompt: '听音区分双元音 /eɪ/ 与短元音 /ɛ/：',
      lexemeId: 'en_pen',
      pairId: 'en_pain',
      phoneme: '/eɪ/-/ɛ/',
      options: ['pain', 'pen'],
      answer: 1,
      explain: 'pen /pɛn/ 是短元音 /ɛ/，下巴微降且口型保持稳定。'
    },
    {
      qid: 'a306_3',
      type: 'minimal_pair',
      prompt: '听音区分双元音 /aʊ/ 与 /oʊ/：',
      lexemeId: 'en_now',
      pairId: 'en_no',
      phoneme: '/aʊ/-/oʊ/',
      options: ['now', 'no'],
      answer: 0,
      explain: 'now /naʊ/ 起点张大口发 /a/；no /noʊ/ 起点直接收圆发 /o/。'
    },
    {
      qid: 'a306_4',
      type: 'minimal_pair',
      prompt: '听音区分双元音 /aʊ/ 与 /oʊ/：',
      lexemeId: 'en_no',
      pairId: 'en_now',
      phoneme: '/aʊ/-/oʊ/',
      options: ['now', 'no'],
      answer: 1,
      explain: 'no /noʊ/ 全程保持圆唇并进一步收紧至 /ʊ/。'
    },
    {
      qid: 'a306_5',
      type: 'minimal_pair',
      prompt: '听音区分 /ɛ/ 与 /eɪ/（wet vs wait）：',
      lexemeId: 'en_wait',
      phoneme: '/eɪ/-/ɛ/',
      options: ['wet', 'wait'],
      answer: 1,
      explain: 'wait /weɪt/ 为双元音 /eɪ/；wet /wɛt/ 为短元音 /ɛ/，两词仅差一个元音。'
    },
    {
      qid: 'a306_6',
      type: 'minimal_pair',
      prompt: '听音区分 /ɛ/ 与 /eɪ/（get vs gate）：',
      lexemeId: 'en_get',
      phoneme: '/eɪ/-/ɛ/',
      options: ['get', 'gate'],
      answer: 0,
      explain: 'get /ɡɛt/ 短促收住；gate /ɡeɪt/ 元音明显向 /ɪ/ 滑动。'
    },
    {
      qid: 'a306_7',
      type: 'minimal_pair',
      prompt: '听音区分 /oʊ/ 与 /aʊ/（load vs loud）：',
      lexemeId: 'en_loud',
      phoneme: '/aʊ/-/oʊ/',
      options: ['load', 'loud'],
      answer: 1,
      explain: 'loud /laʊd/ 先大口再收圆；load /loʊd/ 从圆唇起滑。'
    },
    {
      qid: 'a306_8',
      type: 'minimal_pair',
      prompt: '听音区分 /oʊ/ 与 /aʊ/（hold vs howled）：',
      lexemeId: 'en_hold',
      phoneme: '/aʊ/-/oʊ/',
      options: ['hold', 'howled'],
      answer: 0,
      explain: 'hold /hoʊld/ 起点圆唇；howled /haʊld/ 起点大口张开。'
    },
    {
      qid: 'a306_9',
      type: 'rule_choice',
      prompt: '如何快速分辨 pain /peɪn/ 与 pen /pɛn/？',
      lexemeId: 'en_pain',
      phoneme: '/eɪ/-/ɛ/',
      options: [
        'pain 的 /eɪ/ 有明显向上滑动过程，pen 的 /ɛ/ 短促平稳不滑动',
        'pain 结尾的 n 不发音',
        'pen 开头的 p 不送气',
        '两词在美式英语中读音相同'
      ],
      answer: 0,
      explain: '把双元音读平是最常见失分点：/eɪ/ 一定要滑出尾部 /ɪ/。'
    },
    {
      qid: 'a306_10',
      type: 'dictation',
      prompt: '听音拼写该单词，注意辨别是 /eɪ/ 还是 /ɛ/（音标提示：/peɪn/）：',
      lexemeId: 'en_pain',
      phoneme: '/eɪ/-/ɛ/',
      answerText: 'pain',
      explain: 'pain /peɪn/ 含双元音 /eɪ/，对应拼写 ai。'
    }
  ],

  // EN-A3-07: 单元复习：美式 5 大双元音 (qCount: 12)
  'EN-A3-07': [
    {
      qid: 'a307_1',
      type: 'audio_pick',
      prompt: '综合听辨：选出你听到的单词：',
      lexemeId: 'en_make',
      phoneme: '/eɪ/',
      options: ['make', 'mike', 'mock', 'mark'],
      answer: 0,
      explain: 'make /meɪk/ 包含双元音 /eɪ/。'
    },
    {
      qid: 'a307_2',
      type: 'audio_pick',
      prompt: '综合听辨：选出你听到的单词：',
      lexemeId: 'en_time',
      phoneme: '/aɪ/',
      options: ['tame', 'time', 'team', 'tone'],
      answer: 1,
      explain: 'time /taɪm/ 包含双元音 /aɪ/。'
    },
    {
      qid: 'a307_3',
      type: 'audio_pick',
      prompt: '综合听辨：选出你听到的单词：',
      lexemeId: 'en_voice',
      phoneme: '/ɔɪ/',
      options: ['vase', 'vice', 'voice', 'verse'],
      answer: 2,
      explain: 'voice /vɔɪs/ 包含双元音 /ɔɪ/。'
    },
    {
      qid: 'a307_4',
      type: 'audio_pick',
      prompt: '综合听辨：选出你听到的单词：',
      lexemeId: 'en_now',
      phoneme: '/aʊ/',
      options: ['no', 'new', 'near', 'now'],
      answer: 3,
      explain: 'now /naʊ/ 包含双元音 /aʊ/。'
    },
    {
      qid: 'a307_5',
      type: 'audio_pick',
      prompt: '综合听辨：选出你听到的单词：',
      lexemeId: 'en_no',
      phoneme: '/oʊ/',
      options: ['no', 'now', 'not', 'net'],
      answer: 0,
      explain: 'no /noʊ/ 包含美式圆唇双元音 /oʊ/。'
    },
    {
      qid: 'a307_6',
      type: 'minimal_pair',
      prompt: '听音区分 /eɪ/ 与 /ɛ/（tail vs tell）：',
      lexemeId: 'en_tell',
      phoneme: '/eɪ/-/ɛ/',
      options: ['tail', 'tell'],
      answer: 1,
      explain: 'tell /tɛl/ 为短元音 /ɛ/；tail /teɪl/ 为双元音 /eɪ/。'
    },
    {
      qid: 'a307_7',
      type: 'minimal_pair',
      prompt: '听音区分 /oʊ/ 与 /aʊ/（know vs now）：',
      lexemeId: 'en_know',
      pairId: 'en_now',
      phoneme: '/aʊ/-/oʊ/',
      options: ['know', 'now'],
      answer: 0,
      explain: 'know /noʊ/ 词首 k 不发音，核心元音为 /oʊ/；now /naʊ/ 核心元音为 /aʊ/。'
    },
    {
      qid: 'a307_8',
      type: 'mapping_match',
      prompt: '下列“单词 — 双元音音标”对应完全正确的一项是？',
      lexemeId: 'en_choice',
      phoneme: '/eɪ aɪ ɔɪ aʊ oʊ/',
      options: [
        'make — /aɪ/',
        'voice — /ɔɪ/',
        'now — /oʊ/',
        'time — /eɪ/'
      ],
      answer: 1,
      explain: '正确对应应为：make /eɪ/、voice /ɔɪ/、now /aʊ/、time /aɪ/。'
    },
    {
      qid: 'a307_9',
      type: 'mapping_match',
      prompt: '选出包含美式双元音 /oʊ/ 的单词：',
      lexemeId: 'en_slow',
      phoneme: '/oʊ/',
      options: ['house', 'light', 'slow', 'rain'],
      answer: 2,
      explain: 'slow /sloʊ/ 词尾 ow 发 /oʊ/；house 发 /aʊ/，light 发 /aɪ/，rain 发 /eɪ/。'
    },
    {
      qid: 'a307_10',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/laɪt/）：',
      lexemeId: 'en_light',
      phoneme: '/aɪ/',
      answerText: 'light',
      explain: 'light /laɪt/：igh 组合发双元音 /aɪ/。'
    },
    {
      qid: 'a307_11',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/roʊd/）：',
      lexemeId: 'en_road',
      phoneme: '/oʊ/',
      answerText: 'road',
      explain: 'road /roʊd/：oa 组合发双元音 /oʊ/。'
    },
    {
      qid: 'a307_12',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/reɪn/）：',
      lexemeId: 'en_rain',
      phoneme: '/eɪ/',
      answerText: 'rain',
      explain: 'rain /reɪn/：ai 组合发双元音 /eɪ/。'
    }
  ]
};