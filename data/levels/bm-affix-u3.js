// ============================================================
// LEVELS: BM-B3 peN- 名词前缀与后缀 -kan / -i / -an（5 关，共 45 题）
// 规范：答题中不显示中文释义；所有 lexemeId 均已存在于马来语词库
// ============================================================

export const LEVEL_QUESTIONS = {
  // BM-B3-01: peN- 动作执行者/工具前缀 (qCount: 9)
  'BM-B3-01': [
    { qid:'bmb301_1', type:'affix_fill', prompt:'用 peN- 写出 hantar 对应的“配送员”名词：', lexemeId:'bm_penghantar', targetWord:'hantar', rootHint:'peng- + hantar', phoneme:'peN- 人/物', options:['penghantar','penhantar','pemhantar','pehantar'], answer:0, explain:'hantar → penghantar。' },
    { qid:'bmb301_2', type:'affix_fill', prompt:'用 peN- 写出 beli 对应的“买家”名词：', lexemeId:'bm_pembeli', targetWord:'beli', rootHint:'pem- + beli', phoneme:'peN- 人/物', answerText:'pembeli', explain:'beli → pembeli。' },
    { qid:'bmb301_3', type:'root_restore', prompt:'还原下列名词的词根：', lexemeId:'bm_penjual', targetWord:'penjual', rootHint:'去掉 pen- 还原词根', phoneme:'还原词根', options:['jual','ual','njual','pjual'], answer:0, explain:'penjual 还原词根为 jual（卖）。' },
    { qid:'bmb301_4', type:'root_restore', prompt:'还原下列名词的词根：', lexemeId:'bm_penyewa', targetWord:'penyewa', rootHint:'peny- 触发 s 脱落，还原词根', phoneme:'还原词根', answerText:'sewa', explain:'penyewa 还原词根为 sewa（租）。' },
    { qid:'bmb301_5', type:'audio_pick', prompt:'听目标词，选出表示“用户”的词：', lexemeId:'bm_pengguna', phoneme:'peN-', options:['pengguna','pembeli','penjual','pekerja'], answer:0, explain:'pengguna 由 peng- + guna 构成。' },
    { qid:'bmb301_6', type:'fill_blank', prompt:'根据语境填入 peN- 名词：', sentence:'___ Grab itu sangat sopan dan ramah.', lexemeId:'bm_pemandu', phoneme:'peN-', options:['Pemandu','Pembeli','Penjual','Penulis'], answer:0, explain:'pemandu 词根 pandu（驾驶），指“司机”。' },
    { qid:'bmb301_7', type:'rule_choice', prompt:'peN- 的鼻音同化规律与 meN- 相比：', lexemeId:'bm_pembekal', phoneme:'peN- 规律', options:['基本一致（p/t/k/s 脱落，b 保留为 pemb-）','完全相反，只保留 p/t/k/s','不发生任何同化','只用于形容词'], answer:0, explain:'peN- 与 meN- 同化机制高度平行。' },
    { qid:'bmb301_8', type:'mapping_match', prompt:'下列 peN- 名词与词根对应正确的是？', lexemeId:'bm_pembayar', phoneme:'peN- 配对', options:['pembeli←beli · penghantar←hantar · pembayar←bayar','pembeli←jual · penghantar←sewa','pekerja←tulis · penulis←kerja','pengguna←buka'], answer:0, explain:'三组对应准确。' },
    { qid:'bmb301_9', type:'dictation', prompt:'听音拼写（音标提示：/pə.nu.lis/）：', lexemeId:'bm_penulis', phoneme:'peN-', answerText:'penulis', explain:'penulis：p-e-n-u-l-i-s。' }
  ],

  // BM-B3-02: 后缀 -kan（使动/为某人） (qCount: 9)
  'BM-B3-02': [
    { qid:'bmb302_1', type:'affix_fill', prompt:'为 beli 加上 -kan 表示“替某人买”：', lexemeId:'bm_belikan', targetWord:'beli', rootHint:'beli + -kan', phoneme:'-kan', options:['belikan','belii','belian','terbeli'], answer:0, explain:'belikan 表示“替某人买”。' },
    { qid:'bmb302_2', type:'affix_fill', prompt:'为 jelas 加上 -kan 表示“解释/说明”：', lexemeId:'bm_jelaskan', targetWord:'jelas', rootHint:'jelas + -kan', phoneme:'-kan', answerText:'jelaskan', explain:'jelas → jelaskan。' },
    { qid:'bmb302_3', type:'root_restore', prompt:'还原词根：', lexemeId:'bm_masukkan', targetWord:'masukkan', rootHint:'去掉 -kan 还原词根', phoneme:'还原词根', options:['masuk','masu','mmasukan','termasuk'], answer:0, explain:'masukkan 还原词根为 masuk（进入）。' },
    { qid:'bmb302_4', type:'root_restore', prompt:'还原词根：', lexemeId:'bm_membatalkan', targetWord:'membatalkan', rootHint:'去掉 mem- 与 -kan 还原词根', phoneme:'还原词根', answerText:'batal', explain:'membatalkan 还原词根为 batal（取消）。' },
    { qid:'bmb302_5', type:'audio_pick', prompt:'听目标词，辨认带 -kan 的动词：', lexemeId:'bm_memudahkan', phoneme:'-kan', options:['memudahkan','membersihkan','menjalankan','menyediakan'], answer:0, explain:'memudahkan（简化/方便）。' },
    { qid:'bmb302_6', type:'fill_blank', prompt:'选出恰当的 -kan 动词：', sentence:'Tolong ___ saya teh ais kurang manis.', lexemeId:'bm_belikan', phoneme:'-kan', options:['belikan','membeli','dibeli','pembeli'], answer:0, explain:'belikan 常带受益对象（saya）。' },
    { qid:'bmb302_7', type:'rule_choice', prompt:'-kan 在及物动词中常见功能不包括：', lexemeId:'bm_menjalankan', phoneme:'-kan 功能', options:['使动/替某人做','把形容词转为及物动作','标示纯粹的过去时态','强化动作指向'], answer:0, explain:'-kan 偏向及物/使动/受益，不表示过去时。' },
    { qid:'bmb302_8', type:'mapping_match', prompt:'下列 -kan 词与词根对应正确的是？', lexemeId:'bm_melaporkan', targetWord:'lapor', phoneme:'-kan 配对', options:['melaporkan←lapor · memudahkan←mudah · kerjakan←kerja','melaporkan←beli · memudahkan←tutup','jelaskan←sewa','masukkan←jual'], answer:0, explain:'三组词根对应准确。' },
    { qid:'bmb302_9', type:'dictation', prompt:'听音拼写（音标提示：/dʒə.las.kan/）：', lexemeId:'bm_jelaskan', phoneme:'-kan', answerText:'jelaskan', explain:'jelaskan：j-e-l-a-s-k-a-n。' }
  ],

  // BM-B3-03: 后缀 -i（指向对象/反复） (qCount: 9)
  'BM-B3-03': [
    { qid:'bmb303_1', type:'affix_fill', prompt:'为 baik 加上 -i 表示“修理/改进”：', lexemeId:'bm_baiki', targetWord:'baik', rootHint:'baik + -i', phoneme:'-i', options:['baiki','baikan','membaiki','terbaik'], answer:0, explain:'baiki 表示“修理/改进”。' },
    { qid:'bmb303_2', type:'affix_fill', prompt:'为 faham 加 meN- 与 -i 构成“理解”：', lexemeId:'bm_memahami', targetWord:'faham', rootHint:'mem- + faham(f脱落) + -i', phoneme:'meN-...-i', answerText:'memahami', explain:'faham → memahami。' },
    { qid:'bmb303_3', type:'root_restore', prompt:'还原词根：', lexemeId:'bm_menghubungi', targetWord:'menghubungi', rootHint:'去掉 meng- 与 -i 还原词根', phoneme:'还原词根', options:['hubung','hubungi','bhubung','thubung'], answer:0, explain:'menghubungi 还原词根为 hubung（联系）。' },
    { qid:'bmb303_4', type:'root_restore', prompt:'还原词根：', lexemeId:'bm_difahami', targetWord:'difahami', rootHint:'去掉 di- 与 -i 还原词根', phoneme:'还原词根', answerText:'faham', explain:'difahami 还原词根为 faham（明白）。' },
    { qid:'bmb303_5', type:'audio_pick', prompt:'听目标词，选出含 -i 的动词：', lexemeId:'bm_membaiki', phoneme:'-i', options:['membaiki','membayar','membuat','memesan'], answer:0, explain:'membaiki（维修/修复）。' },
    { qid:'bmb303_6', type:'fill_blank', prompt:'根据语境填入 -i 动词：', sentence:'Rider akan ___ penerima setibanya di lobi.', lexemeId:'bm_menghubungi', phoneme:'-i', options:['menghubungi','menghantar','membeli','menyewa'], answer:0, explain:'menghubungi + 对象（penerima）。' },
    { qid:'bmb303_7', type:'rule_choice', prompt:'-i 与 -kan 对比时，-i 更常侧重：', lexemeId:'bm_difahami', phoneme:'-i vs -kan', options:['动作直接指向的对象或处所','把形容词变成名词','表示被动施事者','表示否定'], answer:0, explain:'-i 常见于 hubungi、fahami、baiki 等指向对象动词。' },
    { qid:'bmb303_8', type:'mapping_match', prompt:'下列 -i 词与词根对应正确的是？', lexemeId:'bm_baiki', phoneme:'-i 配对', options:['baiki←baik · memahami←faham · menghubungi←hubung','baiki←sewa · memahami←jual','menghubungi←beli','difahami←tulis'], answer:0, explain:'三组词根对应准确。' },
    { qid:'bmb303_9', type:'dictation', prompt:'听音拼写（音标提示：/mə.ma.ha.mi/）：', lexemeId:'bm_memahami', phoneme:'-i', answerText:'memahami', explain:'memahami：m-e-m-a-h-a-m-i。' }
  ],

  // BM-B3-04: 后缀 -an（名词化/结果/事物） (qCount: 9)
  'BM-B3-04': [
    { qid:'bmb304_1', type:'affix_fill', prompt:'为 makan 加上 -an 构成“食物”：', lexemeId:'bm_makanan', targetWord:'makan', rootHint:'makan + -an', phoneme:'-an', options:['makanan','memakan','dimakan','termakan'], answer:0, explain:'makan → makanan（食物）。' },
    { qid:'bmb304_2', type:'affix_fill', prompt:'为 minum 加上 -an 构成“饮料”：', lexemeId:'bm_minuman', targetWord:'minum', rootHint:'minum + -an', phoneme:'-an', answerText:'minuman', explain:'minum → minuman。' },
    { qid:'bmb304_3', type:'root_restore', prompt:'还原词根：', lexemeId:'bm_pesanan', targetWord:'pesanan', rootHint:'去掉 -an 还原词根', phoneme:'还原词根', options:['pesan','pesana','mpesan','tpesan'], answer:0, explain:'pesanan 还原词根为 pesan（点单/订单）。' },
    { qid:'bmb304_4', type:'root_restore', prompt:'还原词根：', lexemeId:'bm_bungkusan', targetWord:'bungkusan', rootHint:'去掉 -an 还原词根', phoneme:'还原词根', answerText:'bungkus', explain:'bungkusan 还原词根为 bungkus（打包）。' },
    { qid:'bmb304_5', type:'audio_pick', prompt:'听目标词，选出含 -an 的名词：', lexemeId:'bm_bayaran', phoneme:'-an', options:['bayaran','membayar','dibayar','pembayar'], answer:0, explain:'bayaran（费用/款项）。' },
    { qid:'bmb304_6', type:'fill_blank', prompt:'根据语境填入 -an 名词：', sentence:'Sila simpan bukti ___ untuk rujukan.', lexemeId:'bm_bayaran', phoneme:'-an', options:['bayaran','masakan','pakaian','jualan'], answer:0, explain:'bukti bayaran 表示“付款凭证”。' },
    { qid:'bmb304_7', type:'rule_choice', prompt:'后缀 -an 最常见的词性转换结果是：', lexemeId:'bm_tulisan', phoneme:'-an 功能', options:['把动词/词根转为表示事物、结果或集合的名词','把名词转为副词','把形容词转为比较级','表否定'], answer:0, explain:'如 makanan、minuman、tulisan、jualan。' },
    { qid:'bmb304_8', type:'mapping_match', prompt:'下列 -an 名词与词根对应正确的是？', lexemeId:'bm_masakan', phoneme:'-an 配对', options:['makanan←makan · minuman←minum · tulisan←tulis · jualan←jual','makanan←beli · minuman←sewa','tulisan←kerja','bayaran←buka'], answer:0, explain:'四组对应准确。' },
    { qid:'bmb304_9', type:'dictation', prompt:'听音拼写（音标提示：/mi.nu.man/）：', lexemeId:'bm_minuman', phoneme:'-an', answerText:'minuman', explain:'minuman：m-i-n-u-m-a-n。' }
  ],

  // BM-B3-05: peN- 与 -kan/-i/-an 综合 (qCount: 9)
  'BM-B3-05': [
    { qid:'bmb305_1', type:'audio_pick', prompt:'综合听辨：选出你听到的词：', lexemeId:'bm_hantaran', phoneme:'-an', options:['hantaran','menghantar','dihantar','penghantar'], answer:0, explain:'hantaran（帖文/递送物）。' },
    { qid:'bmb305_2', type:'affix_fill', prompt:'为 sewa 加上 -an 构成“租金/租赁物”：', lexemeId:'bm_sewaan', targetWord:'sewa', rootHint:'sewa + -an', phoneme:'-an', answerText:'sewaan', explain:'sewa → sewaan。' },
    { qid:'bmb305_3', type:'root_restore', prompt:'还原词根：', lexemeId:'bm_pilihan', targetWord:'pilihan', rootHint:'去掉 -an 还原词根', phoneme:'还原词根', options:['pilih','piliha','mpilih','tpilih'], answer:0, explain:'pilihan 还原词根为 pilih（选）。' },
    { qid:'bmb305_4', type:'fill_blank', prompt:'根据语境填入词缀词：', sentence:'___ di pasar malam sangat mesra.', lexemeId:'bm_penjual', phoneme:'peN-', options:['Penjual','Jualan','Dijual','Menjual'], answer:0, explain:'penjual 指“卖家/摊贩”。' },
    { qid:'bmb305_5', type:'root_restore', prompt:'还原词根：', lexemeId:'bm_tambahan', targetWord:'tambahan', rootHint:'去掉 -an 还原词根', phoneme:'还原词根', answerText:'tambah', explain:'tambahan 还原词根为 tambah（加）。' },
    { qid:'bmb305_6', type:'affix_fill', prompt:'为 lapor 加上 -kan 构成“上报”：', lexemeId:'bm_melaporkan', targetWord:'lapor', rootHint:'me- + lapor + -kan', phoneme:'me-...-kan', answerText:'melaporkan', explain:'lapor → melaporkan。' },
    { qid:'bmb305_7', type:'mapping_match', prompt:'下列词缀组合归纳正确的是？', lexemeId:'bm_jawapan', phoneme:'词缀总览', options:['peN-(人/物) · -kan(及物/使动) · -i(对象) · -an(事物/结果)','peN-(过去) · -kan(复数) · -i(否定)','全部都只加在词尾','全部都加在词首'], answer:0, explain:'前后缀分工明确。' },
    { qid:'bmb305_8', type:'rule_choice', prompt:'遇到陌生派生词 jawapan 时，拆解顺序为：', lexemeId:'bm_jawapan', phoneme:'拆词', options:['剥离后缀 -an 得到词根 jawab','剥离前缀 meN-','剥离前缀 di-','剥离前缀 ter-'], answer:0, explain:'jawapan = jawab + -an。' },
    { qid:'bmb305_9', type:'dictation', prompt:'综合听写（音标提示：/dʒa.wa.pan/）：', lexemeId:'bm_jawapan', phoneme:'-an', answerText:'jawapan', explain:'jawapan：j-a-w-a-p-a-n。' }
  ]
};