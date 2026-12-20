// ============================================================
// LEVELS: EN-A2 长元音与卷舌元音（10 关，共 90 题）
// 规范：General American；统一 /ɛ/、保留长音 ː、卷舌用 /ɝ ɚ/、闪音标 /ɾ/；
//       听辨仅用完整单词；最小对立对仅差一个音素；答题中不显示中文释义；
//       所有 lexemeId 均已存在
// ============================================================

export const LEVEL_QUESTIONS = {
  // EN-A2-01: 长元音 /iː/ (qCount: 8)
  'EN-A2-01': [
    { qid:'a201_1', type:'audio_pick', prompt:'听目标词，选出含紧绷长元音 /iː/ 的单词：', lexemeId:'en_sheep', phoneme:'/iː/', options:['sheep','ship','shop','shape'], answer:0, explain:'sheep /ʃiːp/ 嘴角向两侧拉紧像微笑，元音清晰饱满。' },
    { qid:'a201_2', type:'audio_pick', prompt:'听目标词，选出你听到的单词：', lexemeId:'en_seat', phoneme:'/iː/', options:['sit','seat','set','sat'], answer:1, explain:'seat /siːt/ 为紧绷长元音 /iː/，区别于松弛短促的 sit /sɪt/。' },
    { qid:'a201_3', type:'audio_pick', prompt:'听目标词，辨认 /iː/ 音：', lexemeId:'en_team', phoneme:'/iː/', options:['tim','tame','team','time'], answer:2, explain:'team /tiːm/ 中 ea 发长元音 /iː/，词尾合唇收 /m/。' },
    { qid:'a201_4', type:'audio_pick', prompt:'听目标词，选出你听到的单词：', lexemeId:'en_clean', phoneme:'/iː/', options:['clan','clone','clown','clean'], answer:3, explain:'clean /kliːn/ 中 ea 发紧绷长音 /iː/。' },
    { qid:'a201_5', type:'audio_pick', prompt:'听目标词，辨认首音节长元音 /iː/：', lexemeId:'en_easy', phoneme:'/iː/', options:['easy','busy','noisy','lazy'], answer:0, explain:'easy /ˈiːzi/ 开头 ea 发紧绷 /iː/，词中 s 浊化为 /z/。' },
    { qid:'a201_6', type:'rule_choice', prompt:'关于美式长元音 /iː/ 的发音要领，哪项正确？', lexemeId:'en_sheep', phoneme:'/iː/', options:['嘴角向两侧拉紧呈微笑状、舌前部抬高发紧绷音（美式词典常省 ː，本站保留以便对照）','嘴唇完全放松且发音极短','双唇收圆向前突出','下巴压到底发开口音'], answer:0, explain:'发 /iː/ 时嘴角和舌面都有明显张力，这是与 /ɪ/ 拉开听感差距的关键。' },
    { qid:'a201_7', type:'dictation', prompt:'听音拼写该单词（音标提示：/tiː/）：', lexemeId:'en_tea', phoneme:'/iː/', answerText:'tea', explain:'tea /tiː/：ea 发长元音 /iː/。' },
    { qid:'a201_8', type:'dictation', prompt:'听音拼写该单词（音标提示：/kiː/）：', lexemeId:'en_key', phoneme:'/iː/', answerText:'key', explain:'key /kiː/：词尾 ey 发紧绷长元音 /iː/。' }
  ],

  // EN-A2-02: 长元音 /ɑː/（含原英音 /ɒ/） (qCount: 8)
  'EN-A2-02': [
    { qid:'a202_1', type:'audio_pick', prompt:'听目标词，辨认美式开口后长音 /ɑː/：', lexemeId:'en_hot', phoneme:'/ɑː/', options:['hot','hut','hat','hit'], answer:0, explain:'美音 hot /hɑːt/ 读开口后长音 /ɑː/（英音读短圆唇 /ɒ/）。' },
    { qid:'a202_2', type:'audio_pick', prompt:'听目标词，选出你听到的单词：', lexemeId:'en_cop', phoneme:'/ɑː/', options:['cup','cop','cap','keep'], answer:1, explain:'美音 cop /kɑːp/ 下巴充分打开、双唇不收圆，区别于短促的 cup /kʌp/。' },
    { qid:'a202_3', type:'audio_pick', prompt:'听目标词，辨认美式 /ɑː/ 音：', lexemeId:'en_box', phoneme:'/ɑː/', options:['bus','books','box','bags'], answer:2, explain:'box /bɑːks/ 在美音中读开口 /ɑː/，词尾 x 发 /ks/。' },
    { qid:'a202_4', type:'audio_pick', prompt:'听目标词，选出你听到的单词：', lexemeId:'en_job', phoneme:'/ɑː/', options:['jab','jug','jib','job'], answer:3, explain:'job /dʒɑːb/ 词首浊破擦 /dʒ/ 接美式开口长元音 /ɑː/。' },
    { qid:'a202_5', type:'audio_pick', prompt:'听目标词，辨认 /ɑː/ 音：', lexemeId:'en_shop', phoneme:'/ɑː/', options:['shop','ship','sheep','shape'], answer:0, explain:'shop /ʃɑːp/ 中短 o 在美音发开口 /ɑː/。' },
    { qid:'a202_6', type:'rule_choice', prompt:'美式英语读 hot、box、cop、job 时，与英式发音最直观的差别是什么？', lexemeId:'en_hot', phoneme:'/ɑː/', options:['英音常读短圆唇 /ɒ/，美音并入下巴自然打开、不收圆的开口长音 /ɑː/','美音把这些词全部读成双元音 /oʊ/','美音把这些词全部读成卷舌音 /ɝ/','英音和美音在这组词上毫无差别'], answer:0, explain:'记住这组高频特征词：hot /hɑːt/、box /bɑːks/、job /dʒɑːb/、stop /stɑːp/。' },
    { qid:'a202_7', type:'dictation', prompt:'听音拼写该单词（音标提示：/stɑːp/）：', lexemeId:'en_stop', phoneme:'/ɑː/', answerText:'stop', explain:'stop /stɑːp/：st 连缀 + 美式开口 /ɑː/ + p。' },
    { qid:'a202_8', type:'dictation', prompt:'听音拼写该单词（音标提示：/wɑːnt/）：', lexemeId:'en_want', phoneme:'/ɑː/', answerText:'want', explain:'want /wɑːnt/：w 后的字母 a 在美音中读开口 /ɑː/。' }
  ],

  // EN-A2-03: 长元音 /ɔː/ (qCount: 8)
  'EN-A2-03': [
    { qid:'a203_1', type:'audio_pick', prompt:'听目标词，选出含圆唇后长音 /ɔː/ 的单词：', lexemeId:'en_cloth', phoneme:'/ɔː/', options:['cloth','clothe','clean','class'], answer:0, explain:'cloth /klɔːθ/ 元音发后长音 /ɔː/，词尾发清咬舌 /θ/。' },
    { qid:'a203_2', type:'audio_pick', prompt:'听目标词，辨认首音节 /ɔː/（兼含美式闪音 /ɾ/）：', lexemeId:'en_water', phoneme:'/ɔː/', options:['waiter','water','winter','worker'], answer:1, flapHint:true, explain:'water /ˈwɔːɾɚ/ 首音节发后长音 /ɔː/，中间 t 轻弹成闪音 /ɾ/。' },
    { qid:'a203_3', type:'audio_pick', prompt:'听目标词，选出你听到的单词：', lexemeId:'en_call', phoneme:'/ɔː/', options:['cool','coal','call','kill'], answer:2, explain:'call /kɔːl/ 中 al 发后长音 /ɔː/，后接词尾暗 /ɫ/。' },
    { qid:'a203_4', type:'audio_pick', prompt:'听目标词，辨认 /ɔː/ 音：', lexemeId:'en_small', phoneme:'/ɔː/', options:['smell','smile','smart','small'], answer:3, explain:'small /smɔːl/ 中 all 组合稳发后长音 /ɔːl/。' },
    { qid:'a203_5', type:'audio_pick', prompt:'听目标词，辨认 /ɔː/ 音（注意 l 不发音）：', lexemeId:'en_walk', phoneme:'/ɔː/', options:['walk','work','wake','week'], answer:0, explain:'walk /wɔːk/ 中 l 不发音，元音读后长音 /ɔː/。' },
    { qid:'a203_6', type:'rule_choice', prompt:'关于美式长元音 /ɔː/（如 cloth, water, call, walk），哪项说明最贴近真实美音？', lexemeId:'en_call', phoneme:'/ɔː/', options:['发音靠后、双唇适度收圆；在部分美音地区会自然向开口 /ɑː/ 靠拢（cot-caught 合并）','必须发成双元音 /oʊ/','必须发成前短元音 /æ/','只能出现在词尾，不能在词中'], answer:0, explain:'了解美音部分地区 /ɔː/ 向 /ɑː/ 靠拢的自然现象，听力中遇到就不会困惑。' },
    { qid:'a203_7', type:'dictation', prompt:'听音拼写该单词（音标提示：/lɔːŋ/）：', lexemeId:'en_long', phoneme:'/ɔː/', answerText:'long', explain:'long /lɔːŋ/：后长音 /ɔː/ 接词尾纯后鼻音 /ŋ/。' },
    { qid:'a203_8', type:'dictation', prompt:'听音拼写该单词，注意 l 不发音（音标提示：/tɔːk/）：', lexemeId:'en_talk', phoneme:'/ɔː/', answerText:'talk', explain:'talk /tɔːk/：l 不发音，元音读 /ɔː/。' }
  ],

  // EN-A2-04: 长元音 /uː/ (qCount: 8)
  'EN-A2-04': [
    { qid:'a204_1', type:'audio_pick', prompt:'听目标词，选出含紧小圆唇长音 /uː/ 的单词：', lexemeId:'en_fool', phoneme:'/uː/', options:['fool','full','fall','fill'], answer:0, explain:'fool /fuːl/ 双唇收紧向前突出成小圆，区别于松弛短促的 full /fʊl/。' },
    { qid:'a204_2', type:'audio_pick', prompt:'听目标词，选出你听到的单词：', lexemeId:'en_rule', phoneme:'/uː/', options:['roll','rule','real','rail'], answer:1, explain:'rule /ruːl/ 中 r 后发纯长音 /uː/，词尾暗 /ɫ/。' },
    { qid:'a204_3', type:'audio_pick', prompt:'听目标词，辨认 /uː/ 音：', lexemeId:'en_food', phoneme:'/uː/', options:['foot','fed','food','fold'], answer:2, explain:'food /fuːd/ 中双写 oo 发紧圆唇长音 /uː/。' },
    { qid:'a204_4', type:'audio_pick', prompt:'听目标词，辨认美音省 /j/ 后的纯长音 /uː/：', lexemeId:'en_new', phoneme:'/uː/', options:['no','now','net','new'], answer:3, explain:'美音 new /nuː/ 在 n 后省略 /j/，直接发紧小圆唇 /uː/。' },
    { qid:'a204_5', type:'audio_pick', prompt:'听目标词，辨认 /uː/ 音：', lexemeId:'en_school', phoneme:'/uː/', options:['school','skull','skill','scale'], answer:0, explain:'school /skuːl/ 中 oo 发长音 /uː/，ch 读 /k/。' },
    { qid:'a204_6', type:'rule_choice', prompt:'发美式长元音 /uː/ 时，双唇应做出什么动作？', lexemeId:'en_rule', phoneme:'/uː/', options:['双唇收紧向前突出成小圆洞，发音饱满且不松垮','嘴唇自然平放几乎不收圆','嘴角用力向两侧拉平','下巴大幅张开像打哈欠'], answer:0, explain:'紧小圆唇是 /uː/ 的灵魂；同时留意美音在 t/d/n 后（tune, duty, new）常直接发纯 /uː/。' },
    { qid:'a204_7', type:'dictation', prompt:'听音拼写该单词（音标提示：/ruːm/）：', lexemeId:'en_room', phoneme:'/uː/', answerText:'room', explain:'room /ruːm/：oo 发长音 /uː/，词尾合唇 /m/。' },
    { qid:'a204_8', type:'dictation', prompt:'听音拼写该单词（音标提示：/muːv/）：', lexemeId:'en_move', phoneme:'/uː/', answerText:'move', explain:'move /muːv/：高频例外词，o_e 发长音 /uː/。' }
  ],

  // EN-A2-05: 重读卷舌元音 /ɝ/ (qCount: 8)
  'EN-A2-05': [
    { qid:'a205_1', type:'audio_pick', prompt:'听目标词，选出含美式重读卷舌元音 /ɝ/ 的单词：', lexemeId:'en_bird', phoneme:'/ɝ/', options:['bird','bud','bed','board'], answer:0, explain:'美音 bird /bɝd/ 全程带清晰卷舌色彩，区别于英音不卷舌 /bɜːd/。' },
    { qid:'a205_2', type:'audio_pick', prompt:'听目标词，选出你听到的单词：', lexemeId:'en_work', phoneme:'/ɝ/', options:['walk','work','week','wake'], answer:1, explain:'work /wɝk/ 中 wor- 组合发美式重读卷舌 /ɝ/，不要读成 walk /wɔːk/。' },
    { qid:'a205_3', type:'audio_pick', prompt:'听目标词，辨认 /ɝ/ 音：', lexemeId:'en_person', phoneme:'/ɝ/', options:['passion','portion','person','poison'], answer:2, explain:'person /ˈpɝsən/ 首音节重读 er 发美式卷舌 /ɝ/。' },
    { qid:'a205_4', type:'audio_pick', prompt:'听目标词，辨认第二音节中的 /ɝ/：', lexemeId:'en_return', phoneme:'/ɝ/', options:['retain','retire','repeat','return'], answer:3, explain:'return /rɪˈtɝn/ 重读音节 ur 发饱满卷舌 /ɝ/。' },
    { qid:'a205_5', type:'audio_pick', prompt:'听目标词，辨认 /ɝ/ 音：', lexemeId:'en_learn', phoneme:'/ɝ/', options:['learn','lawn','lane','line'], answer:0, explain:'learn /lɝn/ 中 ear 发重读卷舌元音 /ɝ/。' },
    { qid:'a205_6', type:'rule_choice', prompt:'关于美式重读卷舌元音 /ɝ/（bird, work, person, return），哪项正确？', lexemeId:'en_bird', phoneme:'/ɝ/', options:['舌尖微卷或舌身后缩（绝不碰上齿龈），贯穿整个重读元音；英音对应不卷舌的 /ɜː/','只在结尾才突然翘一下舌头，前面不卷舌','发成短促放松的 /ʌ/','必须把舌尖抵死上齿龈'], answer:0, explain:'记住 ir(bird)、er(person)、ur(return)、wor(work)、ear(learn) 在美音重读位统一读 /ɝ/。' },
    { qid:'a205_7', type:'dictation', prompt:'听音拼写该单词（音标提示：/wɝd/）：', lexemeId:'en_word', phoneme:'/ɝ/', answerText:'word', explain:'word /wɝd/：wor- 发 /wɝ/。' },
    { qid:'a205_8', type:'dictation', prompt:'听音拼写该单词（音标提示：/ˈɝli/）：', lexemeId:'en_early', phoneme:'/ɝ/', answerText:'early', explain:'early /ˈɝli/：ear 在此发重读卷舌 /ɝ/。' }
  ],

  // EN-A2-06: 轻读卷舌元音 /ɚ/ (qCount: 8)
  'EN-A2-06': [
    { qid:'a206_1', type:'audio_pick', prompt:'听目标词，辨认美式词尾轻读卷舌 /ɚ/：', lexemeId:'en_teacher', phoneme:'/ɚ/', options:['teacher','teaches','teaching','teach'], answer:0, explain:'美音 teacher /ˈtiːtʃɚ/ 词尾 -er 轻快带卷舌收尾（英音常读不卷舌 /ə/）。' },
    { qid:'a206_2', type:'audio_pick', prompt:'听目标词，辨认词尾 /ɚ/（兼含美式闪音 /ɾ/）：', lexemeId:'en_better', phoneme:'/ɚ/', options:['best','better','bed','bet'], answer:1, flapHint:true, explain:'better /ˈbɛɾɚ/ 尾音 -er 发轻读卷舌 /ɚ/，中间 tt 弹成闪音 /ɾ/。' },
    { qid:'a206_3', type:'audio_pick', prompt:'听目标词，辨认词尾 -or 弱读成 /ɚ/：', lexemeId:'en_doctor', phoneme:'/ɚ/', options:['darker','daughter','doctor','diner'], answer:2, explain:'doctor /ˈdɑːktɚ/ 词尾非重读 -or 在美音中同样弱读为 /ɚ/。' },
    { qid:'a206_4', type:'audio_pick', prompt:'听目标词，辨认词尾 /ɚ/：', lexemeId:'en_paper', phoneme:'/ɚ/', options:['pepper','people','purple','paper'], answer:3, explain:'paper /ˈpeɪpɚ/ 重音在首音节 PA，尾音节轻卷舌发 /pɚ/。' },
    { qid:'a206_5', type:'audio_pick', prompt:'听目标词，辨认重读 /ɝ/ + 轻读 /ɚ/ 同词出现：', lexemeId:'en_worker', phoneme:'/ɚ/', options:['worker','walker','water','weather'], answer:0, explain:'worker /ˈwɝkɚ/ 是区分重读 /ɝ/ 与非重读 /ɚ/ 力度对比的最佳例词。' },
    { qid:'a206_6', type:'rule_choice', prompt:'美式轻读卷舌 /ɚ/ 与重读卷舌 /ɝ/ 最主要的区别是什么？', lexemeId:'en_worker', phoneme:'/ɚ/ vs /ɝ/', options:['舌位相近，但 /ɚ/ 处于非重读音节，音量更轻、时长更短、卷舌更柔和','/ɚ/ 完全不卷舌，/ɝ/ 才卷舌','/ɚ/ 只出现在单词开头','两者拼写必须完全不同'], answer:0, explain:'对比 worker /ˈwɝkɚ/ 的前后两个音节：前重饱满 /ɝ/，后轻柔和 /ɚ/。' },
    { qid:'a206_7', type:'dictation', prompt:'听音拼写该单词（音标提示：/ˈdɪnɚ/）：', lexemeId:'en_dinner', phoneme:'/ɚ/', answerText:'dinner', explain:'dinner /ˈdɪnɚ/：双写 nn 保证前音节读短 /ɪ/，尾音 -er 轻卷舌 /ɚ/。' },
    { qid:'a206_8', type:'dictation', prompt:'听音拼写该单词，注意词中静音 w（音标提示：/ˈænsɚ/）：', lexemeId:'en_answer', phoneme:'/ɚ/', answerText:'answer', explain:'answer /ˈænsɚ/：w 不发音，尾音 -er 轻读 /ɚ/。' }
  ],

  // EN-A2-07: 易混对比：/iː/ vs /ɪ/ (qCount: 10)
  'EN-A2-07': [
    { qid:'a207_1', type:'minimal_pair', prompt:'听音区分紧绷长音 /iː/ 与松弛短音 /ɪ/（sheep vs ship）：', lexemeId:'en_sheep', pairId:'en_ship', phoneme:'/iː/-/ɪ/', options:['sheep','ship'], answer:0, explain:'sheep /ʃiːp/ 嘴角拉紧且元音较长；ship /ʃɪp/ 嘴唇放松短促。' },
    { qid:'a207_2', type:'minimal_pair', prompt:'听音区分紧绷长音 /iː/ 与松弛短音 /ɪ/（sheep vs ship）：', lexemeId:'en_ship', pairId:'en_sheep', phoneme:'/iː/-/ɪ/', options:['sheep','ship'], answer:1, explain:'ship /ʃɪp/ 为松弛短元音 /ɪ/，迅速收住于 /p/。' },
    { qid:'a207_3', type:'minimal_pair', prompt:'听音区分 /iː/ 与 /ɪ/（seat vs sit）：', lexemeId:'en_seat', pairId:'en_sit', phoneme:'/iː/-/ɪ/', options:['seat','sit'], answer:0, explain:'seat /siːt/ 嘴角拉紧发 /iː/；sit /sɪt/ 短促放松发 /ɪ/。' },
    { qid:'a207_4', type:'minimal_pair', prompt:'听音区分 /iː/ 与 /ɪ/（seat vs sit）：', lexemeId:'en_sit', pairId:'en_seat', phoneme:'/iː/-/ɪ/', options:['seat','sit'], answer:1, explain:'sit /sɪt/ 口型放松、音值短促。' },
    { qid:'a207_5', type:'minimal_pair', prompt:'听音区分 /iː/ 与 /ɪ/（leave vs live）：', lexemeId:'en_leave', phoneme:'/iː/-/ɪ/', options:['leave','live'], answer:0, explain:'leave /liːv/ 发紧绷长音 /iː/；动词 live /lɪv/ 发短音 /ɪ/。' },
    { qid:'a207_6', type:'minimal_pair', prompt:'听音区分 /iː/ 与 /ɪ/（sleep vs slip）：', lexemeId:'en_sleep', phoneme:'/iː/-/ɪ/', options:['sleep','slip'], answer:0, explain:'sleep /sliːp/ 发长音 /iː/；slip /slɪp/ 发短音 /ɪ/。' },
    { qid:'a207_7', type:'minimal_pair', prompt:'听音区分 /iː/ 与 /ɪ/（cheap vs chip）：', lexemeId:'en_cheap', phoneme:'/iː/-/ɪ/', options:['cheap','chip'], answer:0, explain:'cheap /tʃiːp/ 紧绷饱满；chip /tʃɪp/ 短促松弛。' },
    { qid:'a207_8', type:'minimal_pair', prompt:'听音区分 /iː/ 与 /ɪ/（seep vs sip）：', lexemeId:'en_sip', phoneme:'/iː/-/ɪ/', options:['seep','sip'], answer:1, explain:'sip /sɪp/ 发短元音 /ɪ/；seep /siːp/ 发长元音 /iː/。' },
    { qid:'a207_9', type:'rule_choice', prompt:'为什么不能只靠“拖长一点”来区分 sheep(/iː/) 和 ship(/ɪ/)？', lexemeId:'en_sheep', phoneme:'/iː/-/ɪ/', options:['清辅音前 /iː/ 也会略缩短，真正区分靠的是音质：/iː/ 嘴角紧绷舌位高，/ɪ/ 嘴唇放松舌位略低','因为两词在美音里时长完全相同且音质也相同','因为 ship 的 sh 不发音','因为 sheep 结尾 p 不发音'], answer:0, explain:'练成“紧绷微笑 /iː/ vs 彻底放松 /ɪ/”的肌肉记忆，快语速下照样一听即分。' },
    { qid:'a207_10', type:'dictation', prompt:'听音辨别是 /iː/ 还是 /ɪ/ 并拼写（音标提示：/siːt/）：', lexemeId:'en_seat', phoneme:'/iː/-/ɪ/', answerText:'seat', explain:'seat /siːt/：紧绷长元音 /iː/ 对应拼写 ea。' }
  ],

  // EN-A2-08: 易混对比：/uː/ vs /ʊ/ (qCount: 10)
  'EN-A2-08': [
    { qid:'a208_1', type:'minimal_pair', prompt:'听音区分紧圆唇 /uː/ 与松圆唇 /ʊ/（fool vs full）：', lexemeId:'en_fool', pairId:'en_full', phoneme:'/uː/-/ʊ/', options:['fool','full'], answer:0, explain:'fool /fuːl/ 双唇收紧前突成小圆；full /fʊl/ 双唇微圆放松短促。' },
    { qid:'a208_2', type:'minimal_pair', prompt:'听音区分紧圆唇 /uː/ 与松圆唇 /ʊ/（fool vs full）：', lexemeId:'en_full', pairId:'en_fool', phoneme:'/uː/-/ʊ/', options:['fool','full'], answer:1, explain:'full /fʊl/ 为短促松圆唇 /ʊ/，不要过度撅嘴。' },
    { qid:'a208_3', type:'minimal_pair', prompt:'听音区分 /uː/ 与 /ʊ/（Luke vs look）：', lexemeId:'en_look', phoneme:'/uː/-/ʊ/', options:['Luke','look'], answer:1, explain:'look /lʊk/ 松弛短促；Luke /luːk/ 紧小圆唇拉长，两词仅差元音。' },
    { qid:'a208_4', type:'audio_pick', prompt:'听目标词，判断其属于紧长音 /uː/ 还是短音 /ʊ/ 并选出单词：', lexemeId:'en_food', phoneme:'/uː/-/ʊ/', options:['food','foot','full','look'], answer:0, explain:'food /fuːd/ 为紧小圆唇长音 /uː/。' },
    { qid:'a208_5', type:'audio_pick', prompt:'听目标词，选出含松短音 /ʊ/ 的单词：', lexemeId:'en_good', phoneme:'/uː/-/ʊ/', options:['food','good','rule','room'], answer:1, explain:'good /ɡʊd/ 中 oo 发短促松圆唇 /ʊ/。' },
    { qid:'a208_6', type:'audio_pick', prompt:'听目标词，选出含松短音 /ʊ/ 的单词：', lexemeId:'en_book', phoneme:'/uː/-/ʊ/', options:['fool','school','book','move'], answer:2, explain:'book /bʊk/ 中 oo 在 k 前稳定发短音 /ʊ/。' },
    { qid:'a208_7', type:'audio_pick', prompt:'听目标词，选出含紧长音 /uː/ 的单词：', lexemeId:'en_rule', phoneme:'/uː/-/ʊ/', options:['full','look','good','rule'], answer:3, explain:'rule /ruːl/ 中 r 后发紧小圆唇长音 /uː/。' },
    { qid:'a208_8', type:'mapping_match', prompt:'下列 /uː/ 与 /ʊ/ 两组分类完全正确的一项是？', lexemeId:'en_room', phoneme:'/uː/-/ʊ/', options:['/uː/：fool, food, rule, room, school ｜ /ʊ/：full, look, good, book','/uː/：full, look, book ｜ /ʊ/：fool, food, rule','/uː/：good, book, sugar ｜ /ʊ/：school, move','以上单词全部读长音 /uː/'], answer:0, explain:'记住 oo+k（book, look）和 full, good 读短 /ʊ/，其余高频 oo/u_e 多读长 /uː/。' },
    { qid:'a208_9', type:'dictation', prompt:'听音拼写该长音 /uː/ 词（音标提示：/fuːl/）：', lexemeId:'en_fool', phoneme:'/uː/-/ʊ/', answerText:'fool', explain:'fool /fuːl/：双写 oo 发紧小圆唇长音 /uː/。' },
    { qid:'a208_10', type:'dictation', prompt:'听音拼写该短音 /ʊ/ 词（音标提示：/fʊl/）：', lexemeId:'en_full', phoneme:'/uː/-/ʊ/', answerText:'full', explain:'full /fʊl/：松圆唇短音 /ʊ/ 加双写 ll（暗 /ɫ/）。' }
  ],

  // EN-A2-09: 易混对比：/ɑː/ vs /ʌ/ & /ɝ/ vs /ʌ/ (qCount: 10)
  'EN-A2-09': [
    { qid:'a209_1', type:'minimal_pair', prompt:'听音区分美式开口 /ɑː/ 与短央音 /ʌ/（cop vs cup）：', lexemeId:'en_cop', pairId:'en_cup', phoneme:'/ɑː/-/ʌ/', options:['cop','cup'], answer:0, explain:'美音 cop /kɑːp/ 开口大且音值饱满；cup /kʌp/ 口腔放松短促。' },
    { qid:'a209_2', type:'minimal_pair', prompt:'听音区分美式开口 /ɑː/ 与短央音 /ʌ/（cop vs cup）：', lexemeId:'en_cup', pairId:'en_cop', phoneme:'/ɑː/-/ʌ/', options:['cop','cup'], answer:1, explain:'cup /kʌp/ 比 cop /kɑːp/ 开口更小、收得更快。' },
    { qid:'a209_3', type:'minimal_pair', prompt:'听音区分 /ɑː/ 与 /ʌ/（hot vs hut）：', lexemeId:'en_hot', pairId:'en_hut', phoneme:'/ɑː/-/ʌ/', options:['hot','hut'], answer:0, explain:'美音 hot /hɑːt/ 发大口 /ɑː/；hut /hʌt/ 发短促 /ʌ/。' },
    { qid:'a209_4', type:'minimal_pair', prompt:'听音区分 /ɑː/ 与 /ʌ/（hot vs hut）：', lexemeId:'en_hut', pairId:'en_hot', phoneme:'/ɑː/-/ʌ/', options:['hot','hut'], answer:1, explain:'hut /hʌt/ 口腔自然放松，不大幅压低下巴。' },
    { qid:'a209_5', type:'minimal_pair', prompt:'听音区分美式卷舌 /ɝ/ 与央短音 /ʌ/（bird vs bud）：', lexemeId:'en_bird', pairId:'en_bud', phoneme:'/ɝ/-/ʌ/', options:['bird','bud'], answer:0, explain:'bird /bɝd/ 全程带清晰卷舌色彩；bud /bʌd/ 平放舌头不卷舌。' },
    { qid:'a209_6', type:'minimal_pair', prompt:'听音区分美式卷舌 /ɝ/ 与央短音 /ʌ/（bird vs bud）：', lexemeId:'en_bud', pairId:'en_bird', phoneme:'/ɝ/-/ʌ/', options:['bird','bud'], answer:1, explain:'bud /bʌd/ 短促放松发 /ʌ/，无任何卷舌色彩。' },
    { qid:'a209_7', type:'minimal_pair', prompt:'听音区分 /ɑː/ 与 /ʌ/（box vs bucks）：', lexemeId:'en_box', phoneme:'/ɑː/-/ʌ/', options:['box','bucks'], answer:0, explain:'美音 box /bɑːks/ 开口大发 /ɑː/；bucks /bʌks/ 发短促 /ʌ/。' },
    { qid:'a209_8', type:'minimal_pair', prompt:'听音区分 /ɝ/ 与 /ʌ/（hurt vs hut）：', lexemeId:'en_hut', phoneme:'/ɝ/-/ʌ/', options:['hurt','hut'], answer:1, explain:'hut /hʌt/ 不卷舌短促发 /ʌ/；hurt /hɝt/ 发重读卷舌 /ɝ/。' },
    { qid:'a209_9', type:'rule_choice', prompt:'快速区分美音 cop(/ɑː/)、cup(/ʌ/)、bird(/ɝ/) 三个元音的动作口诀是？', lexemeId:'en_cop', phoneme:'/ɑː/ /ʌ/ /ɝ/', options:['/ɑː/ 张大口“啊”，/ʌ/ 放松轻短“呃”，/ɝ/ 悬空卷舌全程带 r 音色','三个音都要大幅收圆双唇','只有 /ʌ/ 需要卷舌，/ɝ/ 不卷舌','美音中 cop 和 cup 读音完全相同'], answer:0, explain:'三音口型清晰分家，听辨和开口都不再打架。' },
    { qid:'a209_10', type:'dictation', prompt:'听音辨别卷舌 /ɝ/ 并拼写（音标提示：/bɝd/）：', lexemeId:'en_bird', phoneme:'/ɝ/-/ʌ/', answerText:'bird', explain:'bird /bɝd/：ir 发重读卷舌元音 /ɝ/。' }
  ],

  // EN-A2-10: 单元复习：长元音与卷舌元音 (qCount: 12)
  'EN-A2-10': [
    { qid:'a210_1', type:'audio_pick', prompt:'综合听辨（/iː/）：选出你听到的单词：', lexemeId:'en_sheep', phoneme:'/iː/', options:['sheep','ship','shop','shape'], answer:0, explain:'sheep /ʃiːp/ 包含紧绷长元音 /iː/。' },
    { qid:'a210_2', type:'audio_pick', prompt:'综合听辨（美式 /ɑː/）：选出你听到的单词：', lexemeId:'en_hot', phoneme:'/ɑː/', options:['hut','hot','hat','hit'], answer:1, explain:'美音 hot /hɑːt/ 包含开口后长音 /ɑː/。' },
    { qid:'a210_3', type:'audio_pick', prompt:'综合听辨（/ɔː/）：选出你听到的单词：', lexemeId:'en_cloth', phoneme:'/ɔː/', options:['class','clothe','cloth','clean'], answer:2, explain:'cloth /klɔːθ/ 包含后长音 /ɔː/ 与清咬舌 /θ/。' },
    { qid:'a210_4', type:'audio_pick', prompt:'综合听辨（/uː/）：选出你听到的单词：', lexemeId:'en_fool', phoneme:'/uː/', options:['full','fall','fill','fool'], answer:3, explain:'fool /fuːl/ 包含紧小圆唇长音 /uː/。' },
    { qid:'a210_5', type:'audio_pick', prompt:'综合听辨（/ɝ/）：选出你听到的单词：', lexemeId:'en_bird', phoneme:'/ɝ/', options:['bird','bud','bed','bad'], answer:0, explain:'bird /bɝd/ 包含美式重读卷舌元音 /ɝ/。' },
    { qid:'a210_6', type:'audio_pick', prompt:'综合听辨（/ɚ/）：选出你听到的单词：', lexemeId:'en_teacher', phoneme:'/ɚ/', options:['teach','teacher','teaches','teaching'], answer:1, explain:'teacher /ˈtiːtʃɚ/ 词尾带轻读卷舌 /ɚ/。' },
    { qid:'a210_7', type:'minimal_pair', prompt:'长短对立复测（sheep vs ship）：', lexemeId:'en_ship', pairId:'en_sheep', phoneme:'/iː/-/ɪ/', options:['sheep','ship'], answer:1, explain:'ship /ʃɪp/ 为松弛短元音 /ɪ/。' },
    { qid:'a210_8', type:'minimal_pair', prompt:'长短对立复测（fool vs full）：', lexemeId:'en_full', pairId:'en_fool', phoneme:'/uː/-/ʊ/', options:['fool','full'], answer:1, explain:'full /fʊl/ 为松圆唇短元音 /ʊ/。' },
    { qid:'a210_9', type:'minimal_pair', prompt:'美音对立复测（cop vs cup）：', lexemeId:'en_cup', pairId:'en_cop', phoneme:'/ɑː/-/ʌ/', options:['cop','cup'], answer:1, explain:'cup /kʌp/ 短促放松；cop /kɑːp/ 开口更大。' },
    { qid:'a210_10', type:'mapping_match', prompt:'下列 6 大长元音与卷舌元音“音标 — 美音例词”完全对应的一项是？', lexemeId:'en_water', phoneme:'/iː ɑː ɔː uː ɝ ɚ/', options:['/iː/ sheep · /ɑː/ hot · /ɔː/ water · /uː/ rule · /ɝ/ work · /ɚ/ teacher','/iː/ ship · /ɑː/ cup · /ɔː/ full · /uː/ look · /ɝ/ bud','/iː/ seat · /ɑː/ hut · /ɔː/ bed · /uː/ good · /ɚ/ bird','/iː/ sit · /ɑː/ bad · /ɔː/ pen · /uː/ full · /ɝ/ hot'], answer:0, explain:'6 大长元音与美式卷舌元音锚点全部对应准确。' },
    { qid:'a210_11', type:'dictation', prompt:'单元综合听写（音标提示：/wɝk/）：', lexemeId:'en_work', phoneme:'/ɝ/', answerText:'work', explain:'work /wɝk/：wor- 发美式重读卷舌 /ɝ/。' },
    { qid:'a210_12', type:'dictation', prompt:'单元综合听写（音标提示：/ruːl/）：', lexemeId:'en_rule', phoneme:'/uː/', answerText:'rule', explain:'rule /ruːl/：r 后发纯紧长音 /uː/，词尾暗 /ɫ/。' }
  ]
};