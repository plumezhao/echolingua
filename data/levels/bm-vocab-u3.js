// ============================================================
// LEVELS: BM-C3 马来语 B1 职场办事与马来语路径总毕业考（4 关，共 38 题）
// 规范：马来西亚职场与日常场景；答题中不显示中文释义；
//       BM-C3-04 为马来语路径总毕业考；所有 lexemeId 均已存在
// ============================================================

export const LEVEL_QUESTIONS = {
  // BM-C3-01: 职场沟通、供应链与报表 (qCount: 9)
  'BM-C3-01': [
    { qid:'bmc301_1', type:'fill_blank', prompt:'根据供应链语境填空：', sentence:'Kami berunding harga baru dengan ___ tempatan.', lexemeId:'bm_pembekal', phoneme:'职场', options:['pembekal','pelanggan','pemandu','penulis'], answer:0, explain:'pembekal 指“供应商”。' },
    { qid:'bmc301_2', type:'fill_blank', prompt:'根据财务语境填空：', sentence:'Pembekal sudah menghantar ___ melalui e-mel.', lexemeId:'bm_invois', phoneme:'职场', options:['invois','trafik','lobi','cuaca'], answer:0, explain:'invois 指“发票”。' },
    { qid:'bmc301_3', type:'audio_pick', prompt:'听目标词，选出与仓库相关的词：', lexemeId:'bm_gudang', phoneme:'职场', options:['gudang','jadual','bukti','syarat'], answer:0, explain:'gudang 指“仓库”。' },
    { qid:'bmc301_4', type:'sentence_order', prompt:'点击词块组成报表句：', lexemeId:'bm_laporan', phoneme:'语序练习', options:['dalam Google Sheets.','laporan jualan bulanan','Saya sediakan'], answerText:'Saya sediakan laporan jualan bulanan dalam Google Sheets.', explain:'在 Google 表格里准备月度销售报表。' },
    { qid:'bmc301_5', type:'fill_blank', prompt:'填入恰当名词：', sentence:'___ mingguan pasukan bermula pukul sepuluh pagi.', lexemeId:'bm_mesyuarat', phoneme:'职场', options:['Mesyuarat','Penyewaan','Kehujanan','Kerosakan'], answer:0, explain:'mesyuarat mingguan 表示“团队周会”。' },
    { qid:'bmc301_6', type:'mapping_match', prompt:'职场高频词配对正确的是？', lexemeId:'bm_stok', phoneme:'职场配对', options:['pembekal(供应商) · gudang(仓库) · stok(库存) · komisen(佣金)','pembekal(佣金) · gudang(发票)','stok(会议) · bajet(车票)','invois(雨衣)'], answer:0, explain:'四组职场词义准确。' },
    { qid:'bmc301_7', type:'rule_choice', prompt:'在商务邮件中表达“如有变动请告知”，最得体的是：', lexemeId:'bm_mohon', phoneme:'商务礼貌', options:['Mohon maklumkan jika ada perubahan jadual.','Bukan jadual.','Tengok jadual.','Kotor jadual.'], answer:0, explain:'mohon maklumkan 正式礼貌。' },
    { qid:'bmc301_8', type:'dictation', prompt:'听音拼写（音标提示：/ɡu.daŋ/）：', lexemeId:'bm_gudang', phoneme:'职场', answerText:'gudang', explain:'gudang：仓库。' },
    { qid:'bmc301_9', type:'dictation', prompt:'听音拼写（音标提示：/ko.mi.sən/）：', lexemeId:'bm_komisen', phoneme:'职场', answerText:'komisen', explain:'komisen：佣金/提成。' }
  ],

  // BM-C3-02: 办事、凭证与伴手礼合作 (qCount: 9)
  'BM-C3-02': [
    { qid:'bmc302_1', type:'fill_blank', prompt:'根据送达凭证语境填空：', sentence:'Tolong muat naik gambar sebagai ___ penghantaran.', lexemeId:'bm_bukti', phoneme:'办事', options:['bukti','bajet','stok','lobi'], answer:0, explain:'bukti penghantaran 表示“送达凭证”。' },
    { qid:'bmc302_2', type:'fill_blank', prompt:'根据伴手礼业务语境填空：', sentence:'Pelancong suka membeli ___ Malaysia di sini.', lexemeId:'bm_cenderamata', phoneme:'伴手礼', options:['cenderamata','perkhidmatan','permohonan','pendaftaran'], answer:0, explain:'cenderamata 表示“伴手礼/纪念品”。' },
    { qid:'bmc302_3', type:'audio_pick', prompt:'听目标词，辨认申请词：', lexemeId:'bm_permohonan', phoneme:'办事', options:['permohonan','pemasaran','pembayaran','pembukaan'], answer:0, explain:'permohonan（申请书/请求）。' },
    { qid:'bmc302_4', type:'sentence_order', prompt:'点击词块组成合规阅读句：', lexemeId:'bm_syarat', phoneme:'语序练习', options:['sebelum tandatangan.','semua syarat kontrak','Baca'], answerText:'Baca semua syarat kontrak sebelum tandatangan.', explain:'签字前阅读所有合约条款。' },
    { qid:'bmc302_5', type:'fill_blank', prompt:'填入恰当借词：', sentence:'Sila bawa ___ pengenalan diri semasa urusan bank.', lexemeId:'bm_dokumen', phoneme:'办事', options:['dokumen','promosi','kempen','resit'], answer:0, explain:'dokumen pengenalan diri 指“身份证明文件”。' },
    { qid:'bmc302_6', type:'mapping_match', prompt:'办事与合作场景搭配正确的是？', lexemeId:'bm_aplikasi', phoneme:'场景配对', options:['bukti penghantaran(送达凭证) · cenderamata(伴手礼) · dokumen(文件)','bukti penghantaran(预算) · dokumen(炒面)','cenderamata(堵车)','aplikasi(房租)'], answer:0, explain:'三组搭配准确。' },
    { qid:'bmc302_7', type:'rule_choice', prompt:'muat naik 在日常科技/办公语境中意思是：', lexemeId:'bm_bukti', phoneme:'办公表达', options:['上传','下载','删除','打印'], answer:0, explain:'muat naik 表示“上传”。' },
    { qid:'bmc302_8', type:'dictation', prompt:'听音拼写（音标提示：/tʃən.də.ra.ma.ta/）：', lexemeId:'bm_cenderamata', phoneme:'伴手礼', answerText:'cenderamata', explain:'cenderamata：伴手礼/纪念品。' },
    { qid:'bmc302_9', type:'dictation', prompt:'听音拼写（音标提示：/do.ku.mən/）：', lexemeId:'bm_dokumen', phoneme:'办事', answerText:'dokumen', explain:'dokumen：文档/文件。' }
  ],

  // BM-C3-03: 复合句与地道日常表达 (qCount: 10)
  'BM-C3-03': [
    { qid:'bmc303_1', type:'fill_blank', prompt:'填入恰当连词（原因）：', sentence:'Jalan sesak ___ hujan lebat.', lexemeId:'bm_sebab', phoneme:'连词', options:['sebab','tetapi','atau','bukan'], answer:0, explain:'sebab 表示“因为”。' },
    { qid:'bmc303_2', type:'fill_blank', prompt:'填入恰当连词（转折）：', sentence:'Kedai itu kecil ___ makanannya sedap.', lexemeId:'bm_tetapi', phoneme:'连词', options:['tetapi','sebab','kerana','daripada'], answer:0, explain:'tetapi 表示“但是”。' },
    { qid:'bmc303_3', type:'fill_blank', prompt:'填入恰当连词（条件）：', sentence:'___ sudah sampai, tolong telefon saya.', lexemeId:'bm_kalau', phoneme:'连词', options:['Kalau','Bukan','Sebab','Tetapi'], answer:0, explain:'kalau 表示“如果”。' },
    { qid:'bmc303_4', type:'sentence_order', prompt:'点击词块组成条件提醒句：', lexemeId:'bm_hujan', phoneme:'语序练习', options:['kerana langit sudah gelap.','Bawa baju hujan','hari ini'], answerText:'Bawa baju hujan hari ini kerana langit sudah gelap.', acceptTexts:['Bawa baju hujan kerana langit sudah gelap hari ini.'], explain:'带雨衣出门，因为天已经黑了。' },
    { qid:'bmc303_5', type:'sentence_order', prompt:'点击词块组成通知句：', lexemeId:'bm_memudahkan', phoneme:'语序练习', options:['semakan akaun harian.','Google Sheets','memudahkan'], answerText:'Google Sheets memudahkan semakan akaun harian.', explain:'主语 + 谓语（me-...-kan）+ 宾语。' },
    { qid:'bmc303_6', type:'audio_pick', prompt:'听目标词，辨认“延误”词：', lexemeId:'bm_kelewatan', phoneme:'复合词', options:['kelewatan','keselamatan','kebersihan','kemudahan'], answer:0, explain:'kelewatan（延误）。' },
    { qid:'bmc303_7', type:'mapping_match', prompt:'连词功能对应正确的是？', lexemeId:'bm_sebab', phoneme:'连词总览', options:['sebab/kerana(原因) · tetapi(转折) · kalau(条件) · atau(选择)','sebab(转折) · tetapi(原因)','kalau(否定) · atau(过去)','bukan(条件)'], answer:0, explain:'四类连词用法清晰。' },
    { qid:'bmc303_8', type:'rule_choice', prompt:'马来语口语中表达“少糖冰美禄”最自然的是：', lexemeId:'bm_ais', phoneme:'地道表达', options:['Milo ais kurang manis.','Milo ais bukan manis.','Milo ais sudah manis.','Milo ais siapa manis.'], answer:0, explain:'kurang manis 是大马日常最高频表达。' },
    { qid:'bmc303_9', type:'dictation', prompt:'听音拼写（音标提示：/tə.ta.pi/）：', lexemeId:'bm_tetapi', phoneme:'连词', answerText:'tetapi', explain:'tetapi：但是。' },
    { qid:'bmc303_10', type:'dictation', prompt:'听音拼写（音标提示：/sə.bab/）：', lexemeId:'bm_sebab', phoneme:'连词', answerText:'sebab', explain:'sebab：因为。' }
  ],

  // BM-C3-04: 马来语路径总毕业考 (qCount: 10)
  'BM-C3-04': [
    { qid:'bmc304_1', type:'audio_pick', prompt:'【发音验收】选出含 e-pepet + e-taling 的词：', lexemeId:'bm_kereta', phoneme:'发音验收', options:['kereta','makan','susu','kopi'], answer:0, explain:'kereta /kə.re.ta/。' },
    { qid:'bmc304_2', type:'root_restore', prompt:'【词缀验收】还原 menyewa 的词根：', lexemeId:'bm_menyewa', targetWord:'menyewa', rootHint:'meny- 触发 s 脱落', phoneme:'词缀验收', answerText:'sewa', explain:'menyewa 还原词根为 sewa。' },
    { qid:'bmc304_3', type:'affix_fill', prompt:'【环缀验收】为 hantar 构成配送服务名词：', lexemeId:'bm_penghantaran', targetWord:'hantar', rootHint:'peng-...-an', phoneme:'环缀验收', answerText:'penghantaran', explain:'penghantaran。' },
    { qid:'bmc304_4', type:'fill_blank', prompt:'【否定验收】名词否定应选：', sentence:'Ini ___ nombor akaun saya.', lexemeId:'bm_bukan', phoneme:'否定验收', options:['bukan','tidak','belum','sudah'], answer:0, explain:'名词用 bukan 否定。' },
    { qid:'bmc304_5', type:'fill_blank', prompt:'【借词验收】填入“收据”借词：', sentence:'Simpan ___ ini untuk tuntutan syarikat.', lexemeId:'bm_resit', phoneme:'借词验收', options:['resit','trafik','gudang','borang'], answer:0, explain:'resit（收据）。' },
    { qid:'bmc304_6', type:'sentence_order', prompt:'【语序验收】点击词块组成完整句：', lexemeId:'bm_penghantar', phoneme:'语序验收', options:['di pintu pagar.','sudah tunggu','Penghantar makanan'], answerText:'Penghantar makanan sudah tunggu di pintu pagar.', explain:'配送员已经在门口等着了。' },
    { qid:'bmc304_7', type:'mapping_match', prompt:'【全路径总检】下列说法全部正确的一项是？', lexemeId:'bm_cenderamata', phoneme:'总验收', options:['c 读 /tʃ/ · 尾 k 读 /ʔ/ · meN- 遇 p/t/k/s 脱落 · 名词用 bukan 否定','c 读 /k/ · 尾 k 读 /kʰ/ · 名词用 tidak 否定','e-pepet 与 e-taling 读音完全相同','所有借词都不加词缀'], answer:0, explain:'恭喜完成马来语路径全部 47 关题库验收！' },
    { qid:'bmc304_8', type:'rule_choice', prompt:'遇到陌生马来语长词时，最稳妥的拆解顺序是：', lexemeId:'bm_perkhidmatan', phoneme:'学习策略', options:['先辨认词缀/环缀 → 还原词根 → 结合场景与 PRPM 词典核对','直接放弃','只看首字母','按英语拼读硬套'], answer:0, explain:'词缀引擎 + 场景语境是掌握马来语的核心。' },
    { qid:'bmc304_9', type:'dictation', prompt:'【毕业听写 1】听音拼写（音标提示：/pəŋ.han.ta.ran/）：', lexemeId:'bm_penghantaran', phoneme:'总验收', answerText:'penghantaran', explain:'penghantaran。' },
    { qid:'bmc304_10', type:'dictation', prompt:'【毕业听写 2】听音拼写（音标提示：/kə.sə.la.ma.tan/）：', lexemeId:'bm_keselamatan', phoneme:'总验收', answerText:'keselamatan', explain:'keselamatan。' }
  ]
};