// ============================================================
// LEVELS: EN-B5 音节、重音、不规则词与自然拼读总毕业考（6 关，共 55 题）
// 规范：General American；统一 /ɛ/、保留长音 ː、闪音 t 标 /ɾ/；
//       答题中不显示中文释义；EN-B5-06 全面验收自然拼读 5 个单元；
//       所有 lexemeId 均已存在于词库
// ============================================================

export const LEVEL_QUESTIONS = {
  // EN-B5-01: 音节划分：VC/CV 与 V/CV (qCount: 9)
  'EN-B5-01': [
    { qid:'b501_1', type:'syllable_build', prompt:'按 VC/CV 规则（双辅音中间切开），选出 better 的正确音节切分：', lexemeId:'en_better', phoneme:'VC/CV', options:['BET·ter','BE·tter','BETT·er','B·etter'], answer:0, explain:'better 中两个 t 是 VC/CV 结构，切作 BET·ter /ˈbɛɾɚ/，前闭音节发短音 /ɛ/（美音 tt 弹成闪音 /ɾ/）。' },
    { qid:'b501_2', type:'syllable_build', prompt:'按 V/CV 规则（单辅音归后），选出 paper 的正确音节切分：', lexemeId:'en_paper', phoneme:'V/CV', options:['PAP·er','PA·per','P·aper','PAPE·r'], answer:1, explain:'paper 中单辅音 p 归后音节：PA·per /ˈpeɪpɚ/，前开音节 a 读本音 /eɪ/。' },
    { qid:'b501_3', type:'syllable_build', prompt:'按 VC/CV 规则，选出 problem 的正确音节切分：', lexemeId:'en_problem', phoneme:'VC/CV', options:['PRO·blem','P·roblem','PROB·lem','PROBL·em'], answer:2, explain:'problem 在辅音 b 和 l 之间切分：PROB·lem /ˈprɑːbləm/，前闭音节 o 读美式短音 /ɑː/。' },
    { qid:'b501_4', type:'syllable_build', prompt:'按 V/CV 规则，选出 future 的正确音节切分：', lexemeId:'en_future', phoneme:'V/CV', options:['FUT·ure','F·uture','FUTU·re','FU·ture'], answer:3, explain:'future 切作 FU·ture /ˈfjuːtʃɚ/，首开音节读 /fjuː/。' },
    { qid:'b501_5', type:'syllable_build', prompt:'按 VC/CV 规则，选出 dinner 的正确音节切分：', lexemeId:'en_dinner', phoneme:'VC/CV', options:['DIN·ner','DI·nner','DINN·er','D·inner'], answer:0, explain:'dinner 切在双写 n 中间：DIN·ner /ˈdɪnɚ/，所以 i 读短音 /ɪ/（区别于 V/CV 的 diner /ˈdaɪnɚ/）。' },
    { qid:'b501_6', type:'audio_pick', prompt:'听目标词，辨认 V/CV 开音节长音词：', lexemeId:'en_open', phoneme:'V/CV', options:['often','open','option','oven'], answer:1, explain:'open 切作 O·pen /ˈoʊpən/，首开音节 o 读美式双元音 /oʊ/。' },
    { qid:'b501_7', type:'audio_pick', prompt:'听目标词，辨认 V/CV 开音节长音词：', lexemeId:'en_student', phoneme:'V/CV', options:['study','stupid','student','steady'], answer:2, explain:'student 切作 STU·dent /ˈstuːdənt/，前开音节且美音在 t 后省 /j/ 读 /uː/。' },
    { qid:'b501_8', type:'rule_choice', prompt:'遇到陌生双音节词时，VC/CV 与 V/CV 切块规则（及常见例外）怎么用？', lexemeId:'en_habit', phoneme:'VC/CV & V/CV 例外', options:['两元音间有 2 个辅音常从中间切（VC/CV，前读短音如 DIN·ner）；只有 1 个辅音优先归后切（V/CV，前读长音如 PA·per）；例外：少数单辅音词需切为 VC/V 读短音（如 habit /ˈhæbɪt/、cabin）','所有双音节词都必须把所有辅音塞进第一音节','只要单词有 2 个音节，第一音节就一定读长音','切音节只看字母数量，与元音无关'], answer:0, explain:'先试 V/CV（PA·per, O·pen），听着不像再切换 VC/V 短音（HA·bit /ˈhæbɪt/），见生词立刻能读准。' },
    { qid:'b501_9', type:'dictation', prompt:'听音辨别双写辅音并拼写（音标提示：/ˈdɪnɚ/）：', lexemeId:'en_dinner', phoneme:'VC/CV', answerText:'dinner', explain:'dinner /ˈdɪnɚ/：听到短音 /ɪ/，说明中间需要双写 nn 构成 VC/CV 闭音节。' }
  ],

  // EN-B5-02: 多音节重音与弱读 /ə/ (qCount: 9)
  'EN-B5-02': [
    { qid:'b502_1', type:'stress_pick', prompt:'选出 about 的正确重音与弱读结构：', lexemeId:'en_about', phoneme:'主重音+/ə/', options:['a·BOUT (/əˈbaʊt/)','A·bout (/ˈæbaʊt/)','a·bout (两音节同样重)','ab·OUT (/æbˈaʊt/)'], answer:0, explain:'about /əˈbaʊt/ 首音节非重读弱化为极轻的 /ə/，重音在第二音节 BOUT。' },
    { qid:'b502_2', type:'stress_pick', prompt:'选出 important 的正确主重音位置：', lexemeId:'en_important', phoneme:'主重音+/ə/', options:['IM·por·tant','im·POR·tant','im·por·TANT','IM·POR·tant'], answer:1, explain:'important /ɪmˈpɔːrtənt/ 重音落在第二音节 POR，尾音节 -tant 弱读为 /tənt/。' },
    { qid:'b502_3', type:'stress_pick', prompt:'选出 tomorrow 的正确主重音位置：', lexemeId:'en_tomorrow', phoneme:'主重音+/ə/', options:['TO·mor·row','to·mor·ROW','to·MOR·row','TO·MOR·row'], answer:2, explain:'tomorrow /təˈmɑːroʊ/ 首音节弱读 /tə/，主重音落在 MOR。' },
    { qid:'b502_4', type:'stress_pick', prompt:'选出 family 的正确主重音位置：', lexemeId:'en_family', phoneme:'主重音+/ə/', options:['fa·MI·ly','fa·mi·LY','FA·MI·ly','FAM·i·ly'], answer:3, explain:'family /ˈfæməli/ 首音节重读，中间非重读音节弱化为极轻的 /ə/（常快读近两音节）。' },
    { qid:'b502_5', type:'stress_pick', prompt:'选出 hotel 的正确主重音位置（常见中式易错重音）：', lexemeId:'en_hotel', phoneme:'主重音+/ə/', options:['ho·TEL (/hoʊˈtɛl/)','HO·tel (/ˈhoʊtɛl/)','HO·TEL (同样重)','hot·EL'], answer:0, explain:'hotel /hoʊˈtɛl/ 重音在第二音节 TEL，切忌重读第一音节。' },
    { qid:'b502_6', type:'audio_pick', prompt:'听目标词，辨认含清晰弱读首音节 /ə/ 的词：', lexemeId:'en_arrive', phoneme:'弱读 /ə/', options:['alive','arrive','agree','around'], answer:1, explain:'arrive /əˈraɪv/ 首音节轻快弱读 /ə/，主重音在 RIVE。' },
    { qid:'b502_7', type:'audio_pick', prompt:'听目标词，辨认重音在首音节的三音节词：', lexemeId:'en_customer', phoneme:'主重音+/ə/', options:['company','container','customer','comfortable'], answer:2, explain:'customer /ˈkʌstəmɚ/ 首音节重读，第二音节弱读 /ə/，词尾轻卷舌 /ɚ/。' },
    { qid:'b502_8', type:'rule_choice', prompt:'为什么英语母语者读多音节词听起来富有节奏感？', lexemeId:'en_company', phoneme:'重音与弱读', options:['重读音节元音清晰饱满且略长，其余非重读音节大量弱化为极轻的 /ə/ 或 /ɪ/；但需留意极少数重音靠后的例外词（如 ho·TEL, po·LITE）','每个音节都用完全相同的音量和时长念出来','所有元音都一律弱化成 /ə/','重音永远固定在单词最后一个音节'], answer:0, explain:'“重读饱满、非重读弱成 /ə/”是英语节奏的核心，同时记牢 ho·TEL、po·LITE 等尾重音例外。' },
    { qid:'b502_9', type:'dictation', prompt:'听音拼写该单词，注意首音节弱读 /ə/（音标提示：/təˈdeɪ/）：', lexemeId:'en_today', phoneme:'弱读 /ə/', answerText:'today', explain:'today /təˈdeɪ/：首音节 to 弱读为 /tə/，重音在 DAY。' }
  ],

  // EN-B5-03: 名动同形重音切换 (qCount: 9)
  'EN-B5-03': [
    { qid:'b503_1', type:'stress_pick', prompt:'在句子 "I bought a birthday ___ for my friend." 中，present 作名词，应选哪种重音？', lexemeId:'en_present_n', phoneme:'PRE·sent vs pre·SENT', options:['PRE·sent (/ˈprɛzənt/)','pre·SENT (/prɪˈzɛnt/)','PRE·SENT (两音节同重)','p·re·SENT'], answer:0, explain:'经典“前名后动”：作名词时重音在前 PRE·sent /ˈprɛzənt/。' },
    { qid:'b503_2', type:'stress_pick', prompt:'在句子 "He will ___ the report tomorrow." 中，present 作动词，应选哪种重音？', lexemeId:'en_present_v', phoneme:'PRE·sent vs pre·SENT', options:['PRE·sent (/ˈprɛzənt/)','pre·SENT (/prɪˈzɛnt/)','PRE·SENT (两音节同重)','PRE·s·ent'], answer:1, explain:'作动词时重音后移至第二音节 pre·SENT /prɪˈzɛnt/，首音节同步弱读。' },
    { qid:'b503_3', type:'stress_pick', prompt:'在句子 "Keep a clear ___ of each delivery." 中，record 作名词，正确读法是？', lexemeId:'en_record_n', phoneme:'RE·cord vs re·CORD', options:['re·CORD (/rɪˈkɔːrd/)','RE·cord (/ˈrɛkɚd/)','RE·CORD','re·cor·D'], answer:1, explain:'名词 RE·cord /ˈrɛkɚd/ 重音在前，尾音节弱化为 /ɚd/。' },
    { qid:'b503_4', type:'stress_pick', prompt:'在句子 "___ your voice and compare the vowels." 中，record 作动词，正确读法是？', lexemeId:'en_record_v', phoneme:'RE·cord vs re·CORD', options:['RE·cord (/ˈrɛkɚd/)','re·CORD (/rɪˈkɔːrd/)','RE·CORD','rec·ORD'], answer:1, explain:'动词 re·CORD /rɪˈkɔːrd/ 重音在后，第二音节读饱满的 /ɔːr/。' },
    { qid:'b503_5', type:'stress_pick', prompt:'在句子 "We finished phase one of the ___." 中，project 作名词，正确重音是？', lexemeId:'en_project_n', phoneme:'PRO·ject vs pro·JECT', options:['PRO·ject (/ˈprɑːdʒɛkt/)','pro·JECT (/prəˈdʒɛkt/)','PRO·JECT','pro·j·ECT'], answer:0, explain:'名词 PRO·ject /ˈprɑːdʒɛkt/ 重音在前；动词 pro·JECT /prəˈdʒɛkt/ 重音在后。' },
    { qid:'b503_6', type:'stress_pick', prompt:'在句子 "Nobody ___ed to moving the meeting to Friday." 中，object 作动词，重音在？', lexemeId:'en_object_v', phoneme:'OB·ject vs ob·JECT', options:['OB·ject (/ˈɑːbdʒɛkt/)','ob·JECT (/əbˈdʒɛkt/)','OB·JECT','o·BJECT'], answer:1, explain:'动词 ob·JECT /əbˈdʒɛkt/ 重音在第二音节，首音节弱读为 /ə/。' },
    { qid:'b503_7', type:'audio_pick', prompt:'听目标词，辨认重音在第二音节的动词：', lexemeId:'en_export', phoneme:'前名后动', options:['export (v.)','expect','express','extract'], answer:0, explain:'动词 ex·PORT /ɪkˈspɔːrt/ 重音在后；名词 EX·port /ˈɛkspɔːrt/ 重音在前。' },
    { qid:'b503_8', type:'mapping_match', prompt:'下面哪一组全部符合“名词重音在前、动词重音在后”的切换规律？', lexemeId:'en_permit_n', phoneme:'前名后动', options:['PRE·sent / pre·SENT · RE·cord / re·CORD · PER·mit / per·MIT · IM·port / im·PORT','TEA·cher / tea·CHER · WA·ter / wa·TER','RE·port / re·PORT（report 名动不同重音）','CON·trol / con·TROL（control 名动不同重音）'], answer:0, explain:'present、record、permit、import、export、object、project、contract、progress 均遵守“前名后动”，但注意 report、support、control 等例外名动同重音在后。' },
    { qid:'b503_9', type:'rule_choice', prompt:'当双音节词从名词（如 CON·tract）切换为动词（con·TRACT）时，除重音后移外还常伴随什么变化？', lexemeId:'en_contract_v', phoneme:'重音与元音弱化', options:['失去重音的第一音节元音往往随之弱化为 /ə/ 或 /ɪ/（如 /ˈkɑːntrækt/ → /kənˈtrækt/）','两个音节的元音音质完全不变','词尾辅音全部变为静音','美式英语不区分名词和动词的重音'], answer:0, explain:'重音移动会联动元音弱化，抓住这一点，名动同形词一听就能秒分。' }
  ],

  // EN-B5-04: 高频不规则词（上）：功能词 (qCount: 8)
  'EN-B5-04': [
    { qid:'b504_1', type:'audio_pick', prompt:'听高频不规则词，选出你听到的单词（注意 o_e 读短音 /ʌ/）：', lexemeId:'en_come', phoneme:'sight words', options:['come','comb','calm','cone'], answer:0, explain:'come /kʌm/ 是超高频不规则词，不按 o_e→/oʊ/ 读，直接发 /kʌm/。' },
    { qid:'b504_2', type:'audio_pick', prompt:'听高频不规则词，选出你听到的单词（注意 i_e 读短音 /ɪ/）：', lexemeId:'en_give', phoneme:'sight words', options:['guy','give','dive','live'], answer:1, explain:'give /ɡɪv/ 同时打破两条规则：g 在 i 前仍读硬音 /ɡ/，i_e 读短音 /ɪ/。' },
    { qid:'b504_3', type:'audio_pick', prompt:'听高频不规则词，选出你听到的单词（注意 wa 读 /wɑː/）：', lexemeId:'en_want', phoneme:'sight words', options:['went','won','want','wait'], answer:2, explain:'want /wɑːnt/ 中字母 a 受 w 影响不读 /æ/，美音发开口 /ɑː/。' },
    { qid:'b504_4', type:'audio_pick', prompt:'听高频不规则词，选出你听到的单词（注意 eo 读 /iː/）：', lexemeId:'en_people', phoneme:'sight words', options:['purple','pupil','paper','people'], answer:3, explain:'people /ˈpiːpəl/ 中字母组合 eo 读长音 /iː/，词尾 -ple 发 /pəl/。' },
    { qid:'b504_5', type:'audio_pick', prompt:'听高频不规则词，选出你听到的单词（注意 ough 读 /ʌf/）：', lexemeId:'en_enough', phoneme:'sight words', options:['enough','enormous','enjoy','enter'], answer:0, explain:'enough /ɪˈnʌf/ 是著名不规则词：ou 读 /ʌ/，gh 读 /f/。' },
    { qid:'b504_6', type:'audio_pick', prompt:'听高频不规则词，选出你听到的单词（注意 o_e 读 /uː/）：', lexemeId:'en_move', phoneme:'sight words', options:['more','move','mode','mow'], answer:1, explain:'move /muːv/ 虽拼作 o_e，但不读 /oʊ/，直接发长音 /uː/。' },
    { qid:'b504_7', type:'mapping_match', prompt:'下列高频不规则词“拼写 — 美式读音”全部准确的一项是？', lexemeId:'en_money', phoneme:'sight words', options:['come /kʌm/ · give /ɡɪv/ · want /wɑːnt/ · people /ˈpiːpəl/ · money /ˈmʌni/','come /koʊm/ · give /dʒaɪv/ · want /wænt/ · people /ˈpɛpəl/','enough /ɪˈnaʊ/ · move /moʊv/ · key /keɪ/ · buy /buː/','love /loʊv/ · live(v.) /laɪv/ · money /ˈmoʊni/'], answer:0, explain:'视觉词（sight words）出现频率极高，整体绑定音形记忆最高效。' },
    { qid:'b504_8', type:'dictation', prompt:'高频不规则词听写（音标提示：/ˈpiːpəl/）：', lexemeId:'en_people', phoneme:'sight words', answerText:'people', explain:'people /ˈpiːpəl/：注意 p-e-o-p-l-e 中的 eo 组合。' }
  ],

  // EN-B5-05: 高频不规则词（下）：日常易错词 (qCount: 8)
  'EN-B5-05': [
    { qid:'b505_1', type:'audio_pick', prompt:'听日常易错词（注意词中 p 不发音），选出你听到的单词：', lexemeId:'en_receipt', phoneme:'receipt / silent-p', options:['receipt','repeat','receive','recent'], answer:0, explain:'receipt /rɪˈsiːt/ 是职场高频易错词：字母 p 完全不发音，ei 发长音 /iː/。' },
    { qid:'b505_2', type:'audio_pick', prompt:'听日常易错词（注意 u 读 /ɪ/、s 读 /z/），选出你听到的单词：', lexemeId:'en_busy', phoneme:'busy', options:['bossy','busy','buzzy','dizzy'], answer:1, explain:'busy /ˈbɪzi/ 拼写作 u 却读短音 /ɪ/，s 浊化为 /z/，切忌读成 /ˈbʌzi/。' },
    { qid:'b505_3', type:'audio_pick', prompt:'听日常易错词（注意 t 不发音），选出你听到的单词：', lexemeId:'en_listen', phoneme:'silent-t', options:['lesson','list','listen','lessen'], answer:2, explain:'listen /ˈlɪsən/ 词中字母 t 完全不发音，直接由 /s/ 滑向 /ən/。' },
    { qid:'b505_4', type:'audio_pick', prompt:'听日常易错词（注意 w 不发音），选出你听到的单词：', lexemeId:'en_answer', phoneme:'silent-w', options:['enter','anger','anchor','answer'], answer:3, explain:'answer /ˈænsɚ/ 中间字母 w 完全不发音，不要读出 /w/。' },
    { qid:'b505_5', type:'audio_pick', prompt:'听日常易错词（注意美式 sk 开头），选出你听到的单词：', lexemeId:'en_schedule', phoneme:'US schedule', options:['schedule','school','sketch','skill'], answer:0, explain:'schedule 美音读 /ˈskɛdʒuːl/（英音常读 /ˈʃɛdjuːl/），注意美式 /sk/ 开头。' },
    { qid:'b505_6', type:'audio_pick', prompt:'听日常易错词（注意名词不读 /maɪˈnjuːt/），选出你听到的单词：', lexemeId:'en_minute_n', phoneme:'minute', options:['menu','minute','mini','minus'], answer:1, explain:'表示“分钟”的名词 minute 读作 /ˈmɪnɪt/，两个音节都是短音 /ɪ/。' },
    { qid:'b505_7', type:'mapping_match', prompt:'下面哪一组日常易错词的“易错雷点”全部标注正确？', lexemeId:'en_sugar', phoneme:'日常易错词汇总', options:['receipt(p不发音) · listen(t不发音) · answer(w不发音) · busy(u→/ɪ/) · sugar(s→/ʃ/)','receipt(p重读) · listen(t重读) · answer(w重读) · busy(u→/ʌ/)','sure(s→/s/) · schedule(美音/ʃ/开头) · minute(读/maɪˈnjuːt/)','woman(o→/oʊ/) · friend(ie→/iː/) · bread(ea→/iː/)'], answer:0, explain:'把这 5 个高频易错词扫清（receipt, listen, answer, busy, sugar），口语专业度立竿见影提升。' },
    { qid:'b505_8', type:'dictation', prompt:'日常易错词听写，注意静音 p（音标提示：/rɪˈsiːt/）：', lexemeId:'en_receipt', phoneme:'receipt', answerText:'receipt', explain:'receipt /rɪˈsiːt/：拼写含静音 p，别漏写 e-i-p-t。' }
  ],

  // EN-B5-06: 自然拼读总毕业考（覆盖 B1–B5 全部 5 单元，qCount: 12）
  'EN-B5-06': [
    { qid:'b506_1', type:'audio_pick', prompt:'【B1 CVC 与软硬 c/g】听目标词，选出你听到的单词：', lexemeId:'en_city', phoneme:'soft-c + /ɾ/', options:['city','kitty','silly','sitting'], answer:0, flapHint:true, explain:'Unit 1 验收：city /ˈsɪɾi/ 考察软 c 在 i 前读 /s/ 及美式闪音 /ɾ/。' },
    { qid:'b506_2', type:'audio_pick', prompt:'【B2 美音 u_e 留 /j/】听美音读法，选出保留 /j/ 的单词：', lexemeId:'en_cute', phoneme:'u_e→/juː/', options:['cut','cute','coat','cool'], answer:1, explain:'Unit 2 验收：cute /kjuːt/ 在 /k/ 后保留半元音 /j/。' },
    { qid:'b506_3', type:'audio_pick', prompt:'【B2 美音省 /j/】听美音 t 后省 /j/，选出你听到的单词：', lexemeId:'en_tune', phoneme:'t+u→/uː/', options:['tone','tan','tune','tin'], answer:2, explain:'Unit 2 验收：美音 tune /tuːn/ 在 t 后省略 /j/ 读纯长音 /uː/。' },
    { qid:'b506_4', type:'audio_pick', prompt:'【B3 r 控制与辅音组合】听目标词，选出你听到的单词：', lexemeId:'en_chair', phoneme:'ch+air', options:['share','cheer','care','chair'], answer:3, explain:'Unit 3 验收：chair /tʃɛr/ 涵盖二合字母 ch(/tʃ/) 与美式卷舌 air(/ɛr/)。' },
    { qid:'b506_5', type:'audio_pick', prompt:'【B4 l 不发音】听目标词，辨认 l 不发音的词：', lexemeId:'en_walk', phoneme:'l 不发音', options:['walk','wall','work','wake'], answer:0, explain:'Unit 4 验收：walk /wɔːk/ 中字母 l 不发音，al 读 /ɔː/。' },
    { qid:'b506_6', type:'audio_pick', prompt:'【B4 高频词尾 -ture】听目标词，辨认美式卷舌词尾：', lexemeId:'en_future', phoneme:'-ture→/tʃɚ/', options:['feature','future','nature','picture'], answer:1, explain:'Unit 4 验收：future /ˈfjuːtʃɚ/ 含保留 /j/ 与非重读词尾 -ture(/tʃɚ/)。' },
    { qid:'b506_7', type:'syllable_build', prompt:'【B5 音节划分】按 VC/CV 与 V/CV 规律，哪组切分全部正确？', lexemeId:'en_better', phoneme:'VC/CV & V/CV', options:['BET·ter (VC/CV) · PA·per (V/CV) · PROB·lem (VC/CV)','BE·tter · PAP·er · PRO·blem','BETT·er · P·aper · PROBL·em','B·etter · PAPE·r · P·roblem'], answer:0, explain:'Unit 5 验收：双辅音间切 VC/CV（前短音），单辅音归后切 V/CV（前长音）。' },
    { qid:'b506_8', type:'stress_pick', prompt:'【B5 多音节重音】选出 important 的正确重音音节：', lexemeId:'en_important', phoneme:'主重音+/ə/', options:['IM·por·tant','im·POR·tant','im·por·TANT','IM·POR·tant'], answer:1, explain:'Unit 5 验收：im·POR·tant /ɪmˈpɔːrtənt/ 第二音节主重读，其余音节弱化。' },
    { qid:'b506_9', type:'stress_pick', prompt:'【B5 名动重音切换】在 "He will ___ the report tomorrow." 中，present 的重音应读作？', lexemeId:'en_present_v', phoneme:'PRE·sent vs pre·SENT', options:['PRE·sent (/ˈprɛzənt/)','pre·SENT (/prɪˈzɛnt/)','PRE·SENT','p·re·SENT'], answer:1, explain:'Unit 5 验收：名词 PRE·sent /ˈprɛzənt/，动词 pre·SENT /prɪˈzɛnt/。' },
    { qid:'b506_10', type:'mapping_match', prompt:'【自然拼读全验收】下列规则与例外配对完全正确的一项是？', lexemeId:'en_vision', phoneme:'Phonics 全验收', options:['-sion(元音后)→/ʒən/(vision) · -tion→/ʃən/(station) · p不发音(receipt) · u→/ɪ/(busy)','-sion→/sən/(vision) · -tion→/tən/(station) · p发音(receipt) · u→/ʌ/(busy)','o_e→/oʊ/(come) · ea→/iː/(bread) · g发音(design) · l发音(talk)','ch→/tʃ/(school) · w发音(write) · k发音(know) · t发音(listen)'], answer:0, explain:'你已打通自然拼读五大模块：核心规律 + 高频例外词双线齐备。' },
    { qid:'b506_11', type:'dictation', prompt:'【毕业听写 1】听音拼写该日常易错词（音标提示：/ˈbɪzi/）：', lexemeId:'en_busy', phoneme:'sight words', answerText:'busy', explain:'busy /ˈbɪzi/：u 读 /ɪ/，s 读 /z/。' },
    { qid:'b506_12', type:'dictation', prompt:'【毕业听写 2】听音拼写该词首静音词（音标提示：/noʊ/，表示“知道”）：', lexemeId:'en_know', phoneme:'kn→/n/', answerText:'know', explain:'know /noʊ/：词首 k 不发音，ow 发 /oʊ/。恭喜通关「B. 自然拼读」全部 37 关！' }
  ]
};