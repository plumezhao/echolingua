// ============================================================
// LEVELS: EN-A6 破擦、鼻音、边音、卷舌、半元音与美式音标总毕业考（11 关，共 96 题）
// 规范：General American；统一 /ɛ/、保留长音 ː、闪音 t 标 /ɾ/；
//       听辨仅用完整单词；最小对立对仅差一个音素；答题中不显示中文释义；
//       EN-A6-11 毕业考覆盖美式 IPA 全部 6 个单元的核心音素；所有 lexemeId 均已存在
// ============================================================

export const LEVEL_QUESTIONS = {
  // EN-A6-01: 清破擦音 /tʃ/ (qCount: 8)
  'EN-A6-01': [
    {
      qid: 'a601_1',
      type: 'audio_pick',
      prompt: '听目标词，选出以清破擦音 /tʃ/ 开头的单词：',
      lexemeId: 'en_chair',
      phoneme: '/tʃ/',
      options: ['chair', 'share', 'care', 'there'],
      answer: 0,
      explain: 'chair /tʃɛr/ 先用舌尖抵住上齿龈阻断气流，再迅速摩擦冲出 /tʃ/，区别于直接摩擦的 share /ʃɛr/。'
    },
    {
      qid: 'a601_2',
      type: 'audio_pick',
      prompt: '听目标词，辨认词尾清破擦音 /tʃ/：',
      lexemeId: 'en_teach',
      phoneme: '/tʃ/',
      options: ['tease', 'teach', 'teeth', 'team'],
      answer: 1,
      explain: 'teach /tiːtʃ/ 词尾 ch 先短暂截断气流再利落送出清破擦 /tʃ/。'
    },
    {
      qid: 'a601_3',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_check',
      phoneme: '/tʃ/',
      options: ['deck', 'shed', 'check', 'jet'],
      answer: 2,
      explain: 'check /tʃɛk/ 词首清破擦 /tʃ/ 强送气、不震声带，区别于浊破擦 jet /dʒɛt/。'
    },
    {
      qid: 'a601_4',
      type: 'audio_pick',
      prompt: '听目标词，辨认 /tʃ/ 音：',
      lexemeId: 'en_cheap',
      phoneme: '/tʃ/',
      options: ['sheep', 'jeep', 'keep', 'cheap'],
      answer: 3,
      explain: 'cheap /tʃiːp/ 有明显塞音起头，区别于持续摩擦的 sheep /ʃiːp/ 与浊音 jeep /dʒiːp/。'
    },
    {
      qid: 'a601_5',
      type: 'audio_pick',
      prompt: '听目标词，辨认词尾 /tʃ/（注意 tch 拼写）：',
      lexemeId: 'en_watch',
      phoneme: '/tʃ/',
      options: ['watch', 'wash', 'watt', 'wad'],
      answer: 0,
      explain: 'watch /wɑːtʃ/ 中 tch 组合发单个清破擦音 /tʃ/，区别于词尾摩擦音 wash /wɑːʃ/。'
    },
    {
      qid: 'a601_6',
      type: 'rule_choice',
      prompt: '关于清破擦音 /tʃ/ 的发音动作，哪项描述最准确？',
      lexemeId: 'en_chair',
      phoneme: '/tʃ/',
      options: [
        '双唇微撅，舌尖先抵上齿龈堵住气流再迅速放开摩擦送气，声带不震动',
        '双唇拉平，舌尖始终不碰上齿龈直接平舌送气',
        '上齿轻咬下唇并持续震动声带',
        '舌后部抵住软腭发鼻腔共鸣'
      ],
      answer: 0,
      explain: '破擦音 = 先“破”（短暂堵气）再“擦”（摩擦释放），/tʃ/ 属于清音，声带不震动。'
    },
    {
      qid: 'a601_7',
      type: 'mapping_match',
      prompt: '下面哪一组单词全部包含清破擦音 /tʃ/（注意不同拼写形式）？',
      lexemeId: 'en_kitchen',
      phoneme: '/tʃ/',
      options: [
        'chair, kitchen, future',
        'job, bridge, manager',
        'she, sheep, station',
        'think, bath, breath'
      ],
      answer: 0,
      explain: 'ch（chair）、tch（kitchen /ˈkɪtʃən/）、-ture（future /ˈfjuːtʃɚ/）均含清破擦音 /tʃ/。'
    },
    {
      qid: 'a601_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/lʌntʃ/）：',
      lexemeId: 'en_lunch',
      phoneme: '/tʃ/',
      answerText: 'lunch',
      explain: 'lunch /lʌntʃ/：短央元音 /ʌ/ 接 /n/ 再利落收束于清破擦音 /tʃ/。'
    }
  ],

  // EN-A6-02: 浊破擦音 /dʒ/ (qCount: 8)
  'EN-A6-02': [
    {
      qid: 'a602_1',
      type: 'audio_pick',
      prompt: '听目标词，选出以浊破擦音 /dʒ/ 开头的单词：',
      lexemeId: 'en_job',
      phoneme: '/dʒ/',
      options: ['chop', 'job', 'shop', 'bob'],
      answer: 1,
      explain: 'job /dʒɑːb/ 保持 /tʃ/ 的舌位与微撅双唇，但同步震动声带且不强送气。'
    },
    {
      qid: 'a602_2',
      type: 'audio_pick',
      prompt: '听目标词，辨认词尾浊破擦音 /dʒ/：',
      lexemeId: 'en_bridge',
      phoneme: '/dʒ/',
      options: ['bridge', 'brick', 'bring', 'breeze'],
      answer: 0,
      explain: 'bridge /brɪdʒ/ 词尾 dge 组合发浊破擦音 /dʒ/，声带轻震收尾。'
    },
    {
      qid: 'a602_3',
      type: 'audio_pick',
      prompt: '听目标词，辨认词中浊破擦音 /dʒ/：',
      lexemeId: 'en_budget',
      phoneme: '/dʒ/',
      options: ['bucket', 'bullet', 'budget', 'buffet'],
      answer: 2,
      explain: 'budget /ˈbʌdʒɪt/ 中间 dg 组合发浊破擦音 /dʒ/。'
    },
    {
      qid: 'a602_4',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_reject',
      phoneme: '/dʒ/',
      options: ['respect', 'reflect', 'regret', 'reject'],
      answer: 3,
      explain: 'reject /rɪˈdʒɛkt/ 重读音节以浊破擦音 /dʒ/ 开头。'
    },
    {
      qid: 'a602_5',
      type: 'audio_pick',
      prompt: '听目标词，辨认软 g 发浊破擦音 /dʒ/：',
      lexemeId: 'en_manager',
      phoneme: '/dʒ/',
      options: ['manager', 'messenger', 'passenger', 'manual'],
      answer: 0,
      explain: 'manager /ˈmænɪdʒɚ/ 中字母 g 在 e 前软化发浊破擦音 /dʒ/。'
    },
    {
      qid: 'a602_6',
      type: 'rule_choice',
      prompt: '浊破擦音 /dʒ/ 与清破擦音 /tʃ/ 相比，最核心的差别是什么？',
      lexemeId: 'en_job',
      phoneme: '/dʒ/',
      options: [
        '口型与先堵后擦的舌位相同，但 /dʒ/ 声带震动且气流更柔和',
        '/dʒ/ 发音时舌尖必须伸出上下门牙之间',
        '/dʒ/ 是纯鼻音，气流只从鼻腔出来',
        '/dʒ/ 只能出现在单词结尾，不能在词首'
      ],
      answer: 0,
      explain: '/tʃ/ 与 /dʒ/ 是同部位清浊破擦对，发 /dʒ/ 时轻摸喉咙能感受到明显震动。'
    },
    {
      qid: 'a602_7',
      type: 'mapping_match',
      prompt: '下面哪一组单词全部包含浊破擦音 /dʒ/？',
      lexemeId: 'en_package',
      phoneme: '/dʒ/',
      options: [
        'job, bridge, package, message',
        'chair, watch, cheap, teach',
        'vision, usual, decision, version',
        'gap, get, give, good'
      ],
      answer: 0,
      explain: 'j（job）、dge（bridge）、ge（package, message）均发浊破擦音 /dʒ/。'
    },
    {
      qid: 'a602_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/dʒɑːb/）：',
      lexemeId: 'en_job',
      phoneme: '/dʒ/',
      answerText: 'job',
      explain: 'job /dʒɑːb/：词首浊破擦 /dʒ/ 接美式开口 /ɑː/ 与词尾轻收 /b/。'
    }
  ],

  // EN-A6-03: 双唇鼻音 /m/ (qCount: 8)
  'EN-A6-03': [
    {
      qid: 'a603_1',
      type: 'audio_pick',
      prompt: '听目标词，选出以双唇鼻音 /m/ 开头的单词：',
      lexemeId: 'en_make',
      phoneme: '/m/',
      options: ['make', 'bake', 'lake', 'take'],
      answer: 0,
      explain: 'make /meɪk/ 词首双唇轻闭、气流从鼻腔柔和送出，声带震动。'
    },
    {
      qid: 'a603_2',
      type: 'audio_pick',
      prompt: '听目标词，辨认词尾双唇合拢鼻音 /m/：',
      lexemeId: 'en_time',
      phoneme: '/m/',
      options: ['tide', 'time', 'nine', 'line'],
      answer: 1,
      explain: 'time /taɪm/ 读完 /aɪ/ 后双唇一定要自然闭合，让鼻腔共鸣收尾。'
    },
    {
      qid: 'a603_3',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_man',
      phoneme: '/m/',
      options: ['pan', 'ban', 'man', 'van'],
      answer: 2,
      explain: 'man /mæn/ 词首双唇鼻音 /m/，词尾齿龈鼻音 /n/。'
    },
    {
      qid: 'a603_4',
      type: 'audio_pick',
      prompt: '听目标词，辨认词尾 /m/ 音：',
      lexemeId: 'en_home',
      phoneme: '/m/',
      options: ['hone', 'hole', 'hope', 'home'],
      answer: 3,
      explain: 'home /hoʊm/ 结尾必须闭紧双唇收住 /m/，不要张口漏成 /n/。'
    },
    {
      qid: 'a603_5',
      type: 'audio_pick',
      prompt: '听目标词，辨认词尾 /m/（注意与 /n/ 区分）：',
      lexemeId: 'en_warm',
      phoneme: '/m/',
      options: ['warm', 'warn', 'wall', 'ward'],
      answer: 0,
      explain: 'warm /wɔːrm/ 词尾先卷舌 /r/ 再立即合唇发双唇鼻音 /m/，区别于 warn /wɔːrn/。'
    },
    {
      qid: 'a603_6',
      type: 'rule_choice',
      prompt: '发词尾双唇鼻音 /m/（如 time, home, team）时，最容易忽略的动作是什么？',
      lexemeId: 'en_team',
      phoneme: '/m/',
      options: [
        '没有把上下双唇完全闭合，导致听起来像 /n/ 或丢了尾音',
        '没有把舌尖伸出牙齿',
        '没有把气流从嘴唇用力喷出',
        '没有停住声带震动'
      ],
      answer: 0,
      explain: '发词尾 /m/ 务必看见或感觉到双唇完整闭拢，带出短暂鼻腔嗡鸣。'
    },
    {
      qid: 'a603_7',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/ruːm/）：',
      lexemeId: 'en_room',
      phoneme: '/m/',
      answerText: 'room',
      explain: 'room /ruːm/：词尾双唇合拢发清晰鼻音 /m/。'
    },
    {
      qid: 'a603_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/neɪm/）：',
      lexemeId: 'en_name',
      phoneme: '/m/',
      answerText: 'name',
      explain: 'name /neɪm/：词首 /n/ 与词尾合唇 /m/ 清晰分开。'
    }
  ],

  // EN-A6-04: 齿龈鼻音 /n/ (qCount: 8)
  'EN-A6-04': [
    {
      qid: 'a604_1',
      type: 'audio_pick',
      prompt: '听目标词，选出以齿龈鼻音 /n/ 开头的单词：',
      lexemeId: 'en_now',
      phoneme: '/n/',
      options: ['now', 'bow', 'cow', 'how'],
      answer: 0,
      explain: 'now /naʊ/ 舌尖轻抵上齿龈、气流经鼻腔送出，嘴唇保持自然微张。'
    },
    {
      qid: 'a604_2',
      type: 'audio_pick',
      prompt: '听目标词，辨认词尾前鼻音 /n/：',
      lexemeId: 'en_sin',
      phoneme: '/n/',
      options: ['sing', 'sin', 'sit', 'sip'],
      answer: 1,
      explain: 'sin /sɪn/ 结尾舌尖抵上齿龈收住前鼻音 /n/，区别于后鼻音 sing /sɪŋ/。'
    },
    {
      qid: 'a604_3',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词（注意美音省 /j/）：',
      lexemeId: 'en_new',
      phoneme: '/n/',
      options: ['do', 'moo', 'new', 'too'],
      answer: 2,
      explain: '美音 new /nuː/ 由齿龈鼻音 /n/ 直接接长元音 /uː/。'
    },
    {
      qid: 'a604_4',
      type: 'audio_pick',
      prompt: '听目标词，辨认词尾 /n/ 音：',
      lexemeId: 'en_ten',
      phoneme: '/n/',
      options: ['tempt', 'tell', 'tent', 'ten'],
      answer: 3,
      explain: 'ten /tɛn/ 词尾舌尖抵住上齿龈完成清晰鼻音收尾。'
    },
    {
      qid: 'a604_5',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_clean',
      phoneme: '/n/',
      options: ['clean', 'cream', 'gleam', 'clear'],
      answer: 0,
      explain: 'clean /kliːn/ 词尾发齿龈鼻音 /n/，双唇不闭拢，区别于合唇的 cream /kriːm/。'
    },
    {
      qid: 'a604_6',
      type: 'rule_choice',
      prompt: '发齿龈鼻音 /n/ 时，舌尖和嘴唇的状态应该是什么样的？',
      lexemeId: 'en_sin',
      phoneme: '/n/',
      options: [
        '舌尖轻抵上齿龈堵住口腔通道，嘴唇微张不闭合，气流经鼻腔出声',
        '上下双唇紧紧闭拢，舌尖平放不动',
        '舌后部大幅抬起贴住软腭，舌尖悬空下沉',
        '舌尖伸到上下牙齿之间轻咬送气'
      ],
      answer: 0,
      explain: '对比三大鼻音部位：/m/ 靠双唇闭合，/n/ 靠舌尖抵上齿龈，/ŋ/ 靠舌后抵软腭。'
    },
    {
      qid: 'a604_7',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/naɪt/）：',
      lexemeId: 'en_night',
      phoneme: '/n/',
      answerText: 'night',
      explain: 'night /naɪt/：词首齿龈鼻音 /n/，igh 发 /aɪ/。'
    },
    {
      qid: 'a604_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/foʊn/）：',
      lexemeId: 'en_phone',
      phoneme: '/n/',
      answerText: 'phone',
      explain: 'phone /foʊn/：词尾舌尖抵齿龈发清晰 /n/，不闭双唇。'
    }
  ],

  // EN-A6-05: 后鼻音 /ŋ/ (qCount: 8)
  'EN-A6-05': [
    {
      qid: 'a605_1',
      type: 'audio_pick',
      prompt: '听目标词，选出以纯后鼻音 /ŋ/ 结尾的单词：',
      lexemeId: 'en_sing',
      phoneme: '/ŋ/',
      options: ['sing', 'sin', 'sit', 'sink'],
      answer: 0,
      explain: 'sing /sɪŋ/ 结尾舌后抬起发纯后鼻音 /ŋ/，末尾不要多带出爆破音 /ɡ/ 或 /k/。'
    },
    {
      qid: 'a605_2',
      type: 'audio_pick',
      prompt: '听目标词，辨认 nk 组合中的后鼻音 /ŋ/ + /k/：',
      lexemeId: 'en_think',
      phoneme: '/ŋ/',
      options: ['thin', 'think', 'thing', 'thick'],
      answer: 1,
      explain: 'think /θɪŋk/ 中字母 n 在 k 前自动同化为后鼻音 /ŋ/，连读成 /ŋk/。'
    },
    {
      qid: 'a605_3',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_long',
      phoneme: '/ŋ/',
      options: ['lawn', 'log', 'long', 'lock'],
      answer: 2,
      explain: 'long /lɔːŋ/ 词尾 ng 发单音素后鼻音 /ŋ/，收尾干净不带 /ɡ/。'
    },
    {
      qid: 'a605_4',
      type: 'audio_pick',
      prompt: '听目标词，选出含 /ŋk/ 的单词：',
      lexemeId: 'en_drink',
      phoneme: '/ŋ/',
      options: ['drip', 'drift', 'drill', 'drink'],
      answer: 3,
      explain: 'drink /drɪŋk/ 中 nk 发 /ŋk/，先抬舌后发后鼻音再接清爆破 /k/。'
    },
    {
      qid: 'a605_5',
      type: 'audio_pick',
      prompt: '听目标词，辨认词尾后鼻音 /ŋ/：',
      lexemeId: 'en_bring',
      phoneme: '/ŋ/',
      options: ['bring', 'brim', 'brick', 'bridge'],
      answer: 0,
      explain: 'bring /brɪŋ/ 以纯后鼻音 /ŋ/ 收尾，不要闭唇成 brim /brɪm/。'
    },
    {
      qid: 'a605_6',
      type: 'rule_choice',
      prompt: '发英语词尾 ng（如 sing, long, morning）时，哪条要领最重要？',
      lexemeId: 'en_morning',
      phoneme: '/ŋ/',
      options: [
        '舌后部抬起贴近软腭经鼻腔共鸣，收尾时不要额外弹出 /ɡ/ 音',
        '必须把词尾 g 清脆地读成 /ɡə/',
        '舌尖必须抵住上齿龈并闭紧双唇',
        '词尾 ng 全部读成清辅音 /k/'
      ],
      answer: 0,
      explain: '词尾 ng 只代表单个后鼻音 /ŋ/（如 morning /ˈmɔːrnɪŋ/），多加 /ɡ/ 是典型母语干扰。'
    },
    {
      qid: 'a605_7',
      type: 'mapping_match',
      prompt: '下面哪一组单词全部包含后鼻音 /ŋ/？',
      lexemeId: 'en_thank',
      phoneme: '/ŋ/',
      options: [
        'sin, ten, clean, phone',
        'sing, long, think, thank',
        'time, home, warm, room',
        'light, full, rule, call'
      ],
      answer: 1,
      explain: '词尾 ng（sing, long）与 nk 中的 n（think, thank）全部发后鼻音 /ŋ/。'
    },
    {
      qid: 'a605_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/θɪŋ/）：',
      lexemeId: 'en_thing',
      phoneme: '/ŋ/',
      answerText: 'thing',
      explain: 'thing /θɪŋ/：词首咬舌 /θ/，词尾纯后鼻音 /ŋ/。'
    }
  ],

  // EN-A6-06: 边音 /l/（清晰 l 与暗 l /ɫ/） (qCount: 9)
  'EN-A6-06': [
    {
      qid: 'a606_1',
      type: 'audio_pick',
      prompt: '听目标词，选出词首含清晰边音 /l/ 的单词：',
      lexemeId: 'en_light',
      phoneme: '/l/ vs /ɫ/',
      options: ['light', 'right', 'night', 'tight'],
      answer: 0,
      explain: 'light /laɪt/ 词首是清晰 /l/：舌尖明确抵住上齿龈后弹开，气流从舌两侧流出。'
    },
    {
      qid: 'a606_2',
      type: 'audio_pick',
      prompt: '听目标词，辨认词首清晰 /l/：',
      lexemeId: 'en_look',
      phoneme: '/l/ vs /ɫ/',
      options: ['rook', 'look', 'book', 'cook'],
      answer: 1,
      explain: 'look /lʊk/ 元音前的 /l/ 清亮干脆，舌尖抵齿龈不卷舌。'
    },
    {
      qid: 'a606_3',
      type: 'audio_pick',
      prompt: '听目标词，辨认词尾暗 /ɫ/：',
      lexemeId: 'en_full',
      phoneme: '/l/ vs /ɫ/',
      options: ['foot', 'food', 'full', 'fool'],
      answer: 2,
      explain: 'full /fʊl/ 词尾为暗 /ɫ/，舌尖抵住上齿龈的同时舌根微微后抬，带浑厚共鸣。'
    },
    {
      qid: 'a606_4',
      type: 'audio_pick',
      prompt: '听目标词，选出词尾含暗 /ɫ/ 的单词：',
      lexemeId: 'en_call',
      phoneme: '/l/ vs /ɫ/',
      options: ['corn', 'card', 'caught', 'call'],
      answer: 3,
      explain: 'call /kɔːl/ 词尾暗 /ɫ/ 不能吞掉成 caught /kɔːt/，舌尖要顶住齿龈稳稳收尾。'
    },
    {
      qid: 'a606_5',
      type: 'audio_pick',
      prompt: '听目标词，辨认词尾暗 /ɫ/：',
      lexemeId: 'en_small',
      phoneme: '/l/ vs /ɫ/',
      options: ['small', 'smart', 'smog', 'smell'],
      answer: 0,
      explain: 'small /smɔːl/ 在长元音 /ɔː/ 后滑向浑厚的词尾暗 /ɫ/。'
    },
    {
      qid: 'a606_6',
      type: 'rule_choice',
      prompt: '什么时候读“清晰 /l/”，什么时候读“暗 /ɫ/”？',
      lexemeId: 'en_full',
      phoneme: '/l/ vs /ɫ/',
      options: [
        '元音前（如 light, look）多为清晰 /l/；词尾或辅音前（如 full, cold）为舌根后抬的暗 /ɫ/',
        '只有双写 ll 才读暗 /ɫ/，单个 l 永远读清晰 /l/',
        '词尾的 l 在美式英语中完全不发音',
        '清晰 /l/ 读成 /r/，暗 /ɫ/ 读成 /n/'
      ],
      answer: 0,
      explain: '在美式英语中，词尾和辅音前的暗 /ɫ/ 非常浑厚，且切忌把它读成单纯的“欧”音丢掉顶舌动作。'
    },
    {
      qid: 'a606_7',
      type: 'mapping_match',
      prompt: '下面哪一组单词的 l 全部属于“词尾或辅音前的暗 /ɫ/”？',
      lexemeId: 'en_cold',
      phoneme: '/l/ vs /ɫ/',
      options: [
        'light, look, like',
        'full, call, cold, rule',
        'long, lunch, list',
        'love, live, loud'
      ],
      answer: 1,
      explain: 'full、call、cold、rule 中的 l 都位于元音之后，发浑厚的暗 /ɫ/。'
    },
    {
      qid: 'a606_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/ruːl/）：',
      lexemeId: 'en_rule',
      phoneme: '/l/ vs /ɫ/',
      answerText: 'rule',
      explain: 'rule /ruːl/：词首卷舌 /r/，词尾暗 /ɫ/ 舌尖抵上齿龈收住。'
    },
    {
      qid: 'a606_9',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/tɛl/）：',
      lexemeId: 'en_tell',
      phoneme: '/l/ vs /ɫ/',
      answerText: 'tell',
      explain: 'tell /tɛl/：短元音 /ɛ/ 后紧接顶舌暗 /ɫ/。'
    }
  ],

  // EN-A6-07: 美式卷舌音 /r/（词首与词尾） (qCount: 9)
  'EN-A6-07': [
    {
      qid: 'a607_1',
      type: 'audio_pick',
      prompt: '听目标词，选出以美式卷舌音 /r/ 开头的单词：',
      lexemeId: 'en_right',
      phoneme: '/r/',
      options: ['light', 'right', 'night', 'white'],
      answer: 1,
      explain: 'right /raɪt/ 词首双唇微圆、舌尖悬空略卷但不碰上齿龈，区别于顶舌的 light /laɪt/。'
    },
    {
      qid: 'a607_2',
      type: 'audio_pick',
      prompt: '听目标词，辨认美式词尾轻卷舌 /ɚ/（rhotic r）：',
      lexemeId: 'en_teacher',
      phoneme: '/r/',
      options: ['teacher', 'teaches', 'teaching', 'tease'],
      answer: 0,
      explain: '美音 teacher /ˈtiːtʃɚ/ 词尾清晰带出轻卷舌 /ɚ/，不像英音省去 r。'
    },
    {
      qid: 'a607_3',
      type: 'audio_pick',
      prompt: '听目标词，辨认美式词尾卷舌 /r/：',
      lexemeId: 'en_car',
      phoneme: '/r/',
      options: ['call', 'cot', 'car', 'cop'],
      answer: 2,
      explain: '美音 car /kɑːr/ 在 /ɑː/ 末尾必须清晰卷舌收尾。'
    },
    {
      qid: 'a607_4',
      type: 'audio_pick',
      prompt: '听目标词，辨认辅音前的美式卷舌 /r/：',
      lexemeId: 'en_park',
      phoneme: '/r/',
      options: ['pack', 'palm', 'part', 'park'],
      answer: 3,
      explain: '美音 park /pɑːrk/ 中的 r 清晰发卷舌音，紧接清爆破 /k/。'
    },
    {
      qid: 'a607_5',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_road',
      phoneme: '/r/',
      options: ['load', 'code', 'mode', 'road'],
      answer: 3,
      explain: 'road /roʊd/ 词首双唇微收圆发 /r/，区别于顶舌的 load /loʊd/。'
    },
    {
      qid: 'a607_6',
      type: 'rule_choice',
      prompt: '关于美式 /r/ 的发音部位及与英音的核心差异，哪项正确？',
      lexemeId: 'en_car',
      phoneme: '/r/',
      options: [
        '舌尖悬空微卷或舌身后缩（绝不碰上齿龈），且美音在词尾和辅音前（car, park）都要清晰卷舌',
        '舌尖用力抵住上齿龈弹出颤音，词尾 r 一律不发音',
        '上齿轻咬下唇震动声带发 /r/',
        '只有词首的 r 才发音，词尾 -er 永远不卷舌'
      ],
      answer: 0,
      explain: '美式英语是卷舌音系（Rhotic），只要拼写有 r（无论词首、词中或词尾）均发卷舌音，且舌尖绝不碰口腔顶部。'
    },
    {
      qid: 'a607_7',
      type: 'mapping_match',
      prompt: '下面哪一组单词在美式英语中都必须清晰读出词尾或辅音前的 /r/？',
      lexemeId: 'en_hard',
      phoneme: '/r/',
      options: [
        'car, park, door, hard',
        'cap, bad, hot, sit',
        'full, small, call, tell',
        'sing, long, thing, bring'
      ],
      answer: 0,
      explain: 'car /kɑːr/、park /pɑːrk/、door /dɔːr/、hard /hɑːrd/ 在美音中全部清晰卷舌。'
    },
    {
      qid: 'a607_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/riːd/）：',
      lexemeId: 'en_read',
      phoneme: '/r/',
      answerText: 'read',
      explain: 'read /riːd/：词首微圆唇卷舌 /r/ 接紧绷长元音 /iː/。'
    },
    {
      qid: 'a607_9',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/dɔːr/）：',
      lexemeId: 'en_door',
      phoneme: '/r/',
      answerText: 'door',
      explain: 'door /dɔːr/：美音末尾清晰卷舌 /r/。'
    }
  ],

  // EN-A6-08: 半元音 /j/ (qCount: 8)
  'EN-A6-08': [
    {
      qid: 'a608_1',
      type: 'audio_pick',
      prompt: '听目标词，选出包含半元音 /j/（/juː/）的单词：',
      lexemeId: 'en_cute',
      phoneme: '/j/',
      options: ['cute', 'cool', 'coat', 'cut'],
      answer: 0,
      explain: 'cute /kjuːt/ 在 /k/ 与 /uː/ 之间保留了清晰的半元音滑音 /j/。'
    },
    {
      qid: 'a608_2',
      type: 'audio_pick',
      prompt: '听目标词，选出以半元音 /j/ 开头的单词：',
      lexemeId: 'en_yes',
      phoneme: '/j/',
      options: ['less', 'yes', 'guess', 'chess'],
      answer: 1,
      explain: 'yes /jɛs/ 舌前部迅速抬向硬腭发轻快滑音 /j/，再滑入短元音 /ɛ/。'
    },
    {
      qid: 'a608_3',
      type: 'audio_pick',
      prompt: '听目标词，辨认词首半元音 /j/（注意与 ear 区分）：',
      lexemeId: 'en_year',
      phoneme: '/j/',
      options: ['ear', 'gear', 'year', 'near'],
      answer: 2,
      explain: 'year /jɪr/ 开头舌前抬起有明显 /j/ 滑音，不同于元音直接起音的 ear /ɪr/。'
    },
    {
      qid: 'a608_4',
      type: 'audio_pick',
      prompt: '听目标词，辨认重读音节中的 /j/：',
      lexemeId: 'en_future',
      phoneme: '/j/',
      options: ['feature', 'nature', 'picture', 'future'],
      answer: 3,
      explain: 'future /ˈfjuːtʃɚ/ 首音节含清晰的 /juː/，后接美式卷舌词尾 /tʃɚ/。'
    },
    {
      qid: 'a608_5',
      type: 'audio_pick',
      prompt: '听目标词，辨认词首 /j/ 音：',
      lexemeId: 'en_use_v',
      phoneme: '/j/',
      options: ['use', 'ooze', 'shoes', 'choose'],
      answer: 0,
      explain: '动词 use /juːz/ 以半元音 /j/ 起音，区别于纯 /uː/ 起音的 ooze /uːz/。'
    },
    {
      qid: 'a608_6',
      type: 'rule_choice',
      prompt: '关于半元音 /j/ 在美式英语中的保留与省略（yod-dropping），哪项正确？',
      lexemeId: 'en_tune',
      phoneme: '/j/',
      options: [
        '在 p/b/f/k/m/v 后保留 /j/（如 cute, future），在 t/d/n 后美音常省去 /j/（如 tune, duty, new）',
        '美式英语在所有单词里都把 /j/ 读成 /dʒ/',
        '美式英语在所有单词里都彻底删除 /j/',
        '词首字母 y 在美音中不发音'
      ],
      answer: 0,
      explain: '牢记美音规律：cute /kjuːt/、future /ˈfjuːtʃɚ/ 保留 /j/，而 tune /tuːn/、new /nuː/、duty /ˈduːɾi/ 省略 /j/。'
    },
    {
      qid: 'a608_7',
      type: 'mapping_match',
      prompt: '下面哪一组单词在美式英语中都包含半元音 /j/？',
      lexemeId: 'en_usual',
      phoneme: '/j/',
      options: [
        'new, tune, rule',
        'yes, cute, future, usual',
        'job, bridge, budget',
        'water, work, warm'
      ],
      answer: 1,
      explain: 'yes /jɛs/、cute /kjuːt/、future /ˈfjuːtʃɚ/、usual /ˈjuːʒuəl/ 均包含半元音 /j/。'
    },
    {
      qid: 'a608_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/jɛs/）：',
      lexemeId: 'en_yes',
      phoneme: '/j/',
      answerText: 'yes',
      explain: 'yes /jɛs/：词首轻快半元音 /j/ 接短元音 /ɛ/。'
    }
  ],

  // EN-A6-09: 半元音 /w/ (qCount: 8)
  'EN-A6-09': [
    {
      qid: 'a609_1',
      type: 'audio_pick',
      prompt: '听目标词，选出以圆唇半元音 /w/ 开头的单词：',
      lexemeId: 'en_water',
      phoneme: '/w/',
      options: ['water', 'voter', 'border', 'quarter'],
      answer: 0,
      explain: 'water /ˈwɔːɾɚ/ 开头双唇先收成小圆向前突出再滑开，上齿不碰下唇。'
    },
    {
      qid: 'a609_2',
      type: 'audio_pick',
      prompt: '听目标词，辨认 /w/ 音：',
      lexemeId: 'en_work',
      phoneme: '/w/',
      options: ['verb', 'work', 'word', 'worth'],
      answer: 1,
      explain: 'work /wɝk/ 由圆唇半元音 /w/ 迅速滑向重读卷舌元音 /ɝ/。'
    },
    {
      qid: 'a609_3',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_wait',
      phoneme: '/w/',
      options: ['fate', 'late', 'wait', 'rate'],
      answer: 2,
      explain: 'wait /weɪt/ 词首圆唇突出发 /w/，随后滑出清晰双元音 /eɪ/。'
    },
    {
      qid: 'a609_4',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_warm',
      phoneme: '/w/',
      options: ['form', 'norm', 'storm', 'warm'],
      answer: 3,
      explain: 'warm /wɔːrm/ 开头圆唇 /w/，注意词尾卷舌 /r/ 与合唇 /m/。'
    },
    {
      qid: 'a609_5',
      type: 'audio_pick',
      prompt: '听目标词，辨认 /w/ 音：',
      lexemeId: 'en_week',
      phoneme: '/w/',
      options: ['week', 'peak', 'beak', 'seek'],
      answer: 0,
      explain: 'week /wiːk/ 双唇先收紧小圆发 /w/，再迅速向两侧拉开成微笑长音 /iː/。'
    },
    {
      qid: 'a609_6',
      type: 'rule_choice',
      prompt: '发半元音 /w/ 时，如何彻底把它和浊摩擦音 /v/ 区分开？',
      lexemeId: 'en_work',
      phoneme: '/w/',
      options: [
        '/w/ 双唇收紧成小圆向前突出、牙齿绝不碰嘴唇；/v/ 则必须上齿轻触下唇摩擦',
        '/w/ 发音时上齿要重重咬住下唇',
        '/w/ 是清音不震动声带，/v/ 才震动声带',
        '两者在美式英语口语中可以互换'
      ],
      answer: 0,
      explain: '记住“圆唇嘟嘴 /w/，上齿碰唇 /v/”，就能彻底摆脱 west/vest 混读。'
    },
    {
      qid: 'a609_7',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/wɝd/）：',
      lexemeId: 'en_word',
      phoneme: '/w/',
      answerText: 'word',
      explain: 'word /wɝd/：词首圆唇 /w/ 接美式重读卷舌 /ɝ/。'
    },
    {
      qid: 'a609_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/wɔːk/）：',
      lexemeId: 'en_walk',
      phoneme: '/w/',
      answerText: 'walk',
      explain: 'walk /wɔːk/：词首圆唇 /w/，注意词中字母 l 不发音。'
    }
  ],

  // EN-A6-10: 易混对比：/l/ vs /r/ & /n/ vs /ŋ/ (qCount: 10)
  'EN-A6-10': [
    {
      qid: 'a610_1',
      type: 'minimal_pair',
      prompt: '听音区分边音 /l/ 与卷舌音 /r/（light vs right）：',
      lexemeId: 'en_light',
      pairId: 'en_right',
      phoneme: '/l/-/r/',
      options: ['light', 'right'],
      answer: 0,
      explain: 'light /laɪt/ 舌尖明确抵住上齿龈；right /raɪt/ 舌尖悬空微卷且双唇略圆。'
    },
    {
      qid: 'a610_2',
      type: 'minimal_pair',
      prompt: '听音区分边音 /l/ 与卷舌音 /r/（light vs right）：',
      lexemeId: 'en_right',
      pairId: 'en_light',
      phoneme: '/l/-/r/',
      options: ['light', 'right'],
      answer: 1,
      explain: 'right /raɪt/ 词首为美式卷舌 /r/，舌尖全程不触碰上齿龈。'
    },
    {
      qid: 'a610_3',
      type: 'minimal_pair',
      prompt: '听音区分前鼻音 /n/ 与后鼻音 /ŋ/（sin vs sing）：',
      lexemeId: 'en_sin',
      pairId: 'en_sing',
      phoneme: '/n/-/ŋ/',
      options: ['sin', 'sing'],
      answer: 0,
      explain: 'sin /sɪn/ 结尾舌尖抵上齿龈收前鼻音 /n/；sing /sɪŋ/ 结尾舌后抵软腭收后鼻音 /ŋ/。'
    },
    {
      qid: 'a610_4',
      type: 'minimal_pair',
      prompt: '听音区分前鼻音 /n/ 与后鼻音 /ŋ/（sin vs sing）：',
      lexemeId: 'en_sing',
      pairId: 'en_sin',
      phoneme: '/n/-/ŋ/',
      options: ['sin', 'sing'],
      answer: 1,
      explain: 'sing /sɪŋ/ 以浑厚后鼻音 /ŋ/ 收尾，不带多余 /ɡ/。'
    },
    {
      qid: 'a610_5',
      type: 'minimal_pair',
      prompt: '听音区分 /l/ 与 /r/（long vs wrong）：',
      lexemeId: 'en_long',
      phoneme: '/l/-/r/',
      options: ['long', 'wrong'],
      answer: 0,
      explain: 'long /lɔːŋ/ 舌尖抵齿龈开头；wrong /rɔːŋ/（w 静音）以卷舌 /r/ 开头，两词仅差首音素。'
    },
    {
      qid: 'a610_6',
      type: 'minimal_pair',
      prompt: '听音区分 /l/ 与 /r/（load vs road）：',
      lexemeId: 'en_road',
      phoneme: '/l/-/r/',
      options: ['load', 'road'],
      answer: 1,
      explain: 'road /roʊd/ 词首卷舌 /r/ 带微圆唇；load /loʊd/ 词首清晰顶舌 /l/。'
    },
    {
      qid: 'a610_7',
      type: 'minimal_pair',
      prompt: '听音区分 /l/ 与 /r/（lice vs rice）：',
      lexemeId: 'en_rice',
      phoneme: '/l/-/r/',
      options: ['lice', 'rice'],
      answer: 1,
      explain: 'rice /raɪs/ 以悬空卷舌 /r/ 起音；lice /laɪs/ 以顶舌 /l/ 起音。'
    },
    {
      qid: 'a610_8',
      type: 'minimal_pair',
      prompt: '听音区分 /n/ 与 /ŋ/（thin vs thing）：',
      lexemeId: 'en_thing',
      phoneme: '/n/-/ŋ/',
      options: ['thin', 'thing'],
      answer: 1,
      explain: 'thing /θɪŋ/ 词尾后鼻音 /ŋ/ 共鸣靠后；thin /θɪn/ 词尾舌尖抵上齿龈发 /n/。'
    },
    {
      qid: 'a610_9',
      type: 'minimal_pair',
      prompt: '听音区分 /n/ 与 /ŋ/（run vs rung）：',
      lexemeId: 'en_run',
      phoneme: '/n/-/ŋ/',
      options: ['run', 'rung'],
      answer: 0,
      explain: 'run /rʌn/ 舌尖抵上齿龈收住 /n/；rung /rʌŋ/ 抬舌后收住 /ŋ/。'
    },
    {
      qid: 'a610_10',
      type: 'rule_choice',
      prompt: '下面哪组口型对比能帮你一次攻克 /l/-/r/ 和 /n/-/ŋ/？',
      lexemeId: 'en_sing',
      phoneme: '/l/-/r/ /n/-/ŋ/',
      options: [
        '/l/ 舌尖碰齿龈 vs /r/ 舌尖悬空微卷；/n/ 舌尖抵齿龈 vs /ŋ/ 舌后抬起贴软腭',
        '/l/ 和 /r/ 舌尖都要用力抵住上齿龈',
        '/n/ 需要闭紧双唇，/ŋ/ 末尾要重读一个 /ɡ/',
        '这两组音在美式快语速中都不需要区分'
      ],
      answer: 0,
      explain: '记住“碰不碰齿龈（/l/ vs /r/）”和“前舌尖还是后舌根（/n/ vs /ŋ/）”两大开关。'
    }
  ],

  // EN-A6-11: 美式音标阶段总毕业考（覆盖全部 6 单元核心音素，qCount: 12）
  'EN-A6-11': [
    {
      qid: 'a611_1',
      type: 'minimal_pair',
      prompt: '【短元音验收】听音区分大口 /æ/ 与前短音 /ɛ/（bad vs bed）：',
      lexemeId: 'en_bad',
      pairId: 'en_bed',
      phoneme: '/æ/-/ɛ/',
      options: ['bad', 'bed'],
      answer: 0,
      explain: 'Unit 1 短元音回顾：bad /bæd/ 下巴压低嘴角拉宽；bed /bɛd/ 下巴微降约一指宽。'
    },
    {
      qid: 'a611_2',
      type: 'minimal_pair',
      prompt: '【长短元音验收】听音区分紧绷长音 /iː/ 与松弛短音 /ɪ/（sheep vs ship）：',
      lexemeId: 'en_sheep',
      pairId: 'en_ship',
      phoneme: '/iː/-/ɪ/',
      options: ['sheep', 'ship'],
      answer: 0,
      explain: 'Unit 2 长短元音回顾：sheep /ʃiːp/ 嘴角紧绷拉长；ship /ʃɪp/ 松弛短促，同时巩固 /ʃ/ 与 /p/。'
    },
    {
      qid: 'a611_3',
      type: 'minimal_pair',
      prompt: '【卷舌元音验收】听音区分美式重读卷舌 /ɝ/ 与央短音 /ʌ/（bird vs bud）：',
      lexemeId: 'en_bird',
      pairId: 'en_bud',
      phoneme: '/ɝ/-/ʌ/',
      options: ['bird', 'bud'],
      answer: 0,
      explain: 'Unit 2 卷舌元音回顾：美音 bird /bɝd/ 全程带清晰卷舌色彩，区别于短促放松的 bud /bʌd/。'
    },
    {
      qid: 'a611_4',
      type: 'minimal_pair',
      prompt: '【美式双元音验收】听音区分 /aʊ/ 与美式圆唇 /oʊ/（now vs no）：',
      lexemeId: 'en_now',
      pairId: 'en_no',
      phoneme: '/aʊ/-/oʊ/',
      options: ['now', 'no'],
      answer: 0,
      explain: 'Unit 3 双元音回顾：now /naʊ/ 大口起滑再收圆；no /noʊ/ 从圆唇起滑（同时检验词首 /n/）。'
    },
    {
      qid: 'a611_5',
      type: 'audio_pick',
      prompt: '【半元音 /w/ 与美式闪音 /ɾ/ 验收】听目标词，选出你听到的单词：',
      lexemeId: 'en_water',
      phoneme: '/w ɔː ɾ ɚ/',
      options: ['water', 'waiter', 'worker', 'quarter'],
      answer: 0,
      flapHint: true,
      explain: 'Unit 4 & 6 综合：water /ˈwɔːɾɚ/ 同时串联圆唇 /w/、后长音 /ɔː/、美式闪音 /ɾ/ 与词尾轻卷舌 /ɚ/。'
    },
    {
      qid: 'a611_6',
      type: 'minimal_pair',
      prompt: '【爆破音清浊验收】听音区分清爆破 /k/ 与浊爆破 /ɡ/（cap vs gap）：',
      lexemeId: 'en_cap',
      pairId: 'en_gap',
      phoneme: '/k/-/ɡ/',
      options: ['cap', 'gap'],
      answer: 0,
      explain: 'Unit 4 爆破音回顾：cap /kæp/ 词首软腭强送气清爆破；gap /ɡæp/ 声带震动浊爆破。'
    },
    {
      qid: 'a611_7',
      type: 'minimal_pair',
      prompt: '【咬舌摩擦音验收】听音区分清 /θ/ 与浊 /ð/（bath vs bathe）：',
      lexemeId: 'en_bathe',
      pairId: 'en_bath',
      phoneme: '/θ/-/ð/',
      options: ['bath', 'bathe'],
      answer: 1,
      explain: 'Unit 5 摩擦音回顾：bathe /beɪð/ 含双元音 /eɪ/ 与词尾浊咬舌 /ð/；美音 bath /bæθ/ 含 /æ/ 与清咬舌 /θ/。'
    },
    {
      qid: 'a611_8',
      type: 'audio_pick',
      prompt: '【浊摩擦音 /v/、/ʒ/ 与弱读 /ə/ 验收】听目标词，选出你听到的单词：',
      lexemeId: 'en_vision',
      phoneme: '/v ʒ ə/',
      options: ['mission', 'vision', 'session', 'version'],
      answer: 1,
      explain: 'Unit 1 & 5 综合：vision /ˈvɪʒən/ 涵盖唇齿浊摩擦 /v/、短元音 /ɪ/、浊卷舌摩擦 /ʒ/ 与非重读弱音 /ə/。'
    },
    {
      qid: 'a611_9',
      type: 'audio_pick',
      prompt: '【清摩擦 /f/、半元音 /j/、长音 /uː/ 与破擦 /tʃ/ 验收】听目标词：',
      lexemeId: 'en_future',
      phoneme: '/f j uː tʃ ɚ/',
      options: ['feature', 'nature', 'future', 'picture'],
      answer: 2,
      explain: 'Unit 2, 5 & 6 综合：future /ˈfjuːtʃɚ/ 一次串联 /f/、保留的半元音 /j/、长音 /uː/、清破擦 /tʃ/ 与美式词尾 /ɚ/。'
    },
    {
      qid: 'a611_10',
      type: 'minimal_pair',
      prompt: '【边音 /l/ 与卷舌 /r/ 验收】听音区分 light 与 right：',
      lexemeId: 'en_right',
      pairId: 'en_light',
      phoneme: '/l/-/r/',
      options: ['light', 'right'],
      answer: 1,
      explain: 'Unit 6 边音与卷舌回顾：right /raɪt/ 舌尖悬空微卷，区别于顶舌的 light /laɪt/，同时巩固 /aɪ/ 与词尾 /t/。'
    },
    {
      qid: 'a611_11',
      type: 'mapping_match',
      prompt: '【全音素总检】下面哪一组“单词 — 核心美式音素”全部对应正确？',
      lexemeId: 'en_job',
      phoneme: '/dʒ ɑː ʊ ɫ ɔɪ s z h m/',
      options: [
        'job /dʒ,ɑː/ · full /ʊ,ɫ/ · voice /ɔɪ,s/ · news /z/ · hot /h/ · time /m/',
        'job /ʒ,ʌ/ · full /uː,r/ · voice /aɪ,z/ · news /s/ · hot /θ/ · time /n/',
        'job /tʃ,ɔː/ · full /ɪ,l/ · voice /oʊ,ʃ/ · news /ʃ/ · hot /f/ · time /ŋ/',
        'job /ɡ,æ/ · full /ɛ,ɫ/ · voice /eɪ,s/ · news /ð/ · hot /w/ · time /b/'
      ],
      answer: 0,
      explain: '全部对应准确：job /dʒɑːb/、full /fʊl/（暗 /ɫ/）、voice /vɔɪs/、美音 news /nuːz/、hot /hɑːt/、time /taɪm/。'
    },
    {
      qid: 'a611_12',
      type: 'dictation',
      prompt: '【综合听写】听音拼写该单词，检验咬舌 /θ/ 与后鼻音 /ŋ/（音标提示：/θɪŋk/）：',
      lexemeId: 'en_think',
      phoneme: '/θ ɪ ŋ k/',
      answerText: 'think',
      explain: 'think /θɪŋk/：清咬舌 /θ/ + 短元音 /ɪ/ + 后鼻音 /ŋ/ + 清爆破 /k/。恭喜完成美式音标全部 58 关验收！'
    }
  ]
};