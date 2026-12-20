// ============================================================
// LEVELS: BM-B1 meN- 主动前缀与鼻音同化（6 关，共 54 题）
// 规范：meN- 鼻音同化大量使用 affix_fill 与 root_restore；
//       答题中不显示中文释义；所有 lexemeId 均已存在于马来语词库
// ============================================================

export const LEVEL_QUESTIONS = {
  // BM-B1-01: meN- 遇 p 脱落 (qCount: 9)
  'BM-B1-01': [
    { qid:'bmb101_1', type:'affix_fill', prompt:'按 mem- 遇 p 脱落规则，写出词根 pakai 的主动变形：', lexemeId:'bm_memakai', targetWord:'pakai', rootHint:'前缀 mem- + 词根 pakai → p 脱落变 memakai', phoneme:'mem- (p脱落)', options:['memakai','mempakai','menpakai','mengpakai'], answer:0, explain:'词根以 p 开头时，mem- 吞掉 p 变为 memakai /mə.ma.kai/。' },
    { qid:'bmb101_2', type:'affix_fill', prompt:'按 mem- 遇 p 脱落规则，写出词根 pilih 的主动变形：', lexemeId:'bm_memilih', targetWord:'pilih', rootHint:'前缀 mem- + 词根 pilih → p 脱落', phoneme:'mem- (p脱落)', answerText:'memilih', explain:'pilih → memilih /mə.mi.lih/，p 脱落保留鼻音 m。' },
    { qid:'bmb101_3', type:'affix_fill', prompt:'按 mem- 遇 p 脱落规则，写出词根 pesan 的主动变形：', lexemeId:'bm_memesan', targetWord:'pesan', rootHint:'前缀 mem- + 词根 pesan → p 脱落', phoneme:'mem- (p脱落)', options:['mempesan','memesan','menpesan','mengpesan'], answer:1, explain:'pesan → memesan /mə.mə.san/。' },
    { qid:'bmb101_4', type:'root_restore', prompt:'还原下列主动词的原始词根：', lexemeId:'bm_pemandu', targetWord:'pemandu', rootHint:'前缀 pem- 触发 p 脱落，还原动词/名词词根', phoneme:'还原词根 (p)', options:['pandu','mandu','tandu','bandu'], answer:0, explain:'pemandu 还原词根为 pandu（驾驶）。' },
    { qid:'bmb101_5', type:'root_restore', prompt:'还原下列主动词的原始词根：', lexemeId:'bm_memerlukan', targetWord:'memerlukan', rootHint:'前缀 mem- 触发 p 脱落，还原词根', phoneme:'还原词根 (p)', answerText:'perlu', explain:'memerlukan 还原词根为 perlu（需要）。' },
    { qid:'bmb101_6', type:'root_restore', prompt:'还原下列主动词的原始词根：', lexemeId:'bm_meminjam', targetWord:'meminjam', rootHint:'前缀 mem- 触发 p 脱落，还原词根', phoneme:'还原词根 (p)', options:['pinjam','minjam','tinjam','sinjam'], answer:0, explain:'meminjam 还原词根为 pinjam（借）。' },
    { qid:'bmb101_7', type:'audio_pick', prompt:'听目标词，选出 p 脱落后的主动词：', lexemeId:'bm_memakai', phoneme:'mem- (p脱落)', options:['memakai','membuat','membayar','membantu'], answer:0, explain:'memakai /mə.ma.kai/ 听不到 /p/ 爆破。' },
    { qid:'bmb101_8', type:'rule_choice', prompt:'词根以 p 开头时，meN- 的标准同化结果是？', lexemeId:'bm_memilih', phoneme:'mem- (p脱落)', options:['p 脱落变为 mem- + 去 p 词根（如 memakai, memilih）','保留 p 读作 mempakai','p 变成 k 读作 mengkilih','整个词根不发音'], answer:0, explain:'双唇音 p 遇到同部位 mem- 时直接脱落。' },
    { qid:'bmb101_9', type:'dictation', prompt:'听音拼写该 p 脱落主动词（音标提示：/mə.ma.kai/）：', lexemeId:'bm_memakai', phoneme:'mem- (p脱落)', answerText:'memakai', explain:'memakai：m-e-m-a-k-a-i。' }
  ],

  // BM-B1-02: meN- 遇 t 脱落 (qCount: 9)
  'BM-B1-02': [
    { qid:'bmb102_1', type:'affix_fill', prompt:'按 men- 遇 t 脱落规则，写出词根 tulis 的主动变形：', lexemeId:'bm_menulis', targetWord:'tulis', rootHint:'前缀 men- + 词根 tulis → t 脱落', phoneme:'men- (t脱落)', options:['menulis','mentulis','memulis','mengtulis'], answer:0, explain:'tulis → menulis /mə.nu.lis/，t 脱落变 n。' },
    { qid:'bmb102_2', type:'affix_fill', prompt:'按 men- 遇 t 脱落规则，写出词根 tolong 的主动变形：', lexemeId:'bm_menolong', targetWord:'tolong', rootHint:'前缀 men- + 词根 tolong → t 脱落', phoneme:'men- (t脱落)', answerText:'menolong', explain:'tolong → menolong /mə.no.loŋ/。' },
    { qid:'bmb102_3', type:'affix_fill', prompt:'按 men- 遇 t 脱落规则，写出词根 tutup 的主动变形：', lexemeId:'bm_menutup', targetWord:'tutup', rootHint:'前缀 men- + 词根 tutup → t 脱落', phoneme:'men- (t脱落)', options:['mentutup','menutup','memutup','menjutup'], answer:1, explain:'tutup → menutup /mə.nu.tup/。' },
    { qid:'bmb102_4', type:'root_restore', prompt:'还原下列主动词的原始词根：', lexemeId:'bm_menanya', targetWord:'menanya', rootHint:'前缀 men- 触发 t 脱落，还原词根', phoneme:'还原词根 (t)', options:['tanya','nanya','sanya','banya'], answer:0, explain:'menanya 还原词根为 tanya（问）。' },
    { qid:'bmb102_5', type:'root_restore', prompt:'还原下列主动词的原始词根：', lexemeId:'bm_menukar', targetWord:'menukar', rootHint:'前缀 men- 触发 t 脱落，还原词根', phoneme:'还原词根 (t)', answerText:'tukar', explain:'menukar 还原词根为 tukar（换）。' },
    { qid:'bmb102_6', type:'root_restore', prompt:'还原下列派生词的原始词根：', lexemeId:'bm_penulis', targetWord:'penulis', rootHint:'前缀 pen- 触发 t 脱落，还原词根', phoneme:'还原词根 (t)', options:['tulis','nulis','pulis','kulis'], answer:0, explain:'penulis 还原词根为 tulis（写）。' },
    { qid:'bmb102_7', type:'audio_pick', prompt:'听目标词，选出 t 脱落后的主动词：', lexemeId:'bm_menolong', phoneme:'men- (t脱落)', options:['menolong','menjual','mencari','menjawab'], answer:0, explain:'menolong /mə.no.loŋ/ 词中为单鼻音 /n/。' },
    { qid:'bmb102_8', type:'rule_choice', prompt:'词根以 t 开头时，meN- 的标准同化结果是？', lexemeId:'bm_menutup', phoneme:'men- (t脱落)', options:['t 脱落变为 men- + 去 t 词根（如 menulis, menolong）','保留 t 读作 mentulis','t 变成 p 读作 memulis','脱落首元音'], answer:0, explain:'齿龈音 t 遇到同部位 men- 时脱落。' },
    { qid:'bmb102_9', type:'dictation', prompt:'听音拼写该 t 脱落主动词（音标提示：/mə.nu.lis/）：', lexemeId:'bm_menulis', phoneme:'men- (t脱落)', answerText:'menulis', explain:'menulis：m-e-n-u-l-i-s。' }
  ],

  // BM-B1-03: meN- 遇 k 脱落 (qCount: 9)
  'BM-B1-03': [
    { qid:'bmb103_1', type:'affix_fill', prompt:'按 meng- 遇 k 脱落规则，写出词根 kerja 的主动变形：', lexemeId:'bm_mengerjakan', targetWord:'kerja', rootHint:'meng- + kerja + -kan → k 脱落', phoneme:'meng- (k脱落)', options:['mengerjakan','mengkerjakan','memkerjakan','menkerjakan'], answer:0, explain:'kerja 遇 meng- 时 k 脱落，加上 -kan 为 mengerjakan。' },
    { qid:'bmb103_2', type:'root_restore', prompt:'还原下列主动词的原始词根：', lexemeId:'bm_mengerjakan', targetWord:'mengerjakan', rootHint:'前缀 meng- 触发 k 脱落，还原词根', phoneme:'还原词根 (k)', answerText:'kerja', explain:'mengerjakan 还原词根为 kerja（工作）。' },
    { qid:'bmb103_3', type:'audio_pick', prompt:'听目标词，辨认 meng- 遇元音前词根：', lexemeId:'bm_mengambil', phoneme:'meng- (元音)', options:['mengambil','membuat','membayar','menghantar'], answer:0, explain:'ambil 以元音开头，meng- 保留为 meng-（mengambil）。' },
    { qid:'bmb103_4', type:'root_restore', prompt:'还原下列主动词的原始词根：', lexemeId:'bm_mengambil', targetWord:'mengambil', rootHint:'元音前 meng- 保留，还原词根', phoneme:'还原词根', answerText:'ambil', explain:'mengambil 还原词根为 ambil（拿/取）。' },
    { qid:'bmb103_5', type:'audio_pick', prompt:'听目标词，辨认 meng- 保留 h 的词根：', lexemeId:'bm_menghantar', phoneme:'meng- (h)', options:['menghantar','membeli','menulis','menyewa'], answer:0, explain:'hantar 以 h 开头，meng- 保留为 menghantar。' },
    { qid:'bmb103_6', type:'root_restore', prompt:'还原下列主动词的原始词根：', lexemeId:'bm_menghantar', targetWord:'menghantar', rootHint:'h 前 meng- 保留，还原词根', phoneme:'还原词根', answerText:'hantar', explain:'menghantar 还原词根为 hantar（送/寄）。' },
    { qid:'bmb103_7', type:'affix_fill', prompt:'按 meng- 遇元音规则，写出 guna + -kan 主动变形：', lexemeId:'bm_menggunakan', targetWord:'guna', rootHint:'meng- + guna + -kan（g 保留）', phoneme:'meng- (g保留)', options:['menggunakan','menguna','memgunakan','menyunakan'], answer:0, explain:'g 不会被 meng- 脱落，故为 menggunakan。' },
    { qid:'bmb103_8', type:'rule_choice', prompt:'meng- 遇到 k 与 g 时，最大区别是什么？', lexemeId:'bm_menguruskan', phoneme:'meng- (k/g)', options:['k 会脱落（kerja → mengerjakan），g 保留（guna → menggunakan）','g 会脱落，k 保留','两者都会脱落','两者都不脱落'], answer:0, explain:'清音 k 脱落、浊音 g 保留是软腭鼻音同化关键。' },
    { qid:'bmb103_9', type:'dictation', prompt:'听音拼写该词（音标提示：/məŋ.ɡu.na.kan/）：', lexemeId:'bm_menggunakan', phoneme:'meng- (g保留)', answerText:'menggunakan', explain:'menggunakan：m-e-n-g-g-u-n-a-k-a-n。' }
  ],

  // BM-B1-04: meN- 遇 s 脱落 (qCount: 9)
  'BM-B1-04': [
    { qid:'bmb104_1', type:'affix_fill', prompt:'按 meny- 遇 s 脱落规则，写出词根 sewa 的主动变形：', lexemeId:'bm_menyewa', targetWord:'sewa', rootHint:'meny- + sewa → s 脱落变 ny', phoneme:'meny- (s脱落)', options:['menyewa','mensewa','memsewa','mengsewa'], answer:0, explain:'sewa → menyewa /mə.ɲe.wa/，s 脱落与 n 腭化为 ny。' },
    { qid:'bmb104_2', type:'affix_fill', prompt:'按 meny- 遇 s 脱落规则，写出词根 sapu 的主动变形：', lexemeId:'bm_menyapu', targetWord:'sapu', rootHint:'meny- + sapu → s 脱落', phoneme:'meny- (s脱落)', answerText:'menyapu', explain:'sapu → menyapu /mə.ɲa.pu/。' },
    { qid:'bmb104_3', type:'affix_fill', prompt:'按 meny- 遇 s 脱落规则，写出词根 simpan 的主动变形：', lexemeId:'bm_menyimpan', targetWord:'simpan', rootHint:'meny- + simpan → s 脱落', phoneme:'meny- (s脱落)', options:['mensimpan','menyimpan','memimpan','mengsimpan'], answer:1, explain:'simpan → menyimpan /mə.ɲim.pan/。' },
    { qid:'bmb104_4', type:'root_restore', prompt:'还原下列主动词的原始词根：', lexemeId:'bm_menyemak', targetWord:'menyemak', rootHint:'前缀 meny- 触发 s 脱落，还原词根', phoneme:'还原词根 (s)', options:['semak','emak','temak','kemak'], answer:0, explain:'menyemak 还原词根为 semak（核对）。' },
    { qid:'bmb104_5', type:'root_restore', prompt:'还原下列派生词的原始词根：', lexemeId:'bm_penyewa', targetWord:'penyewa', rootHint:'前缀 peny- 触发 s 脱落，还原词根', phoneme:'还原词根 (s)', answerText:'sewa', explain:'penyewa 还原词根为 sewa（租客）。' },
    { qid:'bmb104_6', type:'root_restore', prompt:'还原下列主动词的原始词根：', lexemeId:'bm_menyampaikan', targetWord:'menyampaikan', rootHint:'前缀 meny- 触发 s 脱落，还原词根', phoneme:'还原词根 (s)', options:['sampai','tampai','pampai','kampai'], answer:0, explain:'menyampaikan 还原词根为 sampai（传达/到达）。' },
    { qid:'bmb104_7', type:'audio_pick', prompt:'听目标词，辨认 ny (/ɲ/) 发音：', lexemeId:'bm_menyewa', phoneme:'meny- (s脱落)', options:['menyewa','membeli','menulis','memesan'], answer:0, explain:'menyewa 首音节后为腭化鼻音 /ɲe/。' },
    { qid:'bmb104_8', type:'rule_choice', prompt:'词根以 s 开头时，meN- 变为 meny- 且 s 脱落，如：', lexemeId:'bm_menyimpan', phoneme:'meny- (s脱落)', options:['sewa→menyewa, sapu→menyapu, simpan→menyimpan','sewa→mensewa, sapu→mensapu','sewa→memsewa','s 保留且读 /z/'], answer:0, explain:'s 遇 meny- 脱落并腭化为 ny。' },
    { qid:'bmb104_9', type:'dictation', prompt:'听音拼写该词（音标提示：/mə.ɲim.pan/）：', lexemeId:'bm_menyimpan', phoneme:'meny- (s脱落)', answerText:'menyimpan', explain:'menyimpan：m-e-n-y-i-m-p-a-n。' }
  ],

  // BM-B1-05: 单音节词根 menge- 与不变形词根 (qCount: 9)
  'BM-B1-05': [
    { qid:'bmb105_1', type:'affix_fill', prompt:'单音节词根 pos 加主动前缀应选：', lexemeId:'bm_mengepos', targetWord:'pos', rootHint:'单音节词根用 menge- 保持音节清晰', phoneme:'menge-', options:['mengepos','mempos','menpos','mepos'], answer:0, explain:'单音节词根 pos → mengepos /mə.ŋə.pos/。' },
    { qid:'bmb105_2', type:'affix_fill', prompt:'单音节词根 cat 加主动前缀应选：', lexemeId:'bm_mengecat', targetWord:'cat', rootHint:'单音节词根用 menge-', phoneme:'menge-', answerText:'mengecat', explain:'cat → mengecat /mə.ŋə.tʃat/。' },
    { qid:'bmb105_3', type:'root_restore', prompt:'还原下列单音节主动词的词根：', lexemeId:'bm_mengepos', targetWord:'mengepos', rootHint:'去掉 menge- 还原单音节词根', phoneme:'还原词根', options:['pos','epos','mpos','ngepos'], answer:0, explain:'mengepos 还原词根为 pos（邮寄）。' },
    { qid:'bmb105_4', type:'root_restore', prompt:'还原下列单音节主动词的词根：', lexemeId:'bm_mengesahkan', targetWord:'mengesahkan', rootHint:'去掉 menge- 与 -kan 还原词根', phoneme:'还原词根', answerText:'sah', explain:'mengesahkan 还原词根为 sah（有效/核实）。' },
    { qid:'bmb105_5', type:'audio_pick', prompt:'听目标词，辨认不变形 me- 主动词：', lexemeId:'bm_memasak', phoneme:'me- 不变形', options:['memasak','memakai','menulis','menyewa'], answer:0, explain:'masak 以 m 开头，me- 不变形直接得 memasak。' },
    { qid:'bmb105_6', type:'affix_fill', prompt:'词根 masak（m 开头）加主动前缀应选：', lexemeId:'bm_memasak', targetWord:'masak', rootHint:'m/n/l/r/ny/ng 开头通常用 me- 不变形', phoneme:'me- 不变形', answerText:'memasak', explain:'masak → memasak。' },
    { qid:'bmb105_7', type:'root_restore', prompt:'还原下列主动词的词根：', lexemeId:'bm_melihat', targetWord:'melihat', rootHint:'l 开头词根用 me-，还原词根', phoneme:'还原词根', options:['lihat','ihat','nihat','mihat'], answer:0, explain:'melihat 还原词根为 lihat（看）。' },
    { qid:'bmb105_8', type:'rule_choice', prompt:'什么时候用 menge-？', lexemeId:'bm_mengecat', phoneme:'menge-', options:['单音节词根（如 pos, cat, sah）','所有以 m 开头的词根','所有以 s 开头的词根','所有带 -kan 的词根'], answer:0, explain:'单音节词根加 menge- 可避免词根被吞没。' },
    { qid:'bmb105_9', type:'dictation', prompt:'听音拼写该单音节主动词（音标提示：/mə.ŋə.tʃat/）：', lexemeId:'bm_mengecat', phoneme:'menge-', answerText:'mengecat', explain:'mengecat：m-e-n-g-e-c-a-t。' }
  ],

  // BM-B1-06: meN- 单元综合与复测 (qCount: 9)
  'BM-B1-06': [
    { qid:'bmb106_1', type:'affix_fill', prompt:'写出词根 bayar 的主动词：', lexemeId:'bm_membayar', targetWord:'bayar', rootHint:'b 开头用 mem- 且保留 b', phoneme:'mem- (b保留)', options:['membayar','memayar','menbayar','mengbayar'], answer:0, explain:'浊音 b 不脱落，得 membayar。' },
    { qid:'bmb106_2', type:'affix_fill', prompt:'写出词根 jual 的主动词：', lexemeId:'bm_menjual', targetWord:'jual', rootHint:'j 开头用 men- 且保留 j', phoneme:'men- (j保留)', answerText:'menjual', explain:'jual → menjual。' },
    { qid:'bmb106_3', type:'root_restore', prompt:'还原词根：', lexemeId:'bm_membuat', targetWord:'membuat', rootHint:'b 保留，还原词根', phoneme:'还原词根', options:['buat','muat','puat','tuat'], answer:0, explain:'membuat 还原词根为 buat（做）。' },
    { qid:'bmb106_4', type:'root_restore', prompt:'还原词根：', lexemeId:'bm_menjawab', targetWord:'menjawab', rootHint:'j 保留，还原词根', phoneme:'还原词根', answerText:'jawab', explain:'menjawab 还原词根为 jawab（回答）。' },
    { qid:'bmb106_5', type:'audio_pick', prompt:'综合听辨：选出你听到的主动词：', lexemeId:'bm_mencari', targetWord:'cari', phoneme:'men- (c保留)', options:['mencari','menulis','memakai','menyewa'], answer:0, explain:'mencari 保留 c(/tʃ/)。' },
    { qid:'bmb106_6', type:'affix_fill', prompt:'写出词根 bantu 的主动词：', lexemeId:'bm_membantu', targetWord:'bantu', rootHint:'b 保留', phoneme:'mem- (b保留)', answerText:'membantu', explain:'bantu → membantu。' },
    { qid:'bmb106_7', type:'mapping_match', prompt:'下列 meN- 同化分类全部正确的一项是？', lexemeId:'bm_menyemak', phoneme:'meN- 总览', options:['脱落：pakai→memakai, tulis→menulis, sewa→menyewa ｜ 保留：bayar→membayar, jual→menjual','脱落：bayar→memayar, jual→menual','全部都脱落首字母','全部都加 menge-'], answer:0, explain:'清塞音/擦音 p/t/k/s 脱落，浊音与多数其他辅音保留。' },
    { qid:'bmb106_8', type:'rule_choice', prompt:'拆解陌生马来语主动词时，第一步通常是？', lexemeId:'bm_menghantar', phoneme:'拆词策略', options:['剥离 meN- 前缀，再判断首字母是否发生 p/t/k/s 脱落','直接查整词最后一个字母','忽略前缀只看词尾 -an','按英语词根拆分'], answer:0, explain:'先认前缀再还原词根，是阅读马来语的捷径。' },
    { qid:'bmb106_9', type:'dictation', prompt:'综合听写（音标提示：/məm.ba.jar/）：', lexemeId:'bm_membayar', phoneme:'mem- (b保留)', answerText:'membayar', explain:'membayar：m-e-m-b-a-y-a-r。' }
  ]
};