// ============================================================
// LEVELS: BM-C2 马来语 A2 租房、交通、办事与借词加速（4 关，共 38 题）
// 规范：马来西亚日常场景；答题中不显示中文释义；所有 lexemeId 均已存在
// ============================================================

export const LEVEL_QUESTIONS = {
  // BM-C2-01: 租房与生活场景 (qCount: 10)
  'BM-C2-01': [
    { qid:'bmc201_1', type:'fill_blank', prompt:'根据租房语境填空：', sentence:'___ sewa rumah ini ialah dua bulan.', lexemeId:'bm_deposit', phoneme:'租房', options:['Deposit','Resit','Trafik','Lobi'], answer:0, explain:'deposit 表示“押金”。' },
    { qid:'bmc201_2', type:'fill_blank', prompt:'根据租房合同语境填空：', sentence:'Kontrak ___ rumah ini sah selama setahun.', lexemeId:'bm_penyewaan', phoneme:'租房', options:['penyewaan','pembelian','penjualan','pemasaran'], answer:0, explain:'kontrak penyewaan 表示“租赁合约”。' },
    { qid:'bmc201_3', type:'audio_pick', prompt:'听目标词，选出与租房相关的词：', lexemeId:'bm_penyewa', phoneme:'租房', options:['penyewa','penjual','pembeli','pemandu'], answer:0, explain:'penyewa 指“租客”。' },
    { qid:'bmc201_4', type:'fill_blank', prompt:'根据维修语境填空：', sentence:'Tuan rumah janji akan ___ penyaman udara esok.', lexemeId:'bm_baiki', phoneme:'租房', options:['baiki','bungkus','sewa','jual'], answer:0, explain:'baiki 表示“修理/维修”。' },
    { qid:'bmc201_5', type:'sentence_order', prompt:'点击词块组成租房询问句：', lexemeId:'bm_sewa', phoneme:'语序练习', options:['untuk disewa?','Ada bilik','bulan ini','kosong'], answerText:'Ada bilik kosong untuk disewa bulan ini?', explain:'询问本月是否有空房出租。' },
    { qid:'bmc201_6', type:'fill_blank', prompt:'填入恰当名词：', sentence:'Pejabat ___ berada di tingkat lima.', lexemeId:'bm_pengurusan', phoneme:'租房', options:['pengurusan','pembayaran','perjalanan','pertanyaan'], answer:0, explain:'pejabat pengurusan 指“管理处办公室”。' },
    { qid:'bmc201_7', type:'mapping_match', prompt:'租房常见表达配对正确的是？', lexemeId:'bm_tingkat', phoneme:'租房配对', options:['tingkat lima(五楼) · deposit sewa(租房押金) · penyewa(租客)','tingkat lima(五辆) · deposit sewa(小票)','penyewa(司机) · baiki(打包)','kontrak(天气)'], answer:0, explain:'三组租房表达准确。' },
    { qid:'bmc201_8', type:'rule_choice', prompt:'看到 untuk disewa 时，最准确的语境含义是：', lexemeId:'bm_disewa', phoneme:'租房语法', options:['供出租/用于出租','已经退租','禁止租住','租客搬出'], answer:0, explain:'untuk + di- 被动表示用途/状态。' },
    { qid:'bmc201_9', type:'dictation', prompt:'听音拼写（音标提示：/se.wa/）：', lexemeId:'bm_sewa', phoneme:'租房', answerText:'sewa', explain:'sewa：房租/租借。' },
    { qid:'bmc201_10', type:'dictation', prompt:'听音拼写（音标提示：/də.po.sit/）：', lexemeId:'bm_deposit', phoneme:'租房', answerText:'deposit', explain:'deposit：押金/定金。' }
  ],

  // BM-C2-02: Grab、MRT 与指路沟通 (qCount: 9)
  'BM-C2-02': [
    { qid:'bmc202_1', type:'fill_blank', prompt:'根据打车语境填空：', sentence:'Abang, boleh ___ dekat pintu lobi itu?', lexemeId:'bm_berhenti', phoneme:'交通', options:['berhenti','membeli','memasak','menyapu'], answer:0, explain:'berhenti 表示“停下”。' },
    { qid:'bmc202_2', type:'fill_blank', prompt:'根据换乘语境填空：', sentence:'Kita perlu ___ tren di stesen Pasar Seni.', lexemeId:'bm_tukar', phoneme:'交通', options:['tukar','masak','tutup','sewa'], answer:0, explain:'tukar tren 表示“换乘地铁”。' },
    { qid:'bmc202_3', type:'audio_pick', prompt:'听目标词，辨认指路词：', lexemeId:'bm_pusing', phoneme:'指路', options:['pusing','pusat','pintu','pagi'], answer:0, explain:'pusing kanan 表示“右转”。' },
    { qid:'bmc202_4', type:'sentence_order', prompt:'点击词块组成 Grab 等候句：', lexemeId:'bm_sampai', phoneme:'语序练习', options:['di lobi utama.','sedang menunggu','Pemandu'], answerText:'Pemandu sedang menunggu di lobi utama.', explain:'说明司机正在主大堂等候。' },
    { qid:'bmc202_5', type:'fill_blank', prompt:'填入恰当借词：', sentence:'___ menghala ke pusat bandar sangat perlahan.', lexemeId:'bm_trafik', phoneme:'交通', options:['Trafik','Resit','Akaun','Borang'], answer:0, explain:'trafik 指“交通/车流”。' },
    { qid:'bmc202_6', type:'mapping_match', prompt:'出行场景搭配正确的是？', lexemeId:'bm_stesen', phoneme:'交通配对', options:['stesen MRT(地铁站) · pusing kiri(左转) · naik bas(坐大巴)','stesen MRT(账单) · pusing kiri(关门)','naik bas(退货)','tukar tren(刷牙)'], answer:0, explain:'三组出行搭配准确。' },
    { qid:'bmc202_7', type:'rule_choice', prompt:'和 Grab 司机沟通“停在大堂门口”最简练的说法是：', lexemeId:'bm_lobi', phoneme:'沟通技巧', options:['Berhenti di lobi, bang.','Bukan lobi, bang.','Sudah lobi, bang.','Sedap lobi, bang.'], answer:0, explain:'berhenti di + 地点非常实用。' },
    { qid:'bmc202_8', type:'dictation', prompt:'听音拼写（音标提示：/pə.man.du/）：', lexemeId:'bm_pemandu', phoneme:'交通', answerText:'pemandu', explain:'pemandu：司机。' },
    { qid:'bmc202_9', type:'dictation', prompt:'听音拼写（音标提示：/ste.sen/）：', lexemeId:'bm_stesen', phoneme:'交通', answerText:'stesen', explain:'stesen：车站。' }
  ],

  // BM-C2-03: 高频英语借词加速通道 (qCount: 9)
  'BM-C2-03': [
    { qid:'bmc203_1', type:'audio_pick', prompt:'听马来语借词，选出对应词：', lexemeId:'bm_sistem', phoneme:'英语借词', options:['sistem','stesen','resit','akaun'], answer:0, explain:'sistem 对应英语 system。' },
    { qid:'bmc203_2', type:'audio_pick', prompt:'听马来语借词，选出对应词：', lexemeId:'bm_akaun', phoneme:'英语借词', options:['akaun','diskaun','invois','telefon'], answer:0, explain:'akaun 对应英语 account。' },
    { qid:'bmc203_3', type:'fill_blank', prompt:'根据结账语境填入借词：', sentence:'Boleh bagi saya ___ bercetak untuk syarikat?', lexemeId:'bm_resit', phoneme:'英语借词', options:['resit','trafik','lobi','cuaca'], answer:0, explain:'resit 对应 receipt（收据/小票）。' },
    { qid:'bmc203_4', type:'fill_blank', prompt:'根据转账语境填入借词：', sentence:'Sila semak nombor ___ sebelum membuat pindahan.', lexemeId:'bm_akaun', phoneme:'英语借词', options:['akaun','bil','stok','bajet'], answer:0, explain:'nombor akaun 表示“账号”。' },
    { qid:'bmc203_5', type:'fill_blank', prompt:'根据促销语境填入借词：', sentence:'Ahli baru dapat ___ sepuluh peratus hari ini.', lexemeId:'bm_diskaun', phoneme:'英语借词', options:['diskaun','kontrak','invois','sistem'], answer:0, explain:'diskaun 对应 discount（折扣）。' },
    { qid:'bmc203_6', type:'mapping_match', prompt:'下列借词与英语源词对应完全正确的一项是？', lexemeId:'bm_invois', phoneme:'借词配对', options:['resit←receipt · akaun←account · sistem←system · trafik←traffic','resit←traffic · akaun←station · sistem←invoice','bil←budget · stok←station','promosi←permit'], answer:0, explain:'借词发音已按马来语音节规则本土化。' },
    { qid:'bmc203_7', type:'rule_choice', prompt:'使用英语借词学马来语时，最需要注意什么？', lexemeId:'bm_telefon', phoneme:'借词提示', options:['按马来语拼读与音节规则读（如 resit /re.sit/、sistem /sis.təm/），勿照搬英语重音','全部按英语快读吞音','不能和马来语词缀搭配','全部写成英文原拼写'], answer:0, explain:'借词本土化后按马来语节奏发音最自然。' },
    { qid:'bmc203_8', type:'dictation', prompt:'听音拼写借词（音标提示：/re.sit/）：', lexemeId:'bm_resit', phoneme:'英语借词', answerText:'resit', explain:'resit：r-e-s-i-t。' },
    { qid:'bmc203_9', type:'dictation', prompt:'听音拼写借词（音标提示：/sis.təm/）：', lexemeId:'bm_sistem', phoneme:'英语借词', answerText:'sistem', explain:'sistem：s-i-s-t-e-m。' }
  ],

  // BM-C2-04: A2 综合闯关复习 (qCount: 10)
  'BM-C2-04': [
    { qid:'bmc204_1', type:'audio_pick', prompt:'综合听辨：选出你听到的词：', lexemeId:'bm_pesanan', phoneme:'A2 综合', options:['pesanan','bayaran','jualan','tempahan'], answer:0, explain:'pesanan（订单/餐点）。' },
    { qid:'bmc204_2', type:'fill_blank', prompt:'填入恰当名词：', sentence:'Sila isi ___ permohonan ini dan serah di kaunter.', lexemeId:'bm_borang', phoneme:'办事', options:['borang','barang','hadiah','harga'], answer:0, explain:'borang permohonan 表示“申请表”。' },
    { qid:'bmc204_3', type:'fill_blank', prompt:'填入恰当动词：', sentence:'Sila ___ baki stok sebelum tutup gudang.', lexemeId:'bm_semak', phoneme:'核对', options:['semak','masak','tutup','bungkus'], answer:0, explain:'semak 表示“核对/检查”。' },
    { qid:'bmc204_4', type:'sentence_order', prompt:'点击词块组成办事句：', lexemeId:'bm_kaunter', phoneme:'语序练习', options:['di kaunter pertanyaan.','nombor giliran','Sila ambil'], answerText:'Sila ambil nombor giliran di kaunter pertanyaan.', explain:'在咨询柜台取排队号。' },
    { qid:'bmc204_5', type:'sentence_order', prompt:'点击词块组成确认地址句：', lexemeId:'bm_alamat', phoneme:'语序练习', options:['di WhatsApp.','alamat penghantaran','Sila sahkan'], answerText:'Sila sahkan alamat penghantaran di WhatsApp.', explain:'在 WhatsApp 确认收货地址。' },
    { qid:'bmc204_6', type:'fill_blank', prompt:'填入恰当词：', sentence:'Semua ___ mudah pecah dibalut dengan kemas.', lexemeId:'bm_barang', phoneme:'物流', options:['barang','borang','bil','trafik'], answer:0, explain:'barang mudah pecah 指“易碎品”。' },
    { qid:'bmc204_7', type:'mapping_match', prompt:'下列词义区分正确的是？', lexemeId:'bm_borang', phoneme:'形近辨析', options:['borang(表格) · barang(物品) · harga(价格)','borang(物品) · barang(表格)','harga(表格) · borang(价格)','semak(打包)'], answer:0, explain:'borang 与 barang 拼写仅差一个字母，注意区分。' },
    { qid:'bmc204_8', type:'rule_choice', prompt:'确认订单状态时，sahkan 最贴近的含义是：', lexemeId:'bm_mengesahkan', phoneme:'高频动词', options:['核实/确认','取消','删除','隐藏'], answer:0, explain:'sahkan 常用于确认地址、订单或时间。' },
    { qid:'bmc204_9', type:'dictation', prompt:'听音拼写（音标提示：/kaun.tər/）：', lexemeId:'bm_kaunter', phoneme:'办事', answerText:'kaunter', explain:'kaunter：柜台。' },
    { qid:'bmc204_10', type:'dictation', prompt:'听音拼写（音标提示：/nom.bor/）：', lexemeId:'bm_nombor', phoneme:'日常', answerText:'nombor', explain:'nombor：号码/数字。' }
  ]
};