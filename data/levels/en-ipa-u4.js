// ============================================================
// LEVELS: EN-A4 爆破音与 t 闪音（9 关，共 79 题）
// 规范：General American；统一 /ɛ/、保留长音 ː、闪音 t 标 /ɾ/；
//       EN-A4-07 听辨题均标记 flapHint: true，配合 curriculum-meta requiresPregeneratedAudio: true；
//       最小对立对仅差一个音素；答题中不显示中文释义；所有 lexemeId 均已存在
// ============================================================

export const LEVEL_QUESTIONS = {
  // EN-A4-01: 清爆破音 /p/ (qCount: 8)
  'EN-A4-01': [
    {
      qid: 'a401_1',
      type: 'audio_pick',
      prompt: '听目标词，选出以清爆破音 /p/ 开头的单词：',
      lexemeId: 'en_pen',
      phoneme: '/p/',
      options: ['pen', 'ben', 'ten', 'den'],
      answer: 0,
      explain: 'pen /pɛn/ 词首双唇紧闭后强送气爆破，声带不震动。'
    },
    {
      qid: 'a401_2',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_pig',
      phoneme: '/p/',
      options: ['big', 'pig', 'dig', 'fig'],
      answer: 1,
      explain: 'pig /pɪɡ/ 词首 /p/ 送气清晰，区别于浊爆破音 big /bɪɡ/。'
    },
    {
      qid: 'a401_3',
      type: 'audio_pick',
      prompt: '听目标词，辨认 /p/ 音：',
      lexemeId: 'en_pay',
      phoneme: '/p/',
      options: ['bay', 'day', 'pay', 'gay'],
      answer: 2,
      explain: 'pay /peɪ/ 开头为强送气清爆破音 /p/。'
    },
    {
      qid: 'a401_4',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_park',
      phoneme: '/p/',
      options: ['bark', 'dark', 'mark', 'park'],
      answer: 3,
      explain: 'park /pɑːrk/ 词首清爆破 /p/，同时注意美音词尾卷舌 /r/。'
    },
    {
      qid: 'a401_5',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_pack',
      phoneme: '/p/',
      options: ['pack', 'back', 'tack', 'sack'],
      answer: 0,
      explain: 'pack /pæk/ 双唇送气清爆破开头，ck 发 /k/。'
    },
    {
      qid: 'a401_6',
      type: 'rule_choice',
      prompt: '关于清爆破音 /p/ 的发音要点，哪项正确？',
      lexemeId: 'en_pen',
      phoneme: '/p/',
      options: [
        '双唇紧闭后瞬间送气爆破，声带不震动',
        '双唇轻碰并震动声带，气流很弱',
        '上齿轻咬下唇摩擦送气',
        '词尾的 /p/ 必须用力拖出一个“扑”音'
      ],
      answer: 0,
      explain: '/p/ 是双唇清爆破音，把手放在嘴前能感受到明显送气气流。'
    },
    {
      qid: 'a401_7',
      type: 'rule_choice',
      prompt: '在 s 后面或词尾（如 stop, cap）发 /p/ 时，美音通常怎么处理？',
      lexemeId: 'en_stop',
      phoneme: '/p/',
      options: [
        '一定要比词首更用力送气',
        '气流大幅减弱（s 后不送气，词尾常轻收不强爆）',
        '改读成鼻音 /m/',
        '直接省略前面的元音'
      ],
      answer: 1,
      explain: 'stop /stɑːp/ 词尾 /p/ 只需合唇轻收，不要多拖元音。'
    },
    {
      qid: 'a401_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/ˈpeɪpɚ/）：',
      lexemeId: 'en_paper',
      phoneme: '/p/',
      answerText: 'paper',
      explain: 'paper /ˈpeɪpɚ/：词首重读 /p/ 送气明显，第二音节非重读 /p/ 气流较轻。'
    }
  ],

  // EN-A4-02: 浊爆破音 /b/ (qCount: 8)
  'EN-A4-02': [
    {
      qid: 'a402_1',
      type: 'audio_pick',
      prompt: '听目标词，选出以浊爆破音 /b/ 开头的单词：',
      lexemeId: 'en_big',
      phoneme: '/b/',
      options: ['pig', 'big', 'dig', 'gig'],
      answer: 1,
      explain: 'big /bɪɡ/ 词首 /b/ 声带震动且不强送气。'
    },
    {
      qid: 'a402_2',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_bed',
      phoneme: '/b/',
      options: ['bed', 'pet', 'ted', 'dead'],
      answer: 0,
      explain: 'bed /bɛd/ 开头为双唇浊爆破 /b/，结尾为齿龈浊爆破 /d/。'
    },
    {
      qid: 'a402_3',
      type: 'audio_pick',
      prompt: '听目标词，辨认 /b/ 音：',
      lexemeId: 'en_buy',
      phoneme: '/b/',
      options: ['pie', 'tie', 'buy', 'guy'],
      answer: 2,
      explain: 'buy /baɪ/ 双唇浊爆破 /b/ 接双元音 /aɪ/。'
    },
    {
      qid: 'a402_4',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_box',
      phoneme: '/b/',
      options: ['pox', 'docks', 'locks', 'box'],
      answer: 3,
      explain: 'box /bɑːks/ 词首浊爆破 /b/，美音中间元音发开口 /ɑː/。'
    },
    {
      qid: 'a402_5',
      type: 'audio_pick',
      prompt: '听目标词，辨认词尾浊爆破音 /b/：',
      lexemeId: 'en_job',
      phoneme: '/b/',
      options: ['job', 'jog', 'jot', 'chop'],
      answer: 0,
      explain: 'job /dʒɑːb/ 词尾 /b/ 合唇轻收，使前面的 /ɑː/ 略显饱满。'
    },
    {
      qid: 'a402_6',
      type: 'rule_choice',
      prompt: '发词尾浊爆破音 /b/（如 job）时，最需要避免哪个常见错误？',
      lexemeId: 'en_job',
      phoneme: '/b/',
      options: [
        '喉部声带微微震动',
        '在词尾多拖出一个多余的“额”音 /ə/',
        '前面的元音稍微拉长',
        '双唇合拢阻断气流'
      ],
      answer: 1,
      explain: '英语词尾爆破音不要像汉语拼音一样拖出额外元音。'
    },
    {
      qid: 'a402_7',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/bæɡ/）：',
      lexemeId: 'en_bag',
      phoneme: '/b/',
      answerText: 'bag',
      explain: 'bag /bæɡ/：词首 /b/ 与词尾 /ɡ/ 都是浊爆破音。'
    },
    {
      qid: 'a402_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/bʌs/）：',
      lexemeId: 'en_bus',
      phoneme: '/b/',
      answerText: 'bus',
      explain: 'bus /bʌs/：双唇浊爆破 /b/ 接短促央元音 /ʌ/。'
    }
  ],

  // EN-A4-03: 清爆破音 /t/ (qCount: 8)
  'EN-A4-03': [
    {
      qid: 'a403_1',
      type: 'audio_pick',
      prompt: '听目标词，选出以清爆破音 /t/ 开头的单词：',
      lexemeId: 'en_ten',
      phoneme: '/t/',
      options: ['ten', 'den', 'pen', 'ken'],
      answer: 0,
      explain: 'ten /tɛn/ 舌尖抵上齿龈送气爆破，声带不震动。'
    },
    {
      qid: 'a403_2',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_time',
      phoneme: '/t/',
      options: ['dime', 'time', 'pine', 'bite'],
      answer: 1,
      explain: 'time /taɪm/ 词首清爆破 /t/ 送气清晰，区别于浊爆破 dime /daɪm/。'
    },
    {
      qid: 'a403_3',
      type: 'audio_pick',
      prompt: '听目标词，辨认 /t/ 音：',
      lexemeId: 'en_take',
      phoneme: '/t/',
      options: ['bake', 'cake', 'take', 'fake'],
      answer: 2,
      explain: 'take /teɪk/ 词首为舌尖齿龈清爆破音 /t/。'
    },
    {
      qid: 'a403_4',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_tea',
      phoneme: '/t/',
      options: ['pea', 'bee', 'key', 'tea'],
      answer: 3,
      explain: 'tea /tiː/ 为清爆破 /t/ 接紧绷长元音 /iː/。'
    },
    {
      qid: 'a403_5',
      type: 'audio_pick',
      prompt: '听目标词，辨认词尾清爆破音 /t/：',
      lexemeId: 'en_hot',
      phoneme: '/t/',
      options: ['hot', 'hop', 'hock', 'hod'],
      answer: 0,
      explain: 'hot /hɑːt/ 词尾 /t/ 轻顿截断气流，不要拖出多余元音。'
    },
    {
      qid: 'a403_6',
      type: 'rule_choice',
      prompt: '发清爆破音 /t/ 时，舌尖应该抵在什么位置？',
      lexemeId: 'en_ten',
      phoneme: '/t/',
      options: [
        '上下双唇之间',
        '上齿龈（上排门牙后方的硬脊）',
        '上排牙齿轻咬下唇',
        '舌后部抬起抵住软腭'
      ],
      answer: 1,
      explain: '/t/ 与 /d/ 的发音部位都是上齿龈，注意不要顶在门牙尖上。'
    },
    {
      qid: 'a403_7',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/tɛl/）：',
      lexemeId: 'en_tell',
      phoneme: '/t/',
      answerText: 'tell',
      explain: 'tell /tɛl/：词首清爆破 /t/ 接短元音 /ɛ/ 与词尾暗 l。'
    },
    {
      qid: 'a403_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/tiːm/）：',
      lexemeId: 'en_team',
      phoneme: '/t/',
      answerText: 'team',
      explain: 'team /tiːm/：词首送气 /t/ 接长元音 /iː/。'
    }
  ],

  // EN-A4-04: 浊爆破音 /d/ (qCount: 8)
  'EN-A4-04': [
    {
      qid: 'a404_1',
      type: 'audio_pick',
      prompt: '听目标词，选出以浊爆破音 /d/ 开头的单词：',
      lexemeId: 'en_den',
      phoneme: '/d/',
      options: ['ten', 'den', 'pen', 'ben'],
      answer: 1,
      explain: 'den /dɛn/ 词首 /d/ 声带震动，无强送气气流。'
    },
    {
      qid: 'a404_2',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_day',
      phoneme: '/d/',
      options: ['day', 'pay', 'bay', 'gay'],
      answer: 0,
      explain: 'day /deɪ/ 词首舌尖齿龈浊爆破 /d/ 接 /eɪ/。'
    },
    {
      qid: 'a404_3',
      type: 'audio_pick',
      prompt: '听目标词，辨认 /d/ 音：',
      lexemeId: 'en_desk',
      phoneme: '/d/',
      options: ['test', 'best', 'desk', 'task'],
      answer: 2,
      explain: 'desk /dɛsk/ 词首浊爆破 /d/，注意词尾辅音簇 /sk/ 清晰收尾。'
    },
    {
      qid: 'a404_4',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_door',
      phoneme: '/d/',
      options: ['pour', 'bore', 'core', 'door'],
      answer: 3,
      explain: 'door /dɔːr/ 词首浊爆破 /d/，美音词尾清晰卷舌。'
    },
    {
      qid: 'a404_5',
      type: 'audio_pick',
      prompt: '听目标词，辨认词尾浊爆破音 /d/：',
      lexemeId: 'en_good',
      phoneme: '/d/',
      options: ['good', 'got', 'cook', 'book'],
      answer: 0,
      explain: 'good /ɡʊd/ 词尾 /d/ 轻收不拖音，前面的 /ʊ/ 短促松弛。'
    },
    {
      qid: 'a404_6',
      type: 'rule_choice',
      prompt: '在美式英语中，以 /d/ 开头的 duty 怎么读？',
      lexemeId: 'en_duty',
      phoneme: '/d/',
      options: [
        '词首 /d/ 浊爆破且省去 /j/，读作 /ˈduːɾi/',
        '必须读成 /ˈdʒuːti/',
        '词首清化为强送气 /t/',
        '把中间的 t 重重爆破送气'
      ],
      answer: 0,
      explain: '美音中 d 后常省 /j/，且元音间非重读 t 弹成闪音 /ɾ/，故读 /ˈduːɾi/。'
    },
    {
      qid: 'a404_7',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/koʊld/）：',
      lexemeId: 'en_cold',
      phoneme: '/d/',
      answerText: 'cold',
      explain: 'cold /koʊld/：词尾 /d/ 轻收，避免拖出额外元音。'
    },
    {
      qid: 'a404_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/niːd/）：',
      lexemeId: 'en_need',
      phoneme: '/d/',
      answerText: 'need',
      explain: 'need /niːd/：浊爆破 /d/ 使前面的长元音 /iː/ 听起来更充分。'
    }
  ],

  // EN-A4-05: 清爆破音 /k/ (qCount: 8)
  'EN-A4-05': [
    {
      qid: 'a405_1',
      type: 'audio_pick',
      prompt: '听目标词，选出以清爆破音 /k/ 开头的单词：',
      lexemeId: 'en_cap',
      phoneme: '/k/',
      options: ['cap', 'gap', 'tap', 'map'],
      answer: 0,
      explain: 'cap /kæp/ 词首软腭清爆破 /k/ 送气明显，区别于 gap /ɡæp/。'
    },
    {
      qid: 'a405_2',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_cop',
      phoneme: '/k/',
      options: ['pop', 'cop', 'top', 'hop'],
      answer: 1,
      explain: 'cop /kɑːp/ 词首清爆破 /k/ 接美式开口长元音 /ɑː/。'
    },
    {
      qid: 'a405_3',
      type: 'audio_pick',
      prompt: '听目标词，辨认 /k/ 音：',
      lexemeId: 'en_car',
      phoneme: '/k/',
      options: ['bar', 'tar', 'car', 'par'],
      answer: 2,
      explain: 'car /kɑːr/ 词首字母 c 在 a 前发清爆破音 /k/。'
    },
    {
      qid: 'a405_4',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_card',
      phoneme: '/k/',
      options: ['guard', 'bard', 'part', 'card'],
      answer: 3,
      explain: 'card /kɑːrd/ 开头强送气 /k/，区别于浊爆破 guard /ɡɑːrd/。'
    },
    {
      qid: 'a405_5',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_key',
      phoneme: '/k/',
      options: ['key', 'tea', 'pea', 'bee'],
      answer: 0,
      explain: 'key /kiː/ 词首清爆破 /k/ 接紧绷长元音 /iː/。'
    },
    {
      qid: 'a405_6',
      type: 'rule_choice',
      prompt: '发清爆破音 /k/ 时，气流是在口腔哪个部位被短暂阻断的？',
      lexemeId: 'en_cap',
      phoneme: '/k/',
      options: [
        '上下双唇紧闭处',
        '舌尖与上齿龈处',
        '舌后部抬起抵住软腭',
        '舌尖伸到上下齿之间'
      ],
      answer: 2,
      explain: '/k/ 与 /ɡ/ 都是软腭爆破音，靠舌后部抬起贴近软腭阻断气流。'
    },
    {
      qid: 'a405_7',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/kɔːl/）：',
      lexemeId: 'en_call',
      phoneme: '/k/',
      answerText: 'call',
      explain: 'call /kɔːl/：字母 c 发清爆破 /k/。'
    },
    {
      qid: 'a405_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/bʊk/）：',
      lexemeId: 'en_book',
      phoneme: '/k/',
      answerText: 'book',
      explain: 'book /bʊk/：词尾 /k/ 清脆轻收，不拖元音。'
    }
  ],

  // EN-A4-06: 浊爆破音 /ɡ/ (qCount: 8)
  'EN-A4-06': [
    {
      qid: 'a406_1',
      type: 'audio_pick',
      prompt: '听目标词，选出以浊爆破音 /ɡ/ 开头的单词：',
      lexemeId: 'en_gap',
      phoneme: '/ɡ/',
      options: ['cap', 'gap', 'tap', 'nap'],
      answer: 1,
      explain: 'gap /ɡæp/ 词首软腭浊爆破 /ɡ/，声带震动不强送气。'
    },
    {
      qid: 'a406_2',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_go',
      phoneme: '/ɡ/',
      options: ['go', 'coat', 'toe', 'bow'],
      answer: 0,
      explain: 'go /ɡoʊ/ 为浊爆破 /ɡ/ 接美式圆唇双元音 /oʊ/。'
    },
    {
      qid: 'a406_3',
      type: 'audio_pick',
      prompt: '听目标词，辨认 /ɡ/ 音：',
      lexemeId: 'en_get',
      phoneme: '/ɡ/',
      options: ['pet', 'bet', 'get', 'set'],
      answer: 2,
      explain: 'get /ɡɛt/ 是高频硬 g 词，在 e 前依然读 /ɡ/ 而非 /dʒ/。'
    },
    {
      qid: 'a406_4',
      type: 'audio_pick',
      prompt: '听目标词，选出你听到的单词：',
      lexemeId: 'en_give',
      phoneme: '/ɡ/',
      options: ['kip', 'dip', 'tip', 'give'],
      answer: 3,
      explain: 'give /ɡɪv/ 同样读硬音浊爆破 /ɡ/。'
    },
    {
      qid: 'a406_5',
      type: 'audio_pick',
      prompt: '听目标词，辨认 /ɡ/ 音：',
      lexemeId: 'en_goal',
      phoneme: '/ɡ/',
      options: ['goal', 'coal', 'pole', 'toll'],
      answer: 0,
      explain: 'goal /ɡoʊl/ 词首为浊爆破 /ɡ/，区别于清爆破 coal /koʊl/。'
    },
    {
      qid: 'a406_6',
      type: 'rule_choice',
      prompt: '发浊爆破音 /ɡ/ 时，它与清爆破音 /k/ 的核心区别是什么？',
      lexemeId: 'en_bag',
      phoneme: '/ɡ/',
      options: [
        '舌位完全不同，/ɡ/ 用舌尖发',
        '舌后部抵住软腭的部位相同，但 /ɡ/ 声带震动且无强送气',
        '/ɡ/ 只能出现在单词结尾',
        '/ɡ/ 发音时气流必须全部从鼻腔流出'
      ],
      answer: 1,
      explain: '/k/ 与 /ɡ/ 是同部位清浊对立，词尾如 bag /bæɡ/ 还会拉长前面的元音。'
    },
    {
      qid: 'a406_7',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/ɛɡ/）：',
      lexemeId: 'en_egg',
      phoneme: '/ɡ/',
      answerText: 'egg',
      explain: 'egg /ɛɡ/：词尾 gg 发单浊爆破音 /ɡ/，轻收不拖音。'
    },
    {
      qid: 'a406_8',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/ɡreɪd/）：',
      lexemeId: 'en_grade',
      phoneme: '/ɡ/',
      answerText: 'grade',
      explain: 'grade /ɡreɪd/：/ɡ/ 与 /r/ 流畅连缀，中间不插多余元音。'
    }
  ],

  // EN-A4-07: 美音特色：t 闪音 /ɾ/ (qCount: 9, requiresPregeneratedAudio: true)
  'EN-A4-07': [
    {
      qid: 'a407_1',
      type: 'audio_pick',
      prompt: '听美式闪音 /ɾ/，选出你听到的单词：',
      lexemeId: 'en_water',
      phoneme: '/ɾ/',
      options: ['water', 'waiter', 'wall', 'work'],
      answer: 0,
      flapHint: true,
      explain: '美音 water /ˈwɔːɾɚ/ 中 t 位于元音间且后接非重读音节，轻弹成闪音 /ɾ/。'
    },
    {
      qid: 'a407_2',
      type: 'audio_pick',
      prompt: '听目标词，辨认美式闪音 /ɾ/：',
      lexemeId: 'en_better',
      phoneme: '/ɾ/',
      options: ['bed', 'better', 'best', 'bitter'],
      answer: 1,
      flapHint: true,
      explain: 'better /ˈbɛɾɚ/ 中的 tt 轻弹成 /ɾ/，听感接近极轻的 /d/。'
    },
    {
      qid: 'a407_3',
      type: 'audio_pick',
      prompt: '听目标词（含省 /j/ 与闪音 /ɾ/）：',
      lexemeId: 'en_duty',
      phoneme: '/ɾ/',
      options: ['dirty', 'date', 'duty', 'daily'],
      answer: 2,
      flapHint: true,
      explain: '美音 duty /ˈduːɾi/ 同时体现了 d 后省 /j/ 与 t 闪音 /ɾ/。'
    },
    {
      qid: 'a407_4',
      type: 'audio_pick',
      prompt: '听美式闪音 /ɾ/，选出你听到的单词：',
      lexemeId: 'en_city',
      phoneme: '/ɾ/',
      options: ['sit', 'seat', 'setting', 'city'],
      answer: 3,
      flapHint: true,
      explain: 'city /ˈsɪɾi/ 处于两个元音之间且后音节非重读，美音读轻弹 /ɾ/。'
    },
    {
      qid: 'a407_5',
      type: 'audio_pick',
      prompt: '听目标词，辨认美式闪音 /ɾ/：',
      lexemeId: 'en_bottle',
      phoneme: '/ɾ/',
      options: ['bottle', 'battle', 'butter', 'bitter'],
      answer: 0,
      flapHint: true,
      explain: 'bottle /ˈbɑːɾəl/ 中间 tt 轻弹为闪音 /ɾ/，后接成音节暗 l。'
    },
    {
      qid: 'a407_6',
      type: 'audio_pick',
      prompt: '听目标词，辨认美式闪音 /ɾ/：',
      lexemeId: 'en_meeting',
      phoneme: '/ɾ/',
      options: ['eating', 'meeting', 'meaning', 'reading'],
      answer: 1,
      flapHint: true,
      explain: 'meeting /ˈmiːɾɪŋ/ 中 t 位于长元音 /iː/ 与非重读 /ɪ/ 之间，美音读 /ɾ/。'
    },
    {
      qid: 'a407_7',
      type: 'rule_choice',
      prompt: '美式英语中，字母 t 或 d 在什么条件下最常变成闪音 /ɾ/？',
      lexemeId: 'en_water',
      phoneme: '/ɾ/',
      options: [
        '位于词首重读音节开头（如 time）',
        '位于两个元音之间，且后面的音节是非重读音节（如 water, city）',
        '位于句末停顿前的词尾位置',
        '紧跟在字母 s 后面时（如 stop）'
      ],
      answer: 1,
      explain: '元音间（含 r 后）且后接非重读音节是美式闪音 /ɾ/ 最核心的触发条件。'
    },
    {
      qid: 'a407_8',
      type: 'rule_choice',
      prompt: '为什么美式英语里 writer 和 rider 听起来几乎一样？',
      lexemeId: 'en_writer',
      phoneme: '/ɾ/',
      options: [
        '因为两词末尾的 -er 都不发音',
        '因为美音把两词中间非重读的 t 和 d 都轻弹成了闪音 /ɾ/（/ˈraɪɾɚ/）',
        '因为两词都没有重音节',
        '因为美音省略了词首的 r'
      ],
      answer: 1,
      explain: 'writer /ˈraɪɾɚ/ 与 rider /ˈraɪɾɚ/ 在美音中都触发闪音（细微差异主要在前面双元音时长）。'
    },
    {
      qid: 'a407_9',
      type: 'dictation',
      prompt: '听美式闪音拼写该单词（音标提示：/ˈbɪɾɚ/）：',
      lexemeId: 'en_bitter',
      phoneme: '/ɾ/',
      answerText: 'bitter',
      flapHint: true,
      explain: 'bitter /ˈbɪɾɚ/：虽然听起来像轻 d，但拼写为双写 tt。'
    }
  ],

  // EN-A4-08: 易混对比：爆破音清浊对比 (qCount: 10)
  'EN-A4-08': [
    {
      qid: 'a408_1',
      type: 'minimal_pair',
      prompt: '听音区分清爆破 /p/ 与浊爆破 /b/：',
      lexemeId: 'en_pig',
      pairId: 'en_big',
      phoneme: '/p/-/b/',
      options: ['pig', 'big'],
      answer: 0,
      explain: 'pig /pɪɡ/ 强送气清爆破；big /bɪɡ/ 声带震动浊爆破。'
    },
    {
      qid: 'a408_2',
      type: 'minimal_pair',
      prompt: '听音区分清爆破 /p/ 与浊爆破 /b/：',
      lexemeId: 'en_big',
      pairId: 'en_pig',
      phoneme: '/p/-/b/',
      options: ['pig', 'big'],
      answer: 1,
      explain: 'big /bɪɡ/ 词首气流柔和、喉部震动。'
    },
    {
      qid: 'a408_3',
      type: 'minimal_pair',
      prompt: '听音区分清爆破 /t/ 与浊爆破 /d/：',
      lexemeId: 'en_ten',
      pairId: 'en_den',
      phoneme: '/t/-/d/',
      options: ['ten', 'den'],
      answer: 0,
      explain: 'ten /tɛn/ 舌尖齿龈强送气清爆破；den /dɛn/ 为浊爆破。'
    },
    {
      qid: 'a408_4',
      type: 'minimal_pair',
      prompt: '听音区分清爆破 /t/ 与浊爆破 /d/：',
      lexemeId: 'en_den',
      pairId: 'en_ten',
      phoneme: '/t/-/d/',
      options: ['ten', 'den'],
      answer: 1,
      explain: 'den /dɛn/ 词首 /d/ 声带震动，无强气流冲出。'
    },
    {
      qid: 'a408_5',
      type: 'minimal_pair',
      prompt: '听音区分清爆破 /k/ 与浊爆破 /ɡ/：',
      lexemeId: 'en_cap',
      pairId: 'en_gap',
      phoneme: '/k/-/ɡ/',
      options: ['cap', 'gap'],
      answer: 0,
      explain: 'cap /kæp/ 软腭强送气清爆破；gap /ɡæp/ 声带震动浊爆破。'
    },
    {
      qid: 'a408_6',
      type: 'minimal_pair',
      prompt: '听音区分清爆破 /k/ 与浊爆破 /ɡ/：',
      lexemeId: 'en_gap',
      pairId: 'en_cap',
      phoneme: '/k/-/ɡ/',
      options: ['cap', 'gap'],
      answer: 1,
      explain: 'gap /ɡæp/ 开头发硬音浊爆破 /ɡ/。'
    },
    {
      qid: 'a408_7',
      type: 'minimal_pair',
      prompt: '听音区分 /p/ 与 /b/（pack vs back）：',
      lexemeId: 'en_pack',
      phoneme: '/p/-/b/',
      options: ['pack', 'back'],
      answer: 0,
      explain: 'pack /pæk/ 强送气开头；back /bæk/ 浊爆破开头。'
    },
    {
      qid: 'a408_8',
      type: 'minimal_pair',
      prompt: '听音区分 /ɡ/ 与 /k/（gold vs cold）：',
      lexemeId: 'en_cold',
      phoneme: '/k/-/ɡ/',
      options: ['gold', 'cold'],
      answer: 1,
      explain: 'cold /koʊld/ 为清爆破 /k/ 开头；gold /ɡoʊld/ 为浊爆破 /ɡ/ 开头。'
    },
    {
      qid: 'a408_9',
      type: 'minimal_pair',
      prompt: '听音区分词尾 /d/ 与 /t/（bed vs bet）：',
      lexemeId: 'en_bed',
      phoneme: '/t/-/d/',
      options: ['bed', 'bet'],
      answer: 0,
      explain: 'bed /bɛd/ 词尾浊辅音让 /ɛ/ 略长；bet /bɛt/ 的 /ɛ/ 被清辅音更快截断。'
    },
    {
      qid: 'a408_10',
      type: 'rule_choice',
      prompt: '在词尾（如 bed vs bet），英语母语者主要靠什么线索分辨浊爆破音和清爆破音？',
      lexemeId: 'en_bed',
      phoneme: '/p/-/b/ /t/-/d/ /k/-/ɡ/',
      options: [
        '浊爆破音前的元音通常略长，清爆破音前的元音被更快截断',
        '浊爆破音末尾必须额外拖出一个“额”音',
        '清爆破音前必须停顿两秒再读',
        '两词词尾在美式英语中完全无法区分'
      ],
      answer: 0,
      explain: '美音词尾爆破音常轻收，因此前元音时长差异是听辨词尾清浊的关键线索。'
    }
  ],

  // EN-A4-09: 单元复习：爆破音与闪音 (qCount: 12)
  'EN-A4-09': [
    {
      qid: 'a409_1',
      type: 'audio_pick',
      prompt: '综合听辨：选出你听到的单词：',
      lexemeId: 'en_pig',
      phoneme: '/p/',
      options: ['pig', 'big', 'dig', 'gig'],
      answer: 0,
      explain: 'pig /pɪɡ/ 词首清爆破 /p/ 送气明显。'
    },
    {
      qid: 'a409_2',
      type: 'audio_pick',
      prompt: '综合听辨：选出你听到的单词：',
      lexemeId: 'en_big',
      phoneme: '/b/',
      options: ['pig', 'big', 'peg', 'bag'],
      answer: 1,
      explain: 'big /bɪɡ/ 词首双唇浊爆破 /b/。'
    },
    {
      qid: 'a409_3',
      type: 'audio_pick',
      prompt: '综合听辨：选出你听到的单词：',
      lexemeId: 'en_cap',
      phoneme: '/k/',
      options: ['gap', 'tap', 'cap', 'cab'],
      answer: 2,
      explain: 'cap /kæp/ 词首软腭清爆破 /k/，词尾清爆破 /p/。'
    },
    {
      qid: 'a409_4',
      type: 'audio_pick',
      prompt: '综合听辨：选出你听到的单词：',
      lexemeId: 'en_gap',
      phoneme: '/ɡ/',
      options: ['cap', 'tap', 'map', 'gap'],
      answer: 3,
      explain: 'gap /ɡæp/ 词首软腭浊爆破 /ɡ/。'
    },
    {
      qid: 'a409_5',
      type: 'audio_pick',
      prompt: '综合听辨美式闪音 /ɾ/：选出你听到的单词：',
      lexemeId: 'en_water',
      phoneme: '/ɾ/',
      options: ['water', 'waiter', 'worker', 'winter'],
      answer: 0,
      flapHint: true,
      explain: 'water /ˈwɔːɾɚ/ 中间 t 轻弹为闪音 /ɾ/。'
    },
    {
      qid: 'a409_6',
      type: 'audio_pick',
      prompt: '综合听辨美式闪音 /ɾ/：选出你听到的单词：',
      lexemeId: 'en_better',
      phoneme: '/ɾ/',
      options: ['bitter', 'better', 'butter', 'batter'],
      answer: 1,
      flapHint: true,
      explain: 'better /ˈbɛɾɚ/ 为短元音 /ɛ/ 加闪音 /ɾ/ 与词尾卷舌 /ɚ/。'
    },
    {
      qid: 'a409_7',
      type: 'minimal_pair',
      prompt: '听音区分 /b/ 与 /p/（bay vs pay）：',
      lexemeId: 'en_pay',
      phoneme: '/p/-/b/',
      options: ['bay', 'pay'],
      answer: 1,
      explain: 'pay /peɪ/ 词首清爆破强送气；bay /beɪ/ 词首浊爆破震声带。'
    },
    {
      qid: 'a409_8',
      type: 'minimal_pair',
      prompt: '听音区分 /k/ 与 /ɡ/（card vs guard）：',
      lexemeId: 'en_card',
      phoneme: '/k/-/ɡ/',
      options: ['card', 'guard'],
      answer: 0,
      explain: 'card /kɑːrd/ 词首清爆破 /k/；guard /ɡɑːrd/ 词首浊爆破 /ɡ/。'
    },
    {
      qid: 'a409_9',
      type: 'mapping_match',
      prompt: '下面哪一组单词在美式英语中都包含 t 闪音 /ɾ/？',
      lexemeId: 'en_waiter',
      phoneme: '/ɾ/',
      options: [
        'ten, time, take',
        'water, city, waiter',
        'pen, pig, park',
        'cap, gap, bag'
      ],
      answer: 1,
      explain: 'water /ˈwɔːɾɚ/、city /ˈsɪɾi/、waiter /ˈweɪɾɚ/ 均满足元音间非重读闪音条件。'
    },
    {
      qid: 'a409_10',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/tɛn/）：',
      lexemeId: 'en_ten',
      phoneme: '/t/',
      answerText: 'ten',
      explain: 'ten /tɛn/：词首清爆破 /t/ 接短元音 /ɛ/。'
    },
    {
      qid: 'a409_11',
      type: 'dictation',
      prompt: '听美式闪音拼写该单词（音标提示：/ˈsɪɾi/）：',
      lexemeId: 'en_city',
      phoneme: '/ɾ/',
      answerText: 'city',
      flapHint: true,
      explain: 'city /ˈsɪɾi/：中间 t 在美音中轻弹为闪音 /ɾ/。'
    },
    {
      qid: 'a409_12',
      type: 'dictation',
      prompt: '听音拼写该单词（音标提示：/ɡʊd/）：',
      lexemeId: 'en_good',
      phoneme: '/ɡ/',
      answerText: 'good',
      explain: 'good /ɡʊd/：词首浊爆破 /ɡ/，词尾浊爆破 /d/ 轻收。'
    }
  ]
};