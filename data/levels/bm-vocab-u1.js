// ============================================================
// LEVELS: BM-C1 马来语 A1 生存词汇与基础句型（4 关，共 38 题）
// 规范：马来西亚日常场景（Mamak、Grab、MRT、租房）；
//       语法关使用 sentence_order 与 fill_blank；答题中不显示中文释义
// ============================================================

export const LEVEL_QUESTIONS = {
  // BM-C1-01: 称呼敬语与 Mamak 点餐 (qCount: 10)
  'BM-C1-01': [
    { qid:'bmc101_1', type:'audio_pick', prompt:'听目标词，选出 Mamak 点餐常用词：', lexemeId:'bm_kurang', phoneme:'Mamak 点餐', options:['kurang','kosong','kotor','kunci'], answer:0, explain:'kurang manis 表示“少糖”。' },
    { qid:'bmc101_2', type:'audio_pick', prompt:'听目标词，选出你听到的饮料/口味词：', lexemeId:'bm_kosong', phoneme:'Mamak 点餐', options:['kopi','kosong','kawan','kakak'], answer:1, explain:'kosong 在点餐中常指“无糖/原味/白开水”。' },
    { qid:'bmc101_3', type:'fill_blank', prompt:'根据 Mamak 点餐语境填空：', sentence:'Abang, teh tarik ___ manis satu.', lexemeId:'bm_kurang', phoneme:'Mamak 点餐', options:['kurang','mahal','besar','jauh'], answer:0, explain:'teh tarik kurang manis 为地道少糖拉茶表达。' },
    { qid:'bmc101_4', type:'fill_blank', prompt:'根据点餐方式语境填空：', sentence:'Cik mahu makan sini atau ___?', lexemeId:'bm_bungkus', phoneme:'Mamak 点餐', options:['bungkus','balik','tidur','turun'], answer:0, explain:'bungkus 表示“打包”。' },
    { qid:'bmc101_5', type:'fill_blank', prompt:'根据敬语礼貌语境填空：', sentence:'___ pagi, Encik Ali.', lexemeId:'bm_selamat', phoneme:'敬语问候', options:['Selamat','Maaf','Sila','Bukan'], answer:0, explain:'Selamat pagi 表示“早上好”。' },
    { qid:'bmc101_6', type:'fill_blank', prompt:'根据询问近况语境填空：', sentence:'Apa ___ hari ini?', lexemeId:'bm_khabar', phoneme:'敬语问候', options:['khabar','harga','masa','jalan'], answer:0, explain:'Apa khabar? 表示“你好吗/最近怎样？”' },
    { qid:'bmc101_7', type:'sentence_order', prompt:'点击词块组成自然点餐句：', lexemeId:'bm_nasi', phoneme:'语序练习', options:['ayam goreng','Saya mahu','satu.','nasi'], answerText:'Saya mahu nasi goreng ayam satu.', acceptTexts:['Saya mahu nasi ayam goreng satu.'], explain:'马来语修饰语常后置（nasi goreng ayam），数量词可放句末口语化。' },
    { qid:'bmc101_8', type:'rule_choice', prompt:'在马来西亚日常点餐或问路时，称呼年轻男店员最自然的是？', lexemeId:'bm_abang', phoneme:'称呼礼仪', options:['Abang','Puan','Encik','Tuan'], answer:0, explain:'Abang 亲切自然，适合日常点餐与 Grab 沟通。' },
    { qid:'bmc101_9', type:'dictation', prompt:'听音拼写（音标提示：/sə.dap/）：', lexemeId:'bm_sedap', phoneme:'Mamak 点餐', answerText:'sedap', explain:'sedap：好吃的/美味的。' },
    { qid:'bmc101_10', type:'dictation', prompt:'听音拼写（音标提示：/te.ŋoʔ/）：', lexemeId:'bm_tengok', phoneme:'日常口语', answerText:'tengok', explain:'tengok：看/瞧（口语）。' }
  ],

  // BM-C1-02: 量词与方位时间 (qCount: 9)
  'BM-C1-02': [
    { qid:'bmc102_1', type:'fill_blank', prompt:'选出恰当的人的量词填空：', sentence:'Meja untuk dua ___ , tolong.', lexemeId:'bm_orang', phoneme:'量词', options:['orang','ekor','biji','helai'], answer:0, explain:'orang 用于人。' },
    { qid:'bmc102_2', type:'fill_blank', prompt:'选出恰当的动物量词填空：', sentence:'Di belakang kedai ada dua ___ kucing.', lexemeId:'bm_ekor', phoneme:'量词', options:['ekor','orang','helai','batang'], answer:0, explain:'ekor 用于动物。' },
    { qid:'bmc102_3', type:'fill_blank', prompt:'选出恰当的薄平物量词填空：', sentence:'Sila isi dua ___ borang ini.', lexemeId:'bm_helai', phoneme:'量词', options:['helai','biji','ekor','orang'], answer:0, explain:'helai 用于纸张、衣物等薄平物。' },
    { qid:'bmc102_4', type:'fill_blank', prompt:'选出恰当的方位介词填空：', sentence:'Letak bungkusan di ___ meja lobi.', lexemeId:'bm_atas', phoneme:'方位', options:['atas','bawah','dalam','luar'], answer:0, explain:'di atas 表示“在……上面”。' },
    { qid:'bmc102_5', type:'audio_pick', prompt:'听目标词，辨认方位词：', lexemeId:'bm_sebelah', phoneme:'方位', options:['sebelah','sekarang','semalam','selamat'], answer:0, explain:'sebelah 表示“旁边”。' },
    { qid:'bmc102_6', type:'sentence_order', prompt:'点击词块组成方位表达：', lexemeId:'bm_dekat', phoneme:'语序练习', options:['dekat','stesen MRT.','Saya tinggal','di'], answerText:'Saya tinggal di dekat stesen MRT.', acceptTexts:['Saya tinggal dekat stesen MRT.'], explain:'表达“我住在地铁站附近”。' },
    { qid:'bmc102_7', type:'mapping_match', prompt:'下列量词搭配正确的是？', lexemeId:'bm_biji', phoneme:'量词配对', options:['orang(人) · ekor(猫/鱼) · biji(水果/圆物) · helai(表格/衣)','orang(猫) · ekor(人) · biji(房子)','helai(狗) · batang(桌子)','buah(蚂蚁)'], answer:0, explain:'量词按事物形态与类别搭配。' },
    { qid:'bmc102_8', type:'rule_choice', prompt:'时间状语在马来语简单句中常见位置是？', lexemeId:'bm_pagi', phoneme:'时间表达', options:['句首或句末均可（Pagi ini... / ...hari ini）','只能插在主语和谓语正中间','必须放在否定词之前','不可与数字连用'], answer:0, explain:'时间词放句首或句末都很自然。' },
    { qid:'bmc102_9', type:'dictation', prompt:'听音拼写（音标提示：/ba.taŋ/）：', lexemeId:'bm_batang', phoneme:'量词', answerText:'batang', explain:'batang：细长物量词。' }
  ],

  // BM-C1-03: 否定词 tidak / bukan 与时间副词 (qCount: 9)
  'BM-C1-03': [
    { qid:'bmc103_1', type:'fill_blank', prompt:'否定动词/形容词应选：', sentence:'Saya ___ mahu ais dalam kopi.', lexemeId:'bm_tidak', phoneme:'tidak vs bukan', options:['tidak','bukan','sila','sudah'], answer:0, explain:'mahu 是动词，用 tidak 否定。' },
    { qid:'bmc103_2', type:'fill_blank', prompt:'否定名词应选：', sentence:'Ini ___ nombor telefon saya.', lexemeId:'bm_bukan', phoneme:'tidak vs bukan', options:['bukan','tidak','belum','akan'], answer:0, explain:'nombor telefon 是名词短语，用 bukan 否定。' },
    { qid:'bmc103_3', type:'fill_blank', prompt:'表示“还没”应选：', sentence:'Makanan kami ___ sampai lagi.', lexemeId:'bm_belum', phoneme:'时间副词', options:['belum','sudah','akan','sila'], answer:0, explain:'belum ... lagi 表示“还没……”。' },
    { qid:'bmc103_4', type:'fill_blank', prompt:'表示“已经”应选：', sentence:'Saya ___ bayar bil elektrik semalam.', lexemeId:'bm_sudah', phoneme:'时间副词', options:['sudah','belum','sedang','akan'], answer:0, explain:'sudah 表示“已经”。' },
    { qid:'bmc103_5', type:'sentence_order', prompt:'点击词块组成否定句：', lexemeId:'bm_tidak', phoneme:'语序练习', options:['terlalu manis.','ini','Minuman','tidak'], answerText:'Minuman ini tidak terlalu manis.', explain:'形容词短语前用 tidak 否定。' },
    { qid:'bmc103_6', type:'sentence_order', prompt:'点击词块组成名词否定句：', lexemeId:'bm_bukan', phoneme:'语序练习', options:['kedai mamak.','Ini','bukan'], answerText:'Ini bukan kedai mamak.', explain:'名词前用 bukan 否定。' },
    { qid:'bmc103_7', type:'rule_choice', prompt:'区分 tidak 与 bukan 的核心标准是：', lexemeId:'bm_bukan', phoneme:'tidak vs bukan', options:['tidak 否定动词/形容词；bukan 否定名词或身份属性','tidak 否定名词；bukan 否定动词','两者完全可互换','bukan 只用于问句'], answer:0, explain:'先判词性再选否定词，准确率极高。' },
    { qid:'bmc103_8', type:'audio_pick', prompt:'听目标词，选出表示“正在”的词：', lexemeId:'bm_sedang', phoneme:'时间副词', options:['sedang','sudah','belum','akan'], answer:0, explain:'sedang 表示“正在”。' },
    { qid:'bmc103_9', type:'dictation', prompt:'听音拼写（音标提示：/a.kan/）：', lexemeId:'bm_akan', phoneme:'时间副词', answerText:'akan', explain:'akan：将要/会。' }
  ],

  // BM-C1-04: A1 综合闯关复习 (qCount: 10)
  'BM-C1-04': [
    { qid:'bmc104_1', type:'audio_pick', prompt:'综合听辨：选出你听到的词：', lexemeId:'bm_terima', phoneme:'A1 综合', options:['terima','tunggu','turun','tutup'], answer:0, explain:'terima（收到/接受）。' },
    { qid:'bmc104_2', type:'fill_blank', prompt:'选出恰当疑问词填空：', sentence:'___ bungkusan ini boleh sampai?', lexemeId:'bm_bila', phoneme:'疑问词', options:['Bila','Siapa','Apa','Berapa'], answer:0, explain:'bila 询问时间。' },
    { qid:'bmc104_3', type:'fill_blank', prompt:'选出恰当疑问词填空：', sentence:'Sewa bilik ini ___ sebulan?', lexemeId:'bm_berapa', phoneme:'疑问词', options:['berapa','mana','siapa','bila'], answer:0, explain:'berapa 询问数量/价格。' },
    { qid:'bmc104_4', type:'sentence_order', prompt:'点击词块组成问路句：', lexemeId:'bm_mana', phoneme:'语序练习', options:['di mana?','paling dekat','Stesen MRT'], answerText:'Stesen MRT paling dekat di mana?', explain:'马来语疑问词常保留在原位或句末。' },
    { qid:'bmc104_5', type:'sentence_order', prompt:'点击词块组成出行句：', lexemeId:'bm_pergi', phoneme:'语序练习', options:['ke pasar malam.','mahu pergi','Saya'], answerText:'Saya mahu pergi ke pasar malam.', explain:'主语 + 情态/意愿 + 动词 + 地点。' },
    { qid:'bmc104_6', type:'fill_blank', prompt:'填入恰当介词：', sentence:'Saya pergi kerja ___ motosikal.', lexemeId:'bm_dengan', phoneme:'介词', options:['dengan','dari','bukan','sudah'], answer:0, explain:'dengan 表示交通工具/方式。' },
    { qid:'bmc104_7', type:'mapping_match', prompt:'下列日常搭配正确的是？', lexemeId:'bm_kasih', phoneme:'搭配', options:['terima kasih(谢谢) · kurang manis(少糖) · tidak mahu(不要)','terima kasih(再见) · kurang manis(很辣)','bukan mahu(不要)','sudah lagi(还没)'], answer:0, explain:'三组高频搭配准确。' },
    { qid:'bmc104_8', type:'rule_choice', prompt:'马来语基础句型中，形容词修饰名词时通常放在：', lexemeId:'bm_rumah', phoneme:'语序', options:['名词之后（rumah sewa, bilik kosong）','只能放在名词之前','句首','不可与名词连用'], answer:0, explain:'中心词在前、修饰语在后是马来语典型语序。' },
    { qid:'bmc104_9', type:'dictation', prompt:'听音拼写（音标提示：/kə.lu.ar/）：', lexemeId:'bm_keluar', phoneme:'A1 综合', answerText:'keluar', explain:'keluar：出去/退出。' },
    { qid:'bmc104_10', type:'dictation', prompt:'听音拼写（音标提示：/də.kat/）：', lexemeId:'bm_dekat', phoneme:'A1 综合', answerText:'dekat', explain:'dekat：近的/在附近。' }
  ]
};