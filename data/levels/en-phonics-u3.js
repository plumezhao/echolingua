// ============================================================
// LEVELS: EN-B3 r 控制元音与辅音组合（9 关，共 80 题）
// 规范：General American；统一 /ɛ/、保留长音 ː；听辨仅用完整单词；
//       答题中不显示中文释义；所有 lexemeId 均已存在于词库
// ============================================================

export const LEVEL_QUESTIONS = {
  // EN-B3-01: r 控制元音：ar & or (qCount: 8)
  'EN-B3-01': [
    { qid:'b301_1', type:'audio_pick', prompt:'听目标词，选出含 r 控制元音 ar (/ɑːr/) 的单词：', lexemeId:'en_car', phoneme:'ar→/ɑːr/', options:['car','core','care','cur'], answer:0, explain:'car /kɑːr/ 中 ar 发美式开口卷舌长音 /ɑːr/，末尾 r 必须清晰卷舌。' },
    { qid:'b301_2', type:'audio_pick', prompt:'听目标词，辨认 ar (/ɑːr/) 音：', lexemeId:'en_park', phoneme:'ar→/ɑːr/', options:['pork','park','pack','perk'], answer:1, explain:'park /pɑːrk/ 中 ar 清晰卷舌，区别于短音 pack /pæk/ 与 or 音 pork /pɔːrk/。' },
    { qid:'b301_3', type:'audio_pick', prompt:'听目标词，选出含 or (/ɔːr/) 的单词：', lexemeId:'en_short', phoneme:'or→/ɔːr/', options:['shirt','sharp','short','shot'], answer:2, explain:'short /ʃɔːrt/ 中 or 先收圆唇再自然卷舌发 /ɔːr/。' },
    { qid:'b301_4', type:'audio_pick', prompt:'听目标词，辨认重读音节中的 or (/ɔːr/)：', lexemeId:'en_important', phoneme:'or→/ɔːr/', options:['import','airport','support','important'], answer:3, explain:'important /ɪmˈpɔːrtənt/ 第二重读音节 -por- 清晰发美式卷舌 /ɔːr/。' },
    { qid:'b301_5', type:'audio_pick', prompt:'听目标词，选出你听到的单词：', lexemeId:'en_export', phoneme:'or→/ɔːr/', options:['export','expect','express','extract'], answer:0, explain:'动词 export /ɪkˈspɔːrt/ 中词根 port 发圆唇卷舌 /ɔːr/。' },
    { qid:'b301_6', type:'rule_choice', prompt:'关于美式 r 控制元音 ar / or 的主规律及 w 后高频例外，哪项正确？', lexemeId:'en_warm', phoneme:'ar/or 例外', options:['ar 主读 /ɑːr/(car, park)，or 主读 /ɔːr/(short, report)；但 w 后常有例外：warm 读 /ɔːr/，work/word 读 /ɝ/','美音中 ar 和 or 里的 r 均不卷舌','ar 和 or 在所有单词里都读成相同的 /ɝ/','只有词首的 ar 才需要卷舌'], answer:0, explain: '记住 w 会拉偏后面元音的常见例外：warm /wɔːrm/、work /wɝk/、word /wɝd/。' },
    { qid:'b301_7', type:'dictation', prompt:'r 控制元音听写（音标提示：/hɑːrd/）：', lexemeId:'en_hard', phoneme:'ar→/ɑːr/', answerText:'hard', explain:'hard /hɑːrd/：h + ar(/ɑːr/) + d。' },
    { qid:'b301_8', type:'dictation', prompt:'r 控制元音听写（音标提示：/stɔːr/）：', lexemeId:'en_store', phoneme:'or→/ɔːr/', answerText:'store', explain:'store /stɔːr/：st + ore(/ɔːr/)，美音清晰卷舌。' }
  ],

  // EN-B3-02: r 控制元音：er / ir / ur (qCount: 9)
  'EN-B3-02': [
    { qid:'b302_1', type:'audio_pick', prompt:'听目标词，辨认重读 ir (/ɝ/)：', lexemeId:'en_bird', phoneme:'ir→/ɝ/', options:['bird','bud','bed','board'], answer:0, explain:'bird /bɝd/ 中 ir 发美式重读卷舌元音 /ɝ/。' },
    { qid:'b302_2', type:'audio_pick', prompt:'听目标词，辨认重读 er (/ɝ/)：', lexemeId:'en_person', phoneme:'er→/ɝ/', options:['passion','person','portion','poison'], answer:1, explain:'person /ˈpɝsən/ 首音节重读 er 发 /ɝ/。' },
    { qid:'b302_3', type:'audio_pick', prompt:'听目标词，辨认重读 ur (/ɝ/)：', lexemeId:'en_return', phoneme:'ur→/ɝ/', options:['retain','retire','return','repeat'], answer:2, explain:'return /rɪˈtɝn/ 第二重读音节 ur 发 /ɝ/。' },
    { qid:'b302_4', type:'audio_pick', prompt:'听目标词，辨认词尾非重读 -er (/ɚ/)：', lexemeId:'en_teacher', phoneme:'er→/ɚ/', options:['teach','teaches','teaching','teacher'], answer:3, explain:'teacher /ˈtiːtʃɚ/ 词尾非重读 -er 在美音中轻带卷舌发 /ɚ/。' },
    { qid:'b302_5', type:'audio_pick', prompt:'听目标词，辨认非重读 -or 弱化为 /ɚ/：', lexemeId:'en_doctor', phoneme:'or→/ɚ/', options:['doctor','daughter','darker','diner'], answer:0, explain:'doctor /ˈdɑːktɚ/ 词尾非重读 -or 弱化为轻卷舌 /ɚ/，与 -er 词尾同音。' },
    { qid:'b302_6', type:'audio_pick', prompt:'听目标词，辨认重读 ur (/ɝ/)：', lexemeId:'en_purpose', phoneme:'ur→/ɝ/', options:['propose','purpose','progress','process'], answer:1, explain:'purpose /ˈpɝpəs/ 首音节重读 ur 发 /ɝ/，尾音节弱读 /ə/。' },
    { qid:'b302_7', type:'mapping_match', prompt: '下面哪一组单词的重读音节全都发美式卷舌元音 /ɝ/？', lexemeId:'en_confirm', phoneme:'er/ir/ur→/ɝ/', options:['person, bird, return, confirm, work','car, park, card, market','short, store, door, floor','chair, share, clear, year'], answer:0, explain:'er(person)、ir(bird, confirm)、ur(return) 及 wor-(work) 在重读音节均发 /ɝ/。' },
    { qid:'b302_8', type:'rule_choice', prompt:'美式英语中，词尾非重读的 -er / -or / -ar（如 teacher, doctor, similar）通常怎么读？', lexemeId:'en_similar', phoneme:'-er/-or/-ar→/ɚ/', options:['统一弱化为轻读卷舌元音 /ɚ/','全部重读成开口长音 /ɑːr/','像英音一样彻底省略卷舌读 /ə/','全部读成双元音 /eɪr/'], answer:0, explain:'记住非重读三兄弟：词尾 -er(teacher)、-or(doctor)、-ar(similar) 在美音中均轻读 /ɚ/。' },
    { qid:'b302_9', type:'dictation', prompt:'听音拼写该单词（音标提示：/ˈwɝkɚ/）：', lexemeId:'en_worker', phoneme:'wor/er→/ɝ,ɚ/', answerText:'worker', explain:'worker /ˈwɝkɚ/：首音节重读 /ɝ/，尾音节轻读 /ɚ/。' }
  ],

  // EN-B3-03: r 音色元音：ear/eer & air/are (qCount: 9)
  'EN-B3-03': [
    { qid:'b303_1', type:'audio_pick', prompt:'听目标词，辨认 air (/ɛr/) 音：', lexemeId:'en_chair', phoneme:'air→/ɛr/', options:['chair','cheer','car','chore'], answer:0, explain:'chair /tʃɛr/ 中 air 发美式卷舌 /ɛr/，不要读成 cheer /tʃɪr/。' },
    { qid:'b303_2', type:'audio_pick', prompt:'听目标词，辨认 ear (/ɪr/) 音：', lexemeId:'en_clear', phoneme:'ear→/ɪr/', options:['care','clear','car','cure'], answer:1, explain:'clear /klɪr/ 中 ear 发高前位卷舌 /ɪr/。' },
    { qid:'b303_3', type:'audio_pick', prompt:'听目标词，辨认 are (/ɛr/) 音：', lexemeId:'en_share', phoneme:'are→/ɛr/', options:['sheer','sure','share','shore'], answer:2, explain:'share /ʃɛr/ 中 are 与 air 同音，发美式卷舌 /ɛr/。' },
    { qid:'b303_4', type:'audio_pick', prompt:'听目标词，辨认词尾 ear (/ɪr/)：', lexemeId:'en_appear', phoneme:'ear→/ɪr/', options:['apply','apple','apart','appear'], answer:3, explain:'appear /əˈpɪr/ 重读音节 ear 发 /ɪr/。' },
    { qid:'b303_5', type:'audio_pick', prompt:'听目标词，辨认 are (/ɛr/)：', lexemeId:'en_prepare', phoneme:'are→/ɛr/', options:['prepare','prefer','prevent','pretend'], answer:0, explain:'prepare /prɪˈpɛr/ 尾音节 are 发 /ɛr/。' },
    { qid:'b303_6', type:'audio_pick', prompt:'听目标词，辨认 ear (/ɪr/)：', lexemeId:'en_year', phoneme:'ear→/ɪr/', options:['yard','year','your','yore'], answer:1, explain:'year /jɪr/ 词首半元音 /j/ 顺滑接入 /ɪr/。' },
    { qid:'b303_7', type:'rule_choice', prompt:'关于 ear/eer 与 air/are 在美式英语中的读音及常见例外，哪项正确？', lexemeId:'en_learn', phoneme:'ear/air 例外', options:['美音均清晰卷舌（ear→/ɪr/、air/are→/ɛr/），不像英音读不卷舌集中双元音；例外：learn/early 中 ear 读 /ɝ/','美音中 ear 和 air 都彻底省去 r 不卷舌','ear 永远只读 /ɛr/，从不读 /ɪr/','are 永远只读 /ɑːr/'], answer:0, explain:'美音用清晰卷舌 /ɪr/、/ɛr/ 承接英音 /ɪə/、/eə/；注意高频例外 learn /lɝn/、early /ˈɝli/。' },
    { qid:'b303_8', type:'dictation', prompt:'听音拼写该单词（音标提示：/tʃɛr/）：', lexemeId:'en_chair', phoneme:'air→/ɛr/', answerText:'chair', explain:'chair /tʃɛr/：ch(/tʃ/) + air(/ɛr/)。' },
    { qid:'b303_9', type:'dictation', prompt:'听音拼写该单词（音标提示：/klɪr/）：', lexemeId:'en_clear', phoneme:'ear→/ɪr/', answerText:'clear', explain:'clear /klɪr/：cl + ear(/ɪr/)。' }
  ],

  // EN-B3-04: r 音色元音：ure / our (qCount: 8)
  'EN-B3-04': [
    { qid:'b304_1', type:'audio_pick', prompt:'听目标词，辨认重读 ure 发美式卷舌 /ʊr/：', lexemeId:'en_sure', phoneme:'ure→/ʊr/', options:['sure','share','sore','sir'], answer:0, explain:'sure /ʃʊr/ 在美音中发圆唇卷舌 /ʊr/（英音常读不卷舌 /ʃʊə/）。' },
    { qid:'b304_2', type:'audio_pick', prompt:'听目标词，辨认 our 发 /aʊɚ/（注意 h 静音）：', lexemeId:'en_hour', phoneme:'our→/aʊɚ/', options:['her','hour','here','hair'], answer:1, explain:'hour /ˈaʊɚ/ 词首 h 不发音，our 发清晰的双元音卷舌 /aʊɚ/。' },
    { qid:'b304_3', type:'audio_pick', prompt:'听目标词，辨认非重读词尾 -ture (/tʃɚ/)：', lexemeId:'en_future', phoneme:'-ure 弱读', options:['feature','nature','future','picture'], answer:2, explain:'future /ˈfjuːtʃɚ/ 中 -ure 处于非重读词尾，弱化为轻卷舌 /ɚ/ 并与前 t 融合为 /tʃɚ/。' },
    { qid:'b304_4', type:'audio_pick', prompt:'听目标词，辨认非重读 -ssure (/ʃɚ/)：', lexemeId:'en_pressure', phoneme:'-ure 弱读', options:['pleasure','measure','treasure','pressure'], answer:3, explain:'pressure /ˈprɛʃɚ/ 中非重读 -sure 弱化发 /ʃɚ/。' },
    { qid:'b304_5', type:'audio_pick', prompt:'听目标词，辨认非重读 -ture (/tʃɚ/)：', lexemeId:'en_structure', phoneme:'-ure 弱读', options:['structure','strict','script','street'], answer:0, explain:'structure /ˈstrʌktʃɚ/ 词尾非重读 -ture 发 /tʃɚ/。' },
    { qid:'b304_6', type:'rule_choice', prompt:'关于 ure 与 our 在美式英语里的读音分化，哪项最准确？', lexemeId:'en_sure', phoneme:'ure/our', options:['重读 ure 读卷舌 /ʊr/ 或 /jʊr/(sure, pure)，非重读词尾 -ure 弱化为 /ɚ/(future)；our 常读 /aʊɚ/(hour) 或 /ɔːr/(four/course)','美音中 ure 一律读不卷舌的 /ʊə/','hour 的词首 h 必须用力读出 /h/','所有含 ure 的词重音都在词尾'], answer:0, explain:'分清“重读 ure 读 /ʊr, jʊr/”与“非重读词尾 -ure 弱化为 /ɚ/”，长词再也不读重。' },
    { qid:'b304_7', type:'mapping_match', prompt:'下列“单词 — 美式音标”完全正确的一项是？', lexemeId:'en_hour', phoneme:'ure/our', options:['sure /ʃʊr/ · hour /ˈaʊɚ/ · future /ˈfjuːtʃɚ/','sure /ʃʊə/ · hour /haʊr/ · future /ˈfjuːtʊr/','sure /sɝ/ · hour /ɔːr/ · future /ˈfuːtɚ/','sure /ʃɛr/ · hour /hɔːr/ · future /ˈfjuːʃɚ/'], answer:0, explain:'三个美音锚点：sure /ʃʊr/、hour /ˈaʊɚ/、future /ˈfjuːtʃɚ/。' },
    { qid:'b304_8', type:'dictation', prompt:'听音拼写该单词（音标提示：/ʃʊr/）：', lexemeId:'en_sure', phoneme:'ure→/ʊr/', answerText:'sure', explain:'sure /ʃʊr/：s 发 /ʃ/，ure 发美式卷舌 /ʊr/。' }
  ],

  // EN-B3-05: 辅音二合字母：sh / ch / tch (qCount: 8)
  'EN-B3-05': [
    { qid:'b305_1', type:'audio_pick', prompt:'听目标词，辨认 sh (/ʃ/)：', lexemeId:'en_sheep', phoneme:'sh→/ʃ/', options:['sheep','cheap','seep','sleep'], answer:0, explain:'sheep /ʃiːp/ 中 sh 发持续清摩擦音 /ʃ/。' },
    { qid:'b305_2', type:'audio_pick', prompt:'听目标词，辨认 ch (/tʃ/)：', lexemeId:'en_check', phoneme:'ch→/tʃ/', options:['shed','check','deck','shock'], answer:1, explain:'check /tʃɛk/ 词首 ch 发清破擦音 /tʃ/，词尾 ck 发 /k/。' },
    { qid:'b305_3', type:'audio_pick', prompt:'听目标词，辨认短元音后的 tch (/tʃ/)：', lexemeId:'en_watch', phoneme:'tch→/tʃ/', options:['wash','watt','watch','wish'], answer:2, explain:'watch /wɑːtʃ/ 中 tch 整体只发单个 /tʃ/，不要把 t 单独读出。' },
    { qid:'b305_4', type:'audio_pick', prompt:'听目标词，辨认词中 tch (/tʃ/)：', lexemeId:'en_kitchen', phoneme:'tch→/tʃ/', options:['kicking','kissing','kitten','kitchen'], answer:3, explain:'kitchen /ˈkɪtʃən/ 短元音 /ɪ/ 后接 tch 发清破擦音 /tʃ/。' },
    { qid:'b305_5', type:'audio_pick', prompt:'听目标词，辨认词尾 sh (/ʃ/)：', lexemeId:'en_fresh', phoneme:'sh→/ʃ/', options:['fresh','fetch','press','french'], answer:0, explain:'fresh /frɛʃ/ 词尾 sh 发持续摩擦音 /ʃ/。' },
    { qid:'b305_6', type:'rule_choice', prompt:'关于 sh、ch、tch 的拼读规律及高频例外，哪项正确？', lexemeId:'en_school', phoneme:'sh/ch/tch 例外', options:['sh 稳读 /ʃ/，ch/tch 主读 /tʃ/（短元音后常用 tch）；例外：希腊源词如 school/schedule 中 ch 读 /k/','tch 需要先后读出 /t/ 和 /tʃ/ 两个音','ch 在所有英语单词里都永远读 /tʃ/','sh 和 ch 发音完全相同'], answer:0, explain:'记清核心映射及高频例外：school /skuːl/、schedule /ˈskɛdʒuːl/ 中的 ch 读 /k/。' },
    { qid:'b305_7', type:'dictation', prompt:'二合字母听写（音标提示：/tʃiːp/）：', lexemeId:'en_cheap', phoneme:'ch→/tʃ/', answerText:'cheap', explain:'cheap /tʃiːp/：ch(/tʃ/) + ea(/iː/) + p。' },
    { qid:'b305_8', type:'dictation', prompt:'二合字母听写（音标提示：/kæʃ/）：', lexemeId:'en_cash', phoneme:'sh→/ʃ/', answerText:'cash', explain:'cash /kæʃ/：c(/k/) + a(/æ/) + sh(/ʃ/)。' }
  ],

  // EN-B3-06: 辅音二合字母：th / ph / wh (qCount: 9)
  'EN-B3-06': [
    { qid:'b306_1', type:'audio_pick', prompt:'听目标词，辨认清咬舌 th (/θ/)：', lexemeId:'en_think', phoneme:'th→/θ/', options:['think','sink','pink','link'], answer:0, explain:'think /θɪŋk/ 词首 th 发清咬舌音 /θ/，声带不震动。' },
    { qid:'b306_2', type:'audio_pick', prompt:'听目标词，辨认浊咬舌 th (/ð/)：', lexemeId:'en_bathe', phoneme:'th→/ð/', options:['bath','bathe','base','bait'], answer:1, explain:'bathe /beɪð/ 中 th 浊化发 /ð/，声带明显震动。' },
    { qid:'b306_3', type:'audio_pick', prompt:'听目标词，辨认词中浊咬舌 th (/ð/)：', lexemeId:'en_weather', phoneme:'th→/ð/', options:['wetter','wiser','weather','winner'], answer:2, explain:'weather /ˈwɛðɚ/ 词中 th 位于两元音间常发浊咬舌音 /ð/。' },
    { qid:'b306_4', type:'audio_pick', prompt:'听目标词，辨认希腊借词组合 ph (/f/)：', lexemeId:'en_phone', phoneme:'ph→/f/', options:['bone','tone','zone','phone'], answer:3, explain:'phone /foʊn/ 中字母组合 ph 稳定发唇齿清摩擦音 /f/。' },
    { qid:'b306_5', type:'audio_pick', prompt:'听目标词，辨认词尾清咬舌 th (/θ/)：', lexemeId:'en_health', phoneme:'th→/θ/', options:['health','help','held','hell'], answer:0, explain:'health /hɛlθ/ 词尾 th 发清咬舌音 /θ/，ea 读短音 /ɛ/。' },
    { qid:'b306_6', type:'rule_choice', prompt:'在现代美式英语中，二合字母 wh（如 what, when, where）及特例 who 通常怎么读？', lexemeId:'en_work', phoneme:'wh→/w/ (who→/h/)', options:['绝大多数 wh 词中 h 不发音、直接读 /w/（what/when/where）；但 wh 后接 o 时反过来 w 不发音、读 /h/（who/whole）','所有 wh 词都把 w 和 h 一起读成 /wh/','所有 wh 词都只读 /h/','wh 在美音中读作 /v/'], answer:0, explain:'记住 wh 的镜像规律：what/when/where 读 /w/，遇到 o（who/whole）反过来读 /h/。' },
    { qid:'b306_7', type:'mapping_match', prompt:'下面哪一组“二合字母 → 发音 → 例词”全部正确？', lexemeId:'en_phone', phoneme:'th/ph/wh', options:['th→/θ/(think) · th→/ð/(weather) · ph→/f/(phone) · wh→/w/(what)','th→/s/(think) · th→/z/(weather) · ph→/p/(phone) · wh→/v/(what)','th→/t/(bath) · ph→/h/(phone) · wh→/f/(where)','th→/d/(bathe) · ph→/b/(phone) · wh→/r/(when)'], answer:0, explain:'th 有清 /θ/ 与浊 /ð/ 两读，ph 固定发 /f/，美音 wh 常规发 /w/（who 例外发 /h/）。' },
    { qid:'b306_8', type:'dictation', prompt:'二合字母听写（音标提示：/foʊn/，注意用 ph）：', lexemeId:'en_phone', phoneme:'ph→/f/', answerText:'phone', explain:'phone /foʊn/：ph 发 /f/，o_e 发美式圆唇 /oʊ/。' },
    { qid:'b306_9', type:'dictation', prompt:'二合字母听写（音标提示：/θæŋk/）：', lexemeId:'en_thank', phoneme:'th→/θ/', answerText:'thank', explain:'thank /θæŋk/：th 发清咬舌 /θ/，nk 发 /ŋk/。' }
  ],

  // EN-B3-07: 词尾辅音组合：ck / ng / nk (qCount: 8)
  'EN-B3-07': [
    { qid:'b307_1', type:'audio_pick', prompt:'听目标词，辨认短元音后的 ck (/k/)：', lexemeId:'en_pack', phoneme:'ck→/k/', options:['pack','pat','pan','pass'], answer:0, explain:'pack /pæk/ 短元音 /æ/ 后用 ck 表示单个清爆破音 /k/。' },
    { qid:'b307_2', type:'audio_pick', prompt:'听目标词，辨认词尾 ck (/k/)：', lexemeId:'en_quick', phoneme:'ck→/k/', options:['quit','quick','quiz','quilt'], answer:1, explain:'quick /kwɪk/ 兼含 qu(/kw/) 与短元音后的 ck(/k/)。' },
    { qid:'b307_3', type:'audio_pick', prompt:'听目标词，辨认词尾 ng 发纯后鼻音 /ŋ/：', lexemeId:'en_sing', phoneme:'ng→/ŋ/', options:['sin','sink','sing','sit'], answer:2, explain:'sing /sɪŋ/ 词尾 ng 只发一个后鼻音 /ŋ/，末尾不带 /ɡ/。' },
    { qid:'b307_4', type:'audio_pick', prompt:'听目标词，辨认词尾 nk 发 /ŋk/：', lexemeId:'en_drink', phoneme:'nk→/ŋk/', options:['drip','drill','drift','drink'], answer:3, explain:'drink /drɪŋk/ 中 n 受后方 k 影响自动发后鼻音 /ŋ/，合成 /ŋk/。' },
    { qid:'b307_5', type:'audio_pick', prompt:'听目标词，辨认词尾纯后鼻音 ng (/ŋ/)：', lexemeId:'en_long', phoneme:'ng→/ŋ/', options:['long','log','lock','lawn'], answer:0, explain:'long /lɔːŋ/ 词尾 ng 发干净的后鼻音 /ŋ/。' },
    { qid:'b307_6', type:'rule_choice', prompt:'为什么英文中常见 pack、quick、check 用 ck 结尾，而 make、take、book 不用 ck？', lexemeId:'en_check', phoneme:'ck 规则', options:['单音节短元音紧跟 /k/ 时通常拼作 ck；长元音、双元音或辅音后通常只拼 k 或 ke','ck 读作 /k-k/ 两个爆破音，所以只用在长词里','ck 只能出现在动词里，k 只能出现在名词里','ck 和 k 的选用完全没有规律'], answer:0, explain:'短元音 + /k/ 拼 ck（pack, check, quick）；长元音/双元音/双 o 后只用 k/ke（make, book, speak）。' },
    { qid:'b307_7', type:'dictation', prompt:'词尾组合听写（音标提示：/pæk/）：', lexemeId:'en_pack', phoneme:'ck→/k/', answerText:'pack', explain:'pack /pæk/：短元音 /æ/ 后用 ck 收尾。' },
    { qid:'b307_8', type:'dictation', prompt:'词尾组合听写（音标提示：/brɪŋ/）：', lexemeId:'en_bring', phoneme:'ng→/ŋ/', answerText:'bring', explain:'bring /brɪŋ/：br 连缀 + 短 i + 词尾 ng(/ŋ/)。' }
  ],

  // EN-B3-08: 开头双辅音连缀（L/R/S 族） (qCount: 9)
  'EN-B3-08': [
    { qid:'b308_1', type:'audio_pick', prompt:'听目标词，辨认 R 族连缀 br (/br/)：', lexemeId:'en_breath', phoneme:'br→/br/', options:['breath','bath','death','press'], answer:0, explain:'breath /brɛθ/ 词首 /b/ 与 /r/ 紧贴滑过，中间绝不插“呃”音。' },
    { qid:'b308_2', type:'audio_pick', prompt:'听目标词，辨认 R 族连缀 pr (/pr/)：', lexemeId:'en_price', phoneme:'pr→/pr/', options:['rice','price','slice','spice'], answer:1, explain:'price /praɪs/ 中 /p/ 与 /r/ 连贯发声，口型提前为 /r/ 微收圆。' },
    { qid:'b308_3', type:'audio_pick', prompt:'听目标词，辨认 L 族连缀 pl (/pl/)：', lexemeId:'en_plan', phoneme:'pl→/pl/', options:['pan','fan','plan','clan'], answer:2, explain:'plan /plæn/ 在发 /p/ 的同时舌尖提前靠近齿龈，立刻带出 /l/。' },
    { qid:'b308_4', type:'audio_pick', prompt:'听目标词，辨认 L 族连缀 sl (/sl/)：', lexemeId:'en_sleep', phoneme:'sl→/sl/', options:['seep','sheep','steep','sleep'], answer:3, explain:'sleep /sliːp/ 中 /s/ 平滑过渡到 /l/，不插多余元音。' },
    { qid:'b308_5', type:'audio_pick', prompt:'听目标词，辨认 S 族连缀 st (/st/)：', lexemeId:'en_stop', phoneme:'st→/st/', options:['stop','top','shop','slop'], answer:0, explain:'stop /stɑːp/ 中 s 后的清爆破 t 弱送气（听感接近轻 /d/）。' },
    { qid:'b308_6', type:'audio_pick', prompt:'听目标词，辨认 S 族连缀 sp (/sp/)：', lexemeId:'en_speak', phoneme:'sp→/sp/', options:['peak','speak','sleek','seek'], answer:1, explain:'speak /spiːk/ 中 s 后的 p 不强送气，直接流畅接长音 /iː/。' },
    { qid:'b308_7', type:'audio_pick', prompt:'听目标词，辨认 R 族连缀 tr (/tr/)：', lexemeId:'en_train', phoneme:'tr→/tr/', options:['rain','plain','train','grain'], answer:2, explain:'train /treɪn/ 中 tr 紧贴连读（美音常带轻微 /tʃr/ 色彩），中间绝不插元音。' },
    { qid:'b308_8', type:'rule_choice', prompt:'读开头双辅音连缀（L/R/S 族如 plan, breath, stop, speak）时，哪条要领最关键？', lexemeId:'en_stop', phoneme:'bl/tr/st/pr', options:['两个辅音紧凑衔接不插多余“呃”音；且 s 后接 p/t/k（speak, stop, school）时清爆破音不强送气','必须在两个辅音中间加一个清晰 /ə/ 方便换气','只读第一个辅音，把第二个辅音省掉','s 后接 p/t/k 时必须比平时更用力送气'], answer:0, explain:'不插元音 + s 后清爆破弱送气，是让英语辅音簇立刻摆脱中式腔的两大法宝。' },
    { qid:'b308_9', type:'dictation', prompt:'辅音连缀听写（音标提示：/plæn/）：', lexemeId:'en_plan', phoneme:'pl→/pl/', answerText:'plan', explain:'plan /plæn/：pl 连缀 + 短 a(/æ/) + n。' }
  ],

  // EN-B3-09: 单元复习：r 控制与辅音组合 (qCount: 12)
  'EN-B3-09': [
    { qid:'b309_1', type:'audio_pick', prompt:'综合听辨（ar 卷舌）：选出你听到的单词：', lexemeId:'en_market', phoneme:'ar→/ɑːr/', options:['market','pocket','bucket','blanket'], answer:0, explain:'market /ˈmɑːrkɪt/ 首音节 ar 发美式卷舌 /ɑːr/。' },
    { qid:'b309_2', type:'audio_pick', prompt:'综合听辨（ir 卷舌）：选出你听到的单词：', lexemeId:'en_bird', phoneme:'ir→/ɝ/', options:['bud','bird','bed','bad'], answer:1, explain:'bird /bɝd/ 重读 ir 发 /ɝ/。' },
    { qid:'b309_3', type:'audio_pick', prompt:'综合听辨（are 卷舌）：选出你听到的单词：', lexemeId:'en_share', phoneme:'are→/ɛr/', options:['sure','sheer','share','shore'], answer:2, explain:'share /ʃɛr/ 兼含 sh(/ʃ/) 与 are(/ɛr/)。' },
    { qid:'b309_4', type:'audio_pick', prompt:'综合听辨（ure 卷舌）：选出你听到的单词：', lexemeId:'en_sure', phoneme:'ure→/ʊr/', options:['sir','sore','share','sure'], answer:3, explain:'sure /ʃʊr/ 在美音中读卷舌 /ʊr/。' },
    { qid:'b309_5', type:'audio_pick', prompt:'综合听辨（ch/tch 组合）：选出你听到的单词：', lexemeId:'en_watch', phoneme:'tch→/tʃ/', options:['watch','wash','walk','watt'], answer:0, explain:'watch /wɑːtʃ/ 词尾 tch 发清破擦音 /tʃ/。' },
    { qid:'b309_6', type:'audio_pick', prompt:'综合听辨（th 咬舌与 nk）：选出你听到的单词：', lexemeId:'en_think', phoneme:'th+nk', options:['sink','think','sing','thing'], answer:1, explain:'think /θɪŋk/ 兼含清咬舌 th(/θ/) 与词尾 nk(/ŋk/)。' },
    { qid:'b309_7', type:'audio_pick', prompt:'综合听辨（R 族连缀）：选出你听到的单词：', lexemeId:'en_breath', phoneme:'br+th', options:['bath','bread','breath','breathe'], answer:2, explain:'breath /brɛθ/ 词首 br 连缀不插元音，词尾清咬舌 /θ/。' },
    { qid:'b309_8', type:'audio_pick', prompt:'综合听辨（S 族连缀）：选出你听到的单词：', lexemeId:'en_street', phoneme:'str→/str/', options:['sweet','sheet','seat','street'], answer:3, explain:'street /striːt/ 为三辅音簇 str 连读，s 后 t 弱送气。' },
    { qid:'b309_9', type:'mapping_match', prompt:'下列“字母组合 → 美式读音 → 例词”完全对应的一项是？', lexemeId:'en_chair', phoneme:'r控制+辅音组合', options:['ar→/ɑːr/(car) · ir→/ɝ/(bird) · air→/ɛr/(chair) · ure→/ʊr/(sure) · nk→/ŋk/(think)','ar→/æ/(car) · ir→/ɪ/(bird) · air→/aɪ/(chair) · ure→/ʌ/(sure) · ng→/nɡ/(sing)','sh→/tʃ/(sheep) · ch→/ʃ/(chair) · ph→/p/(phone) · ck→/s/(pack)','or→/ɑː/(short) · er→/ɛ/(teacher) · ear→/eɪ/(clear) · th→/s/(think)'], answer:0, explain:'五大高频 r 控制与辅音组合映射全部命中。' },
    { qid:'b309_10', type:'rule_choice', prompt:'下面哪一组全都是本单元提到的高频例外词？', lexemeId:'en_school', phoneme:'Unit 3 例外汇总', options:['warm(ar→/ɔːr/) · work(or→/ɝ/) · learn(ear→/ɝ/) · school(ch→/k/)','car(ar→/ɑːr/) · short(or→/ɔːr/) · bird(ir→/ɝ/) · chair(air→/ɛr/)','sheep(sh→/ʃ/) · phone(ph→/f/) · pack(ck→/k/) · sing(ng→/ŋ/)','plan(pl→/pl/) · stop(st→/st/) · speak(sp→/sp/) · train(tr→/tr/)'], answer:0, explain:'牢记 warm、work、learn、school 四个高频例外，拼读准确度立刻上台阶。' },
    { qid:'b309_11', type:'dictation', prompt:'单元综合听写（音标提示：/ʃɔːrt/）：', lexemeId:'en_short', phoneme:'sh+or', answerText:'short', explain:'short /ʃɔːrt/：sh(/ʃ/) + or(/ɔːr/) + t。' },
    { qid:'b309_12', type:'dictation', prompt:'单元综合听写（音标提示：/drɪŋk/）：', lexemeId:'en_drink', phoneme:'dr+nk', answerText:'drink', explain:'drink /drɪŋk/：dr 连缀 + 短 i + nk(/ŋk/)。' }
  ]
};