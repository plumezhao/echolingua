// ============================================================
// LEVELS: EN-A5 摩擦音（13 关，共 114 题）
// 规范：General American；统一 /ɛ/、保留长音 ː；听辨仅用完整单词；
//       答题中不显示中文释义；所有 lexemeId 均已存在于词库
// ============================================================

export const LEVEL_QUESTIONS = {
  // EN-A5-01: 清摩擦音 /f/ (qCount: 8)
  'EN-A5-01': [
    {
      qid: 'a501_1',
      type: 'audio_pick',
      prompt: '听目标词，选出以清摩擦音 /f/ 开头的单词：',
      lexemeId: 'en_fan',
      phoneme: '/f/',
      options: ['fan', 'van', 'pan', 'ban'],
      answer: 0,
      explain: 'fan /fæn/ 由上齿轻触下唇送气摩擦发出，声带不震动。'
    },
    {
      qid: 'a501_2',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_fast',
      phoneme: '/f/',
      options: ['vast', 'fast', 'past', 'last'],
      answer: 1,
      explain: 'fast /fæst/ 词首清摩擦 /f/ 气流清晰，区别于浊摩擦 vast /væst/。'
    },
    {
      qid: 'a501_3',
      type: 'audio_pick',
      prompt: '听目标词，辨认 /f/ 音：',
      lexemeId: 'en_food',
      phoneme: '/f/',
      options: ['good', 'wood', 'food', 'mood'],
      answer: 2,
      explain: 'food /fuːd/ 开头为唇齿清摩擦音 /f/，后接紧圆唇长音 /uː/。'
    },
    {
      qid: 'a501_4',
      type: 'audio_pick',
      prompt: '听目标词，辨认词尾清摩擦音 /f/：',
      lexemeId: 'en_safe',
      phoneme: '/f/',
      options: ['save', 'same', 'sale', 'safe'],
      answer: 3,
      explain: 'safe /seɪf/ 词尾清摩擦 /f/ 不震声带，前元音 /eɪ/ 略短于 save /seɪv/。'
    },
    {
      qid: 'a501_5',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词（注意 ph 组合）：',
      lexemeId: 'en_phone',
      phoneme: '/f/',
      options: ['phone', 'bone', 'tone', 'zone'],
      answer: 0,
      explain: 'phone /foʊn/ 中字母组合 ph 发清摩擦音 /f/。'
    },
    {
      qid: 'a501_6',
      type: 'rule_choice',
      prompt: '发清摩擦音 /f/ 时，最准确的口型与气流动作是什么？',
      lexemeId: 'en_fan',
      phoneme: '/f/',
      options: [
        '上齿轻触下唇内侧，气流从唇齿间持续摩擦送出，声带不震动',
        '上下双唇紧闭后瞬间弹开爆破',
        '舌尖伸到上下门牙之间送气',
        '双唇收圆向前突出并震动声带'
      ],
      answer: 0,
      explain: '/f/ 是唇齿清摩擦音，切忌用双唇碰出类似 /p/ 的爆破感。'
    },
    {
      qid: 'a501_7',
      type: 'mapping_match',
      prompt: '下面哪一组单词全部包含清摩擦音 /f/（含不同拼写形式）？',
      lexemeId: 'en_enough',
      phoneme: '/f/',
      options: [
        'fan, phone, enough',
        'van, vest, save',
        'think, bath, cloth',
        'hot, home, hand'
      ],
      answer: 0,
      explain: 'f（fan）、ph（phone）、gh（enough /ɪˈnʌf/）在英语中都可发清摩擦音 /f/。'
    },
    {
      qid: 'a501_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/fɪʃ/）：',
      lexemeId: 'en_fish',
      phoneme: '/f/',
      answerText: 'fish',
      explain: 'fish /fɪʃ/：词首唇齿清摩擦 /f/，词尾 sh 发 /ʃ/。'
    }
  ],

  // EN-A5-02: 浊摩擦音 /v/ (qCount: 8)
  'EN-A5-02': [
    {
      qid: 'a502_1',
      type: 'audio_pick',
      prompt: '听目标词，选出以浊摩擦音 /v/ 开头的单词：',
      lexemeId: 'en_van',
      phoneme: '/v/',
      options: ['fan', 'van', 'ban', 'wan'],
      answer: 1,
      explain: 'van /væn/ 上齿轻咬下唇并同步震动声带，不要读成 fan /fæn/ 或 ban /bæn/。'
    },
    {
      qid: 'a502_2',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_vest',
      phoneme: '/v/',
      options: ['vest', 'best', 'west', 'fest'],
      answer: 0,
      explain: 'vest /vɛst/ 词首有清晰唇齿震动摩擦，区别于双唇爆破 best /bɛst/ 与圆唇 west /wɛst/。'
    },
    {
      qid: 'a502_3',
      type: 'audio_pick',
      prompt: '听目标词，辨认 /v/ 音：',
      lexemeId: 'en_voice',
      phoneme: '/v/',
      options: ['choice', 'noise', 'voice', 'boys'],
      answer: 2,
      explain: 'voice /vɔɪs/ 以唇齿浊摩擦音 /v/ 开头，接双元音 /ɔɪ/。'
    },
    {
      qid: 'a502_4',
      type: 'audio_pick',
      prompt: '听目标词，辨认词尾浊摩擦音 /v/：',
      lexemeId: 'en_save',
      phoneme: '/v/',
      options: ['safe', 'same', 'sale', 'save'],
      answer: 3,
      explain: 'save /seɪv/ 词尾 /v/ 需轻咬下唇震声带，并使前面 /eɪ/ 比 safe 更饱满。'
    },
    {
      qid: 'a502_5',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_visit',
      phoneme: '/v/',
      options: ['visit', 'busy', 'fizzy', 'easy'],
      answer: 0,
      explain: 'visit /ˈvɪzɪt/ 词首 /v/ 与词中 /z/ 均为浊摩擦音。'
    },
    {
      qid: 'a502_6',
      type: 'rule_choice',
      prompt: '发浊摩擦音 /v/ 时，怎样避免把它误读成 /w/ 或 /b/？',
      lexemeId: 'en_vest',
      phoneme: '/v/',
      options: [
        '双唇收成小圆向前突出，不碰牙齿',
        '上齿必须轻触下唇内侧并震动声带，不能只靠双唇合拢或收圆',
        '完全停止声带震动，用力吹气',
        '舌尖顶住上齿龈快速弹开'
      ],
      answer: 1,
      explain: '/v/ 是唇齿摩擦音（上齿触下唇），而 /w/ 是双唇圆唇半元音，/b/ 是双唇爆破音。'
    },
    {
      qid: 'a502_7',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/væn/）：',
      lexemeId: 'en_van',
      phoneme: '/v/',
      answerText: 'van',
      explain: 'van /væn/：词首浊摩擦音 /v/ 接梅花音 /æ/。'
    },
    {
      qid: 'a502_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/liːv/）：',
      lexemeId: 'en_leave',
      phoneme: '/v/',
      answerText: 'leave',
      explain: 'leave /liːv/：词尾 ve 发浊摩擦音 /v/，声带轻震收尾。'
    }
  ],

  // EN-A5-03: 清咬舌音 /θ/ (qCount: 8)
  'EN-A5-03': [
    {
      qid: 'a503_1',
      type: 'audio_pick',
      prompt: '听目标词，选出以清咬舌音 /θ/ 开头的单词：',
      lexemeId: 'en_think',
      phoneme: '/θ/',
      options: ['think', 'sink', 'pink', 'link'],
      answer: 0,
      explain: 'think /θɪŋk/ 舌尖轻伸上下齿间送气，不要退回齿龈读成 sink /sɪŋk/。'
    },
    {
      qid: 'a503_2',
      type: 'audio_pick',
      prompt: '听目标词，辨认词尾清咬舌音 /θ/：',
      lexemeId: 'en_bath',
      phoneme: '/θ/',
      options: ['bat', 'bath', 'bass', 'back'],
      answer: 1,
      explain: '美音 bath /bæθ/ 元音发前梅花音 /æ/，词尾发清咬舌音 /θ/。'
    },
    {
      qid: 'a503_3',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_breath',
      phoneme: '/θ/',
      options: ['bread', 'press', 'breath', 'brass'],
      answer: 2,
      explain: 'breath /brɛθ/ 是短元音 /ɛ/ 加词尾清咬舌音 /θ/。'
    },
    {
      qid: 'a503_4',
      type: 'audio_pick',
      prompt: '听目标词，辨认词首清咬舌音 /θ/：',
      lexemeId: 'en_thank',
      phoneme: '/θ/',
      options: ['sank', 'tank', 'bank', 'thank'],
      answer: 3,
      explain: 'thank /θæŋk/ 词首轻咬舌送气，不要读成平舌 sank /sæŋk/。'
    },
    {
      qid: 'a503_5',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_month',
      phoneme: '/θ/',
      options: ['month', 'much', 'must', 'munch'],
      answer: 0,
      explain: 'month /mʌnθ/ 词尾由鼻音 /n/ 平滑过渡到清咬舌音 /θ/。'
    },
    {
      qid: 'a503_6',
      type: 'rule_choice',
      prompt: '发清咬舌音 /θ/ 时，舌尖和声带应如何配合？',
      lexemeId: 'en_think',
      phoneme: '/θ/',
      options: [
        '舌尖用力缩回抵住软腭，声带震动',
        '舌尖轻伸至上下门牙之间，气流从齿舌缝隙持续送出，声带不震动',
        '上齿轻咬下唇内侧送气',
        '双唇微撅卷起舌尖送气'
      ],
      answer: 1,
      explain: '发 /θ/ 只需极轻地把舌尖露在齿间，切忌咬死阻断气流。'
    },
    {
      qid: 'a503_7',
      type: 'mapping_match',
      prompt: '下面哪一组单词全部包含清咬舌音 /θ/？',
      lexemeId: 'en_health',
      phoneme: '/θ/',
      options: [
        'think, bath, health',
        'bathe, breathe, weather',
        'sink, see, sit',
        'fan, safe, phone'
      ],
      answer: 0,
      explain: 'think /θɪŋk/、bath /bæθ/、health /hɛlθ/ 中的 th 都发清音 /θ/。'
    },
    {
      qid: 'a503_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/θɪŋ/）：',
      lexemeId: 'en_thing',
      phoneme: '/θ/',
      answerText: 'thing',
      explain: 'thing /θɪŋ/：词首 th 发清咬舌 /θ/，词尾 ng 发后鼻音 /ŋ/。'
    }
  ],

  // EN-A5-04: 浊咬舌音 /ð/ (qCount: 8)
  'EN-A5-04': [
    {
      qid: 'a504_1',
      type: 'audio_pick',
      prompt: '听目标词，选出含浊咬舌音 /ð/ 的单词：',
      lexemeId: 'en_bathe',
      phoneme: '/ð/',
      options: ['bath', 'bathe', 'base', 'bait'],
      answer: 1,
      explain: 'bathe /beɪð/ 元音为双元音 /eɪ/，词尾 th 浊化震动声带发 /ð/。'
    },
    {
      qid: 'a504_2',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_breathe',
      phoneme: '/ð/',
      options: ['breathe', 'breath', 'breeze', 'breed'],
      answer: 0,
      explain: 'breathe /briːð/ 为长元音 /iː/ 加浊咬舌音 /ð/，区别于平舌 breeze /briːz/。'
    },
    {
      qid: 'a504_3',
      type: 'audio_pick',
      prompt: '听目标词，辨认 /ð/ 音：',
      lexemeId: 'en_clothe',
      phoneme: '/ð/',
      options: ['cloth', 'close', 'clothe', 'clove'],
      answer: 2,
      explain: 'clothe /kloʊð/ 含美式圆唇 /oʊ/ 与词尾浊咬舌音 /ð/。'
    },
    {
      qid: 'a504_4',
      type: 'audio_pick',
      prompt: '听目标词，辨认词中浊咬舌音 /ð/：',
      lexemeId: 'en_weather',
      phoneme: '/ð/',
      options: ['wetter', 'wiser', 'winner', 'weather'],
      answer: 3,
      explain: 'weather /ˈwɛðɚ/ 词中 th 轻伸齿间震动声带发 /ð/，不要读成 /z/ 或 /d/。'
    },
    {
      qid: 'a504_5',
      type: 'rule_choice',
      prompt: '浊咬舌音 /ð/` 与清咬舌音 `/θ/` 的核心区别是什么？'.replace(/`/g, ''),
      lexemeId: 'en_breathe',
      phoneme: '/ð/',
      options: [
        '舌尖轻放上下齿间的位置相同，但发 /ð/ 时声带持续震动',
        '/ð/ 必须把舌尖卷向硬腭后方',
        '/ð/ 是爆破音，需要瞬间截断气流',
        '发 /ð/ 时声带不震动且气流更猛'
      ],
      answer: 0,
      explain: '手轻摸喉咙发 breathe /briːð/，能明显感到声带震动，这就是 /ð/。'
    },
    {
      qid: 'a504_6',
      type: 'mapping_match',
      prompt: '下面哪一组单词全部包含浊咬舌音 /ð/？',
      lexemeId: 'en_clothe',
      phoneme: '/ð/',
      options: [
        'think, thank, month',
        'bathe, breathe, clothe, weather',
        'bath, breath, cloth',
        'zip, news, busy'
      ],
      answer: 1,
      explain: 'bathe、breathe、clothe、weather 中的 th 均发浊咬舌音 /ð/。'
    },
    {
      qid: 'a504_7',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/briːð/）：',
      lexemeId: 'en_breathe',
      phoneme: '/ð/',
      answerText: 'breathe',
      explain: 'breathe /briːð/：末尾静音 e 标示长元音 /iː/ 与浊咬舌音 /ð/。'
    },
    {
      qid: 'a504_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/ˈwɛðɚ/）：',
      lexemeId: 'en_weather',
      phoneme: '/ð/',
      answerText: 'weather',
      explain: 'weather /ˈwɛðɚ/：ea 发短元音 /ɛ/，th 发浊咬舌 /ð/，er 发美音轻卷舌 /ɚ/。'
    }
  ],

  // EN-A5-05: 清齿龈摩擦音 /s/ (qCount: 8)
  'EN-A5-05': [
    {
      qid: 'a505_1',
      type: 'audio_pick',
      prompt: '听目标词，选出以清齿龈摩擦音 /s/ 开头的单词：',
      lexemeId: 'en_see',
      phoneme: '/s/',
      options: ['see', 'she', 'fee', 'tea'],
      answer: 0,
      explain: 'see /siː/ 平舌送气发尖细的 /s/，双唇不向前撅圆。'
    },
    {
      qid: 'a505_2',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_sink',
      phoneme: '/s/',
      options: ['think', 'sink', 'link', 'zinc'],
      answer: 1,
      explain: 'sink /sɪŋk/ 舌尖留在齿后发平舌 /s/，区别于咬舌 think /θɪŋk/。'
    },
    {
      qid: 'a505_3',
      type: 'audio_pick',
      prompt: '听目标词，辨认 /s/ 音：',
      lexemeId: 'en_sip',
      phoneme: '/s/',
      options: ['zip', 'ship', 'sip', 'tip'],
      answer: 2,
      explain: 'sip /sɪp/ 词首清摩擦 /s/ 不震声带，区别于 zip /zɪp/ 与 ship /ʃɪp/。'
    },
    {
      qid: 'a505_4',
      type: 'audio_pick',
      prompt: '听目标词，辨认词尾清摩擦音 /s/：',
      lexemeId: 'en_rice',
      phoneme: '/s/',
      options: ['rise', 'ride', 'ripe', 'rice'],
      answer: 3,
      explain: 'rice /raɪs/ 中词尾 ce 发清音 /s/，区别于浊音 rise /raɪz/。'
    },
    {
      qid: 'a505_5',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_price',
      phoneme: '/s/',
      options: ['price', 'prize', 'pride', 'prime'],
      answer: 0,
      explain: 'price /praɪs/ 词尾清摩擦 /s/ 收束利落，声带不震动。'
    },
    {
      qid: 'a505_6',
      type: 'rule_choice',
      prompt: '关于清齿龈摩擦音 /s/ 的发音要点，哪项正确？',
      lexemeId: 'en_close_adj',
      phoneme: '/s/',
      options: [
        '舌尖伸出上下齿间咬住送气',
        '舌尖靠近但不贴死上齿龈，嘴角微平送出细长清气流，声带不震动',
        '双唇收紧向前撅起像吹口哨',
        '舌后部抬起堵住软腭'
      ],
      answer: 1,
      explain: '发 /s/ 时双唇放松微展、舌尖留在齿龈后方，如形容词 close /kloʊs/。'
    },
    {
      qid: 'a505_7',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/siːt/）：',
      lexemeId: 'en_seat',
      phoneme: '/s/',
      answerText: 'seat',
      explain: 'seat /siːt/：平舌清摩擦 /s/ 接长元音 /iː/。'
    },
    {
      qid: 'a505_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/haʊs/）：',
      lexemeId: 'en_house',
      phoneme: '/s/',
      answerText: 'house',
      explain: 'house /haʊs/：名词词尾 se 发清摩擦音 /s/。'
    }
  ],

  // EN-A5-06: 浊齿龈摩擦音 /z/ (qCount: 8)
  'EN-A5-06': [
    {
      qid: 'a506_1',
      type: 'audio_pick',
      prompt: '听目标词，选出以浊齿龈摩擦音 /z/ 开头的单词：',
      lexemeId: 'en_zip',
      phoneme: '/z/',
      options: ['sip', 'zip', 'ship', 'tip'],
      answer: 1,
      explain: 'zip /zɪp/ 保持 /s/ 的舌位并震动声带，发出清晰的浊摩擦 /z/。'
    },
    {
      qid: 'a506_2',
      type: 'audio_pick',
      prompt: '听目标词，辨认词尾浊摩擦音 /z/：',
      lexemeId: 'en_news',
      phoneme: '/z/',
      options: ['news', 'noose', 'nude', 'noon'],
      answer: 0,
      explain: '美音 news /nuːz/ 省略 /j/，且词尾 s 发浊摩擦音 /z/。'
    },
    {
      qid: 'a506_3',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_please',
      phoneme: '/z/',
      options: ['peace', 'police', 'please', 'place'],
      answer: 2,
      explain: 'please /pliːz/ 词尾 se 发浊摩擦音 /z/，使前面 /iː/ 听起来更舒展。'
    },
    {
      qid: 'a506_4',
      type: 'audio_pick',
      prompt: '听目标词，辨认词中浊摩擦音 /z/：',
      lexemeId: 'en_busy',
      phoneme: '/z/',
      options: ['bossy', 'fussy', 'missy', 'busy'],
      answer: 3,
      explain: 'busy /ˈbɪzi/ 虽拼作 s，但处于元音间发浊音 /z/。'
    },
    {
      qid: 'a506_5',
      type: 'audio_pick',
      prompt: '听目标词，辨认词尾浊音 /z/：',
      lexemeId: 'en_advise',
      phoneme: '/z/',
      options: ['advise', 'advice', 'arrive', 'alive'],
      answer: 0,
      explain: '动词 advise /ædˈvaɪz/ 词尾发浊摩擦音 /z/，名词 advice /ædˈvaɪs/ 发清音 /s/。'
    },
    {
      qid: 'a506_6',
      type: 'rule_choice',
      prompt: '下面哪项准确描述了浊齿龈摩擦音 /z/ 的发音要领？',
      lexemeId: 'en_use_v',
      phoneme: '/z/',
      options: [
        '舌尖伸出齿间并轻咬',
        '保持与 /s/ 相同的平舌齿龈窄缝，同时震动声带发出嗡嗡摩擦声',
        '先堵死气流再突然爆破送气',
        '双唇紧闭从鼻腔出气'
      ],
      answer: 1,
      explain: '/z/ 是 /s/ 的浊化对应音，如动词 use /juːz/ 与 close /kloʊz/。'
    },
    {
      qid: 'a506_7',
      type: 'mapping_match',
      prompt: '下列哪一组单词的末尾都发浊摩擦音 /z/？',
      lexemeId: 'en_close_v',
      phoneme: '/z/',
      options: [
        'price, house, rice',
        'news, please, advise',
        'bath, breath, cloth',
        'cash, fish, fresh'
      ],
      answer: 1,
      explain: 'news /nuːz/、please /pliːz/、advise /ædˈvaɪz/ 均以浊音 /z/ 收尾。'
    },
    {
      qid: 'a506_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/ˈiːzi/）：',
      lexemeId: 'en_easy',
      phoneme: '/z/',
      answerText: 'easy',
      explain: 'easy /ˈiːzi/：字母 s 在两元音之间发浊摩擦音 /z/。'
    }
  ],

  // EN-A5-07: 清卷舌摩擦音 /ʃ/ (qCount: 8)
  'EN-A5-07': [
    {
      qid: 'a507_1',
      type: 'audio_pick',
      prompt: '听目标词，选出以清摩擦音 /ʃ/ 开头的单词：',
      lexemeId: 'en_she',
      phoneme: '/ʃ/',
      options: ['she', 'see', 'fee', 'key'],
      answer: 0,
      explain: 'she /ʃiː/ 双唇微撅圆、舌叶抬起送气，气流比 see /siː/ 更宽厚。'
    },
    {
      qid: 'a507_2',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_sheep',
      phoneme: '/ʃ/',
      options: ['seep', 'sheep', 'cheap', 'sleep'],
      answer: 1,
      explain: 'sheep /ʃiːp/ 为持续摩擦音 /ʃ/，没有 cheap /tʃiːp/ 开头的塞音阻断。'
    },
    {
      qid: 'a507_3',
      type: 'audio_pick',
      prompt: '听目标词，辨认 /ʃ/ 音：',
      lexemeId: 'en_ship',
      phoneme: '/ʃ/',
      options: ['sip', 'zip', 'ship', 'chip'],
      answer: 2,
      explain: 'ship /ʃɪp/ 词首 sh 发 /ʃ/，区别于平舌 sip /sɪp/ 和破擦 chip /tʃɪp/。'
    },
    {
      qid: 'a507_4',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词（注意 s 读 /ʃ/）：',
      lexemeId: 'en_sure',
      phoneme: '/ʃ/',
      options: ['sore', 'sour', 'tour', 'sure'],
      answer: 3,
      explain: 'sure /ʃʊr/ 词首虽拼作 s，但美音读作 /ʃ/ 加卷舌 /ʊr/。'
    },
    {
      qid: 'a507_5',
      type: 'audio_pick',
      prompt: '听目标词，辨认词尾清摩擦音 /ʃ/：',
      lexemeId: 'en_cash',
      phoneme: '/ʃ/',
      options: ['cash', 'cast', 'catch', 'case'],
      answer: 0,
      explain: 'cash /kæʃ/ 词尾 sh 发持续清摩擦音 /ʃ/，不要加塞音读成 catch。'
    },
    {
      qid: 'a507_6',
      type: 'rule_choice',
      prompt: '发清摩擦音 /ʃ/ 时，口型和舌位与 /s/ 有什么明显区别？',
      lexemeId: 'en_she',
      phoneme: '/ʃ/',
      options: [
        '双唇微向前撅圆，舌叶向硬腭前部抬起，气流通道更宽更柔和',
        '嘴角用力向两侧拉平，舌尖紧抵下齿',
        '舌尖伸到上下门牙之间轻咬',
        '两者口型完全一致，只差声带是否震动'
      ],
      answer: 0,
      explain: '记住“嘘（sh）”的手势动作：双唇微撅起，立刻就能区分 /ʃ/ 与平舌 /s/。'
    },
    {
      qid: 'a507_7',
      type: 'mapping_match',
      prompt: '下面哪一组单词全部包含 /ʃ/（注意不同字母拼写）？',
      lexemeId: 'en_sugar',
      phoneme: '/ʃ/',
      options: [
        'see, sit, sink',
        'she, sure, sugar, station',
        'vision, usual, version',
        'chair, check, choice'
      ],
      answer: 1,
      explain: 'sh（she）、su-（sure, sugar）、-tion（station）均发清摩擦音 /ʃ/。'
    },
    {
      qid: 'a507_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/ʃɑːp/）：',
      lexemeId: 'en_shop',
      phoneme: '/ʃ/',
      answerText: 'shop',
      explain: 'shop /ʃɑːp/：sh 发 /ʃ/，美音 o 发开口长元音 /ɑː/。'
    }
  ],

  // EN-A5-08: 浊卷舌摩擦音 /ʒ/ (qCount: 8)
  'EN-A5-08': [
    {
      qid: 'a508_1',
      type: 'audio_pick',
      prompt: '听目标词，选出包含浊摩擦音 /ʒ/ 的单词：',
      lexemeId: 'en_vision',
      phoneme: '/ʒ/',
      options: ['mission', 'vision', 'session', 'lesson'],
      answer: 1,
      explain: 'vision /ˈvɪʒən/ 中元音后的 -sion 浊化发 /ʒən/，区别于清音 mission /ˈmɪʃən/。'
    },
    {
      qid: 'a508_2',
      type: 'audio_pick',
      prompt: '听目标词，辨认 /ʒ/ 音：',
      lexemeId: 'en_usual',
      phoneme: '/ʒ/',
      options: ['usual', 'useful', 'visual', 'mutual'],
      answer: 0,
      explain: 'usual /ˈjuːʒuəl/ 词中 s 发浊摩擦音 /ʒ/，口型与 /ʃ/ 相同但声带震动。'
    },
    {
      qid: 'a508_3',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_decision',
      phoneme: '/ʒ/',
      options: ['discussion', 'direction', 'decision', 'position'],
      answer: 2,
      explain: 'decision /dɪˈsɪʒən/ 中 -sion 发 /ʒən/，不要误读成 /ʃən/ 或 /dʒən/。'
    },
    {
      qid: 'a508_4',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_version',
      phoneme: '/ʒ/',
      options: ['person', 'portion', 'passion', 'version'],
      answer: 3,
      explain: '美音 version /ˈvɝʒən/ 含重读卷舌 /ɝ/ 与浊摩擦音 /ʒ/。'
    },
    {
      qid: 'a508_5',
      type: 'audio_pick',
      prompt: '听目标词，辨认 /ʒ/ 音：',
      lexemeId: 'en_visual',
      phoneme: '/ʒ/',
      options: ['visual', 'usual', 'vital', 'virtual'],
      answer: 0,
      explain: 'visual /ˈvɪʒuəl/ 词首为 /v/，中间为浊摩擦音 /ʒ/。'
    },
    {
      qid: 'a508_6',
      type: 'rule_choice',
      prompt: '关于浊摩擦音 /ʒ/ 的发音方式与常见位置，哪项正确？',
      lexemeId: 'en_vision',
      phoneme: '/ʒ/',
      options: [
        '常出现在英语单词的最开头，不震动声带',
        '保持 /ʃ/ 的微撅圆唇与舌位并震动声带，常见于元音后的 -sion/-sual 中',
        '舌尖先抵死上齿龈再爆破弹出',
        '和汉语拼音 r 完全一样需要大幅度卷舌'
      ],
      answer: 1,
      explain: '/ʒ/ 是英语中相对少见的浊摩擦音，极少在词首出现，多见于 vision、usual、decision 等词中。'
    },
    {
      qid: 'a508_7',
      type: 'mapping_match',
      prompt: '下面哪一组单词全部包含浊摩擦音 /ʒ/？',
      lexemeId: 'en_revision',
      phoneme: '/ʒ/',
      options: [
        'station, mission, attention',
        'vision, decision, usual, revision',
        'she, sheep, cash, fresh',
        'job, project, bridge'
      ],
      answer: 1,
      explain: 'vision、decision、usual、revision 全部包含浊摩擦音 /ʒ/。'
    },
    {
      qid: 'a508_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/ˈvɪʒən/）：',
      lexemeId: 'en_vision',
      phoneme: '/ʒ/',
      answerText: 'vision',
      explain: 'vision /ˈvɪʒən/：词根 vis 加 -ion 读作浊音 /ʒən/。'
    }
  ],

  // EN-A5-09: 清声门摩擦音 /h/ (qCount: 8)
  'EN-A5-09': [
    {
      qid: 'a509_1',
      type: 'audio_pick',
      prompt: '听目标词，选出以清声门摩擦音 /h/ 开头的单词：',
      lexemeId: 'en_hot',
      phoneme: '/h/',
      options: ['hot', 'pot', 'cot', 'lot'],
      answer: 0,
      explain: 'hot /hɑːt/ 轻哈气带出元音，美音 o 发开口长音 /ɑː/。'
    },
    {
      qid: 'a509_2',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_hut',
      phoneme: '/h/',
      options: ['cut', 'hut', 'but', 'nut'],
      answer: 1,
      explain: 'hut /hʌt/ 词首轻送声门气流 /h/，后接短促央元音 /ʌ/。'
    },
    {
      qid: 'a509_3',
      type: 'audio_pick',
      prompt: '听目标词，辨认词首 /h/ 音（注意不要漏读）：',
      lexemeId: 'en_hand',
      phoneme: '/h/',
      options: ['and', 'land', 'hand', 'band'],
      answer: 2,
      explain: 'hand /hænd/ 开头有清晰轻哈气 /h/，区别于元音起音的 and /ænd/。'
    },
    {
      qid: 'a509_4',
      type: 'audio_pick',
      prompt: '听目标词，辨认 /h/ 音：',
      lexemeId: 'en_hold',
      phoneme: '/h/',
      options: ['old', 'cold', 'fold', 'hold'],
      answer: 3,
      explain: 'hold /hoʊld/ 词首带轻柔 /h/ 气流，区别于 old /oʊld/。'
    },
    {
      qid: 'a509_5',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_head',
      phoneme: '/h/',
      options: ['head', 'bed', 'red', 'fed'],
      answer: 0,
      explain: 'head /hɛd/ 词首 /h/ 轻哈气起音，ea 发短元音 /ɛ/。'
    },
    {
      qid: 'a509_6',
      type: 'rule_choice',
      prompt: '发英语清声门摩擦音 /h/ 时，最需要避免哪种中式发音习惯？',
      lexemeId: 'en_hot',
      phoneme: '/h/',
      options: [
        '直接摆好后面元音的口型',
        '像汉语“喝”一样用力刮擦喉咙或软腭，把气流读得太粗重',
        '让声带保持不震动',
        '让气流自然从声门轻呼而出'
      ],
      answer: 1,
      explain: '英语 /h/ 只是在后面元音的口型上轻轻哈一口气，喉部全程放松不刮喉。'
    },
    {
      qid: 'a509_7',
      type: 'mapping_match',
      prompt: '下面哪个词虽然拼写以 h 开头，但美式读音中 h 静音（不含 /h/）？',
      lexemeId: 'en_hour',
      phoneme: '/h/',
      options: ['hot', 'home', 'hour', 'help'],
      answer: 2,
      explain: 'hour /ˈaʊɚ/ 词首 h 不发音，直接由双元音 /aʊ/ 起音。'
    },
    {
      qid: 'a509_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/hoʊm/）：',
      lexemeId: 'en_home',
      phoneme: '/h/',
      answerText: 'home',
      explain: 'home /hoʊm/：词首轻哈气 /h/，o_e 发美式圆唇 /oʊ/。'
    }
  ],

  // EN-A5-10: 易混对比：/θ/ vs /ð/ & /θ/ vs /s/ (qCount: 10)
  'EN-A5-10': [
    {
      qid: 'a510_1',
      type: 'minimal_pair',
      prompt: '听音区分清咬舌 /θ/ 与浊咬舌 /ð/（bath vs bathe）：',
      lexemeId: 'en_bath',
      pairId: 'en_bathe',
      phoneme: '/θ/-/ð/',
      options: ['bath', 'bathe'],
      answer: 0,
      explain: 'bath /bæθ/ 词尾清咬舌不震声带（且美音元音为 /æ/）；bathe /beɪð/ 词尾浊咬舌震声带且元音为 /eɪ/。'
    },
    {
      qid: 'a510_2',
      type: 'minimal_pair',
      prompt: '听音区分清咬舌 /θ/ 与浊咬舌 /ð/（bath vs bathe）：',
      lexemeId: 'en_bathe',
      pairId: 'en_bath',
      phoneme: '/θ/-/ð/',
      options: ['bath', 'bathe'],
      answer: 1,
      explain: 'bathe /beɪð/ 为动词，双元音 /eɪ/ 后接浊咬舌音 /ð/。'
    },
    {
      qid: 'a510_3',
      type: 'minimal_pair',
      prompt: '听音区分清咬舌 /θ/ 与浊咬舌 /ð/（breath vs breathe）：',
      lexemeId: 'en_breath',
      pairId: 'en_breathe',
      phoneme: '/θ/-/ð/',
      options: ['breath', 'breathe'],
      answer: 0,
      explain: 'breath /brɛθ/ 为短元音 /ɛ/ + 清咬舌 /θ/；breathe /briːð/ 为长元音 /iː/ + 浊咬舌 /ð/。'
    },
    {
      qid: 'a510_4',
      type: 'minimal_pair',
      prompt: '听音区分清咬舌 /θ/ 与浊咬舌 /ð/（breath vs breathe）：',
      lexemeId: 'en_breathe',
      pairId: 'en_breath',
      phoneme: '/θ/-/ð/',
      options: ['breath', 'breathe'],
      answer: 1,
      explain: 'breathe /briːð/ 元音拉长且末尾 /ð/ 明显震动声带。'
    },
    {
      qid: 'a510_5',
      type: 'minimal_pair',
      prompt: '听音区分清咬舌 /θ/ 与浊咬舌 /ð/（cloth vs clothe）：',
      lexemeId: 'en_cloth',
      pairId: 'en_clothe',
      phoneme: '/θ/-/ð/',
      options: ['cloth', 'clothe'],
      answer: 0,
      explain: 'cloth /klɔːθ/ 为后长元音 /ɔː/ + 清咬舌 /θ/；clothe /kloʊð/ 为双元音 /oʊ/ + 浊咬舌 /ð/。'
    },
    {
      qid: 'a510_6',
      type: 'minimal_pair',
      prompt: '听音区分清咬舌 /θ/ 与浊咬舌 /ð/（cloth vs clothe）：',
      lexemeId: 'en_clothe',
      pairId: 'en_cloth',
      phoneme: '/θ/-/ð/',
      options: ['cloth', 'clothe'],
      answer: 1,
      explain: 'clothe /kloʊð/ 末尾发浊咬舌 /ð/，且前元音滑动成 /oʊ/。'
    },
    {
      qid: 'a510_7',
      type: 'minimal_pair',
      prompt: '听音区分咬舌 /θ/ 与平舌 /s/（think vs sink）：',
      lexemeId: 'en_think',
      pairId: 'en_sink',
      phoneme: '/θ/-/s/',
      options: ['think', 'sink'],
      answer: 0,
      explain: 'think /θɪŋk/ 舌尖轻伸齿间摩擦柔和；sink /sɪŋk/ 平舌尖锐，两词仅差首音素。'
    },
    {
      qid: 'a510_8',
      type: 'minimal_pair',
      prompt: '听音区分咬舌 /θ/ 与平舌 /s/（think vs sink）：',
      lexemeId: 'en_sink',
      pairId: 'en_think',
      phoneme: '/θ/-/s/',
      options: ['think', 'sink'],
      answer: 1,
      explain: 'sink /sɪŋk/ 以尖细平舌音 /s/ 开头，舌尖不伸出牙齿。'
    },
    {
      qid: 'a510_9',
      type: 'minimal_pair',
      prompt: '听音区分咬舌 /θ/ 与平舌 /s/（thing vs sing）：',
      lexemeId: 'en_thing',
      pairId: 'en_sing',
      phoneme: '/θ/-/s/',
      options: ['thing', 'sing'],
      answer: 0,
      explain: 'thing /θɪŋ/ 与 sing /sɪŋ/ 严格只差词首 /θ/ vs /s/。'
    },
    {
      qid: 'a510_10',
      type: 'rule_choice',
      prompt: '对比 bath/bathe、breath/breathe、cloth/clothe，末尾加 e 变为动词后读音有何规律？',
      lexemeId: 'en_breath',
      phoneme: '/θ/-/ð/ /θ/-/s/',
      options: [
        '词尾由清咬舌 /θ/ 浊化为 /ð/，同时前面的元音也变为长元音或双元音',
        '只有拼写变化，两个词的读音完全相同',
        '词尾的 th 直接变为不发音字母',
        '动词形式需要把 /θ/ 读成平舌 /s/'
      ],
      answer: 0,
      explain: '三组名动对立均呈现“清 /θ/ → 浊 /ð/ + 元音拉长/双元音化”的成对规律。'
    }
  ],

  // EN-A5-11: 易混对比：/s/ vs /ʃ/ & /s/ vs /z/ (qCount: 10)
  'EN-A5-11': [
    {
      qid: 'a511_1',
      type: 'minimal_pair',
      prompt: '听音区分平舌 /s/ 与撅唇 /ʃ/（see vs she）：',
      lexemeId: 'en_see',
      pairId: 'en_she',
      phoneme: '/s/-/ʃ/',
      options: ['see', 'she'],
      answer: 0,
      explain: 'see /siː/ 平舌尖细；she /ʃiː/ 嘴唇微撅、摩擦音更宽厚。'
    },
    {
      qid: 'a511_2',
      type: 'minimal_pair',
      prompt: '听音区分平舌 /s/ 与撅唇 /ʃ/（see vs she）：',
      lexemeId: 'en_she',
      pairId: 'en_see',
      phoneme: '/s/-/ʃ/',
      options: ['see', 'she'],
      answer: 1,
      explain: 'she /ʃiː/ 词首为宽厚摩擦音 /ʃ/，与 see /siː/ 仅差首音素。'
    },
    {
      qid: 'a511_3',
      type: 'minimal_pair',
      prompt: '听音区分清音 /s/ 与浊音 /z/（sip vs zip）：',
      lexemeId: 'en_sip',
      pairId: 'en_zip',
      phoneme: '/s/-/z/',
      options: ['sip', 'zip'],
      answer: 0,
      explain: 'sip /sɪp/ 词首清摩擦不震声带；zip /zɪp/ 词首浊摩擦带明显声带嗡鸣。'
    },
    {
      qid: 'a511_4',
      type: 'minimal_pair',
      prompt: '听音区分清音 /s/ 与浊音 /z/（sip vs zip）：',
      lexemeId: 'en_zip',
      pairId: 'en_sip',
      phoneme: '/s/-/z/',
      options: ['sip', 'zip'],
      answer: 1,
      explain: 'zip /zɪp/ 与 sip /sɪp/ 仅差词首清浊对立 /z/ vs /s/。'
    },
    {
      qid: 'a511_5',
      type: 'minimal_pair',
      prompt: '听音区分 /s/ 与 /ʃ/（sip vs ship）：',
      lexemeId: 'en_ship',
      pairId: 'en_sip',
      phoneme: '/s/-/ʃ/',
      options: ['sip', 'ship'],
      answer: 1,
      explain: 'ship /ʃɪp/ 为撅唇宽摩擦 /ʃ/；sip /sɪp/ 为平舌尖摩擦 /s/。'
    },
    {
      qid: 'a511_6',
      type: 'minimal_pair',
      prompt: '听音区分 /s/ 与 /ʃ/（seat vs sheet）：',
      lexemeId: 'en_seat',
      phoneme: '/s/-/ʃ/',
      options: ['seat', 'sheet'],
      answer: 0,
      explain: 'seat /siːt/ 词首平舌 /s/；sheet /ʃiːt/ 词首撅唇 /ʃ/，仅差首音素。'
    },
    {
      qid: 'a511_7',
      type: 'minimal_pair',
      prompt: '听音区分 /s/ 与 /ʃ/（sort vs short）：',
      lexemeId: 'en_short',
      phoneme: '/s/-/ʃ/',
      options: ['sort', 'short'],
      answer: 1,
      explain: 'short /ʃɔːrt/ 以 /ʃ/ 开头；sort /sɔːrt/ 以平舌 /s/ 开头。'
    },
    {
      qid: 'a511_8',
      type: 'minimal_pair',
      prompt: '听音区分词尾 /s/ 与 /z/（price vs prize）：',
      lexemeId: 'en_price',
      phoneme: '/s/-/z/',
      options: ['price', 'prize'],
      answer: 0,
      explain: 'price /praɪs/ 词尾清音 /s/ 收得更快；prize /praɪz/ 词尾浊音 /z/ 拉长前元音。'
    },
    {
      qid: 'a511_9',
      type: 'minimal_pair',
      prompt: '听音区分词尾 /s/ 与 /z/（advice vs advise）：',
      lexemeId: 'en_advise',
      pairId: 'en_advice',
      phoneme: '/s/-/z/',
      options: ['advice', 'advise'],
      answer: 1,
      explain: 'advise /ædˈvaɪz/ 词尾浊音 /z/ 震动声带；advice /ædˈvaɪs/ 词尾清音 /s/。'
    },
    {
      qid: 'a511_10',
      type: 'rule_choice',
      prompt: '在词尾分辨清音 /s/ 和浊音 /z/（如 advice vs advise）时，哪条听辨线索最实用？',
      lexemeId: 'en_advice',
      phoneme: '/s/-/ʃ/ /s/-/z/',
      options: [
        '/z/ 声带震动且会让前面的元音听起来略长，/s/ 不震动且收束更快',
        '词尾 /z/ 必须把舌尖伸出牙齿',
        '词尾 /s/ 必须双唇收圆撅起',
        '美音中词尾 /s/ 和 /z/ 读法完全一样'
      ],
      answer: 0,
      explain: '前元音时长 + 词尾是否有柔和声带震动，是听辨词尾 /s/ 与 /z/ 的双重关键。'
    }
  ],

  // EN-A5-12: 易混对比：/b/ vs /v/ & /f/ vs /v/ (qCount: 10)
  'EN-A5-12': [
    {
      qid: 'a512_1',
      type: 'minimal_pair',
      prompt: '听音区分双唇爆破 /b/ 与唇齿摩擦 /v/（best vs vest）：',
      lexemeId: 'en_best',
      pairId: 'en_vest',
      phoneme: '/b/-/v/',
      options: ['best', 'vest'],
      answer: 0,
      explain: 'best /bɛst/ 双唇紧闭后瞬时爆破；vest /vɛst/ 上齿轻咬下唇持续摩擦。'
    },
    {
      qid: 'a512_2',
      type: 'minimal_pair',
      prompt: '听音区分双唇爆破 /b/ 与唇齿摩擦 /v/（best vs vest）：',
      lexemeId: 'en_vest',
      pairId: 'en_best',
      phoneme: '/b/-/v/',
      options: ['best', 'vest'],
      answer: 1,
      explain: 'vest /vɛst/ 词首能听到明显的唇齿摩擦气流，而不是双唇爆破。'
    },
    {
      qid: 'a512_3',
      type: 'minimal_pair',
      prompt: '听音区分清唇齿 /f/ 与浊唇齿 /v/（fan vs van）：',
      lexemeId: 'en_fan',
      pairId: 'en_van',
      phoneme: '/f/-/v/',
      options: ['fan', 'van'],
      answer: 0,
      explain: 'fan /fæn/ 仅送清气流不震声带；van /væn/ 同步震动声带。'
    },
    {
      qid: 'a512_4',
      type: 'minimal_pair',
      prompt: '听音区分清唇齿 /f/ 与浊唇齿 /v/（fan vs van）：',
      lexemeId: 'en_van',
      pairId: 'en_fan',
      phoneme: '/f/-/v/',
      options: ['fan', 'van'],
      answer: 1,
      explain: 'van /væn/ 词首 /v/ 声带震动饱满，与 fan /fæn/ 仅差清浊。'
    },
    {
      qid: 'a512_5',
      type: 'minimal_pair',
      prompt: '听音区分词尾 /f/ 与 /v/（safe vs save）：',
      lexemeId: 'en_safe',
      pairId: 'en_save',
      phoneme: '/f/-/v/',
      options: ['safe', 'save'],
      answer: 0,
      explain: 'safe /seɪf/ 词尾清摩擦 /f/ 截断更快；save /seɪv/ 词尾浊摩擦 /v/ 延长了 /eɪ/。'
    },
    {
      qid: 'a512_6',
      type: 'minimal_pair',
      prompt: '听音区分词尾 /f/ 与 /v/（safe vs save）：',
      lexemeId: 'en_save',
      pairId: 'en_safe',
      phoneme: '/f/-/v/',
      options: ['safe', 'save'],
      answer: 1,
      explain: 'save /seɪv/ 结尾上齿轻触下唇震动声带。'
    },
    {
      qid: 'a512_7',
      type: 'minimal_pair',
      prompt: '听音区分 /f/ 与 /v/（fast vs vast）：',
      lexemeId: 'en_fast',
      phoneme: '/f/-/v/',
      options: ['fast', 'vast'],
      answer: 0,
      explain: 'fast /fæst/ 为清唇齿摩擦 /f/；vast /væst/ 为浊唇齿摩擦 /v/。'
    },
    {
      qid: 'a512_8',
      type: 'minimal_pair',
      prompt: '听音区分词尾 /f/ 与 /v/（leaf vs leave）：',
      lexemeId: 'en_leave',
      phoneme: '/f/-/v/',
      options: ['leaf', 'leave'],
      answer: 1,
      explain: 'leave /liːv/ 词尾浊音 /v/ 使长元音 /iː/ 更饱满；leaf /liːf/ 为清音 /f/。'
    },
    {
      qid: 'a512_9',
      type: 'minimal_pair',
      prompt: '听音区分 /b/ 与 /v/（ban vs van）：',
      lexemeId: 'en_van',
      phoneme: '/b/-/v/',
      options: ['ban', 'van'],
      answer: 1,
      explain: 'van /væn/ 用上齿触下唇持续摩擦；ban /bæn/ 用双唇闭合瞬间爆破。'
    },
    {
      qid: 'a512_10',
      type: 'rule_choice',
      prompt: '发好 best /bɛst/ 与 vest /vɛst/ 的最关键动作区别是什么？',
      lexemeId: 'en_vest',
      phoneme: '/b/-/v/ /f/-/v/',
      options: [
        'best 的 /b/ 靠双唇先紧闭再瞬时爆破，vest 的 /v/ 靠上齿轻触下唇持续摩擦',
        'best 的 /b/ 不震动声带，vest 的 /v/ 才震动声带',
        'vest 的 /v/ 发音时双唇必须收圆像 /w/',
        '两者只在末尾的 st 上有读音差别'
      ],
      answer: 0,
      explain: '/b/ 和 /v/ 都是浊辅音，核心区别在于“双唇爆破”vs“上齿下唇持续摩擦”。'
    }
  ],

  // EN-A5-13: 单元复习：摩擦音全测 (qCount: 12)
  'EN-A5-13': [
    {
      qid: 'a513_1',
      type: 'minimal_pair',
      prompt: '综合听辨 /θ/ 与 /ð/（bath vs bathe）：',
      lexemeId: 'en_bath',
      pairId: 'en_bathe',
      phoneme: '/θ/-/ð/',
      options: ['bath', 'bathe'],
      answer: 0,
      explain: 'bath /bæθ/ 结尾为清咬舌音 /θ/，美音元音发 /æ/。'
    },
    {
      qid: 'a513_2',
      type: 'minimal_pair',
      prompt: '综合听辨 /θ/ 与 /s/（think vs sink）：',
      lexemeId: 'en_think',
      pairId: 'en_sink',
      phoneme: '/θ/-/s/',
      options: ['think', 'sink'],
      answer: 0,
      explain: 'think /θɪŋk/ 词首轻咬舌送气，区别于平舌 sink /sɪŋk/。'
    },
    {
      qid: 'a513_3',
      type: 'minimal_pair',
      prompt: '综合听辨 /s/ 与 /ʃ/（see vs she）：',
      lexemeId: 'en_she',
      pairId: 'en_see',
      phoneme: '/s/-/ʃ/',
      options: ['see', 'she'],
      answer: 1,
      explain: 'she /ʃiː/ 词首双唇微撅发宽厚摩擦音 /ʃ/。'
    },
    {
      qid: 'a513_4',
      type: 'minimal_pair',
      prompt: '综合听辨 /s/ 与 /z/（sip vs zip）：',
      lexemeId: 'en_zip',
      pairId: 'en_sip',
      phoneme: '/s/-/z/',
      options: ['sip', 'zip'],
      answer: 1,
      explain: 'zip /zɪp/ 词首平舌震声带发 /z/。'
    },
    {
      qid: 'a513_5',
      type: 'minimal_pair',
      prompt: '综合听辨 /b/ 与 /v/（best vs vest）：',
      lexemeId: 'en_vest',
      pairId: 'en_best',
      phoneme: '/b/-/v/',
      options: ['best', 'vest'],
      answer: 1,
      explain: 'vest /vɛst/ 为上齿轻触下唇的浊摩擦音 /v/。'
    },
    {
      qid: 'a513_6',
      type: 'minimal_pair',
      prompt: '综合听辨 /f/ 与 /v/（fan vs van）：',
      lexemeId: 'en_fan',
      pairId: 'en_van',
      phoneme: '/f/-/v/',
      options: ['fan', 'van'],
      answer: 0,
      explain: 'fan /fæn/ 为清唇齿摩擦音 /f/，声带不震动。'
    },
    {
      qid: 'a513_7',
      type: 'audio_pick',
      prompt: '综合听辨浊摩擦音 /ʒ/：选出你听到的单词：',
      lexemeId: 'en_vision',
      phoneme: '/ʒ/',
      options: ['mission', 'vision', 'fiction', 'session'],
      answer: 1,
      explain: 'vision /ˈvɪʒən/ 中元音后的 -sion 发浊摩擦音 /ʒən/。'
    },
    {
      qid: 'a513_8',
      type: 'audio_pick',
      prompt: '综合听辨声门摩擦音 /h/：选出你听到的单词：',
      lexemeId: 'en_hot',
      phoneme: '/h/',
      options: ['pot', 'cot', 'hot', 'lot'],
      answer: 2,
      explain: 'hot /hɑːt/ 词首轻哈气起音 /h/，美音元音发 /ɑː/。'
    },
    {
      qid: 'a513_9',
      type: 'mapping_match',
      prompt: '下列关于英语摩擦音“清浊配对”完全正确的一项是？',
      lexemeId: 'en_breathe',
      phoneme: '/f v θ ð s z ʃ ʒ h/',
      options: [
        '/f/-/v/, /θ/-/ð/, /s/-/z/, /ʃ/-/ʒ/（另有单独清音 /h/）',
        '/f/-/w/, /θ/-/s/, /s/-/ʃ/, /h/-/ʒ/',
        '/p/-/v/, /t/-/ð/, /k/-/z/, /b/-/f/',
        '/f/-/h/, /v/-/z/, /θ/-/ʃ/, /ð/-/s/'
      ],
      answer: 0,
      explain: '英语 9 个摩擦音由 4 对清浊摩擦音加上 1 个清声门摩擦音 /h/ 组成。'
    },
    {
      qid: 'a513_10',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/brɛθ/）：',
      lexemeId: 'en_breath',
      phoneme: '/θ/',
      answerText: 'breath',
      explain: 'breath /brɛθ/：短元音 /ɛ/ 加清咬舌音 /θ/，末尾没有静音 e。'
    },
    {
      qid: 'a513_11',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/nuːz/）：',
      lexemeId: 'en_news',
      phoneme: '/z/',
      answerText: 'news',
      explain: 'news /nuːz/：美音省 /j/ 读 /nuːz/，词尾 s 发浊摩擦音 /z/。'
    },
    {
      qid: 'a513_12',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/frɛʃ/）：',
      lexemeId: 'en_fresh',
      phoneme: '/ʃ/',
      answerText: 'fresh',
      explain: 'fresh /frɛʃ/：词首清摩擦 /f/ 接 /r/，词尾 sh 发清摩擦 /ʃ/。'
    }
  ]
};