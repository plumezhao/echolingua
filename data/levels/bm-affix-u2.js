// ============================================================
// LEVELS: BM-B2 ber- / ter- / di- 前缀（4 关，共 36 题）
// 规范：答题中不显示中文释义；所有 lexemeId 均已存在于马来语词库
// ============================================================

export const LEVEL_QUESTIONS = {
  // BM-B2-01: ber- 前缀（含 be- 变体） (qCount: 9)
  'BM-B2-01': [
    { qid:'bmb201_1', type:'affix_fill', prompt:'为词根 kerja 加上 ber- 前缀（注意 r 前变体）：', lexemeId:'bm_bekerja', targetWord:'kerja', rootHint:'ber- 遇 r 开头常简化为 be-', phoneme:'ber- / be-', options:['bekerja','berkerja','mekerja','dikerja'], answer:0, explain:'kerja → bekerja /bə.kər.dʒa/。' },
    { qid:'bmb201_2', type:'affix_fill', prompt:'为词根 cakap 加上 ber- 前缀：', lexemeId:'bm_bercakap', targetWord:'cakap', rootHint:'ber- + cakap', phoneme:'ber-', answerText:'bercakap', explain:'cakap → bercakap（交谈）。' },
    { qid:'bmb201_3', type:'root_restore', prompt:'还原下列词的词根：', lexemeId:'bm_berjalan', targetWord:'berjalan', rootHint:'去掉 ber- 还原词根', phoneme:'还原词根', options:['jalan','alan','djalan','perjalan'], answer:0, explain:'berjalan 还原词根为 jalan（路/走）。' },
    { qid:'bmb201_4', type:'root_restore', prompt:'还原下列词的词根：', lexemeId:'bm_berguna', targetWord:'berguna', rootHint:'去掉 ber- 还原词根', phoneme:'还原词根', answerText:'guna', explain:'berguna 还原词根为 guna（用）。' },
    { qid:'bmb201_5', type:'audio_pick', prompt:'听目标词，选出含 ber- 前缀的词：', lexemeId:'bm_bertanya', phoneme:'ber-', options:['bertanya','menanya','ditanya','pertanyaan'], answer:0, explain:'bertanya /bər.ta.ɲa/。' },
    { qid:'bmb201_6', type:'fill_blank', prompt:'根据语境选出恰当的 ber- 动词：', sentence:'Saya ___ kaki ke stesen MRT setiap pagi.', lexemeId:'bm_berjalan', phoneme:'ber-', options:['berjalan','dibeli','terbeli','membeli'], answer:0, explain:'berjalan kaki 表示“步行”。' },
    { qid:'bmb201_7', type:'rule_choice', prompt:'ber- 在马来语中主要表达什么含义？', lexemeId:'bm_berguna', phoneme:'ber-', options:['具有某种状态、从事不及物动作或拥有某物','纯粹的被动承受','最高级“最……”','把名词变成地点'], answer:0, explain:'ber- 常见于状态、自主动词与拥有（如 bekerja, berguna）。' },
    { qid:'bmb201_8', type:'mapping_match', prompt:'下列 ber- 词根配对正确的是？', lexemeId:'bm_berhenti', phoneme:'ber- 配对', options:['berjalan←jalan · berguna←guna · berhenti←henti','berjalan←lalu · berguna←beli','bekerja←kirim · bertanya←jawab','bercakap←lihat'], answer:0, explain:'三组词根对应准确。' },
    { qid:'bmb201_9', type:'dictation', prompt:'听音拼写（音标提示：/bər.ta.ɲa/）：', lexemeId:'bm_bertanya', phoneme:'ber-', answerText:'bertanya', explain:'bertanya：b-e-r-t-a-n-y-a。' }
  ],

  // BM-B2-02: ter- 前缀（无意/能力/最高级） (qCount: 9)
  'BM-B2-02': [
    { qid:'bmb202_1', type:'affix_fill', prompt:'用 ter- 构成 baik 的最高级形式：', lexemeId:'bm_terbaik', targetWord:'baik', rootHint:'ter- + baik → 最高级', phoneme:'ter- (最高级)', options:['terbaik','terbaiki','membaik','berbaik'], answer:0, explain:'terbaik 表示“最好的”。' },
    { qid:'bmb202_2', type:'affix_fill', prompt:'用 ter- 构成 besar 的最高级形式：', lexemeId:'bm_terbesar', targetWord:'besar', rootHint:'ter- + besar', phoneme:'ter- (最高级)', answerText:'terbesar', explain:'terbesar 表示“最大的”。' },
    { qid:'bmb202_3', type:'root_restore', prompt:'还原下列词的词根：', lexemeId:'bm_terlihat', targetWord:'terlihat', rootHint:'去掉 ter- 还原词根', phoneme:'还原词根', options:['lihat','ihat','tlihat','rlihat'], answer:0, explain:'terlihat 还原词根为 lihat（看）。' },
    { qid:'bmb202_4', type:'root_restore', prompt:'还原下列词的词根：', lexemeId:'bm_terhantar', targetWord:'terhantar', rootHint:'去掉 ter- 还原词根', phoneme:'还原词根', answerText:'hantar', explain:'terhantar 还原词根为 hantar（寄/送）。' },
    { qid:'bmb202_5', type:'audio_pick', prompt:'听目标词，辨认 ter- 状态词：', lexemeId:'bm_terbuka', phoneme:'ter-', options:['terbuka','membuka','dibuka','pembukaan'], answer:0, explain:'terbuka /tər.bu.ka/ 表示“敞开的/开放的”。' },
    { qid:'bmb202_6', type:'fill_blank', prompt:'根据语境选出含 ter- 的词：', sentence:'Maaf, mesej itu ___ ke kumpulan lain.', lexemeId:'bm_terhantar', phoneme:'ter-', options:['terhantar','dihantar','menghantar','penghantar'], answer:0, explain:'terhantar 强调“误发/不小心发出”。' },
    { qid:'bmb202_7', type:'rule_choice', prompt:'ter- 接在形容词（baik, besar）与动词（beli, hantar）前分别侧重什么？', lexemeId:'bm_terbeli', phoneme:'ter- 语义', options:['形容词前多表最高级；动词前多表无意发生、结果或能力','全部只表过去时','全部只表被动','全部表否定'], answer:0, explain:'结合词性判断 ter- 含义最稳妥。' },
    { qid:'bmb202_8', type:'mapping_match', prompt:'下列 ter- 词与用法对应正确的是？', lexemeId:'bm_tertutup', phoneme:'ter- 用法', options:['terbaik(最高级) · terbeli(无意买到) · tertutup(关闭状态)','terbaik(无意) · terbeli(最高级)','terhantar(买家) · terbuka(关门)','termasuk(禁止)'], answer:0, explain:'三组词义对应准确。' },
    { qid:'bmb202_9', type:'dictation', prompt:'听音拼写（音标提示：/tər.ma.suʔ/）：', lexemeId:'bm_termasuk', phoneme:'ter-', answerText:'termasuk', explain:'termasuk：t-e-r-m-a-s-u-k。' }
  ],

  // BM-B2-03: di- 被动前缀与主动/被动互换 (qCount: 9)
  'BM-B2-03': [
    { qid:'bmb203_1', type:'affix_fill', prompt:'把主动词 menghantar 转换为被动形式：', lexemeId:'bm_dihantar', targetWord:'hantar', rootHint:'di- + hantar', phoneme:'di- 被动', options:['dihantar','dihantarkan','terhantar','penghantar'], answer:0, explain:'dihantar 表示“被送出/已寄出”。' },
    { qid:'bmb203_2', type:'affix_fill', prompt:'把词根 beli 转换为被动形式：', lexemeId:'bm_dibeli', targetWord:'beli', rootHint:'di- + beli', phoneme:'di- 被动', answerText:'dibeli', explain:'dibeli 表示“被购买”。' },
    { qid:'bmb203_3', type:'root_restore', prompt:'还原被动词的词根：', lexemeId:'bm_digunakan', targetWord:'digunakan', rootHint:'去掉 di- 与 -kan 还原词根', phoneme:'还原词根', options:['guna','uguna','ngguna','bguna'], answer:0, explain:'digunakan 还原词根为 guna（用）。' },
    { qid:'bmb203_4', type:'root_restore', prompt:'还原被动词的词根：', lexemeId:'bm_disediakan', targetWord:'disediakan', rootHint:'去掉 di- 与 -kan 还原词根', phoneme:'还原词根', answerText:'sedia', explain:'disediakan 还原词根为 sedia（准备）。' },
    { qid:'bmb203_5', type:'audio_pick', prompt:'听目标词，选出被动词：', lexemeId:'bm_dibayar', phoneme:'di- 被动', options:['dibayar','membayar','pembayar','bayaran'], answer:0, explain:'dibayar 表示“已支付/被结算”。' },
    { qid:'bmb203_6', type:'fill_blank', prompt:'根据语境填入被动形式：', sentence:'Pesanan hari ini sudah ___ oleh gudang.', lexemeId:'bm_dikerjakan', phoneme:'di- 被动', options:['dikerjakan','mengerjakan','pekerja','bekerja'], answer:0, explain:'oleh 引出动作执行者，谓语用被动 dikerjakan。' },
    { qid:'bmb203_7', type:'rule_choice', prompt:'马来语 di- 被动句中，动作执行者通常用哪个介词引出？', lexemeId:'bm_diambil', phoneme:'di- + oleh', options:['oleh','dengan','daripada','kepada'], answer:0, explain:'di- 被动常搭配 oleh（由……）。' },
    { qid:'bmb203_8', type:'mapping_match', prompt:'下列主动/被动互换正确的一组是？', lexemeId:'bm_dijual', phoneme:'meN- ↔ di-', options:['menjual ↔ dijual · memesan ↔ dipesan · memakai ↔ dipakai','menjual ↔ terbeli · memesan ↔ dibayar','memakai ↔ dicari','menghantar ↔ dibeli'], answer:0, explain:'同词根主动 meN- 与被动 di- 严格对应。' },
    { qid:'bmb203_9', type:'dictation', prompt:'听音拼写（音标提示：/di.bu.ka/）：', lexemeId:'bm_dibuka', phoneme:'di- 被动', answerText:'dibuka', explain:'dibuka：d-i-b-u-k-a。' }
  ],

  // BM-B2-04: ber- / ter- / di- 单元综合 (qCount: 9)
  'BM-B2-04': [
    { qid:'bmb204_1', type:'audio_pick', prompt:'综合听辨：选出你听到的词：', lexemeId:'bm_berhenti', phoneme:'ber-', options:['berhenti','terhenti','dihenti','perhentian'], answer:0, explain:'berhenti 表示“停下”。' },
    { qid:'bmb204_2', type:'affix_fill', prompt:'为词根 tutup 构成“关闭状态”形容词/分词：', lexemeId:'bm_tertutup', targetWord:'tutup', rootHint:'ter- + tutup', phoneme:'ter-', answerText:'tertutup', explain:'tertutup 表示“关闭的”。' },
    { qid:'bmb204_3', type:'root_restore', prompt:'还原词根：', lexemeId:'bm_termakan', targetWord:'termakan', rootHint:'去掉 ter- 还原词根', phoneme:'还原词根', options:['makan','akan','tmakan','bmakan'], answer:0, explain:'termakan 还原词根为 makan（吃）。' },
    { qid:'bmb204_4', type:'fill_blank', prompt:'选出恰当前缀形式：', sentence:'Bilik sederhana ini sedia untuk ___ bulan depan.', lexemeId:'bm_disewa', phoneme:'di-', options:['disewa','menyewa','penyewa','sewaan'], answer:0, explain:'untuk disewa 表示“供出租”。' },
    { qid:'bmb204_5', type:'root_restore', prompt:'还原词根：', lexemeId:'bm_diletakkan', targetWord:'diletakkan', rootHint:'去掉 di- 与 -kan 还原词根', phoneme:'还原词根', answerText:'letak', explain:'diletakkan 还原词根为 letak（放置）。' },
    { qid:'bmb204_6', type:'affix_fill', prompt:'为词根 baik 构成最高级：', lexemeId:'bm_terbaik', targetWord:'baik', rootHint:'ter- + baik', phoneme:'ter-', answerText:'terbaik', explain:'terbaik 表示“最好的”。' },
    { qid:'bmb204_7', type:'mapping_match', prompt:'三前缀功能归纳正确的是？', lexemeId:'bm_bekerja', phoneme:'ber/ter/di', options:['ber-(状态/不及物) · ter-(无意/最高级) · di-(被动)','ber-(被动) · ter-(人) · di-(最高级)','全部表同一意思','di- 只用于形容词'], answer:0, explain:'三者分工清晰，拆词时先辨前缀。' },
    { qid:'bmb204_8', type:'rule_choice', prompt:'看到 oleh + di- 动词时，应优先理解为？', lexemeId:'bm_dihantar', phoneme:'di- 被动', options:['被动语态句式','主动进行时','疑问句','否定句'], answer:0, explain:'di- 动词搭配 oleh 是典型被动结构。' },
    { qid:'bmb204_9', type:'dictation', prompt:'综合听写（音标提示：/di.sa.li.nan/ → /di.pa.kai/）：'.replace('/di.sa.li.nan/ → ', ''), lexemeId:'bm_dipakai', phoneme:'di-', answerText:'dipakai', explain:'dipakai：d-i-p-a-k-a-i。' }
  ]
};