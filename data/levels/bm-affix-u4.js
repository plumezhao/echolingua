// ============================================================
// LEVELS: BM-B4 环缀词族与词缀引擎总毕业考（4 关，共 36 题）
// 规范：e-pepet /ə/ 与 e-taling /e/ 区分；答题中不显示中文释义；
//       所有 lexemeId 均已存在于马来语词库
// ============================================================

export const LEVEL_QUESTIONS = {
  // BM-B4-01: 环缀 peN-...-an 与 per-...-an (qCount: 9)
  'BM-B4-01': [
    { qid:'bmb401_1', type:'affix_fill', prompt:'为词根 hantar 加上环缀 peng-...-an 构成“配送服务”：', lexemeId:'bm_penghantaran', targetWord:'hantar', rootHint:'peng-...-an', phoneme:'peN-...-an', options:['penghantaran','penghantar','hantaran','dihantar'], answer:0, explain:'hantar → penghantaran /pəŋ.han.ta.ran/。' },
    { qid:'bmb401_2', type:'affix_fill', prompt:'为词根 bayar 加上环缀 pem-...-an 构成“付款流程”：', lexemeId:'bm_pembayaran', targetWord:'bayar', rootHint:'pem-...-an', phoneme:'peN-...-an', answerText:'pembayaran', explain:'bayar → pembayaran。' },
    { qid:'bmb401_3', type:'root_restore', prompt:'还原下列环缀名词的原始词根：', lexemeId:'bm_penyewaan', targetWord:'penyewaan', rootHint:'peny-...-an 触发 s 脱落，还原词根', phoneme:'还原词根', options:['sewa','ewa','nyewa','tewa'], answer:0, explain:'penyewaan 还原词根为 sewa（租）。' },
    { qid:'bmb401_4', type:'root_restore', prompt:'还原下列环缀名词的原始词根：', lexemeId:'bm_pertukaran', targetWord:'pertukaran', rootHint:'per-...-an，还原词根', phoneme:'还原词根', answerText:'tukar', explain:'pertukaran 还原词根为 tukar（换）。' },
    { qid:'bmb401_5', type:'audio_pick', prompt:'听目标词，选出含 per-...-an 的词：', lexemeId:'bm_perjalanan', phoneme:'per-...-an', options:['perjalanan','penghantaran','pembayaran','pembelian'], answer:0, explain:'perjalanan（旅程/路程）。' },
    { qid:'bmb401_6', type:'fill_blank', prompt:'根据语境填入环缀名词：', sentence:'Caj ___ sekitar Lembah Klang sangat berpatutan.', lexemeId:'bm_penghantaran', phoneme:'peN-...-an', options:['penghantaran','penghantar','menghantar','dihantar'], answer:0, explain:'caj penghantaran 表示“配送费”。' },
    { qid:'bmb401_7', type:'rule_choice', prompt:'peN-...-an 环缀在马来语中主要用于：', lexemeId:'bm_pembelian', phoneme:'peN-...-an', options:['生成抽象行为、流程、机构或服务名词','表示过去时态','表示程度副词','表示否定'], answer:0, explain:'如 pembelian、pembayaran、penyimpanan。' },
    { qid:'bmb401_8', type:'mapping_match', prompt:'下列环缀词与词根对应正确的是？', lexemeId:'bm_perkhidmatan', phoneme:'环缀配对', options:['perkhidmatan←khidmat · pertanyaan←tanya · persediaan←sedia','perkhidmatan←beli · pertanyaan←sewa','pembukaan←tutup','penutupan←buka'], answer:0, explain:'三组词根对应准确。' },
    { qid:'bmb401_9', type:'dictation', prompt:'听音拼写（音标提示：/pə.ma.sa.ran/）：', lexemeId:'bm_pemasaran', phoneme:'peN-...-an', answerText:'pemasaran', explain:'pemasaran：p-e-m-a-s-a-r-a-n（市场营销）。' }
  ],

  // BM-B4-02: 环缀 ke-...-an 抽象状态与意外 (qCount: 9)
  'BM-B4-02': [
    { qid:'bmb402_1', type:'affix_fill', prompt:'为 selamat 加上 ke-...-an 构成“安全”：', lexemeId:'bm_keselamatan', targetWord:'selamat', rootHint:'ke-...-an', phoneme:'ke-...-an', options:['keselamatan','menyelamatkan','selamat','keselamat'], answer:0, explain:'selamat → keselamatan。' },
    { qid:'bmb402_2', type:'affix_fill', prompt:'为 bersih 加上 ke-...-an 构成“卫生/清洁度”：', lexemeId:'bm_kebersihan', targetWord:'bersih', rootHint:'ke-...-an', phoneme:'ke-...-an', answerText:'kebersihan', explain:'bersih → kebersihan。' },
    { qid:'bmb402_3', type:'root_restore', prompt:'还原下列 ke-...-an 词的词根：', lexemeId:'bm_kehujanan', targetWord:'kehujanan', rootHint:'ke-...-an（意外遭遇），还原词根', phoneme:'还原词根', options:['hujan','ujan','khujan','lhujan'], answer:0, explain:'kehujanan 还原词根为 hujan（雨），意为“淋雨”。' },
    { qid:'bmb402_4', type:'root_restore', prompt:'还原下列 ke-...-an 词的词根：', lexemeId:'bm_kerosakan', targetWord:'kerosakan', rootHint:'ke-...-an，还原词根', phoneme:'还原词根', answerText:'rosak', explain:'kerosakan 还原词根为 rosak（坏/故障）。' },
    { qid:'bmb402_5', type:'audio_pick', prompt:'听目标词，辨认 ke-...-an 延误词：', lexemeId:'bm_kelewatan', phoneme:'ke-...-an', options:['kelewatan','kesesakan','kemudahan','keputusan'], answer:0, explain:'kelewatan /kə.le.wa.tan/（延误/迟到）。' },
    { qid:'bmb402_6', type:'fill_blank', prompt:'根据语境填入 ke-...-an 名词：', sentence:'Naik MRT untuk elak ___ lalu lintas waktu puncak.', lexemeId:'bm_kesesakan', phoneme:'ke-...-an', options:['kesesakan','kebersihan','kemudahan','keputusan'], answer:0, explain:'kesesakan lalu lintas 表示“交通拥堵”。' },
    { qid:'bmb402_7', type:'rule_choice', prompt:'ke-...-an 接在 hujan、tinggal 前常带有哪种语感？', lexemeId:'bm_ketinggalan', phoneme:'ke-...-an 意外', options:['意外遭遇或不由自主的状况（淋雨、错过）','主动计划的动作','职业名称','比较级'], answer:0, explain:'kehujanan、ketinggalan 体现“非本意遭遇”。' },
    { qid:'bmb402_8', type:'mapping_match', prompt:'下列 ke-...-an 词与词根对应正确的是？', lexemeId:'bm_kemudahan', phoneme:'ke-...-an 配对', options:['kemudahan←mudah · keputusan←putus · kesihatan←sihat','kemudahan←beli · keputusan←sewa','kehujanan←panas','kerosakan←bersih'], answer:0, explain:'三组词根对应准确。' },
    { qid:'bmb402_9', type:'dictation', prompt:'听音拼写（音标提示：/kə.pər.lu.an/）：', lexemeId:'bm_keperluan', phoneme:'ke-...-an', answerText:'keperluan', explain:'keperluan：k-e-p-e-r-l-u-a-n（需求/必需品）。' }
  ],

  // BM-B4-03: 词缀综合拆词与同根词家族 (qCount: 9)
  'BM-B4-03': [
    { qid:'bmb403_1', type:'root_restore', prompt:'剥离前后缀，还原 penyampaian 的词根：', lexemeId:'bm_penyampaian', targetWord:'penyampaian', rootHint:'peny-...-an（s脱落）', phoneme:'拆词还原', options:['sampai','tampai','pampai','kampai'], answer:0, explain:'penyampaian 还原词根为 sampai。' },
    { qid:'bmb403_2', type:'root_restore', prompt:'剥离前后缀，还原 pengesahan 的词根：', lexemeId:'bm_pengesahan', targetWord:'pengesahan', rootHint:'penge-...-an（单音节词根）', phoneme:'拆词还原', options:['sah','esah','gsah','ksah'], answer:0, explain:'pengesahan 还原词根为 sah。' },
    { qid:'bmb403_3', type:'affix_fill', prompt:'为 sedia 构成被动形式：', lexemeId:'bm_disediakan', targetWord:'sedia', rootHint:'di- + sedia + -kan', phoneme:'di-...-kan', answerText:'disediakan', explain:'disediakan 表示“已备好/提供”。' },
    { qid:'bmb403_4', type:'affix_fill', prompt:'为 letak 构成主动使动形式：', lexemeId:'bm_meletakkan', targetWord:'letak', rootHint:'me- + letak + -kan', phoneme:'me-...-kan', answerText:'meletakkan', explain:'meletakkan 表示“放置/安放”。' },
    { qid:'bmb403_5', type:'audio_pick', prompt:'综合听辨：选出你听到的词：', lexemeId:'bm_memudahkan', phoneme:'me-...-kan', options:['memudahkan','membersihkan','menyelamatkan','menguruskan'], answer:0, explain:'memudahkan（简化/方便）。' },
    { qid:'bmb403_6', type:'fill_blank', prompt:'根据语境选择同根词家族正确形式：', sentence:'Sila baca ___ yang telah dihantar ke e-mel.', lexemeId:'bm_pengesahan', phoneme:'同根词辨析', options:['pengesahan','mengesahkan','sah','keselamatan'], answer:0, explain:'baca 后接名词 pengesahan（确认函）。' },
    { qid:'bmb403_7', type:'mapping_match', prompt:'hantar 词根家族成员包括：', lexemeId:'bm_penghantaran', phoneme:'词根家族', options:['hantar, menghantar, dihantar, penghantar, penghantaran','hantar, membeli, menyewa, makanan','hantar, besar, kecil, murah','hantar, hujan, panas, sejuk'], answer:0, explain:'同词根家族共享核心语义。' },
    { qid:'bmb403_8', type:'rule_choice', prompt:'阅读长句遇到陌生派生词时，最高效做法是：', lexemeId:'bm_pendaftaran', phoneme:'阅读策略', options:['先认词缀类别判断词性，再还原词根结合上下文猜义','逐字放弃整句','只看最后一个字母','强行套用英语语法'], answer:0, explain:'词缀 + 词根 + 上下文是马来语阅读核心。' },
    { qid:'bmb403_9', type:'dictation', prompt:'听音拼写（音标提示：/pə.ŋu.ru.san/）：', lexemeId:'bm_pengurusan', phoneme:'peN-...-an', answerText:'pengurusan', explain:'pengurusan：p-e-n-g-u-r-u-s-a-n（管理）。' }
  ],

  // BM-B4-04: 词缀引擎总毕业考 (qCount: 9)
  'BM-B4-04': [
    { qid:'bmb404_1', type:'affix_fill', prompt:'【meN-】写出词根 tulis 的主动词：', lexemeId:'bm_menulis', targetWord:'tulis', rootHint:'men-（t脱落）', phoneme:'meN-', answerText:'menulis', explain:'tulis → menulis。' },
    { qid:'bmb404_2', type:'root_restore', prompt:'【meN-】还原 menyapu 的词根：', lexemeId:'bm_menyapu', targetWord:'menyapu', rootHint:'meny-（s脱落）', phoneme:'还原词根', answerText:'sapu', explain:'menyapu 还原词根为 sapu。' },
    { qid:'bmb404_3', type:'audio_pick', prompt:'【ber-/ter-/di-】选出被动词：', lexemeId:'bm_dihantar', phoneme:'di-', options:['dihantar','menghantar','penghantar','penghantaran'], answer:0, explain:'dihantar 为被动形式。' },
    { qid:'bmb404_4', type:'affix_fill', prompt:'【-kan】写出 jelas + -kan：', lexemeId:'bm_jelaskan', targetWord:'jelas', rootHint:'jelas + -kan', phoneme:'-kan', answerText:'jelaskan', explain:'jelaskan 表示“解释/说明”。' },
    { qid:'bmb404_5', type:'root_restore', prompt:'【-an】还原 bungkusan 的词根：', lexemeId:'bm_bungkusan', targetWord:'bungkusan', rootHint:'去掉 -an', phoneme:'还原词根', answerText:'bungkus', explain:'bungkusan 还原词根为 bungkus。' },
    { qid:'bmb404_6', type:'affix_fill', prompt:'【peN-...-an】写出 beli 对应的采购名词：', lexemeId:'bm_pembelian', targetWord:'beli', rootHint:'pem-...-an', phoneme:'peN-...-an', answerText:'pembelian', explain:'pembelian 表示“采购”。' },
    { qid:'bmb404_7', type:'fill_blank', prompt:'【ke-...-an】填入恰当名词：', sentence:'___ kedai makan itu memang memuaskan.', lexemeId:'bm_kebersihan', phoneme:'ke-...-an', options:['Kebersihan','Membersihkan','Bersih','Dibersihkan'], answer:0, explain:'kebersihan 表示“卫生状况”。' },
    { qid:'bmb404_8', type:'mapping_match', prompt:'下列词缀总表对应完全正确的一项是？', lexemeId:'bm_penghantaran', phoneme:'总验收', options:['meN-(主动) · ber-(状态) · ter-(无意/最高) · di-(被动) · peN-...-an/ke-...-an(名词)','meN-(被动) · di-(主动) · ter-(人名)','全部前缀都脱落首字母','后缀无词性变化'], answer:0, explain:'恭喜通关「B. 词缀引擎」全部 19 关，解锁「C. 词汇句型」！' },
    { qid:'bmb404_9', type:'dictation', prompt:'【毕业听写】听音拼写（音标提示：/kə.sə.la.ma.tan/）：', lexemeId:'bm_keselamatan', phoneme:'ke-...-an', answerText:'keselamatan', explain:'keselamatan：k-e-s-e-l-a-m-a-t-a-n。' }
  ]
};