// ============================================================
// LEVELS: EN-A1 美式短元音（8 关，共 71 题）
// 规范：General American；统一 /ɛ/、保留长音 ː；听辨仅用完整单词；
//       最小对立对仅差一个音素；答题中不显示中文释义；所有 lexemeId 均已存在
// ============================================================

export const LEVEL_QUESTIONS = {
  // EN-A1-01: 短元音 /ɪ/ (qCount: 8)
  'EN-A1-01': [
    { qid:'a101_1', type:'audio_pick', prompt:'听目标词，选出含短元音 /ɪ/ 的单词：', lexemeId:'en_sit', phoneme:'/ɪ/', options:['sit','seat','set','sat'], answer:0, explain:'sit /sɪt/ 嘴唇放松短促发 /ɪ/，区别于紧绷长音 seat /siːt/。' },
    { qid:'a101_2', type:'audio_pick', prompt:'听目标词，选出你听到的单词：', lexemeId:'en_ship', phoneme:'/ɪ/', options:['sheep','ship','shop','shape'], answer:1, explain:'ship /ʃɪp/ 元音短促放松，不拉长成 sheep /ʃiːp/。' },
    { qid:'a101_3', type:'audio_pick', prompt:'听目标词，辨认 /ɪ/ 音：', lexemeId:'en_pig', phoneme:'/ɪ/', options:['peg','pug','pig','pack'], answer:2, explain:'pig /pɪɡ/ 为闭音节短音 i，发松弛短元音 /ɪ/。' },
    { qid:'a101_4', type:'audio_pick', prompt:'听目标词，选出你听到的单词：', lexemeId:'en_big', phoneme:'/ɪ/', options:['bag','beg','bug','big'], answer:3, explain:'big /bɪɡ/ 含高前松弛短元音 /ɪ/。' },
    { qid:'a101_5', type:'audio_pick', prompt:'听目标词，辨认 /ɪ/ 音：', lexemeId:'en_fish', phoneme:'/ɪ/', options:['fish','fresh','flash','flush'], answer:0, explain:'fish /fɪʃ/ 中字母 i 发短元音 /ɪ/，词尾 sh 发 /ʃ/。' },
    { qid:'a101_6', type:'rule_choice', prompt:'发美式短元音 /ɪ/ 时，最关键的口型要点是什么？', lexemeId:'en_sit', phoneme:'/ɪ/', options:['嘴唇自然放松微张、发音短促，不要拉紧嘴角拖长','嘴角用力向两侧拉成微笑状并拉长','下巴大幅压低、嘴角横向拉宽','双唇收紧向前撅成小圆'], answer:0, explain:'/ɪ/ 与 /iː/ 的核心差别不仅是时长，更是“放松 vs 紧绷”。' },
    { qid:'a101_7', type:'dictation', prompt:'听音拼写该单词（音标提示：/sɪp/）：', lexemeId:'en_sip', phoneme:'/ɪ/', answerText:'sip', explain:'sip /sɪp/：s + 短 i(/ɪ/) + p。' },
    { qid:'a101_8', type:'dictation', prompt:'听音拼写该单词（音标提示：/zɪp/）：', lexemeId:'en_zip', phoneme:'/ɪ/', answerText:'zip', explain:'zip /zɪp/：词首浊摩擦 /z/ 接短元音 /ɪ/。' }
  ],

  // EN-A1-02: 短元音 /ɛ/ (qCount: 8)
  'EN-A1-02': [
    { qid:'a102_1', type:'audio_pick', prompt:'听目标词，选出含短元音 /ɛ/ 的单词：', lexemeId:'en_bed', phoneme:'/ɛ/', options:['bed','bad','bid','bud'], answer:0, explain:'bed /bɛd/ 下巴微降约一指宽，发清晰前短元音 /ɛ/。' },
    { qid:'a102_2', type:'audio_pick', prompt:'听目标词，选出你听到的单词：', lexemeId:'en_pen', phoneme:'/ɛ/', options:['pan','pen','pin','pain'], answer:1, explain:'pen /pɛn/ 短促平稳不滑动，区别于 pan /pæn/ 与 pain /peɪn/。' },
    { qid:'a102_3', type:'audio_pick', prompt:'听目标词，辨认 /ɛ/ 音：', lexemeId:'en_set', phoneme:'/ɛ/', options:['sit','sat','set','seat'], answer:2, explain:'set /sɛt/ 舌位比 sit /sɪt/ 略低，开口比 sat /sæt/ 小。' },
    { qid:'a102_4', type:'audio_pick', prompt:'听目标词，选出你听到的单词：', lexemeId:'en_ten', phoneme:'/ɛ/', options:['tan','tin','ton','ten'], answer:3, explain:'ten /tɛn/ 中闭音节字母 e 稳发短元音 /ɛ/。' },
    { qid:'a102_5', type:'audio_pick', prompt:'听目标词，辨认 /ɛ/ 音：', lexemeId:'en_desk', phoneme:'/ɛ/', options:['desk','disk','dusk','task'], answer:0, explain:'desk /dɛsk/ 发前短元音 /ɛ/，词尾清晰带出 /sk/。' },
    { qid:'a102_6', type:'rule_choice', prompt:'发短元音 /ɛ/ 时，口型开口度大约应该是多大？', lexemeId:'en_bed', phoneme:'/ɛ/', options:['下巴微降约一指宽，双唇自然放平不滑动','下巴压到底、嘴角夸张拉宽约两指','双唇收圆向前突出','嘴角拉紧发长音 /iː/'], answer:0, explain:'本站全站统一将此音写作 /ɛ/，下巴微降一指宽即可读准。' },
    { qid:'a102_7', type:'dictation', prompt:'听音拼写该单词（音标提示：/ɛɡ/）：', lexemeId:'en_egg', phoneme:'/ɛ/', answerText:'egg', explain:'egg /ɛɡ/：词首短元音 /ɛ/ 接双写 gg(/ɡ/)。' },
    { qid:'a102_8', type:'dictation', prompt:'听音拼写该单词（音标提示：/ɡɛt/）：', lexemeId:'en_get', phoneme:'/ɛ/', answerText:'get', explain:'get /ɡɛt/：硬音 /ɡ/ + 短元音 /ɛ/ + /t/。' }
  ],

  // EN-A1-03: 短元音 /æ/ (qCount: 8)
  'EN-A1-03': [
    { qid:'a103_1', type:'audio_pick', prompt:'听目标词，选出含大口梅花音 /æ/ 的单词：', lexemeId:'en_bad', phoneme:'/æ/', options:['bad','bed','bud','bid'], answer:0, explain:'bad /bæd/ 下巴压低、嘴角向两侧拉宽发大口 /æ/。' },
    { qid:'a103_2', type:'audio_pick', prompt:'听目标词，选出你听到的单词：', lexemeId:'en_cap', phoneme:'/æ/', options:['cop','cap','cup','kip'], answer:1, explain:'cap /kæp/ 是典型的闭音节短 a，发前低元音 /æ/。' },
    { qid:'a103_3', type:'audio_pick', prompt:'听目标词，辨认 /æ/ 音：', lexemeId:'en_bag', phoneme:'/æ/', options:['big','beg','bag','bug'], answer:2, explain:'bag /bæɡ/ 开口大且扁平，词尾浊音 /ɡ/ 使 /æ/ 略显饱满。' },
    { qid:'a103_4', type:'audio_pick', prompt:'听目标词，选出你听到的单词：', lexemeId:'en_man', phoneme:'/æ/', options:['men','min','main','man'], answer:3, explain:'man /mæn/ 嘴角拉开压低下巴，区别于 men /mɛn/。' },
    { qid:'a103_5', type:'audio_pick', prompt:'听目标词，辨认 /æ/ 音：', lexemeId:'en_fan', phoneme:'/æ/', options:['fan','fun','fin','fen'], answer:0, explain:'fan /fæn/ 唇齿清摩擦 /f/ 接大口梅花音 /æ/。' },
    { qid:'a103_6', type:'rule_choice', prompt:'如何准确发出美式大口梅花音 /æ/（如 bad, cap, bag）？', lexemeId:'en_bad', phoneme:'/æ/', options:['舌尖抵下齿，下巴明显压低，同时嘴角向两侧横向拉开','双唇自然收圆向前撅起','下巴几乎不动，轻轻带过','把舌尖卷向硬腭后方'], answer:0, explain:'做到“下巴压低 + 嘴角拉宽”两个动作，/æ/ 就不会混成 /ɛ/。' },
    { qid:'a103_7', type:'dictation', prompt:'听音拼写该单词（音标提示：/mæp/）：', lexemeId:'en_map', phoneme:'/æ/', answerText:'map', explain:'map /mæp/：m + 短 a(/æ/) + p。' },
    { qid:'a103_8', type:'dictation', prompt:'听音拼写该单词（音标提示：/fæst/）：', lexemeId:'en_fast', phoneme:'/æ/', answerText:'fast', explain:'fast /fæst/：美音发前梅花音 /æ/（英音常读后长音 /ɑː/）。' }
  ],

  // EN-A1-04: 短元音 /ʌ/ (qCount: 8)
  'EN-A1-04': [
    { qid:'a104_1', type:'audio_pick', prompt:'听目标词，选出含短央元音 /ʌ/ 的单词：', lexemeId:'en_cup', phoneme:'/ʌ/', options:['cup','cop','cap','kip'], answer:0, explain:'cup /kʌp/ 口腔放松短促发 /ʌ/，开口明显小于美式 cop /kɑːp/。' },
    { qid:'a104_2', type:'audio_pick', prompt:'听目标词，选出你听到的单词：', lexemeId:'en_hut', phoneme:'/ʌ/', options:['hot','hut','hat','hit'], answer:1, explain:'hut /hʌt/ 短促靠中后，区别于大口 hot /hɑːt/ 与 hat /hæt/。' },
    { qid:'a104_3', type:'audio_pick', prompt:'听目标词，辨认 /ʌ/ 音：', lexemeId:'en_bus', phoneme:'/ʌ/', options:['boss','bass','bus','base'], answer:2, explain:'bus /bʌs/ 中闭音节 u 发短促放松的 /ʌ/。' },
    { qid:'a104_4', type:'audio_pick', prompt:'听目标词，选出你听到的单词：', lexemeId:'en_bud', phoneme:'/ʌ/', options:['bad','bed','bird','bud'], answer:3, explain:'bud /bʌd/ 不卷舌也不拉宽嘴角，区别于 bird /bɝd/ 与 bad /bæd/。' },
    { qid:'a104_5', type:'audio_pick', prompt:'听目标词，辨认 /ʌ/ 音：', lexemeId:'en_lunch', phoneme:'/ʌ/', options:['lunch','launch','latch','lurch'], answer:0, explain:'lunch /lʌntʃ/ 中 u 发短央元音 /ʌ/，词尾 ch 发 /tʃ/。' },
    { qid:'a104_6', type:'rule_choice', prompt:'关于美式短元音 /ʌ/ 的发音特点与常见拼写，哪项正确？', lexemeId:'en_come', phoneme:'/ʌ/', options:['口腔自然放松短促发声，常见拼写为 u(cup, bus) 及少数 o(come, love, money)','必须用力拉长并卷舌','双唇必须收紧成极小圆圈','只有拼作 a 的词才发 /ʌ/'], answer:0, explain:'/ʌ/ 像轻叹一声短促的“啊”，常见于 cup/hut/bus 及高频词 come/love/money。' },
    { qid:'a104_7', type:'dictation', prompt:'听音拼写该单词（音标提示：/sʌn/）：', lexemeId:'en_sun', phoneme:'/ʌ/', answerText:'sun', explain:'sun /sʌn/：s + 短 u(/ʌ/) + n。' },
    { qid:'a104_8', type:'dictation', prompt:'听音拼写该单词（音标提示：/rʌn/）：', lexemeId:'en_run', phoneme:'/ʌ/', answerText:'run', explain:'run /rʌn/：卷舌 /r/ + 短 u(/ʌ/) + n。' }
  ],

  // EN-A1-05: 短元音 /ʊ/ (qCount: 8)
  'EN-A1-05': [
    { qid:'a105_1', type:'audio_pick', prompt:'听目标词，选出含松圆唇短音 /ʊ/ 的单词：', lexemeId:'en_full', phoneme:'/ʊ/', options:['full','fool','fall','fill'], answer:0, explain:'full /fʊl/ 双唇微圆放松、发音短促，区别于紧撅嘴的 fool /fuːl/。' },
    { qid:'a105_2', type:'audio_pick', prompt:'听目标词，选出你听到的单词：', lexemeId:'en_look', phoneme:'/ʊ/', options:['luck','look','lock','loop'], answer:1, explain:'look /lʊk/ 中 oo 在 k 前稳定发短元音 /ʊ/。' },
    { qid:'a105_3', type:'audio_pick', prompt:'听目标词，辨认 /ʊ/ 音：', lexemeId:'en_good', phoneme:'/ʊ/', options:['gold','got','good','guide'], answer:2, explain:'good /ɡʊd/ 中双写 oo 发短促松圆唇音 /ʊ/。' },
    { qid:'a105_4', type:'audio_pick', prompt:'听目标词，选出你听到的单词：', lexemeId:'en_book', phoneme:'/ʊ/', options:['back','buck','bike','book'], answer:3, explain:'book /bʊk/ 同样满足“oo+k 读短 /ʊ/”的高频规律。' },
    { qid:'a105_5', type:'audio_pick', prompt:'听目标词，辨认词首音节中的 /ʊ/：', lexemeId:'en_sugar', phoneme:'/ʊ/', options:['sugar','sober','super','summer'], answer:0, explain:'sugar /ˈʃʊɡɚ/ 首音节 s 读 /ʃ/，u 读短圆唇 /ʊ/。' },
    { qid:'a105_6', type:'rule_choice', prompt:'发短元音 /ʊ/ 时，最需要和长元音 /uː/ 区分开的动作是什么？', lexemeId:'en_full', phoneme:'/ʊ/', options:['/ʊ/ 嘴唇微圆放松且短促，不要像 /uː/ 那样把双唇撅得很紧很小','/ʊ/ 必须把嘴角向两侧拉成微笑','/ʊ/ 发音时舌尖必须伸出牙齿','两者口型和时长完全一样'], answer:0, explain:'记住“松圆短 /ʊ/（full, book）vs 紧小圆长 /uː/（fool, food）”。' },
    { qid:'a105_7', type:'dictation', prompt:'听音拼写该单词（音标提示：/ɡʊd/）：', lexemeId:'en_good', phoneme:'/ʊ/', answerText:'good', explain:'good /ɡʊd/：短促松圆唇 /ʊ/，词尾浊爆破 /d/ 轻收。' },
    { qid:'a105_8', type:'dictation', prompt:'听音拼写该单词（音标提示：/lʊk/）：', lexemeId:'en_look', phoneme:'/ʊ/', answerText:'look', explain:'look /lʊk/：oo 在 k 前稳读短 /ʊ/。' }
  ],

  // EN-A1-06: 弱元音 /ə/ (qCount: 9)
  'EN-A1-06': [
    { qid:'a106_1', type:'audio_pick', prompt:'听目标词，辨认首音节弱读 /ə/（Schwa）：', lexemeId:'en_about', phoneme:'/ə/', options:['about','abroad','above','aboard'], answer:0, explain:'about /əˈbaʊt/ 首音节 a 处于非重读位，弱化为极轻的 /ə/。' },
    { qid:'a106_2', type:'audio_pick', prompt:'听目标词，辨认尾音节弱读 /ə/：', lexemeId:'en_important', phoneme:'/ə/', options:['import','important','airport','report'], answer:1, explain:'important /ɪmˈpɔːrtənt/ 末音节 -tant 弱读成轻快的 /tənt/。' },
    { qid:'a106_3', type:'audio_pick', prompt:'听目标词，辨认首音节弱读 /ə/：', lexemeId:'en_today', phoneme:'/ə/', options:['tonight','together','today','tomorrow'], answer:2, explain:'today /təˈdeɪ/ 中非重读的 to 轻弱成 /tə/，迅速滑向重读 DAY。' },
    { qid:'a106_4', type:'audio_pick', prompt:'听目标词，辨认首音节弱读 /ə/：', lexemeId:'en_arrive', phoneme:'/ə/', options:['alive','agree','around','arrive'], answer:3, explain:'arrive /əˈraɪv/ 开头弱读 /ə/，主重音落在 RIVE。' },
    { qid:'a106_5', type:'audio_pick', prompt:'听目标词，辨认第二音节弱读 /ə/：', lexemeId:'en_problem', phoneme:'/ə/', options:['problem','program','product','progress'], answer:0, explain:'problem /ˈprɑːbləm/ 尾音节 -blem 弱读为 /bləm/。' },
    { qid:'a106_6', type:'audio_pick', prompt:'听目标词，辨认尾音节弱读 /ə/：', lexemeId:'en_open', phoneme:'/ə/', options:['often','open','option','oven'], answer:1, explain:'open /ˈoʊpən/ 第二音节 -pen 弱化为极轻的 /pən/。' },
    { qid:'a106_7', type:'rule_choice', prompt:'关于英语最高频中央弱音 Schwa（/ə/），哪项描述完全正确？', lexemeId:'en_about', phoneme:'/ə/', options:['只出现在非重读音节中，口腔完全放松极轻带过，任何元音字母(a/e/i/o/u)都可能弱化成 /ə/','永远只由字母 a 拼写发出','只出现在单词的重读音节里','发音时要尽量拉长且音量最大'], answer:0, explain:'记住：a(about)、e(open/problem)、i(family)、o(today/tomorrow)、u(support) 在非重读位都能弱化成 /ə/。' },
    { qid:'a106_8', type:'mapping_match', prompt:'下面哪一组单词全部包含非重读弱元音 /ə/？', lexemeId:'en_family', phoneme:'/ə/', options:['about, important, today, family, problem','sit, bed, bad, cup, full','sheep, hot, fool, bird','make, time, voice, now, no'], answer:0, explain:'多音节词里的非重读音节是 /ə/ 最常出现的地方。' },
    { qid:'a106_9', type:'dictation', prompt:'听音拼写该单词，注意首音节弱读 /ə/（音标提示：/əˈbaʊt/）：', lexemeId:'en_about', phoneme:'/ə/', answerText:'about', explain:'about /əˈbaʊt/：首音节弱读 /ə/，重读音节 ou 发 /aʊ/。' }
  ],

  // EN-A1-07: 易混对比：/æ/ vs /ɛ/ & /ɪ/ vs /ɛ/ (qCount: 10)
  'EN-A1-07': [
    { qid:'a107_1', type:'minimal_pair', prompt:'听音区分大口 /æ/ 与前短音 /ɛ/（bad vs bed）：', lexemeId:'en_bad', pairId:'en_bed', phoneme:'/æ/-/ɛ/', options:['bad','bed'], answer:0, explain:'bad /bæd/ 下巴压低嘴角拉宽；bed /bɛd/ 下巴仅微降一指宽。' },
    { qid:'a107_2', type:'minimal_pair', prompt:'听音区分大口 /æ/ 与前短音 /ɛ/（bad vs bed）：', lexemeId:'en_bed', pairId:'en_bad', phoneme:'/æ/-/ɛ/', options:['bad','bed'], answer:1, explain:'bed /bɛd/ 为前短元音 /ɛ/，开口比 bad 小。' },
    { qid:'a107_3', type:'minimal_pair', prompt:'听音区分短音 /ɪ/ 与 /ɛ/（sit vs set）：', lexemeId:'en_sit', pairId:'en_set', phoneme:'/ɪ/-/ɛ/', options:['sit','set'], answer:0, explain:'sit /sɪt/ 舌位更高、嘴型更收拢；set /sɛt/ 下巴略降。' },
    { qid:'a107_4', type:'minimal_pair', prompt:'听音区分短音 /ɪ/ 与 /ɛ/（sit vs set）：', lexemeId:'en_set', pairId:'en_sit', phoneme:'/ɪ/-/ɛ/', options:['sit','set'], answer:1, explain:'set /sɛt/ 开口略大于 sit /sɪt/，发清晰 /ɛ/。' },
    { qid:'a107_5', type:'minimal_pair', prompt:'听音区分 /æ/ 与 /ɛ/（pan vs pen）：', lexemeId:'en_pen', phoneme:'/æ/-/ɛ/', options:['pan','pen'], answer:1, explain:'pen /pɛn/ 发 /ɛ/；pan /pæn/ 发大口 /æ/，两词仅差一个元音。' },
    { qid:'a107_6', type:'minimal_pair', prompt:'听音区分 /æ/ 与 /ɛ/（man vs men）：', lexemeId:'en_man', phoneme:'/æ/-/ɛ/', options:['man','men'], answer:0, explain:'man /mæn/ 嘴巴明显压低拉宽；men /mɛn/ 开口更小。' },
    { qid:'a107_7', type:'minimal_pair', prompt:'听音区分 /ɪ/ 与 /ɛ/（pig vs peg）：', lexemeId:'en_pig', phoneme:'/ɪ/-/ɛ/', options:['pig','peg'], answer:0, explain:'pig /pɪɡ/ 为高前短音 /ɪ/；peg /pɛɡ/ 为中前短音 /ɛ/。' },
    { qid:'a107_8', type:'minimal_pair', prompt:'听音区分 /ɪ/ 与 /ɛ/（tin vs ten）：', lexemeId:'en_ten', phoneme:'/ɪ/-/ɛ/', options:['tin','ten'], answer:1, explain:'ten /tɛn/ 发 /ɛ/；tin /tɪn/ 发更高位的 /ɪ/。' },
    { qid:'a107_9', type:'rule_choice', prompt:'按舌位由高到低、开口由小到大排列，/ɪ/、/ɛ/、/æ/ 的正确顺序是？', lexemeId:'en_bad', phoneme:'/ɪ/ → /ɛ/ → /æ/', options:['/ɪ/（最小）→ /ɛ/（约一指）→ /æ/（最大口拉宽）','/æ/（最小）→ /ɛ/（中等）→ /ɪ/（最大）','/ɛ/（最小）→ /ɪ/（中等）→ /æ/（最大）','三个音开口大小完全相同'], answer:0, explain:'想象阶梯逐级打开下巴：sit(/ɪ/) → set(/ɛ/) → sat(/æ/)，一步到位分清三音。' },
    { qid:'a107_10', type:'dictation', prompt:'听音辨别是 /æ/ 还是 /ɛ/ 并拼写（音标提示：/bɛd/）：', lexemeId:'en_bed', phoneme:'/æ/-/ɛ/', answerText:'bed', explain:'bed /bɛd/：短元音 /ɛ/ 对应字母 e。' }
  ],

  // EN-A1-08: 单元复习：美式短元音全测 (qCount: 12)
  'EN-A1-08': [
    { qid:'a108_1', type:'audio_pick', prompt:'综合听辨（/ɪ/）：选出你听到的单词：', lexemeId:'en_sit', phoneme:'/ɪ/', options:['sit','set','sat','seat'], answer:0, explain:'sit /sɪt/ 包含松弛短元音 /ɪ/。' },
    { qid:'a108_2', type:'audio_pick', prompt:'综合听辨（/ɛ/）：选出你听到的单词：', lexemeId:'en_bed', phoneme:'/ɛ/', options:['bad','bed','bud','bid'], answer:1, explain:'bed /bɛd/ 包含前短元音 /ɛ/。' },
    { qid:'a108_3', type:'audio_pick', prompt:'综合听辨（/æ/）：选出你听到的单词：', lexemeId:'en_bad', phoneme:'/æ/', options:['bed','bud','bad','bid'], answer:2, explain:'bad /bæd/ 包含大口梅花音 /æ/。' },
    { qid:'a108_4', type:'audio_pick', prompt:'综合听辨（/ʌ/）：选出你听到的单词：', lexemeId:'en_cup', phoneme:'/ʌ/', options:['cap','cop','kip','cup'], answer:3, explain:'cup /kʌp/ 包含短促央元音 /ʌ/。' },
    { qid:'a108_5', type:'audio_pick', prompt:'综合听辨（/ʊ/）：选出你听到的单词：', lexemeId:'en_full', phoneme:'/ʊ/', options:['full','fool','fall','feel'], answer:0, explain:'full /fʊl/ 包含松圆唇短元音 /ʊ/。' },
    { qid:'a108_6', type:'audio_pick', prompt:'综合听辨（/ə/）：选出首音节含弱读 /ə/ 的单词：', lexemeId:'en_about', phoneme:'/ə/', options:['apple','about','after','active'], answer:1, explain:'about /əˈbaʊt/ 首音节弱读为 /ə/。' },
    { qid:'a108_7', type:'minimal_pair', prompt:'易混对立复测（bad vs bed）：', lexemeId:'en_bad', pairId:'en_bed', phoneme:'/æ/-/ɛ/', options:['bad','bed'], answer:0, explain:'bad /bæd/ 开口更大且嘴角横向拉宽。' },
    { qid:'a108_8', type:'minimal_pair', prompt:'易混对立复测（sit vs set）：', lexemeId:'en_set', pairId:'en_sit', phoneme:'/ɪ/-/ɛ/', options:['sit','set'], answer:1, explain:'set /sɛt/ 下巴略降发 /ɛ/。' },
    { qid:'a108_9', type:'mapping_match', prompt:'下列 6 大美式短元音“音标 — 例词”全部对应正确的一项是？', lexemeId:'en_important', phoneme:'/ɪ ɛ æ ʌ ʊ ə/', options:['/ɪ/ sit · /ɛ/ pen · /æ/ cap · /ʌ/ hut · /ʊ/ look · /ə/ about','/ɪ/ seat · /ɛ/ bad · /æ/ bed · /ʌ/ cop · /ʊ/ fool','/ɪ/ cup · /ɛ/ full · /æ/ sit · /ʌ/ pen · /ʊ/ about','/ɪ/ look · /ɛ/ ship · /æ/ hut · /ʌ/ cap · /ʊ/ bed'], answer:0, explain:'6 个短元音锚点词全部对应准确。' },
    { qid:'a108_10', type:'dictation', prompt:'单元综合听写（音标提示：/ʃɪp/）：', lexemeId:'en_ship', phoneme:'/ɪ/', answerText:'ship', explain:'ship /ʃɪp/：sh + 短 i(/ɪ/) + p。' },
    { qid:'a108_11', type:'dictation', prompt:'单元综合听写（音标提示：/kæp/）：', lexemeId:'en_cap', phoneme:'/æ/', answerText:'cap', explain:'cap /kæp/：c + 短 a(/æ/) + p。' },
    { qid:'a108_12', type:'dictation', prompt:'单元综合听写（音标提示：/hʌt/）：', lexemeId:'en_hut', phoneme:'/ʌ/', answerText:'hut', explain:'hut /hʌt/：h + 短 u(/ʌ/) + t。' }
  ]
};