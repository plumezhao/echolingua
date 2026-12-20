// ============================================================
// CONTENT META: 课程大纲 v2.1 (美音 General American + 马来语)
// 共 158 关：EN 111 关（音标58 / 拼读37 / 词汇语法16）+ BM 47 关（发音16 / 词缀19 / 词汇句型12）
// 规范：全站英语统一使用 /ɛ/；长音保留 ː 并在规则卡注明美式词典常省略 ː
// ============================================================

export const STAGES = {
  en: [
    { id: 'en-ipa', name: 'A. 美式音标', short: '音标', desc: '58 关 · 逐音素突破与美式对立对' },
    { id: 'en-phonics', name: 'B. 自然拼读', short: '自然拼读', desc: '37 关 · 字母→音标→例词映射', gateStage: 'en-ipa' },
    { id: 'en-vocab', name: 'C. 词汇语法', short: '词汇语法', desc: '16 关 · CEFR A1-B2 与词根家族', gateStage: 'en-phonics' }
  ],
  ms: [
    { id: 'ms-pron', name: 'A. 发音音节', short: '发音', desc: '16 关 · 两种 e、特殊辅音与重音' },
    { id: 'ms-affix', name: 'B. 词缀引擎', short: '词缀', desc: '19 关 · meN-/ber-/ter-/di-/环缀', gateStage: 'ms-pron' },
    { id: 'ms-vocab', name: 'C. 词汇句型', short: '词汇句型', desc: '12 关 · 借词加速、量词、敬语', gateStage: 'ms-affix' }
  ]
};

export const UNITS = [
  { id: 'EN-A1', path: 'en', stageId: 'en-ipa', title: 'Unit 1 · 美式短元音', sub: '6 大短元音与弱读 /ə/' },
  { id: 'EN-A2', path: 'en', stageId: 'en-ipa', title: 'Unit 2 · 长元音与卷舌元音', sub: '含 /ɑː/、/ɝ/、/ɚ/ 与长短对立' },
  { id: 'EN-A3', path: 'en', stageId: 'en-ipa', title: 'Unit 3 · 美式 5 大双元音', sub: '/eɪ aɪ ɔɪ aʊ oʊ/' },
  { id: 'EN-A4', path: 'en', stageId: 'en-ipa', title: 'Unit 4 · 爆破音与 t 闪音', sub: '清浊爆破 + 美音特色 /ɾ/' },
  { id: 'EN-A5', path: 'en', stageId: 'en-ipa', title: 'Unit 5 · 摩擦音', sub: '9 个摩擦音与咬舌/唇齿专项对比' },
  { id: 'EN-A6', path: 'en', stageId: 'en-ipa', title: 'Unit 6 · 破擦、鼻音、边音与半元音', sub: '清晰 l/暗 l、词尾卷舌 r 与总毕业考' },
  { id: 'EN-B1', path: 'en', stageId: 'en-phonics', title: 'Unit 1 · 26 字母发音与 CVC', sub: '单音节闭音节直拼' },
  { id: 'EN-B2', path: 'en', stageId: 'en-phonics', title: 'Unit 2 · 魔法 e 与元音组合', sub: '开音节长音与常见元音字母组' },
  { id: 'EN-B3', path: 'en', stageId: 'en-phonics', title: 'Unit 3 · r 控制元音与辅音组合', sub: '含 ear/air/ure 与双辅音连缀' },
  { id: 'EN-B4', path: 'en', stageId: 'en-phonics', title: 'Unit 4 · 不发音字母与高频词尾', sub: 'kn/wr/mb 与 -tion/-ture/-ous' },
  { id: 'EN-B5', path: 'en', stageId: 'en-phonics', title: 'Unit 5 · 音节、重音与不规则词', sub: '见生词切块与拼读毕业考' },
  { id: 'EN-C1', path: 'en', stageId: 'en-vocab', title: 'Unit 1 · CEFR A1 基础生存', sub: '高频词、基础词缀与核心时态' },
  { id: 'EN-C2', path: 'en', stageId: 'en-vocab', title: 'Unit 2 · CEFR A2 社交闲聊', sub: '日常闲聊、词根家族（上）与情态' },
  { id: 'EN-C3', path: 'en', stageId: 'en-vocab', title: 'Unit 3 · CEFR B1 职场生活', sub: '工作协作、词根家族（下）与从句' },
  { id: 'EN-C4', path: 'en', stageId: 'en-vocab', title: 'Unit 4 · CEFR B2 商务与连读', sub: '深度表达、否定前缀与美式连读' },
  { id: 'BM-A1', path: 'ms', stageId: 'ms-pron', title: 'Unit 1 · 马来语元音与双元音', sub: '重点攻克 e-pepet 与 e-taling' },
  { id: 'BM-A2', path: 'ms', stageId: 'ms-pron', title: 'Unit 2 · 特殊辅音与音节重音', sub: 'c / ng / ny / kh / sy 与喉塞 k' },
  { id: 'BM-B1', path: 'ms', stageId: 'ms-affix', title: 'Unit 1 · meN- 主动前缀与鼻音同化', sub: 'p/t/k/s 脱落规则逐一击破' },
  { id: 'BM-B2', path: 'ms', stageId: 'ms-affix', title: 'Unit 2 · ber- / ter- / di- 前缀', sub: '状态、无意/最高级与被动语态' },
  { id: 'BM-B3', path: 'ms', stageId: 'ms-affix', title: 'Unit 3 · peN- 与后缀 -kan/-i/-an', sub: '使动、指向对象与名词转换' },
  { id: 'BM-B4', path: 'ms', stageId: 'ms-affix', title: 'Unit 4 · 环缀与词根全家桶', sub: 'peN-...-an / ke-...-an 与拆词毕业考' },
  { id: 'BM-C1', path: 'ms', stageId: 'ms-vocab', title: 'Unit 1 · A1 生存词汇与基础句型', sub: 'Mamak 点餐、量词方位与 tidak/bukan' },
  { id: 'BM-C2', path: 'ms', stageId: 'ms-vocab', title: 'Unit 2 · A2 租房、交通与借词加速', sub: '租房沟通、Grab/MRT 指路与英语借词' },
  { id: 'BM-C3', path: 'ms', stageId: 'ms-vocab', title: 'Unit 3 · B1 职场办事与总毕业考', sub: '供应链报表、办事凭证、连词与总验收' }
];

const RAW_LEVELS = [
  // EN-A1 (8)
  ['EN-A1-01','EN-A1','短元音 /ɪ/','/ɪ/','掌握短促松弛的 /ɪ/（sit, ship），不拖长成 /iː/',8,{lex:['en_sit','en_ship'],tip:'嘴唇放松微张，发音短促。美式词典常省略长音符号 ː，本站保留以便区分长短。'}],
  ['EN-A1-02','EN-A1','短元音 /ɛ/','/ɛ/','掌握清晰前短元音 /ɛ/（bed, pen, set）',8,{lex:['en_bed','en_pen','en_set'],tip:'下巴微降约一指宽，双唇自然放平。部分词典将该音标作斜杠 e，本站全站统一使用 /ɛ/。'}],
  ['EN-A1-03','EN-A1','短元音 /æ/','/æ/','掌握大口梅花音 /æ/（bad, cap）',8,{lex:['en_bad','en_cap'],tip:'嘴角向两侧拉开且下巴压低，舌尖抵住下齿。'}],
  ['EN-A1-04','EN-A1','短元音 /ʌ/','/ʌ/','掌握短促靠后的央元音 /ʌ/（cup, hut）',8,{lex:['en_cup','en_hut'],tip:'口腔自然放松，像轻叹一声短促的“啊”。'}],
  ['EN-A1-05','EN-A1','短元音 /ʊ/','/ʊ/','掌握松圆唇短音 /ʊ/（full, look）',8,{lex:['en_full','en_look'],tip:'嘴唇微圆但不撅紧，发音短促。'}],
  ['EN-A1-06','EN-A1','弱元音 /ə/','/ə/','认识英语最高频中央弱音 Schwa（about, important）',9,{lex:['en_about','en_important'],tip:'非重读音节里的元音大多弱化为极轻的 /ə/。'}],
  ['EN-A1-07','EN-A1','易混对比：/æ/ vs /ɛ/ & /ɪ/ vs /ɛ/','/æ/-/ɛ/ /ɪ/-/ɛ/','听辨 bad/bed、sit/set 最小对立对',10,{lex:['en_bad','en_bed','en_sit','en_set'],pairs:[['en_bad','en_bed'],['en_sit','en_set']],tip:'区分 /æ/-/ɛ/ 看下巴压低与嘴角拉开幅度（bad 比 bed 开口更大）；区分 /ɪ/-/ɛ/ 看舌位高低（sit 舌位高于 set）；全站统一使用 /ɛ/。'}],
  ['EN-A1-08','EN-A1','单元复习：美式短元音全测','/ɪ ɛ æ ʌ ʊ ə/','综合辨认全部 6 个美式短元音',12,{lex:['en_sit','en_bed','en_bad','en_cup','en_full','en_about'],tip:'6 大美式短元音均短促不拖长，非重读音节多弱化为 /ə/；美式词典常省略长音符号 ː，本站保留以便与长元音对比。'}],
  // EN-A2 (10)
  ['EN-A2-01','EN-A2','长元音 /iː/','/iː/','掌握微笑紧绷长音 /iː/（sheep, seat）',8,{lex:['en_sheep','en_seat'],tip:'嘴角用力向两侧拉开像微笑。美式词典常省略 ː。'}],
  ['EN-A2-02','EN-A2','长元音 /ɑː/（含原英音 /ɒ/）','/ɑː/','掌握美式开口后长音 /ɑː/（hot, cop）',8,{lex:['en_hot','en_cop'],tip:'英音差异：英音中 hot/box 读短圆唇 /ɒ/，美音并入开口 /ɑː/。美式词典常省略 ː。'}],
  ['EN-A2-03','EN-A2','长元音 /ɔː/','/ɔː/','掌握圆唇后长音 /ɔː/（cloth, water）',8,{lex:['en_cloth','en_water'],tip:'部分美音地区 /ɔː/ 会向 /ɑː/ 靠拢。美式词典常省略 ː。'}],
  ['EN-A2-04','EN-A2','长元音 /uː/','/uː/','掌握紧小圆唇长音 /uː/（fool, rule）',8,{lex:['en_fool','en_rule'],tip:'双唇收紧向前突出成小圆。美式词典常省略 ː。'}],
  ['EN-A2-05','EN-A2','重读卷舌元音 /ɝ/','/ɝ/','掌握美式重读卷舌元音 /ɝ/（bird, work）',8,{lex:['en_bird','en_work'],tip:'英音差异：英音对应不卷舌的 /ɜː/，美音舌尖微卷或舌根后缩。'}],
  ['EN-A2-06','EN-A2','轻读卷舌元音 /ɚ/','/ɚ/','掌握词尾非重读卷舌音 /ɚ/（teacher, water）',8,{lex:['en_teacher','en_water'],tip:'英音差异：英音词尾 -er 常读不卷舌 /ə/，美音轻带卷舌 /ɚ/。'}],
  ['EN-A2-07','EN-A2','易混对比：/iː/ vs /ɪ/','/iː/-/ɪ/','区分紧绷 /iː/ 与松弛 /ɪ/（sheep/ship, seat/sit）',10,{lex:['en_sheep','en_ship','en_seat','en_sit'],pairs:[['en_sheep','en_ship'],['en_seat','en_sit']],tip:'/iː/ 嘴角向两侧拉紧且发音较长，/ɪ/ 嘴唇放松短促；美式词典常省略 ː，区分核心是“紧绷度”而非单靠时长。'}],
  ['EN-A2-08','EN-A2','易混对比：/uː/ vs /ʊ/','/uː/-/ʊ/','区分紧圆唇 /uː/ 与松圆唇 /ʊ/（fool/full）',10,{lex:['en_fool','en_full'],pairs:[['en_fool','en_full']],tip:'/uː/ 双唇收紧前突成小圆（fool），/ʊ/ 双唇微圆放松短促（full）；美音词尾 l 均为浑厚暗 /ɫ/。'}],
  ['EN-A2-09','EN-A2','易混对比：/ɑː/ vs /ʌ/ & /ɝ/ vs /ʌ/','/ɑː/-/ʌ/ /ɝ/-/ʌ/','美音对立对：cop/cup、hot/hut、bird/bud',10,{lex:['en_cop','en_cup','en_hot','en_hut','en_bird','en_bud'],pairs:[['en_cop','en_cup'],['en_hot','en_hut'],['en_bird','en_bud']],tip:'美音 /ɑː/ 开口大（cop, hot），/ʌ/ 口腔放松短促（cup, hut），/ɝ/ 全程带清晰卷舌（bird）；英音差异：英音 hot 读圆唇 /ɒ/、bird 不卷舌。'}],
  ['EN-A2-10','EN-A2','单元复习：长元音与卷舌元音','/iː ɑː ɔː uː ɝ ɚ/','全面巩固长元音、卷舌元音与长短对比',12,{lex:['en_sheep','en_hot','en_fool','en_bird','en_teacher'],tip:'长元音紧绷饱满，美式重读/轻读卷舌分别用 /ɝ/、/ɚ/ 标注；美式词典常省略 ː，本站保留以便对照学习。'}],
  // EN-A3 (7)
  ['EN-A3-01','EN-A3','双元音 /eɪ/','/eɪ/','掌握饱满的双元音滑动 /eɪ/（make, pain）',8,{lex:['en_make','en_pain'],tip:'口型由半开前元音起点清晰滑向略闭 /ɪ/，切忌读平停在单音；美音与英音均作 /eɪ/，但美音重读音节滑动更饱满。'}],
  ['EN-A3-02','EN-A3','双元音 /aɪ/','/aɪ/','掌握 /aɪ/（time, light）',8,{lex:['en_time','en_light'],tip:'下巴先充分打开压低舌位发 /a/，再迅速收小滑向高前位 /ɪ/；美音在清辅音前（如 light）滑动会略微收紧变短。'}],
  ['EN-A3-03','EN-A3','双元音 /ɔɪ/','/ɔɪ/','掌握圆唇滑向扁唇的 /ɔɪ/（voice）',8,{lex:['en_voice'],tip:'双唇先收圆发后元音 /ɔ/，再快速展平滑向 /ɪ/，口型变化幅度大；美音与英音均作 /ɔɪ/，前半段圆唇要到位。'}],
  ['EN-A3-04','EN-A3','双元音 /aʊ/','/aʊ/','掌握大口滑向圆唇的 /aʊ/（now）',8,{lex:['en_now'],tip:'先大口发偏前的 /a/，再将双唇收圆前突滑向 /ʊ/；美音起点比英音更靠前饱满，避免只张口不收圆读成 /ɑː/。'}],
  ['EN-A3-05','EN-A3','双元音 /oʊ/','/oʊ/','掌握美式圆唇双元音 /oʊ/（no, clothe）',8,{lex:['en_no','en_clothe'],tip:'双唇先明显收圆发 /o/，再进一步收紧前突滑向 /ʊ/；英音差异：英音起点更靠中央写作 /əʊ/，美音起点更圆写作 /oʊ/。'}],
  ['EN-A3-06','EN-A3','易混对比：/eɪ/ vs /ɛ/ & /aʊ/ vs /oʊ/','/eɪ/-/ɛ/ /aʊ/-/oʊ/','避免将双元音读平：pain/pen、now/no',10,{lex:['en_pain','en_pen','en_now','en_no'],pairs:[['en_pain','en_pen'],['en_now','en_no']],tip:'双元音必须有清晰口型滑动，短元音 /ɛ/ 短促平稳不滑动；美音 /oʊ/ 起点圆唇，与大口起点的 /aʊ/ 对比鲜明。'}],
  ['EN-A3-07','EN-A3','单元复习：美式 5 大双元音','/eɪ aɪ ɔɪ aʊ oʊ/','混合听辨与跟读 5 个美式双元音',12,{lex:['en_make','en_time','en_voice','en_now','en_no'],tip:'5 大双元音均遵循“前强后轻、滑动清晰”原则；美音差异：美音没有英式不卷舌集中双元音，本单元 5 个即全部美式双元音。'}],
  // EN-A4 (9)
  ['EN-A4-01','EN-A4','清爆破音 /p/','/p/','双唇送气爆破，声带不震（pen, pig）',8,{lex:['en_pen','en_pig'],tip:'双唇紧闭蓄气后瞬间弹开强送气，手放嘴前有明显气流且声带不震；美音中 s 后（stop）几乎不送气，词尾常轻收不强爆。'}],
  ['EN-A4-02','EN-A4','浊爆破音 /b/','/b/','双唇震动声带，词尾不拖“额”音（big, bed）',8,{lex:['en_big','en_bed'],tip:'双唇紧闭后轻弹并同步震动声带，气流远弱于 /p/；美音词尾 /b/ 轻收不拖多余“额”音，并会让前面元音略微拉长。'}],
  ['EN-A4-03','EN-A4','清爆破音 /t/','/t/','舌尖抵上齿龈送气爆破（ten, time）',8,{lex:['en_ten','en_time'],tip:'舌尖紧抵上齿龈（门牙后硬脊）蓄气后送气弹开，声带不震；美音词首送气清晰，但元音间非重读位置常弱化为闪音 /ɾ/。'}],
  ['EN-A4-04','EN-A4','浊爆破音 /d/','/d/','舌尖浊爆破与词尾轻收（den, duty）',8,{lex:['en_den','en_duty'],tip:'舌尖抵上齿龈发浊爆破并震动声带，词尾轻收不拖“额”音；美音差异：美音 d 后接 u 常省 /j/（如 duty /ˈduːɾi/）。'}],
  ['EN-A4-05','EN-A4','清爆破音 /k/','/k/','舌后软腭清爆破（cap, cop）',8,{lex:['en_cap','en_cop'],tip:'舌后部抬起紧贴软腭阻断气流后清脆送气，声带不震；美音中 s 后弱送气，词尾 /k/ 常轻顿不强爆。'}],
  ['EN-A4-06','EN-A4','浊爆破音 /ɡ/','/ɡ/','舌后软腭浊爆破（gap）',8,{lex:['en_gap'],tip:'舌后部紧贴软腭发浊爆破，喉部声带震动且无强送气；美音词尾 /ɡ/（如 bag）轻收并拉长前面元音，避免拖出额外元音。'}],
  ['EN-A4-07','EN-A4','美音特色：t 闪音 /ɾ/','/ɾ/','掌握元音间非重读 t/d 轻弹闪音（water, better, duty）',9,{lex:['en_water','en_better','en_duty'],requiresPregeneratedAudio:true,tip:'舌尖轻弹一下上齿龈即离、声带轻震，听感像极轻的 /d/；英音差异：英音读清晰 /t/，美音元音间非重读 t/d 均弹成 /ɾ/。听辨依赖预生成音频，TTS 仅兜底；若听不出闪音，请在设置里选择更自然的 en-US 语音。'}],
  ['EN-A4-08','EN-A4','易混对比：爆破音清浊对比','/p/-/b/ /t/-/d/ /k/-/ɡ/','听辨 pig/big、ten/den、cap/gap 最小对立对',10,{lex:['en_pig','en_big','en_ten','en_den','en_cap','en_gap'],pairs:[['en_pig','en_big'],['en_ten','en_den'],['en_cap','en_gap']],tip:'词首清浊爆破靠“强送气 vs 声带震动”区分，词尾靠“前元音长短”分辨；美音词尾清爆破常轻顿不完全爆破，切勿额外加音。'}],
  ['EN-A4-09','EN-A4','单元复习：爆破音与闪音','/p b t d k ɡ ɾ/','综合巩固 6 爆破音与美式闪音',12,{lex:['en_pig','en_big','en_cap','en_gap','en_water','en_better'],tip:'6 大爆破音分双唇(/p b/)、齿龈(/t d/)、软腭(/k ɡ/)三组清浊对立；美音核心差异在于词尾轻收、s 后弱送气及元音间非重读闪音 /ɾ/。'}],
  // EN-A5 (13)
  ['EN-A5-01','EN-A5','清摩擦音 /f/','/f/','上齿轻咬下唇送气（fan）',8,{lex:['en_fan'],tip:'上齿轻触下唇内侧，持续送气摩擦且声带不震动；美音与英音 /f/ 发音一致，词尾如 safe 会使前元音略短于浊音 save。'}],
  ['EN-A5-02','EN-A5','浊摩擦音 /v/','/v/','上齿咬下唇震声带，区别于 /w/（van, vest）',8,{lex:['en_van','en_vest'],tip:'保持 /f/ 的上齿触下唇动作并持续震动声带，切忌用双唇收圆读成 /w/ 或双唇爆破成 /b/；美音词尾 /v/ 轻震并拉长前元音。'}],
  ['EN-A5-03','EN-A5','清咬舌音 /θ/','/θ/','舌尖轻伸上下齿间送气（think, bath, breath）',8,{lex:['en_think','en_bath','en_breath'],tip:'舌尖极轻地伸到上下门牙间，气流从缝隙持续摩擦送出、声带不震；英音差异：bath 英音读 /bɑːθ/，美音读前梅花音 /bæθ/。'}],
  ['EN-A5-04','EN-A5','浊咬舌音 /ð/','/ð/','舌尖伸齿间震声带（bathe, breathe, clothe）',8,{lex:['en_bathe','en_breathe','en_clothe'],tip:'舌尖轻放上下齿间并持续震动声带，避免退回齿龈读成 /z/ 或 /d/；英音差异：weather 等词尾在美音中带轻卷舌 /ɚ/（/ˈwɛðɚ/）。'}],
  ['EN-A5-05','EN-A5','清齿龈摩擦音 /s/','/s/','平舌送气（see, sink, sit）',8,{lex:['en_see','en_sink'],tip:'舌尖靠近但不贴死上齿龈，双唇放松微平送出尖细清气流，声带不震；美音与英音舌位相同，注意与咬舌 /θ/ 严格分家。'}],
  ['EN-A5-06','EN-A5','浊齿龈摩擦音 /z/','/z/','保持 /s/ 舌位震声带（zip, news）',8,{lex:['en_zip','en_news'],tip:'保持 /s/ 的平舌窄缝同时震动声带，像柔和的蜜蜂嗡鸣；英音差异：美音 news 常省 /j/ 读 /nuːz/，词尾 /z/ 仍清晰浊化。'}],
  ['EN-A5-07','EN-A5','清卷舌摩擦音 /ʃ/','/ʃ/','唇微撅、舌抬起送气（she, sheep）',8,{lex:['en_she','en_sheep'],tip:'双唇微向前撅圆、舌叶抬向硬腭前部送气，气流比 /s/ 更宽厚；英音差异：sure 在美音中带卷舌读 /ʃʊr/，而非英音不卷舌 /ʃʊə/。'}],
  ['EN-A5-08','EN-A5','浊卷舌摩擦音 /ʒ/','/ʒ/','保持 /ʃ/ 口型震声带（vision）',8,{lex:['en_vision'],tip:'保持 /ʃ/ 的微撅圆唇与舌位并震动声带，常见于元音后的 -sion/-sual（vision, usual）；美音 version 带重读卷舌读 /ˈvɝʒən/。'}],
  ['EN-A5-09','EN-A5','清声门摩擦音 /h/','/h/','轻哈气发声不刮喉（hot）',8,{lex:['en_hot'],tip:'直接摆好后面元音的口型，从声门自然轻哈一口气，切忌像汉语“喝”一样刮擦喉咙；英音差异：美音 hot 读开口 /hɑːt/，注意 hour 词首 h 静音。'}],
  ['EN-A5-10','EN-A5','易混对比：/θ/ vs /ð/ & /θ/ vs /s/','/θ/-/ð/ /θ/-/s/','常见词辨音：bath/bathe、breath/breathe、cloth/clothe、think/sink',10,{lex:['en_bath','en_bathe','en_breath','en_breathe','en_cloth','en_clothe','en_think','en_sink'],pairs:[['en_bath','en_bathe'],['en_breath','en_breathe'],['en_cloth','en_clothe'],['en_think','en_sink']],tip:'名动成对词加 e 后由清 /θ/ 浊化为 /ð/ 且元音拉长或变双元音，think/sink 靠“轻伸舌尖 vs 平舌齿后”区分；美音 bath 读 /bæθ/、clothe 读圆唇 /kloʊð/。'}],
  ['EN-A5-11','EN-A5','易混对比：/s/ vs /ʃ/ & /s/ vs /z/','/s/-/ʃ/ /s/-/z/','区分 see/she、sip/zip',10,{lex:['en_see','en_she','en_sip','en_zip'],pairs:[['en_see','en_she'],['en_sip','en_zip']],tip:'区分 /s/-/ʃ/ 看嘴唇是否微撅起、气流是尖细还是宽厚；区分词尾 /s/-/z/ 看声带是否震动及前元音是否略长；美音中 /s/ 与 /z/ 对立在词尾同样靠前元音时长强化。'}],
  ['EN-A5-12','EN-A5','易混对比：/b/ vs /v/ & /f/ vs /v/','/b/-/v/ /f/-/v/','区分 best/vest、fan/van 双唇与唇齿音',10,{lex:['en_best','en_vest','en_fan','en_van'],pairs:[['en_best','en_vest'],['en_fan','en_van']],tip:'best(/b/) 是双唇紧闭瞬时爆破，vest(/v/) 是上齿轻触下唇持续摩擦，fan/van 同口型仅差声带震动；美音词尾 /v/（save, leave）会明显拉长前面的元音。'}],
  ['EN-A5-13','EN-A5','单元复习：摩擦音全测','/f v θ ð s z ʃ ʒ h/','9 个摩擦音混合听辨与专项对立',12,{lex:['en_bath','en_bathe','en_think','en_sink','en_see','en_she','en_best','en_vest'],tip:'9 个摩擦音由 4 组清浊对立（/f v/、/θ ð/、/s z/、/ʃ ʒ/）加清声门音 /h/ 构成；美音重点在于词尾浊摩擦拉长前元音及 bath /æ/、news 省 /j/ 等细节。'}],
  // EN-A6 (11)
  ['EN-A6-01','EN-A6','清破擦音 /tʃ/','/tʃ/','爆破接摩擦（chair）',8,{lex:['en_chair'],tip:'双唇微撅，舌尖先抵上齿龈短暂堵住气流再迅速摩擦送出，声带不震；英音差异：美音 chair 带卷舌读 /tʃɛr/，-ture 词尾读 /tʃɚ/。'}],
  ['EN-A6-02','EN-A6','浊破擦音 /dʒ/','/dʒ/','震声带破擦音（job）',8,{lex:['en_job'],tip:'保持 /tʃ/ 的微撅双唇与先堵后擦舌位，同步震动声带且气流柔和；英音差异：美音 job 中元音读开口 /ɑː/（/dʒɑːb/），词尾 /b/ 轻收。'}],
  ['EN-A6-03','EN-A6','双唇鼻音 /m/','/m/','词尾合唇鼻腔共鸣（make, time）',8,{lex:['en_make','en_time'],tip:'上下双唇完全闭合、声带震动，让气流从鼻腔柔和送出，词尾（time, home, warm）务必合唇收住；英音差异：美音 warm 先卷舌再合唇（/wɔːrm/）。'}],
  ['EN-A6-04','EN-A6','齿龈鼻音 /n/','/n/','舌尖抵上齿龈鼻腔发声（now, sin）',8,{lex:['en_now','en_sin'],tip:'舌尖轻抵上齿龈堵住口腔、嘴唇自然微张不闭拢，气流经鼻腔出声；英音差异：美音 new/news 在 /n/ 后常省 /j/ 读 /nuː/、/nuːz/。'}],
  ['EN-A6-05','EN-A6','后鼻音 /ŋ/','/ŋ/','舌后抬起不带多余 /ɡ/（sing, think）',8,{lex:['en_sing','en_think'],tip:'舌尖放平不顶齿龈，舌后部抬起紧贴软腭经鼻腔共鸣，词尾 ng 只发纯 /ŋ/ 切忌多带 /ɡ/；美音与英音在词尾 ng 及 nk（/ŋk/）规则一致。'}],
  ['EN-A6-06','EN-A6','边音 /l/（清晰 l 与暗 l /ɫ/）','/l/ vs /ɫ/','区分词首清晰 l（light）与词尾顶舌暗 l（full）',9,{lex:['en_light','en_full'],tip:'词首清晰 /l/ 舌尖抵上齿龈后清脆放开，词尾暗 /ɫ/ 舌尖抵齿龈同时舌根后抬带浑厚共鸣；美音差异：美音的 /l/ 整体比英音更偏暗偏厚。'}],
  ['EN-A6-07','EN-A6','美式卷舌音 /r/（词首与词尾）','/r/','掌握词首及美式词尾卷舌 r（right, teacher）',9,{lex:['en_right','en_teacher'],tip:'双唇微收圆、舌尖悬空微卷或舌身后缩且绝不碰上齿龈；英音差异：美音属于卷舌音系，词尾和辅音前（car, park, teacher）都要清晰卷舌。'}],
  ['EN-A6-08','EN-A6','半元音 /j/','/j/','舌前抬起快速滑向元音（cute）',8,{lex:['en_cute'],tip:'舌前部向硬腭迅速抬起后立刻滑向后面元音、无摩擦杂音；英音差异：美音在 p/b/f/k/m 后保留 /j/（cute, future），在 t/d/n 后常省 /j/（tune, new）。'}],
  ['EN-A6-09','EN-A6','半元音 /w/','/w/','双唇收圆突出，区别于 /v/（water, work）',8,{lex:['en_water','en_work'],tip:'双唇紧收成小圆向前突出再快速滑向后面元音，上齿绝不触碰下唇（严防混成 /v/）；英音差异：美音 work 带重读卷舌 /ɝ/，water 含闪音 /ɾ/。'}],
  ['EN-A6-10','EN-A6','易混对比：/l/ vs /r/ & /n/ vs /ŋ/','/l/-/r/ /n/-/ŋ/','攻克 light/right、sin/sing 高频易混对',10,{lex:['en_light','en_right','en_sin','en_sing'],pairs:[['en_light','en_right'],['en_sin','en_sing']],tip:'区分 /l/-/r/ 看舌尖是否触碰上齿龈（碰齿龈为 /l/、悬空微卷为 /r/）；区分 /n/-/ŋ/ 看前舌尖还是后舌根阻气；美音词尾 /l/ 偏暗且 /r/ 全程卷舌。'}],
  ['EN-A6-11','EN-A6','美式音标阶段总毕业考','IPA 全验收','通关即可解锁「B. 自然拼读」阶段',12,{lex:['en_sheep','en_ship','en_water','en_bath','en_bathe','en_light','en_right'],tip:'总考覆盖短/长/卷舌元音、5 大双元音、爆破+闪音、9 摩擦音及破擦/鼻音/边音/半元音全音素；通关后将自动解锁「B. 自然拼读」阶段。'}],
  // EN-B1 (8)
  ['EN-B1-01','EN-B1','字母音 A–G','A-G→IPA','建立 A-G 字母→音标→例词映射',8,{lex:['en_bad','en_bag','en_cap','en_bed','en_fan','en_gap'],mappings:[['a','/æ/','en_bad'],['b','/b/','en_bag'],['c','/k/','en_cap'],['d','/d/','en_den'],['e','/ɛ/','en_bed'],['f','/f/','en_fan'],['g','/ɡ/','en_gap']],tip:'建立 A–G 字母与单闭音节基础音的一一映射（美式词典常省 ː，本站统一用 /ɛ/）；例外：a 在 w 后常变音（want /wɑːnt/、water /ˈwɔːɾɚ/）。'}],
  ['EN-B1-02','EN-B1','字母音 H–N','H-N→IPA','掌握 H-N 高频自然拼读映射',8,{lex:['en_hot','en_sit','en_job','en_look','en_man'],mappings:[['h','/h/','en_hot'],['i','/ɪ/','en_sit'],['j','/dʒ/','en_job'],['k','/k/','en_keep'],['l','/l/','en_look'],['m','/m/','en_man'],['n','/n/','en_now']],tip:'注意字母 j 发浊破擦音 /dʒ/（非半元音 /j/），短 i 发松弛 /ɪ/；例外：hour 词首 h 静音、know 词首 k 静音、walk 词中 l 静音。'}],
  ['EN-B1-03','EN-B1','字母音 O–U','O-U→IPA','掌握 O-U（美音短 o→/ɑː/）与 qu 绑定',8,{lex:['en_hot','en_box','en_pen','en_quick','en_run','en_cup'],mappings:[['o','/ɑː/','en_hot'],['p','/p/','en_pen'],['qu','/kw/','en_quick'],['r','/r/','en_run'],['s','/s/','en_sit'],['t','/t/','en_ten'],['u','/ʌ/','en_cup']],tip:'美音短 o 读开口 /ɑː/（区别于英音 /ɒ/），q 几乎总与 u 绑定发 /kw/；例外：u 在 full 读 /ʊ/、在 busy 读 /ɪ/，o 在 love/come 读 /ʌ/。'}],
  ['EN-B1-04','EN-B1','字母音 V–Z 与软硬 c/g','V-Z & ce/ge','掌握 V-Z 及 c→/s/、g→/dʒ/ 变音规律',9,{lex:['en_van','en_work','en_fix','en_yes','en_zip','en_city','en_change'],mappings:[['v','/v/','en_van'],['w','/w/','en_work'],['x','/ks/','en_fix'],['y','/j/','en_yes'],['z','/z/','en_zip'],['ce/ci','/s/','en_city'],['ge/gi','/dʒ/','en_change']],tip:'c/g 在 e/i/y 前通常软化为 /s/、/dʒ/（city, change），x 发双音 /ks/；例外：高频词 get /ɡɛt/、give /ɡɪv/ 在 e/i 前仍读硬音 /ɡ/。'}],
  ['EN-B1-05','EN-B1','CVC 短元音 a / e','CaC→/æ/ CeC→/ɛ/','三字母闭音节直拼（cap, bad, bed, pen）',8,{lex:['en_cap','en_bad','en_bed','en_pen'],mappings:[['CaC','/æ/','en_cap'],['CaC','/æ/','en_bad'],['CeC','/ɛ/','en_pen'],['CeC','/ɛ/','en_bed']],tip:'辅-元-辅闭音节中单字母 a 发大口 /æ/，e 发一指宽短音 /ɛ/，严防 bad/bed 混读；例外：a 遇 r 变成卷舌 /ɑːr/（car），e 遇 r 读 /ɝ/（her）。'}],
  ['EN-B1-06','EN-B1','CVC 短元音 i / o','CiC→/ɪ/ CoC→/ɑː/','三字母短 i 与美式短 o（sit, hot, cop）',8,{lex:['en_sit','en_pig','en_hot','en_cop'],mappings:[['CiC','/ɪ/','en_sit'],['CiC','/ɪ/','en_pig'],['CoC','/ɑː/','en_hot'],['CoC','/ɑː/','en_cop']],tip:'短 i 嘴唇放松短促发 /ɪ/；美式短 o 发开口 /ɑː/，下巴自然打开不收圆；例外：o 在 son/ton 等少数闭音节中读短央音 /ʌ/。'}],
  ['EN-B1-07','EN-B1','CVC 短元音 u 与混合对比','CuC→/ʌ/','短 u 拼读及 5 短元音混合辨音',9,{lex:['en_cup','en_hut','en_bus','en_run'],mappings:[['CuC','/ʌ/','en_cup'],['CuC','/ʌ/','en_hut'],['CuC','/ʌ/','en_bus'],['CuC','/ʌ/','en_run']],tip:'短 u 发自然放松的央元音 /ʌ/，比美式短 o /ɑː/ 开口更小、比 /æ/ 舌位更靠后；例外：put /pʊt/、full /fʊl/ 中短 u 读松圆唇 /ʊ/。'}],
  ['EN-B1-08','EN-B1','单元复习：26 字母与 CVC','26字母+CVC','见 CVC 生词可 100% 拼读听写',12,{lex:['en_bad','en_bed','en_sit','en_hot','en_cup'],mappings:[['a','/æ/','en_bad'],['e','/ɛ/','en_bed'],['i','/ɪ/','en_sit'],['o','/ɑː/','en_hot'],['u','/ʌ/','en_cup']],tip:'5 大短元音闭音节锚点为 bad/bed/sit/hot/cup，配合 21 辅音即可直拼大量三字母生词；例外：先单独记牢 busy、full、get、give、hour 等不规则高频词。'}],
  // EN-B2 (8)
  ['EN-B2-01','EN-B2','魔法 e：a_e & i_e','a_e→/eɪ/ i_e→/aɪ/','静音 e 让前元音读字母本音（make, time）',9,{lex:['en_make','en_name','en_time','en_like'],mappings:[['a_e','/eɪ/','en_make'],['a_e','/eɪ/','en_name'],['i_e','/aɪ/','en_time'],['i_e','/aɪ/','en_like']],tip:'词尾不发音的魔法 e 把闭音节变为相对开音节，使 a 读 /eɪ/、i 读 /aɪ/；例外：have /hæv/、give /ɡɪv/、动词 live /lɪv/ 仍读短元音。'}],
  ['EN-B2-02','EN-B2','魔法 e：o_e & u_e（美音省 /j/）','o_e→/oʊ/ u_e→/juː,uː/','分开掌握 cute /juː/ 与 rule /uː/，理解美音 tune/duty/news 省 /j/',10,{lex:['en_home','en_clothe','en_cute','en_rule','en_tune','en_duty','en_news','en_student'],mappings:[['o_e','/oʊ/','en_home'],['u_e','/juː/','en_cute'],['u_e','/uː/','en_rule'],['t/d/n/s/l+u','/uː/','en_tune'],['d+u','/uː/','en_duty'],['n+ew','/uː/','en_news']],tip:'o_e 读美式圆唇 /oʊ/；u_e 需分开记 cute(/juː/) 与 rule(/uː/)，美音中 t/d/n/s/l 后 /j/ 常省略（tune /tuːn/、duty /ˈduːɾi/、news /nuːz/、student /ˈstuːdənt/、supervise /ˈsuːpɚvaɪz/）；例外：come/love 读 /ʌ/，move 读 /uː/。'}],
  ['EN-B2-03','EN-B2','CVC vs 魔法 e 对比关','短音 vs 长音','一眼区分闭音节与开音节',10,{lex:['en_cap','en_make','en_sit','en_ride','en_cop','en_note','en_cute'],mappings:[['a vs a_e','/æ/ vs /eɪ/','en_make'],['i vs i_e','/ɪ/ vs /aɪ/','en_ride'],['o vs o_e','/ɑː/ vs /oʊ/','en_note'],['u vs u_e','/ʌ/ vs /juː,uː/','en_cute']],tip:'看词尾有没有静音 e 即可快速切分短音与长音/双元音（cap/cape、sit/site、not/note、cut/cute）；例外：minute /ˈmɪnɪt/、office /ˈɔːfɪs/ 等非重读词尾不发长音。'}],
  ['EN-B2-04','EN-B2','元音组合：ai/ay & ee/ea','ai/ay→/eɪ/ ee/ea→/iː/','掌握 /eɪ/ 与 /iː/ 常见字母组合',9,{lex:['en_pain','en_day','en_sheep','en_seat'],mappings:[['ai','/eɪ/','en_pain'],['ay','/eɪ/','en_day'],['ee','/iː/','en_sheep'],['ea','/iː/','en_seat']],tip:'ai 多在词中、ay 多在词尾发 /eɪ/，ee 稳定发 /iː/，ea 主音为 /iː/；例外：ea 在 bread/head/ready/breath 中读短音 /ɛ/，said 中 ai 读 /ɛ/。'}],
  ['EN-B2-05','EN-B2','元音组合：oa/ow & ie/igh','oa/ow→/oʊ/ igh→/aɪ/','掌握 /oʊ/ 与 /aɪ/ 拼读组合',9,{lex:['en_road','en_slow','en_light','en_night'],mappings:[['oa','/oʊ/','en_road'],['ow','/oʊ/','en_slow'],['igh','/aɪ/','en_light'],['igh','/aɪ/','en_night']],tip:'oa 多在词中、ow 多在词尾发美式圆唇 /oʊ/，igh 中 gh 静音发 /aɪ/（ie 如 pie 亦发 /aɪ/）；例外：ow 在 now 中读 /aʊ/，ie 在 friend 中读短音 /ɛ/。'}],
  ['EN-B2-06','EN-B2','双 o 组合：长短 oo','oo→/uː/ vs /ʊ/','辨别 fool 与 look',9,{lex:['en_fool','en_food','en_look','en_book','en_good'],mappings:[['oo','/uː/','en_fool'],['oo','/uː/','en_food'],['oo','/ʊ/','en_look'],['oo','/ʊ/','en_book']],tip:'oo 大多读紧圆唇长音 /uː/（fool, food, room），但在 k 前几乎总读松圆唇短音 /ʊ/（look, book），good 亦读 /ʊ/；例外：遇 r 时 door/floor 读 /ɔːr/（另有 blood 读 /ʌ/）。'}],
  ['EN-B2-07','EN-B2','滑音组合：ou/ow, oi/oy, au/aw','/aʊ/ /ɔɪ/ /ɔː/','掌握高频组合 ow, oi, aw',9,{lex:['en_house','en_now','en_voice','en_destroy','en_automate'],mappings:[['ou','/aʊ/','en_house'],['ow','/aʊ/','en_now'],['oi','/ɔɪ/','en_voice'],['oy','/ɔɪ/','en_destroy'],['au','/ɔː/','en_automate']],tip:'ou/oi/au 多在词首或词中，ow/oy/aw 多在词尾（美音部分地区 /ɔː/ 会向 /ɑː/ 靠拢）；例外：ou 在 enough 读 /ʌ/，ow 在 slow/know 读 /oʊ/。'}],
  ['EN-B2-08','EN-B2','单元复习：魔法 e 与元音组合','长元音组合全测','熟练识别 7 大元音字母组合',12,{lex:['en_make','en_cute','en_rule','en_tune','en_pain','en_road','en_house'],mappings:[['a_e/ai','/eɪ/','en_make'],['u_e','/juː/ vs /uː/','en_tune'],['oa/ow','/oʊ/','en_road'],['oo','/uː/ vs /ʊ/','en_fool'],['ou/oi','/aʊ/ /ɔɪ/','en_house']],tip:'魔法 e 与 7 大元音组合覆盖绝大多数长元音与双元音拼写，同时注意美音 t/d/n/s/l 后省 /j/；例外：复习时重点抽查 give、love、bread、door、enough 五大高频例外词。'}],
  // EN-B3 (9)
  ['EN-B3-01','EN-B3','r 控制元音：ar & or','ar→/ɑːr/ or→/ɔːr/','掌握美式卷舌 ar / or（car, important, export）',8,{lex:['en_car','en_park','en_short','en_important','en_export'],mappings:[['ar','/ɑːr/','en_car'],['ar','/ɑːr/','en_park'],['or','/ɔːr/','en_important'],['or','/ɔːr/','en_export']],tip:'美音 ar 开口卷舌读 /ɑːr/，or 圆唇卷舌读 /ɔːr/（英音词尾及辅音前常不卷舌）；例外：w 后常变音，warm 读 /ɔːr/，work/word 读 /ɝ/。'}],
  ['EN-B3-02','EN-B3','r 控制元音：er / ir / ur','er/ir/ur→/ɝ,ɚ/','重读 /ɝ/（bird, person, return）与词尾轻读 /ɚ/（teacher）',9,{lex:['en_bird','en_person','en_return','en_teacher','en_doctor'],mappings:[['er','/ɝ/','en_person'],['ir','/ɝ/','en_bird'],['ur','/ɝ/','en_return'],['-er/-or','/ɚ/','en_teacher']],tip:'er/ir/ur 在重读音节统一读美式卷舌 /ɝ/，词尾非重读 -er/-or/-ar 弱化为轻卷舌 /ɚ/（英音读不卷舌 /ɜː, ə/）；例外：wor-（work, word）与部分 ear（learn, early）也读 /ɝ/。'}],
  ['EN-B3-03','EN-B3','r 音色元音：ear/eer & air/are','ear→/ɪr/ air/are→/ɛr/','承接原英音集中双元音词群（clear, chair, share）',9,{lex:['en_clear','en_year','en_chair','en_share','en_prepare'],mappings:[['ear','/ɪr/','en_clear'],['ear','/ɪr/','en_year'],['air','/ɛr/','en_chair'],['are','/ɛr/','en_share']],tip:'英音差异：英音常读不卷舌集中双元音 /ɪə, eə/，美音读清晰卷舌 /ɪr, ɛr/；例外：learn /lɝn/、early /ˈɝli/ 中的 ear 读 /ɝ/。'}],
  ['EN-B3-04','EN-B3','r 音色元音：ure / our','ure→/ʊr,jʊr/ our→/aʊɚ/','掌握 sure /ʃʊr/、hour /ˈaʊɚ/ 等美式卷舌读法',8,{lex:['en_sure','en_hour','en_future','en_pressure'],mappings:[['ure','/ʊr/','en_sure'],['our','/aʊɚ/','en_hour'],['-ture(弱读)','/tʃɚ/','en_future'],['-ssure(弱读)','/ʃɚ/','en_pressure']],tip:'英音差异：英音重读 ure 常读 /ʊə/，美音读清晰卷舌 /ʊr/，非重读词尾 -ure 弱化为 /ɚ/；例外：our 在 hour 读 /aʊɚ/，在 four/course 中读 /ɔːr/。'}],
  ['EN-B3-05','EN-B3','辅音二合字母：sh / ch / tch','sh→/ʃ/ ch/tch→/tʃ/','掌握高频辅音组合（sheep, chair, watch）',8,{lex:['en_sheep','en_fresh','en_chair','en_check','en_watch','en_kitchen'],mappings:[['sh','/ʃ/','en_sheep'],['ch','/tʃ/','en_chair'],['tch','/tʃ/','en_watch'],['tch','/tʃ/','en_kitchen']],tip:'sh 发持续清摩擦 /ʃ/，ch 与短元音后的 tch 发清破擦 /tʃ/（两字母或三字母合发一音）；例外：希腊源词 school /skuːl/、schedule /ˈskɛdʒuːl/ 中 ch 读 /k/。'}],
  ['EN-B3-06','EN-B3','辅音二合字母：th / ph / wh','th→/θ,ð/ ph→/f/ wh→/w/','掌握 th 清浊及 ph、wh 特殊映射',9,{lex:['en_think','en_health','en_bathe','en_weather','en_phone'],mappings:[['th(清)','/θ/','en_think'],['th(浊)','/ð/','en_bathe'],['ph','/f/','en_phone'],['th(词中浊)','/ð/','en_weather']],tip:'th 轻伸舌尖分清 /θ/、浊 /ð/，ph 固定读 /f/，美音 wh 常规静音 h 读 /w/（what/where）；例外：wh 后接 o（who/whole）反过来静音 w 读 /h/。'}],
  ['EN-B3-07','EN-B3','词尾辅音组合：ck / ng / nk','ck→/k/ ng→/ŋ/ nk→/ŋk/','短元音后 ck 与鼻音尾组合（pack, sing, think）',8,{lex:['en_pack','en_quick','en_sing','en_long','en_think','en_drink'],mappings:[['ck','/k/','en_pack'],['ng','/ŋ/','en_sing'],['ng','/ŋ/','en_long'],['nk','/ŋk/','en_think']],tip:'单闭音节短元音后用 ck 拼 /k/，词尾 ng 只发纯后鼻音 /ŋ/ 不带 /ɡ/，nk 自动同化为 /ŋk/；例外：长元音或双 o 后不拼 ck（如 make, book），部分词中 ng（如 English）会带出 /ɡ/。'}],
  ['EN-B3-08','EN-B3','开头双辅音连缀（L/R/S 族）','bl/pl/br/tr/st/sp','流畅连读辅音簇，中间不插元音（plan, breath, stop）',9,{lex:['en_plan','en_sleep','en_breath','en_price','en_train','en_stop','en_speak'],mappings:[['pl/sl','/pl,sl/','en_plan'],['br/pr','/br,pr/','en_breath'],['tr','/tr/','en_train'],['st/sp','/st,sp/','en_stop']],tip:'L/R/S 族辅音簇紧凑衔接、中间绝不插“呃”音，s 后清爆破（stop, speak）不强送气；美音 tr/dr 连读常带轻微摩擦感；例外：词首 kn/wr 不属于连缀，首字母静音。'}],
  ['EN-B3-09','EN-B3','单元复习：r 控制与辅音组合','r控制+辅音簇','综合拼读 r 音色元音与辅音组合',12,{lex:['en_market','en_bird','en_share','en_sure','en_watch','en_think','en_breath','en_street'],mappings:[['ar/or','/ɑːr,ɔːr/','en_market'],['ir/er','/ɝ,ɚ/','en_bird'],['air/ure','/ɛr,ʊr/','en_sure'],['sh/ch/th','/ʃ,tʃ,θ/','en_think'],['br/str','/br,str/','en_street']],tip:'美音全程保留 r 卷舌音色，二合字母合发一音，辅音簇紧密滑过不插元音；例外：复查 warm、work、learn、school 四个高频例外词。'}],
  // EN-B4 (6)
  ['EN-B4-01','EN-B4','词首不发音字母：kn / wr / gn','kn→/n/ wr→/r/ gn→/n/','识别词首与词尾静音辅音不误读（know, write, design）',8,{lex:['en_know','en_write','en_writer','en_design','en_assign','en_campaign'],mappings:[['kn','k 不发音 → /n/','en_know'],['wr','w 不发音 → /r/','en_write'],['gn','g 不发音 → /n/','en_design'],['gn','g 不发音 → /n/','en_campaign']],tip:'词首 kn(k 不发音)、wr(w 不发音) 与同音节 gn(g 不发音) 直接跳过静音字母起音或收尾；美音与英音一致；例外：当 g 和 n 跨音节拆开时（signal, signature），g 恢复读 /ɡ/。'}],
  ['EN-B4-02','EN-B4','词尾不发音：mb / bt / lk / gh','b/l/gh 不发音','识别高频静音字母：l 不发音（walk, talk）与 gh 不发音（light）',8,{lex:['en_walk','en_talk','en_light','en_flight','en_neighbor'],mappings:[['lk (walk/talk)','l 不发音','en_walk'],['lk (walk/talk)','l 不发音','en_talk'],['gh','gh 不发音','en_light'],['eigh','gh 不发音 → /eɪ/','en_neighbor']],tip:'词尾 mb(climb, thumb) 与 bt(doubt, debt) 中 b 不发音；l 不发音（walk, talk）；igh/eigh 中 gh 不发音（light, flight, neighbor）；美音 walk/talk 发 /ɔː/；例外：enough /ɪˈnʌf/ 中 gh 读 /f/，milk 中 l 正常发音。'}],
  ['EN-B4-03','EN-B4','常见词尾：-tion / -sion','-tion→/ʃən/ -sion→/ʒən,ʃən/','高频名词后缀及重音前移规律（station, vision, decision）',9,{lex:['en_station','en_attention','en_production','en_vision','en_decision','en_permission'],mappings:[['-tion','/ʃən/','en_station'],['-sion(元音后)','/ʒən/','en_vision'],['-sion(元音后)','/ʒən/','en_decision'],['-ssion(辅音后)','/ʃən/','en_permission']],tip:'-tion 稳定读 /ʃən/，-sion 在元音或 r 后多浊化为 /ʒən/（vision, version）、双 s 后读 /ʃən/（permission），且主重音常前移至紧邻前一音节；例外：question 中 s+tion 读 /stʃən/。'}],
  ['EN-B4-04','EN-B4','常见词尾：-ture / -sure','-ture→/tʃɚ/ -sure→/ʒɚ,ʃɚ/','美式卷舌词尾读音（future, structure, pressure）',8,{lex:['en_future','en_structure','en_capture','en_signature','en_pressure'],mappings:[['-ture','/tʃɚ/','en_future'],['-ture','/tʃɚ/','en_structure'],['-ture','/tʃɚ/','en_capture'],['-ssure','/ʃɚ/','en_pressure']],tip:'非重读词尾 -ture 读 /tʃɚ/，元音后 -sure 读浊音 /ʒɚ/（measure, pleasure），双 s 后 -ssure 读清音 /ʃɚ/（pressure）；英音差异：美音尾音带轻卷舌 /ɚ/；例外：重读单音节 sure 读 /ʃʊr/。'}],
  ['EN-B4-05','EN-B4','常见词尾：-ous / -ble / -ight','-ous→/əs/ -ble→/bəl/ -ight→/aɪt/','高频形容词与组合尾音（table, possible, light）',8,{lex:['en_table','en_possible','en_visible','en_portable','en_light','en_insight'],mappings:[['-ble','/bəl/','en_table'],['-ible/-able','/əbəl/','en_possible'],['-ight','/aɪt/','en_light'],['-ight','/aɪt/','en_insight']],tip:'-ous 永远弱读 /əs/（famous, nervous，切忌读成 /aʊs/），-ble 轻读成音节 /bəl/（收尾暗 /ɫ/），-ight 中 gh 不发音整体读 /aɪt/；美音与英音一致；例外：eigh（neighbor）读 /eɪ/。'}],
  ['EN-B4-06','EN-B4','单元复习：静音字母与高频词尾','静音+6大词尾','综合扫雷不发音字母与长词后缀',12,{lex:['en_know','en_write','en_design','en_walk','en_vision','en_future','en_flight','en_reliable'],mappings:[['kn/wr/gn','首/尾静音','en_know'],['lk (walk/talk)','l 不发音','en_walk'],['-tion/-sion','/ʃən,ʒən/','en_vision'],['-ture/-ble','/tʃɚ,bəl/','en_future']],tip:'扫清 kn/wr/gn/mb/bt、l 不发音（walk, talk）及 gh 不发音四大静音雷区，并用 6 大词尾快速切分长词；例外：对照复查 signal、enough、question 三个高频特例。'}],
  // EN-B5 (6)
  ['EN-B5-01','EN-B5','音节划分：VC/CV 与 V/CV','VC/CV vs V/CV','看陌生双音节词立刻判断开闭音节（better, paper, future）',9,{lex:['en_better','en_dinner','en_problem','en_paper','en_open','en_future','en_student'],mappings:[['VC/CV(前短)','BET·ter','en_better'],['VC/CV(前短)','DIN·ner','en_dinner'],['V/CV(前长)','PA·per','en_paper'],['V/CV(前长)','FU·ture','en_future']],tip:'两元音间夹双辅音从中间切（VC/CV，前闭音节读短音）；夹单辅音优先归后切（V/CV，前开音节读长音）；美音双写 tt 常弹成闪音 /ɾ/；例外：少数单辅音词需切 VC/V 读短音（habit /ˈhæbɪt/）。'}],
  ['EN-B5-02','EN-B5','多音节重音与弱读 /ə/','主重音+弱读 /ə/','找准重音节，非重音弱化为 /ə/（about, important, tomorrow）',9,{lex:['en_about','en_important','en_today','en_tomorrow','en_family','en_customer','en_hotel'],mappings:[['前弱后重','a·BOUT /əˈbaʊt/','en_about'],['中重尾弱','im·POR·tant','en_important'],['首重中弱','FAM·i·ly','en_family'],['前弱后重','to·MOR·row','en_tomorrow']],tip:'英语节奏靠“重读音节饱满 + 非重读音节弱化为 /ə/”拉开对比；美音词尾非重读 -er/-or 同时轻带卷舌 /ɚ/；例外：双音节名词通常首重，但 ho·TEL、po·LITE 等词重音在后。'}],
  ['EN-B5-03','EN-B5','名动同形重音切换','PRE·sent vs pre·SENT','掌握同形异读词“前名后动”重音切换（present, record, export）',9,{lex:['en_present_n','en_present_v','en_record_n','en_record_v','en_project_n','en_object_v','en_export'],mappings:[['名词(前重)','PRE·sent /ˈprɛzənt/','en_present_n'],['动词(后重)','pre·SENT /prɪˈzɛnt/','en_present_v'],['名词(前重)','RE·cord /ˈrɛkɚd/','en_record_n'],['动词(后重)','re·CORD /rɪˈkɔːrd/','en_record_v']],tip:'同形异读双音节词常遵循“前名后动”且非重读元音联动弱化（如 en_present_n / en_present_v 各自独立音频无冲突）；美音名词 record 尾音弱读 /ɚd/；例外：report、support 等名动均重音在后。'}],
  ['EN-B5-04','EN-B5','高频不规则词（上）：功能词','sight words','牢记违背常规拼读的超高频视觉词（come, give, people, enough）',8,{lex:['en_about','en_come','en_give','en_want','en_people','en_enough','en_move','en_money'],mappings:[['o_e→/ʌ/','/kʌm/','en_come'],['i_e→/ɪ/','/ɡɪv/','en_give'],['eo→/iː/','/ˈpiːpəl/','en_people'],['ough→/ʌf/','/ɪˈnʌf/','en_enough']],tip:'高频视觉词因历史演变不再遵循常规拼读，建议整词音形直连记忆；美音 want 读开口 /wɑːnt/（英音读 /wɒnt/）；例外提示：本关词条本身即常规拼读的高频例外，务必通过听音强化。'}],
  ['EN-B5-05','EN-B5','高频不规则词（下）：日常易错词','receipt / busy / schedule','攻克日常极易读错拼错词（receipt, busy, listen, answer, schedule）',8,{lex:['en_receipt','en_busy','en_listen','en_answer','en_schedule','en_minute_n','en_sure','en_sugar'],mappings:[['静音 p','/rɪˈsiːt/','en_receipt'],['u→/ɪ/ s→/z/','/ˈbɪzi/','en_busy'],['静音 t','/ˈlɪsən/','en_listen'],['美音 sk-','/ˈskɛdʒuːl/','en_schedule']],tip:'职场与日常高频踩雷词需逐个排雷：receipt(p 不发音)、listen(t 不发音)、answer(w 不发音)、busy(/ˈbɪzi/)、minute(/ˈmɪnɪt/)；英音差异：schedule 美音读 /ˈskɛdʒuːl/，英音常读 /ˈʃɛdjuːl/；例外提示：sure/sugar 词首 s 读 /ʃ/。'}],
  ['EN-B5-06','EN-B5','自然拼读总毕业考','Phonics 全验收','通关即可解锁「C. 词汇与语法」阶段',12,{lex:['en_city','en_cute','en_tune','en_chair','en_walk','en_future','en_important','en_present_v','en_busy','en_know'],mappings:[['软 c + 闪音','/ˈsɪɾi/','en_city'],['美音省 /j/','/tuːn/','en_tune'],['l 不发音','/wɔːk/','en_walk'],['名动重音','pre·SENT','en_present_v'],['易错视觉词','/ˈbɪzi/','en_busy']],tip:'总考全面验收 26 字母与 CVC、魔法 e 与美音省 /j/、r 控制与辅音组合、静音字母与词尾、音节重音与易错词；通关后自动解锁「C. 词汇与语法」阶段。'}],
  // EN-C1 (4)
  ['EN-C1-01','EN-C1','A1 生存高频词','CEFR A1','掌握饮食、出行与购物高频词（water, station, pay, price）',10,{lex:['en_water','en_station','en_tomorrow','en_pay','en_price','en_breakfast','en_money'],mappings:[['购物付款','pay / price','en_pay'],['出行时间','station / tomorrow','en_station'],['日常饮食','water / breakfast','en_water']],tip:'先用高频生存词打通日常点餐、问路与结账场景；美音注意 water 含闪音 /ɾ/、tomorrow 首音节弱读 /tə/。'}],
  ['EN-C1-02','EN-C1','A1 基础词缀入门','un- / re- / -er / -ful','通过前缀后缀成倍扩词（teacher, worker, unhappy, reuse, helpful）',9,{lex:['en_teacher','en_worker','en_unhappy','en_unable','en_reuse','en_helpful','en_useful'],mappings:[['-er','动作执行者','en_teacher'],['un-','反义前缀','en_unhappy'],['re-','再次/重新','en_reuse'],['-ful','充满…的(形容词)','en_helpful']],tip:'前缀多改词义（un- 反义、re- 再），后缀多改词性（-er 变人、-ful 变形容词）；美音 -er 词尾统一轻卷舌 /ɚ/。'}],
  ['EN-C1-03','EN-C1','A1 基础句型与时态','一般现在/过去/进行','通过排序造句与填空练熟日常三大基础时态',9,{lex:['en_water','en_work','en_open','en_wait','en_make','en_yesterday','en_go','en_send'],mappings:[['一般现在','主语+V(三单+s)','en_work'],['现在进行','be + V-ing','en_wait'],['一般过去','V-ed / 不规则(went)','en_go']],tip:'英语靠动词形态标时间：日常规律用一般现在（三单加 -s），此刻正在用 be+V-ing，明确过去时间（yesterday）用过去式；疑问与否定靠 do/does/did 助动词。'}],
  ['EN-C1-04','EN-C1','A1 综合闯关复习','A1 全测','巩固 A1 词汇、词缀与三大基础时态',12,{lex:['en_time','en_teacher','en_key','en_careful','en_unable','en_study','en_buy','en_water'],mappings:[['核心词汇','key / weekend','en_key'],['基础词缀','careful / unable','en_careful'],['三大时态','starts / listening / took','en_take']],tip:'把 A1 词义、词缀与现在/进行/过去三态放进同一套真实生活句里综合运用；美音注意 water /ˈwɔːɾɚ/ 与 listen 静音 t。'}],
  // EN-C2 (4)
  ['EN-C2-01','EN-C2','A2 社交闲聊高频词','CEFR A2','掌握日常闲聊、餐饮口味与出行沟通词（sure, better, schedule, spicy）',10,{lex:['en_sure','en_better','en_schedule','en_spicy','en_traffic','en_confirm','en_quiet','en_instead'],mappings:[['自然回应','sure / instead','en_sure'],['出行餐饮','traffic / spicy','en_traffic'],['日程沟通','schedule / confirm','en_schedule']],tip:'用更精准的 A2 形容词和动词替换笼统表达；英音差异：美音 schedule 读 /ˈskɛdʒuːl/（/sk/ 开头），sure 清晰卷舌读 /ʃʊr/。'}],
  ['EN-C2-02','EN-C2','A2 核心词根家族（上）','port / vis / spect','一词带十词：搬运(port)、看(vis/spect) 词根网络',10,{lex:['en_important','en_export','en_import_v','en_portable','en_vision','en_visitor','en_revise','en_inspect','en_respect','en_perspective'],mappings:[['port(搬运)','export / portable','en_export'],['vis(看)','vision / visible / revise','en_vision'],['spect(看)','inspect / respect / perspective','en_inspect']],tip:'抓住拉丁词根核心画面：port=搬运承载，vis/spect=看；美音注意 portable/visitor 含闪音 /ɾ/，动词 import/export 重音在后。'}],
  ['EN-C2-03','EN-C2','A2 比较级、情态与将来时','比较级 / can / should / will','练熟日常比较、礼貌请求、建议与未来计划表达',9,{lex:['en_fast','en_better','en_expensive','en_repeat','en_save','en_early','en_arrive','en_visit','en_easy'],mappings:[['比较级','faster / more expensive','en_better'],['情态动词','Can you...? / should','en_repeat'],['将来时','will / be going to','en_arrive']],tip:'短形容词加 -er（good→better 不规则），多音节前加 more；can/should/will 后一律接动词原形；美音口语中 be going to 常弱读连读。'}],
  ['EN-C2-04','EN-C2','A2 综合闯关复习','A2 全测','巩固 A2 词汇、port/vis/spect 词根与比较级/情态/将来时',12,{lex:['en_important','en_vision','en_receipt','en_transport_n','en_expect','en_visual','en_cheap','en_deliver'],mappings:[['词根网络','transport / expect / visual','en_transport_n'],['语法结构','cheaper / should / won’t','en_cheap'],['高频词','receipt / deliver','en_receipt']],tip:'结合语境快速识别词根含义并套用比较级、情态动词与将来时；美音注意 receipt 静音 p、deliver 词尾轻卷舌 /ɚ/。'}],
  // EN-C3 (4)
  ['EN-C3-01','EN-C3','B1 职场与生活高频词','CEFR B1','掌握供应链、推广与项目管理高频词（supplier, campaign, inventory, deadline）',10,{lex:['en_supplier','en_campaign','en_inventory','en_feedback','en_deadline','en_available','en_accept','en_submit'],mappings:[['供应链','supplier / inventory','en_supplier'],['运营推广','campaign / feedback','en_campaign'],['进度执行','deadline / submit','en_deadline']],tip:'聚焦真实职场高频词：备货、排期、验收与反馈；英音差异：美音 inventory 主重音在首音节且 -to- 读 /tɔː/（/ˈɪnvəntɔːri/），campaign 中 g 静音。'}],
  ['EN-C3-02','EN-C3','B1 核心词根家族（下）','struct / tract / ject','掌握建造(struct)、拉引(tract)、投掷(ject)三大高产词根',10,{lex:['en_structure','en_construct','en_instruct','en_attract','en_distract','en_extract_v','en_reject','en_object_v','en_objective','en_attraction'],mappings:[['struct(建造)','structure / construct','en_structure'],['tract(拉引)','attract / distract / extract','en_attract'],['ject(投掷)','reject / object / objective','en_reject']],tip:'前缀定方向 + 词根定核心动作（如 re-回 + ject 投 = 退回/拒绝）；美音注意 structure 尾音 /tʃɚ/，动词 object/extract 重音在第二音节。'}],
  ['EN-C3-03','EN-C3','B1 完成时、被动语态与定语从句','完成时 / 被动 / 定语从句','通过排序与填空掌握 B1 三大核心句法',9,{lex:['en_already','en_send','en_live_v','en_pack','en_save','en_deliver','en_supplier','en_use_v','en_design'],mappings:[['现在完成时','have/has + 过去分词','en_already'],['被动语态','be + 过去分词','en_deliver'],['定语从句','who(人) / which(物)','en_supplier']],tip:'现在完成时连接过去与现在（have sent / have lived），被动语态突出受事对象（is saved / were packed），定语从句用 who/which/that 精准修饰名词。'}],
  ['EN-C3-04','EN-C3','B1 综合闯关复习','B1 全测','巩固 B1 职场词、struct/tract/ject 词根与完成时/被动/定语从句',12,{lex:['en_construction','en_subtract','en_instruction','en_subject_n','en_inventory','en_assign','en_produce_v','en_structure','en_reject'],mappings:[['词根验收','construction / subtract / subject','en_construction'],['句法验收','have written / was checked / where','en_assign'],['职场词','inventory / structure','en_inventory']],tip:'综合运用 B1 词根与三大核心句法，做到既能听懂职场指令，也能写出地道完整的复合句。'}],
  // EN-C4 (4)
  ['EN-C4-01','EN-C4','B2 商务外刊高频词','CEFR B2','掌握策略、谈判、营收与优化高频词（strategy, negotiate, revenue, optimize）',10,{lex:['en_strategy','en_negotiate','en_revenue','en_collaborate','en_prioritize','en_margin','en_budget','en_evaluate','en_optimize','en_milestone'],mappings:[['策略协作','strategy / collaborate','en_strategy'],['财务指标','revenue / margin / budget','en_revenue'],['迭代优化','evaluate / optimize','en_optimize']],tip:'商务与外刊词强调精准表达动作与指标；美音差异：strategy 含闪音 /ɾ/，revenue 在 n 后省 /j/ 读 /ˈrɛvənuː/，optimize 采用美式 -ize 拼写。'}],
  ['EN-C4-02','EN-C4','B2 高阶否定前缀','in-/im-/il-/ir-/dis-/mis-','按发音同化规律彻底分清六大高阶否定前缀',10,{lex:['en_inefficient','en_inaccurate','en_impatient','en_illegal','en_irregular','en_irrelevant','en_disconnect','en_mispronounce','en_irresponsible','en_disadvantage'],mappings:[['im-(p/b/m前)','impatient / impractical','en_impatient'],['il-/ir-(l/r前)','illegal / irregular','en_irregular'],['dis-/mis-','disconnect / mispronounce','en_mispronounce']],tip:'in- 遇双唇音变 im-、遇 l 变 il-、遇 r 变 ir-（发音省力同化）；dis- 表反向/断开，mis- 表“错误地”；美音 irregular 词尾带轻卷舌 /ɚ/。'}],
  ['EN-C4-03','EN-C4','B2 虚拟语气与美式连读弱读','虚拟语气 + wanna/gonna/连读','掌握条件虚拟句与自然美式语流连读弱读',10,{lex:['en_time','en_habit','en_early','en_speak','en_wait','en_want','en_go','en_water','en_meeting','en_help'],mappings:[['现在/过去虚拟','If I had... / would have...','en_time'],['口语弱读','want to(wanna) / going to(gonna)','en_want'],['跨词连读','get a / bottle of','en_water']],tip:'虚拟语气靠“时态后退一格”表达假设与委婉请求（If I were you / would be）；美式语流中 want to 常弱读 wanna、going to 弱读 gonna、辅元连读常触发跨词闪音 /ɾ/。'}],
  ['EN-C4-04','EN-C4','英语路径 B2 总毕业考','EN B2 全验收','恭喜到达英语路径终点：综合验收 111 关核心能力',12,{lex:['en_infrastructure','en_productivity','en_inconsistent','en_miscommunication','en_flexible','en_reliable','en_collaborate','en_budget','en_strategy','en_consistent','en_efficient'],mappings:[['高阶词根','infrastructure / productivity','en_infrastructure'],['高阶前缀','inconsistent / miscommunication','en_miscommunication'],['句法全测','完成时 / 被动 / 虚拟 / 定语从句','en_strategy']],tip:'总毕业考全面验收英语 C 阶段词汇、拉丁词根、否定前缀与四大核心句法；通关即完成英语路径全部 111 关！'}],

  // BM-A1 (8)
  ['BM-A1-01','BM-A1','元音 a 与开音节直拼','a→/a/','掌握扁平清晰的 /a/ 与基础直拼（makan, nama）',8,{lex:['bm_makan','bm_nama','bm_saya','bm_jalan','bm_panas'],mappings:[['a','/a/','bm_nama'],['a','/a/','bm_makan'],['CV·CV','直拼','bm_saya']],tip:'马来语元音 a 发音扁平清晰 /a/，拼读极度规则，按辅+元音节直接拼读即可（不像英语会变音）。'}],
  ['BM-A1-02','BM-A1','弱元音 e-pepet (/ə/)','e→/ə/','掌握高频中央弱音 e（besar, terima, sedap）',8,{lex:['bm_besar','bm_terima','bm_sedap','bm_dekat','bm_cepat'],mappings:[['e-pepet','/ə/','bm_besar'],['e-pepet','/ə/','bm_terima'],['e-pepet','/ə/','bm_sedap']],tip:'e-pepet 是马来语最高频的 e，口腔自然放松、轻短带过如 /ə/，切忌拉长或重读。'}],
  ['BM-A1-03','BM-A1','清晰元音 e-taling (/e/)','e→/e/','掌握清晰开口的 e 音（meja, teh, sewa, esok）',8,{lex:['bm_meja','bm_teh','bm_sewa','bm_esok','bm_boleh'],mappings:[['e-taling','/e/','bm_meja'],['e-taling','/e/','bm_teh'],['e-taling','/e/','bm_sewa']],tip:'e-taling 嘴角微展、发音清晰响亮如 /e/，在 Mamak 点餐（teh, goreng）与租房（sewa）中非常高频。'}],
  ['BM-A1-04','BM-A1','易混对比：e-pepet vs e-taling','/ə/ vs /e/','辨别日常词两种 e（kereta, mereka, tengok）与 perang',10,{lex:['bm_besar','bm_meja','bm_kedai','bm_kereta','bm_mereka','bm_tengok','bm_perang_war','bm_perang_brown'],mappings:[['e-pepet','/ə/','bm_kedai'],['e-taling','/e/','bm_tengok'],['/ə/ + /e/','双 e 同词','bm_kereta'],['perang','/ə/战争 vs /e/棕色','bm_perang_war']],tip:'拼写上两种 e 完全相同，靠高频词积累语感最有效：用 kereta /kə.re.ta/ 与 mereka /mə.re.ka/ 一次记住两种 e 的听感差异。'}],
  ['BM-A1-05','BM-A1','元音 i 与 u（含闭音节变体）','i / u','掌握开音节紧元音与词尾微松弛现象（beli, minum, bilik）',8,{lex:['bm_beli','bm_minum','bm_bilik','bm_susu','bm_kunci'],mappings:[['i(开音节)','/i/','bm_beli'],['u(开音节)','/u/','bm_susu'],['闭音节微松','/i, u/','bm_minum']],tip:'开音节中的 i、u 清晰紧绷（beli, susu）；位于词尾闭音节（minum, bilik）时听感会自然微松弛，属正常语流现象。'}],
  ['BM-A1-06','BM-A1','元音 o 与多音节元音衔接','o & ba·ik','掌握清晰 /o/ 与相邻元音分读（tolong, kopi, baik）',8,{lex:['bm_tolong','bm_kopi','bm_kosong','bm_baik','bm_suam','bm_air'],mappings:[['o','/o/','bm_tolong'],['o','/o/','bm_kopi'],['a·i 分读','/ba.iʔ/','bm_baik']],tip:'马来语 o 是纯正圆唇单元音 /o/（不滑向 /oʊ/）；相邻元音如 ba·ik、a·ir、su·am 需平滑分读成两个音节。'}],
  ['BM-A1-07','BM-A1','双元音 ai / au / oi','ai/au/oi','掌握词尾双元音滑动（kedai, kalau, invois）',8,{lex:['bm_kedai','bm_sampai','bm_kalau','bm_atau','bm_invois','bm_gerai'],mappings:[['ai','/ai/','bm_kedai'],['au','/au/','bm_kalau'],['oi','/oi/','bm_invois']],tip:'ai、au、oi 出现在词尾或同一音节内时合滑为一个双元音（kedai, kalau, invois），区别于分读两音节的 ba·ik。'}],
  ['BM-A1-08','BM-A1','单元复习：马来语元音全测','6元音+3双元音','混合验收全部马来语元音与 e 音辨别',12,{lex:['bm_makan','bm_besar','bm_meja','bm_kereta','bm_minum','bm_kopi','bm_kedai'],mappings:[['a / o','/a, o/','bm_makan'],['/ə/ vs /e/','两种 e','bm_kereta'],['ai / au','双元音','bm_kedai']],tip:'全面复盘马来语 6 元音（a, e-pepet, e-taling, i, o, u）与 3 双元音（ai, au, oi），打牢见词直拼底子。'}],
  // BM-A2 (8)
  ['BM-A2-01','BM-A2','特殊辅音 c','c→/tʃ/','牢记 c 永远读如 /tʃ/，绝不读 /k/ 或 /s/（cari, kecil）',8,{lex:['bm_cari','bm_cakap','bm_kecil','bm_kunci','bm_cuaca','bm_cepat'],mappings:[['c','/tʃ/','bm_cari'],['c(词中)','/tʃ/','bm_kecil'],['c(双出现)','/tʃ/','bm_cuaca']],tip:'马来语字母 c 永远读清破擦音 /tʃ/（接近汉语“吃/七”的声母，气流较柔和），无任何例外。'}],
  ['BM-A2-02','BM-A2','硬音 g 与词尾喉塞 k','g→/ɡ/ 尾k→/ʔ/','掌握 g 永远硬音及词尾 k 发不送气喉塞音（banyak, tidak）',8,{lex:['bm_banyak','bm_gula','bm_gerai','bm_tidak','bm_masuk','bm_balik'],mappings:[['g(永远硬音)','/ɡ/','bm_gerai'],['尾 k','/ʔ/ 喉塞','bm_banyak'],['尾 k','/ʔ/ 喉塞','bm_tidak']],tip:'g 在任何元音前都读硬音 /ɡ/（gerai 也不软化）；词尾 k 轻收喉门形成不送气喉塞音 /ʔ/，不要吐气爆破。'}],
  ['BM-A2-03','BM-A2','轻弹舌音 r 与 l/r 辨音','r→/r/','体会清晰轻弹舌 r，词尾不儿化（besar, terima, rumah）',8,{lex:['bm_rumah','bm_terima','bm_besar','bm_lama','bm_luar','bm_roti'],mappings:[['词首 r','轻弹 /r/','bm_rumah'],['词中 r','轻弹 /r/','bm_terima'],['词尾 r','不儿化 /r/','bm_besar']],tip:'马来语 r 靠舌尖轻弹上齿龈发出，词尾绝不像美式英语那样卷舌儿化；l 则是清晰的边音。'}],
  ['BM-A2-04','BM-A2','鼻音组合 ng 与 ny','ng→/ŋ/ ny→/ɲ/','攻克单音素后鼻音 ng 与腭化鼻音 ny（banyak, dengan）',9,{lex:['bm_banyak','bm_tanya','bm_menyewa','bm_dengan','bm_tengah','bm_orang'],mappings:[['ny','/ɲ/','bm_banyak'],['ny','/ɲ/','bm_tanya'],['ng','/ŋ/','bm_dengan']],tip:'ng(/ŋ/) 与 ny(/ɲ/) 各自都是单个辅音音素，切分音节时整体归后（ba·nyak, de·ngan），纯 ng 绝不带 /ɡ/。'}],
  ['BM-A2-05','BM-A2','易混对比：ng vs ngg','/ŋ/ vs /ŋɡ/','区分单鼻音与鼻音+硬 g（tangan vs tangga）',10,{lex:['bm_tangan','bm_tangga','bm_minggu','bm_tunggu','bm_dengar','bm_pengguna'],mappings:[['ng(单g)','/ŋ/','bm_tangan'],['ngg(双g)','/ŋɡ/','bm_tangga'],['ngg(双g)','/ŋɡ/','bm_minggu']],tip:'视觉与听觉完全同步：单 g（ng）只发纯后鼻音 /ŋ/（tangan, dengar），双 g（ngg）拆为前尾 /ŋ/ + 后首硬 /ɡ/（tangga, minggu）。'}],
  ['BM-A2-06','BM-A2','外来组合 sy / kh / gh','sy/kh/gh','识别借词特殊辅音组合（syarikat, syarat, khabar）',8,{lex:['bm_syarikat','bm_syarat','bm_mesyuarat','bm_khabar','bm_perkhidmatan'],mappings:[['sy','/ʃ/','bm_syarikat'],['sy','/ʃ/','bm_mesyuarat'],['kh','/x/','bm_khabar']],tip:'sy 读清摩擦音 /ʃ/（同英语 sh），kh 读清软腭摩擦音 /x/（大马日常口语常略轻柔和），gh 多见于少数阿拉伯语借词。'}],
  ['BM-A2-07','BM-A2','音节结构与自然重音','CV/CVC 听辨跟读','通过听辨与跟读体会马来语平稳节奏与倒数第二音节轻重音',9,{lex:['bm_terima','bm_universiti','bm_teknologi','bm_besar','bm_selamat','bm_makanan'],mappings:[['次末轻重','te·RI·ma','bm_terima'],['长词平稳','u·ni·ver·SI·ti','bm_universiti'],['e-pepet 后移','be·SAR','bm_besar']],tip:'马来语重音比英语平缓得多，一般轻落在倒数第二音节；若倒数第二音节是 e-pepet(/ə/) 则自然滑向末音节（be·SAR）。本关以多听多跟读培养语感为主。'}],
  ['BM-A2-08','BM-A2','马来语发音阶段总毕业考','BM 发音验收','通关即可解锁「B. 词缀引擎」阶段',12,{lex:['bm_makan','bm_kereta','bm_kedai','bm_cari','bm_banyak','bm_tangga','bm_syarikat','bm_khabar'],mappings:[['两种 e','/ə/ vs /e/','bm_kereta'],['c / 尾k','/tʃ/ & /ʔ/','bm_banyak'],['ng / ngg','/ŋ/ vs /ŋɡ/','bm_tangga'],['sy / kh','/ʃ/ & /x/','bm_syarikat']],tip:'总考全面验收马来语 6 元音、3 双元音、c/g/k/r/ng/ny/ngg/sy/kh 与平稳节奏；通关后自动解锁「B. 词缀引擎」阶段。'}],
  // BM-B1 (6)
  ['BM-B1-01','BM-B1','meN- 遇 p 脱落','mem- (p脱落)','掌握 pakai→memakai 等 p 脱落规则',9,{lex:['bm_memakai','bm_memilih','bm_memesan','bm_pemandu'],mappings:[['p→m','mem-','bm_memakai'],['p→m','pem-','bm_pemandu']],tip:'词根以 p 开头时，mem-/pem- 吞掉 p（pakai→memakai）；马来语 e-pepet 标 /ə/，e-taling 标 /e/。'}],
  ['BM-B1-02','BM-B1','meN- 遇 t 脱落','men- (t脱落)','掌握 tulis→menulis、tolong→menolong',9,{lex:['bm_menulis','bm_menolong','bm_menutup','bm_menanya'],mappings:[['t→n','men-','bm_menulis'],['t→n','pen-','bm_penulis']],tip:'词根以 t 开头时，men-/pen- 吞掉 t（tulis→menulis）。'}],
  ['BM-B1-03','BM-B1','meN- 遇 k 脱落','meng- (k脱落)','区分 kerja→mengerjakan 与 guna→menggunakan',9,{lex:['bm_mengerjakan','bm_mengambil','bm_menghantar','bm_menggunakan'],mappings:[['k→ng','meng-','bm_mengerjakan'],['g 保留','meng-','bm_menggunakan']],tip:'清音 k 脱落（kerja→mengerjakan），浊音 g 保留（guna→menggunakan）。'}],
  ['BM-B1-04','BM-B1','meN- 遇 s 脱落','meny- (s脱落)','掌握 sewa→menyewa、simpan→menyimpan',9,{lex:['bm_menyewa','bm_menyapu','bm_menyimpan','bm_menyemak'],mappings:[['s→ny','meny-','bm_menyewa'],['s→ny','peny-','bm_penyewa']],tip:'s 遇 meny- 脱落并腭化为 ny /ɲ/（sewa→menyewa）。'}],
  ['BM-B1-05','BM-B1','单音节词根 menge-','menge-','掌握 pos→mengepos、cat→mengecat',9,{lex:['bm_mengepos','bm_mengecat','bm_memasak','bm_melihat'],mappings:[['单音节','menge-','bm_mengepos'],['m 开头','me-','bm_memasak']],tip:'单音节词根加 menge- 保持音节清晰；m/l 等开头常用 me- 不变形。'}],
  ['BM-B1-06','BM-B1','meN- 单元综合与复测','meN- 总览','综合巩固主动词变形与词根还原',9,{lex:['bm_membayar','bm_menjual','bm_membuat','bm_mencari'],mappings:[['脱落类','mem/men/meng/meny','bm_menyemak'],['保留类','memb-/menj-','bm_membayar']],tip:'拆词先看首字母是否为 p/t/k/s，再还原词根。'}],
  // BM-B2 (4)
  ['BM-B2-01','BM-B2','ber- 前缀（含 be- 变体）','ber- / be-','掌握 bekerja、bercakap、berjalan',9,{lex:['bm_bekerja','bm_bercakap','bm_berjalan','bm_berguna'],mappings:[['r 前','be-','bm_bekerja'],['常规','ber-','bm_bercakap']],tip:'ber- 表状态、自主动词或拥有；kerja 遇 r 简化为 bekerja。'}],
  ['BM-B2-02','BM-B2','ter- 前缀','ter-','区分最高级 terbaik 与无意/状态 terbeli',9,{lex:['bm_terbaik','bm_terbesar','bm_terlihat','bm_terbeli'],mappings:[['最高级','ter-','bm_terbaik'],['无意/状态','ter-','bm_terbeli']],tip:'形容词前多表最高级（terbaik），动词前多表无意或结果（terbeli）。'}],
  ['BM-B2-03','BM-B2','di- 被动前缀','di-','掌握 dihantar、dibeli 与 oleh 被动句',9,{lex:['bm_dihantar','bm_dibeli','bm_digunakan','bm_dikerjakan'],mappings:[['被动','di-','bm_dihantar'],['施事','oleh','bm_dikerjakan']],tip:'di- 动词常搭配 oleh 引出动作执行者。'}],
  ['BM-B2-04','BM-B2','ber- / ter- / di- 综合','ber/ter/di','综合辨析三大前缀与还原词根',9,{lex:['bm_berhenti','bm_tertutup','bm_termakan','bm_disewa'],mappings:[['状态','ber-/ter-','bm_tertutup'],['被动','di-','bm_disewa']],tip:'结合语境和 oleh 线索快速区分主动、状态与被动。'}],
  // BM-B3 (5)
  ['BM-B3-01','BM-B3','peN- 名词前缀','peN-','掌握 penghantar、pembeli、penjual',9,{lex:['bm_penghantar','bm_pembeli','bm_penjual','bm_pemandu'],mappings:[['人/物','peng-/pem-','bm_penghantar'],['s 脱落','peny-','bm_penyewa']],tip:'peN- 同化规律与 meN- 平行，多表示执行者或工具。'}],
  ['BM-B3-02','BM-B3','后缀 -kan','-kan','掌握 belikan、jelaskan、masukkan',9,{lex:['bm_belikan','bm_jelaskan','bm_masukkan','bm_membatalkan'],mappings:[['受益/使动','-kan','bm_belikan'],['说明','-kan','bm_jelaskan']],tip:'-kan 常表使动、及物或替某人完成动作。'}],
  ['BM-B3-03','BM-B3','后缀 -i','-i','掌握 baiki、memahami、menghubungi',9,{lex:['bm_baiki','bm_memahami','bm_menghubungi','bm_difahami'],mappings:[['指向对象','-i','bm_menghubungi'],['修复','-i','bm_baiki']],tip:'-i 常见于直接指向对象或处所的及物动词。'}],
  ['BM-B3-04','BM-B3','后缀 -an','-an','掌握 makanan、minuman、pesanan',9,{lex:['bm_makanan','bm_minuman','bm_pesanan','bm_bayaran'],mappings:[['事物/结果','-an','bm_makanan'],['凭证','-an','bm_bayaran']],tip:'-an 常把动词或词根转为事物、结果或集合名词。'}],
  ['BM-B3-05','BM-B3','peN- 与 -kan/-i/-an 综合','词缀总览','综合拆词、还原词根与听写',9,{lex:['bm_hantaran','bm_sewaan','bm_pilihan','bm_penjual'],mappings:[['前缀','peN-','bm_penjual'],['后缀','-kan/-i/-an','bm_hantaran']],tip:'先剥离前后缀，再核对词根是否发生同化脱落。'}],
  // BM-B4 (4)
  ['BM-B4-01','BM-B4','环缀 peN-...-an 与 per-...-an','peN-...-an / per-...-an','掌握 penghantaran、pembayaran、perjalanan',9,{lex:['bm_penghantaran','bm_pembayaran','bm_penyewaan','bm_perjalanan'],mappings:[['环缀','peng-...-an','bm_penghantaran'],['环缀','per-...-an','bm_perjalanan']],tip:'环缀常将动作或词根转化为流程、服务或机构名词；注意 s 脱落（penyewaan）。'}],
  ['BM-B4-02','BM-B4','环缀 ke-...-an 抽象状态与意外','ke-...-an','掌握 keselamatan、kebersihan 与 kehujanan',9,{lex:['bm_keselamatan','bm_kebersihan','bm_kehujanan','bm_kerosakan'],mappings:[['抽象状态','ke-...-an','bm_keselamatan'],['意外遭遇','ke-...-an','bm_kehujanan']],tip:'ke-...-an 既可表抽象状态/质量，也可表非本意遭遇（kehujanan, ketinggalan）。'}],
  ['BM-B4-03','BM-B4','词缀综合拆词与同根词家族','综合拆词','跨前后缀与环缀还原词根',9,{lex:['bm_penyampaian','bm_pengesahan','bm_disediakan','bm_meletakkan'],mappings:[['拆词','peny-...-an → sampai','bm_penyampaian'],['同根','hantar 家族','bm_penghantaran']],tip:'先剥离外层前后缀，再核对首字母是否发生脱落。'}],
  ['BM-B4-04','BM-B4','词缀引擎总毕业考','词缀全验收','通关即可解锁「C. 词汇句型」阶段',9,{lex:['bm_menulis','bm_menyapu','bm_dihantar','bm_pembelian','bm_keselamatan'],mappings:[['主动/被动','meN- ↔ di-','bm_dihantar'],['环缀','ke-/peN-...-an','bm_keselamatan']],tip:'完成全部词缀训练后，即可进入 C 阶段生活与职场实战。'}],
  // BM-C1 (4)
  ['BM-C1-01','BM-C1','称呼敬语与 Mamak 点餐','Mamak 点餐','掌握 kurang manis、kosong、bungkus 与敬语',10,{lex:['bm_kurang','bm_kosong','bm_bungkus','bm_selamat','bm_khabar','bm_abang'],mappings:[['少糖','kurang manis','bm_kurang'],['打包','bungkus','bm_bungkus']],tip:'Mamak 点餐高频词配合 Abang/Kakak/Adik 称呼最自然。'}],
  ['BM-C1-02','BM-C1','量词与方位时间','量词/方位','掌握 orang/ekor/helai/batang 与方位表达',9,{lex:['bm_orang','bm_ekor','bm_helai','bm_atas','bm_sebelah','bm_batang'],mappings:[['人/动物','orang / ekor','bm_orang'],['薄平物','helai','bm_helai']],tip:'量词按类别搭配，方位词常与 di 连用。'}],
  ['BM-C1-03','BM-C1','否定词 tidak / bukan 与时间副词','tidak vs bukan','区分动词/形容词否定与名词否定',9,{lex:['bm_tidak','bm_bukan','bm_belum','bm_sudah','bm_sedang','bm_akan'],mappings:[['动/形否定','tidak','bm_tidak'],['名词否定','bukan','bm_bukan']],tip:'先判词性再选否定词；sudah/belum/sedang/akan 标示时间状态。'}],
  ['BM-C1-04','BM-C1','A1 综合闯关复习','A1 全测','巩固 A1 生存词、疑问词与基础语序',10,{lex:['bm_terima','bm_bila','bm_berapa','bm_mana','bm_pergi','bm_dengan'],mappings:[['疑问词','bila / berapa / mana','bm_mana'],['语序','中心词在前','bm_pergi']],tip:'马来语中心词在前、修饰语在后，疑问词常见于句末或原位。'}],
  // BM-C2 (4)
  ['BM-C2-01','BM-C2','租房与生活场景','租房沟通','掌握 deposit、penyewaan、penyewa 与维修',10,{lex:['bm_deposit','bm_penyewaan','bm_penyewa','bm_baiki','bm_sewa','bm_pengurusan'],mappings:[['押金/合约','deposit / penyewaan','bm_deposit'],['维修','baiki','bm_baiki']],tip:'租房看房与沟通重点掌握押金、合约期限与管理处表达。'}],
  ['BM-C2-02','BM-C2','Grab、MRT 与指路沟通','出行指路','掌握 berhenti、tukar tren、pusing 与交通借词',9,{lex:['bm_berhenti','bm_tukar','bm_pusing','bm_sampai','bm_trafik','bm_lobi'],mappings:[['停车/到达','berhenti / sampai','bm_berhenti'],['换乘/转向','tukar / pusing','bm_tukar']],tip:'打车与指路结合 lobi、stesen、trafik 等高频词最实用。'}],
  ['BM-C2-03','BM-C2','高频英语借词加速通道','借词加速','掌握 sistem、akaun、resit、diskaun、invois',9,{lex:['bm_sistem','bm_akaun','bm_resit','bm_diskaun','bm_invois','bm_telefon'],mappings:[['账单/账户','resit / akaun','bm_resit'],['系统/折扣','sistem / diskaun','bm_sistem']],tip:'借词已按马来语音节本土化，按马来语节奏读最自然。'}],
  ['BM-C2-04','BM-C2','A2 综合闯关复习','A2 全测','巩固租房、出行、办事与形近词辨析',10,{lex:['bm_pesanan','bm_borang','bm_semak','bm_kaunter','bm_alamat','bm_barang'],mappings:[['形近辨析','borang vs barang','bm_borang'],['确认/核对','sahkan / semak','bm_semak']],tip:'注意区分 borang（表格）与 barang（物品）。'}],
  // BM-C3 (4)
  ['BM-C3-01','BM-C3','职场沟通、供应链与报表','职场词汇','掌握 pembekal、gudang、invois、mesyuarat、komisen',9,{lex:['bm_pembekal','bm_invois','bm_gudang','bm_laporan','bm_mesyuarat','bm_stok'],mappings:[['供应链','pembekal / gudang','bm_pembekal'],['财务/报表','invois / komisen','bm_invois']],tip:'职场沟通结合礼貌句式 mohon maklumkan 更得体。'}],
  ['BM-C3-02','BM-C3','办事、凭证与伴手礼合作','办事与合作','掌握 bukti、cenderamata、permohonan、dokumen',9,{lex:['bm_bukti','bm_cenderamata','bm_permohonan','bm_syarat','bm_dokumen','bm_aplikasi'],mappings:[['凭证/文件','bukti / dokumen','bm_bukti'],['伴手礼','cenderamata','bm_cenderamata']],tip:'muat naik 表示上传，办理业务时核对 syarat 与 bukti。'}],
  ['BM-C3-03','BM-C3','复合句与地道日常表达','连词与语流','掌握 sebab、tetapi、kalau 与自然句式',10,{lex:['bm_sebab','bm_tetapi','bm_kalau','bm_hujan','bm_memudahkan','bm_ais'],mappings:[['原因/转折','sebab / tetapi','bm_sebab'],['条件','kalau','bm_kalau']],tip:'用 sebab、tetapi、kalau 串联短句，表达更连贯。'}],
  ['BM-C3-04','BM-C3','马来语路径总毕业考','BM 全验收','全面验收马来语发音、词缀与生活职场实战',10,{lex:['bm_kereta','bm_menyewa','bm_penghantaran','bm_bukan','bm_resit','bm_penghantar','bm_cenderamata'],mappings:[['规则总检','c/尾k/meN-/bukan','bm_penghantaran'],['毕业听写','penghantaran / keselamatan','bm_keselamatan']],tip:'完成本关即收官马来语路径全部 47 关题库！'}]
];

const unitById = Object.fromEntries(UNITS.map((u) => [u.id, u]));
const stageById = Object.fromEntries([...STAGES.en, ...STAGES.ms].map((s) => [s.id, s]));

export const ALL_LEVELS = (() => {
  const prevByPath = { en: null, ms: null };
  const idxByPath = { en: 0, ms: 0 };
  return RAW_LEVELS.map(([id, unitId, title, coreRule, goal, qCount, extra = {}]) => {
    const unit = unitById[unitId];
    const path = unit.path;
    const order = ++idxByPath[path];
    const unlockRequires = prevByPath[path] ? [prevByPath[path]] : [];
    const stage = stageById[unit.stageId];
    const prevRaw = prevByPath[path] ? RAW_LEVELS.find((r) => r[0] === prevByPath[path]) : null;
    const isStageFirst = !!(prevRaw && unitById[prevRaw[1]].stageId !== unit.stageId);
    prevByPath[path] = id;
    return {
      id, path, stageId: unit.stageId, unitId, order, title, coreRule, goal, qCount,
      unlockRequires,
      stageGateRequires: isStageFirst ? stage.gateStage : null,
      lexemeIds: extra.lex || [],
      minimalPairs: extra.pairs || [],
      requiresPregeneratedAudio: !!extra.requiresPregeneratedAudio,
      ruleCard: {
        summary: goal,
        tip: extra.tip || (path === 'en' ? '遵循美式发音（General American）；美式词典常省略长音符号 ː。' : '马来语拼读高度规则，注意词根与词缀拆分。'),
        mappings: extra.mappings || []
      },
      searchText: `${id} ${title} ${coreRule} ${goal} ${unit.title}`.toLowerCase()
    };
  });
})();

export const LEVEL_MAP = Object.fromEntries(ALL_LEVELS.map((l) => [l.id, l]));

export const LEGACY_LEVEL_MAP = {
  en_u1_1: 'EN-A2-07', en_u1_2: 'EN-A5-10', en_u1_3: 'EN-A1-06', en_u1_4: 'EN-A5-12',
  en_u2_1: 'EN-A6-10', en_u2_2: 'EN-A4-08', en_u2_3: 'EN-B3-05', en_u2_4: 'EN-B2-03',
  en_u3_1: 'EN-B4-03', en_u3_2: 'EN-B5-01', en_u3_3: 'EN-C4-03', en_u3_4: 'EN-A6-11',
  bm_u1_1: 'BM-A1-04', bm_u1_2: 'BM-A2-01', bm_u1_3: 'BM-A2-04',
  bm_u2_1: 'BM-B1-01', bm_u2_2: 'BM-B1-06', bm_u2_3: 'BM-B2-01',
  bm_u3_1: 'BM-B2-03', bm_u3_2: 'BM-B3-03', bm_u3_3: 'BM-B4-03'
};