// ============================================================
// LEVELS: BM-A1 马来语元音与双元音（8 关，共 70 题）
// 规范：明确区分 e-pepet /ə/ 与 e-taling /e/；听辨仅用完整单词；
//       perang 同形异音词仅出少量题（2 题）；答题中不显示中文释义；
//       所有 lexemeId 均已存在于马来语词库
// ============================================================

export const LEVEL_QUESTIONS = {
  // BM-A1-01: 元音 a 与开音节直拼 (qCount: 8)
  'BM-A1-01': [
    { qid:'bma101_1', type:'audio_pick', prompt:'听目标词，选出清晰的马来语开音节词（a→/a/）：', lexemeId:'bm_nama', phoneme:'a→/a/', options:['nama','nasi','mana','lama'], answer:0, explain:'nama /na.ma/ 两个音节均发扁平清晰的 /a/，拼读高度规则。' },
    { qid:'bma101_2', type:'audio_pick', prompt:'听目标词，选出你听到的单词：', lexemeId:'bm_makan', phoneme:'a→/a/', options:['malam','makan','mahal','masa'], answer:1, explain:'makan /ma.kan/ 由开音节 ma + 闭音节 kan 组成，两个 a 均读 /a/。' },
    { qid:'bma101_3', type:'audio_pick', prompt:'听目标词，辨认 /a/ 音：', lexemeId:'bm_saya', phoneme:'a→/a/', options:['sana','sama','saya','satu'], answer:2, explain:'saya /sa.ja/ 读作清晰的两音节开音节直拼。' },
    { qid:'bma101_4', type:'audio_pick', prompt:'听目标词，选出你听到的单词：', lexemeId:'bm_jalan', phoneme:'a→/a/', options:['jauh','jam','jawab','jalan'], answer:3, explain:'jalan /dʒa.lan/ 两个 a 均保持自然开口的 /a/。' },
    { qid:'bma101_5', type:'audio_pick', prompt:'听目标词，辨认高频日常词：', lexemeId:'bm_panas', phoneme:'a→/a/', options:['panas','pasar','papan','pagi'], answer:0, explain:'panas /pa.nas/ 音形完全一致，见词即可直拼。' },
    { qid:'bma101_6', type:'rule_choice', prompt:'关于马来语元音 a 的发音特点，哪项最准确？', lexemeId:'bm_nama', phoneme:'a→/a/', options:['发音扁平清晰如 /a/，不像英语那样在闭音节里变成 /æ/ 或 /eɪ/','在双音节词里必须读成双元音 /eɪ/','位于词尾时一律不发音','在所有单词里都必须重重卷舌'], answer:0, explain:'马来语标准元音 a 稳定发 /a/（口语部分方言词尾略弱化，但标准读法保持清晰 /a/）。' },
    { qid:'bma101_7', type:'dictation', prompt:'按音节直拼听写（音标提示：/na.ma/）：', lexemeId:'bm_nama', phoneme:'a→/a/', answerText:'nama', explain:'nama /na.ma/：n-a + m-a。' },
    { qid:'bma101_8', type:'dictation', prompt:'按音节直拼听写（音标提示：/ma.kan/）：', lexemeId:'bm_makan', phoneme:'a→/a/', answerText:'makan', explain:'makan /ma.kan/：m-a + k-a-n。' }
  ],

  // BM-A1-02: 弱元音 e-pepet (/ə/) (qCount: 8)
  'BM-A1-02': [
    { qid:'bma102_1', type:'audio_pick', prompt:'听目标词，辨认轻短中央弱音 e-pepet (/ə/)：', lexemeId:'bm_besar', phoneme:'e-pepet /ə/', options:['besar','benar','berat','belum'], answer:0, explain:'besar /bə.sar/ 首音节 e 读极轻极短的央元音 /ə/，重音自然落到后音节 SAR。' },
    { qid:'bma102_2', type:'audio_pick', prompt:'听目标词，辨认 e-pepet (/ə/)：', lexemeId:'bm_terima', phoneme:'e-pepet /ə/', options:['tetapi','terima','terus','telur'], answer:1, explain:'terima /tə.ri.ma/ 首音节 te- 轻读 /tə/，迅速滑向 RI·ma。' },
    { qid:'bma102_3', type:'audio_pick', prompt:'听目标词，辨认 e-pepet (/ə/)：', lexemeId:'bm_sedap', phoneme:'e-pepet /ə/', options:['sejuk','sebab','sedap','sedang'], answer:2, explain:'sedap /sə.dap/ 首音节 se- 轻短发 /sə/。' },
    { qid:'bma102_4', type:'audio_pick', prompt:'听目标词，辨认 e-pepet (/ə/)：', lexemeId:'bm_dekat', phoneme:'e-pepet /ə/', options:['depan','dengan','dengar','dekat'], answer:3, explain:'dekat /də.kat/ 首音节 de- 读中央弱音 /də/。' },
    { qid:'bma102_5', type:'audio_pick', prompt:'听目标词，辨认 e-pepet (/ə/)：', lexemeId:'bm_cepat', phoneme:'e-pepet /ə/', options:['cepat','cawan','cuaca','cari'], answer:0, explain:'cepat /tʃə.pat/ 兼含 c(/tʃ/) 与轻短的 e-pepet /ə/。' },
    { qid:'bma102_6', type:'rule_choice', prompt:'发马来语弱元音 e-pepet（/ə/）时，口型和节奏应注意什么？', lexemeId:'bm_besar', phoneme:'e-pepet /ə/', options:['口腔自然放松、短促轻读如英语弱音 /ə/，切忌拉长或读重','嘴角用力向两侧拉开并拉长音值','双唇收圆向前突出','舌尖卷起抵住硬腭'], answer:0, explain:'e-pepet 是马来语中出现频率最高的 e，如 besar、terima、sedap、belum、sekarang 均读轻短 /ə/。' },
    { qid:'bma102_7', type:'dictation', prompt:'听音拼写该单词（音标提示：/bə.sar/）：', lexemeId:'bm_besar', phoneme:'e-pepet /ə/', answerText:'besar', explain:'besar /bə.sar/：首音节 e 读 e-pepet /ə/。' },
    { qid:'bma102_8', type:'dictation', prompt:'听音拼写该单词（音标提示：/sə.dap/）：', lexemeId:'bm_sedap', phoneme:'e-pepet /ə/', answerText:'sedap', explain:'sedap /sə.dap/：se(/sə/) + dap(/dap/)。' }
  ],

  // BM-A1-03: 清晰元音 e-taling (/e/) (qCount: 8)
  'BM-A1-03': [
    { qid:'bma103_1', type:'audio_pick', prompt:'听目标词，辨认清晰开口的 e-taling (/e/)：', lexemeId:'bm_meja', phoneme:'e-taling /e/', options:['meja','masa','mata','muda'], answer:0, explain:'meja /me.dʒa/ 首音节 e 清晰响亮，读作 e-taling /e/。' },
    { qid:'bma103_2', type:'audio_pick', prompt:'听目标词，辨认 e-taling (/e/)：', lexemeId:'bm_teh', phoneme:'e-taling /e/', options:['tahu','teh','tiga','tengah'], answer:1, explain:'teh /teh/ 中的 e 清晰发 /e/，Mamak 点餐最高频词。' },
    { qid:'bma103_3', type:'audio_pick', prompt:'听目标词，辨认 e-taling (/e/)：', lexemeId:'bm_sewa', phoneme:'e-taling /e/', options:['saya','sila','sewa','siapa'], answer:2, explain:'sewa /se.wa/ 首音节发清晰的 e-taling /e/，不弱化成 /ə/。' },
    { qid:'bma103_4', type:'audio_pick', prompt:'听目标词，辨认 e-taling (/e/)：', lexemeId:'bm_esok', phoneme:'e-taling /e/', options:['ekor','empat','encik','esok'], answer:3, explain:'esok /e.soʔ/ 词首 e 清晰响亮发 /e/，词尾 k 为喉塞音 /ʔ/。' },
    { qid:'bma103_5', type:'audio_pick', prompt:'听目标词，辨认词尾音节中的 e-taling (/e/)：', lexemeId:'bm_boleh', phoneme:'e-taling /e/', options:['boleh','belum','balik','bulan'], answer:0, explain:'boleh /bo.leh/ 第二音节 -leh 发清晰的 e-taling /e/。' },
    { qid:'bma103_6', type:'rule_choice', prompt:'关于马来语清晰元音 e-taling（/e/）的发音要领，哪项正确？', lexemeId:'bm_meja', phoneme:'e-taling /e/', options:['嘴角微向两侧展开、发音清晰干脆如 /e/，不像 e-pepet 那样含糊轻短','口腔完全放松含糊带过','发成英语里的长音 /iː/','必须发成双元音 /aɪ/'], answer:0, explain:'e-taling 发音清晰稳定，常见于 meja、teh、sewa、esok、boleh、goreng 等词。' },
    { qid:'bma103_7', type:'dictation', prompt:'听音拼写该单词（音标提示：/me.dʒa/）：', lexemeId:'bm_meja', phoneme:'e-taling /e/', answerText:'meja', explain:'meja /me.dʒa/：me(/me/) + ja(/dʒa/)。' },
    { qid:'bma103_8', type:'dictation', prompt:'听音拼写该单词（音标提示：/se.wa/）：', lexemeId:'bm_sewa', phoneme:'e-taling /e/', answerText:'sewa', explain:'sewa /se.wa/：se(/se/) + wa(/wa/)。' }
  ],

  // BM-A1-04: 易混对比：e-pepet vs e-taling (qCount: 10；perang 仅出 2 题，其余用日常词)
  'BM-A1-04': [
    { qid:'bma104_1', type:'audio_pick', prompt:'听音辨别两种 e：选出你听到的单词（注意 e-pepet /ə/）：', lexemeId:'bm_kedai', phoneme:'/ə/ vs /e/', options:['kedai','kereta','kempen','kecil'], answer:0, explain:'kedai /kə.dai/ 首音节 e 读轻短 e-pepet /ə/，词尾 ai 为双元音 /ai/。' },
    { qid:'bma104_2', type:'audio_pick', prompt:'听音辨别两种 e：选出你听到的单词（注意 e-taling /e/）：', lexemeId:'bm_tengok', phoneme:'/ə/ vs /e/', options:['tengah','tengok','telur','terus'], answer:1, explain:'tengok /te.ŋoʔ/ 首音节读清晰的 e-taling /e/；tengah /tə.ŋah/ 首音节读 e-pepet /ə/。' },
    { qid:'bma104_3', type:'audio_pick', prompt:'听音辨别：这个词同时包含 e-pepet /ə/ 与 e-taling /e/，选出你听到的词：', lexemeId:'bm_kereta', phoneme:'/ə/ + /e/', options:['kedai','kecil','kereta','kerusi'], answer:2, explain:'kereta /kə.re.ta/ 是绝佳双 e 锚点：第一音节 ke- 读 /ə/，第二音节 -re- 读 /e/。' },
    { qid:'bma104_4', type:'audio_pick', prompt:'听音辨别：同样同时包含 /ə/ 与 /e/ 的代词是？', lexemeId:'bm_mereka', phoneme:'/ə/ + /e/', options:['meja','masa','murah','mereka'], answer:3, explain:'mereka /mə.re.ka/ 首音节 me- 读 /ə/，第二音节 -re- 读清晰 /e/。' },
    { qid:'bma104_5', type:'audio_pick', prompt:'听音辨别 e-taling /e/：选出你听到的单词：', lexemeId:'bm_goreng', phoneme:'/ə/ vs /e/', options:['goreng','gerai','gula','gudang'], answer:0, explain:'goreng /ɡo.reŋ/ 第二音节 -reng 读清晰 e-taling /e/。' },
    { qid:'bma104_6', type:'audio_pick', prompt:'听音辨别 e-taling /e/：选出你听到的单词：', lexemeId:'bm_semak', phoneme:'/ə/ vs /e/', options:['sedap','semak','sebab','sejuk'], answer:1, explain:'表示“核对/检查”的 semak /se.maʔ/ 首音节读清晰 e-taling /e/。' },
    { qid:'bma104_7', type:'mapping_match', prompt:'下面哪一组词全部只含 e-pepet（/ə/），不含 e-taling（/e/）？', lexemeId:'bm_belum', phoneme:'/ə/ vs /e/', options:['besar, terima, sedap, belum, dekat','meja, teh, sewa, esok, boleh','kereta, mereka, kelewatan','resit, stesen, telefon, kempen'], answer:0, explain:'besar、terima、sedap、belum、dekat 全部发轻短 e-pepet /ə/。' },
    { qid:'bma104_8', type:'mapping_match', prompt:'下面哪一组词的 e 全部发清晰 e-taling（/e/）？', lexemeId:'bm_resit', phoneme:'/ə/ vs /e/', options:['besar, kedai, cepat, petang','meja, teh, sewa, resit, stesen','belum, sebab, depan, tengah','telur, terus, bersih, kecil'], answer:1, explain:'meja、teh、sewa、resit、stesen 均发清晰 e-taling /e/。' },
    { qid:'bma104_9', type:'rule_choice', prompt:'同形异音词 perang 读 e-pepet /pə.raŋ/ 与 e-taling /pe.raŋ/ 时，哪项对应正确？', lexemeId:'bm_perang_war', phoneme:'perang /ə/ vs /e/', options:['/pə.raŋ/（e-pepet）指“战争”，/pe.raŋ/（e-taling）指“棕色的”','/pə.raŋ/ 指“棕色的”，/pe.raŋ/ 指“战争”','两种读音意思完全一样','两个音节的 e 都不发音'], answer:0, explain:'perang 是马来语最经典的两种 e 辨义例词，了解即可，平时重点靠日常高频词积累语感。' },
    { qid:'bma104_10', type:'audio_pick', prompt:'听目标词，辨认读 e-taling /pe.raŋ/ 的词义对应项：', lexemeId:'bm_perang_brown', phoneme:'perang /e/', options:['pe·RANG /pə.raŋ/（e-pepet）','PE·rang /pe.raŋ/（e-taling）','pa·RANG /pa.raŋ/','po·RANG /po.raŋ/'], answer:1, explain:'PE·rang /pe.raŋ/ 读清晰 e-taling /e/，表示“棕色的”。' }
  ],

  // BM-A1-05: 元音 i 与 u（含闭音节变体） (qCount: 8)
  'BM-A1-05': [
    { qid:'bma105_1', type:'audio_pick', prompt:'听目标词，辨认清晰元音 i (/i/)：', lexemeId:'bm_beli', phoneme:'i→/i/', options:['beli','bila','bilik','biji'], answer:0, explain:'beli /bə.li/ 词尾开音节 i 发紧而清晰的 /i/。' },
    { qid:'bma105_2', type:'audio_pick', prompt:'听目标词，辨认元音 i 与 u 的配合：', lexemeId:'bm_minum', phoneme:'i / u', options:['makan','minum','minit','minggu'], answer:1, explain:'minum /mi.num/ 首音节开音节 mi 清晰发 /i/，词尾闭音节 -num 的 u 略微松弛。' },
    { qid:'bma105_3', type:'audio_pick', prompt:'听目标词，辨认元音 i (/i/)：', lexemeId:'bm_bilik', phoneme:'i→/i/', options:['balik','biji','bilik','bila'], answer:2, explain:'bilik /bi.liʔ/ 词尾闭音节 -lik 中 i 略松弛，尾 k 发喉塞音 /ʔ/。' },
    { qid:'bma105_4', type:'audio_pick', prompt:'听目标词，辨认清晰圆唇元音 u (/u/)：', lexemeId:'bm_susu', phoneme:'u→/u/', options:['suam','susah','sudah','susu'], answer:3, explain:'susu /su.su/ 两个开音节 u 均发清晰的圆唇 /u/。' },
    { qid:'bma105_5', type:'audio_pick', prompt:'听目标词，辨认 u 与 i 的组合：', lexemeId:'bm_kunci', phoneme:'u / i', options:['kunci','kecil','kurang','kopi'], answer:0, explain:'kunci /kun.tʃi/ 首音节 u 圆唇饱满，尾音节 ci 发 /tʃi/。' },
    { qid:'bma105_6', type:'rule_choice', prompt:'马来语元音 i 和 u 在开音节与词尾闭音节里有什么自然变化？', lexemeId:'bm_minum', phoneme:'i / u 变体', options:['开音节（如 beli, susu）读紧清晰的 /i, u/；词尾闭音节（如 minum, bilik）听感会轻微松弛偏近 /ɪ, ʊ/','词尾闭音节的 i 和 u 全部不发音','马来语中 i 永远读成 /aɪ/','马来语中 u 永远读成 /ʌ/'], answer:0, explain:'了解这一自然松弛现象后，听本地人说 bilik、minum、masuk 就不会觉得奇怪。' },
    { qid:'bma105_7', type:'dictation', prompt:'听音拼写该单词（音标提示：/bə.li/）：', lexemeId:'bm_beli', phoneme:'i→/i/', answerText:'beli', explain:'beli /bə.li/：e-pepet /ə/ + 清晰开音节 /i/。' },
    { qid:'bma105_8', type:'dictation', prompt:'听音拼写该单词（音标提示：/mi.num/）：', lexemeId:'bm_minum', phoneme:'i / u', answerText:'minum', explain:'minum /mi.num/：mi + num。' }
  ],

  // BM-A1-06: 元音 o 与多音节元音衔接 (qCount: 8)
  'BM-A1-06': [
    { qid:'bma106_1', type:'audio_pick', prompt:'听目标词，辨认清晰圆唇元音 o (/o/)：', lexemeId:'bm_tolong', phoneme:'o→/o/', options:['tolong','tunggu','turun','tutup'], answer:0, explain:'tolong /to.loŋ/ 两个 o 均发清晰稳定的圆唇 /o/，不像英语滑成 /oʊ/。' },
    { qid:'bma106_2', type:'audio_pick', prompt:'听目标词，辨认元音 o (/o/)：', lexemeId:'bm_kopi', phoneme:'o→/o/', options:['kotor','kopi','kosong','kunci'], answer:1, explain:'kopi /ko.pi/ 首音节发纯正单元音 /o/。' },
    { qid:'bma106_3', type:'audio_pick', prompt:'听目标词，辨认元音 o (/o/)：', lexemeId:'bm_kosong', phoneme:'o→/o/', options:['kotor','kotak','kosong','kopi'], answer:2, explain:'kosong /ko.soŋ/ 两个音节均发饱满圆唇 /o/。' },
    { qid:'bma106_4', type:'audio_pick', prompt:'听目标词，体会相连双元音分读（ba·ik）：', lexemeId:'bm_baik', phoneme:'元音分读', options:['balik','banyak','baru','baik'], answer:3, explain:'baik /ba.iʔ/ 中 a 和 i 分属两个清晰音节 ba·ik，不要混成单音节 /baɪk/。' },
    { qid:'bma106_5', type:'audio_pick', prompt:'听目标词，体会相连元音分读（su·am）：', lexemeId:'bm_suam', phoneme:'元音分读', options:['suam','susu','sudah','susah'], answer:0, explain:'suam /su.am/ 由 su 与 am 两个平滑衔接的音节组成。' },
    { qid:'bma106_6', type:'rule_choice', prompt:'读马来语中的 baik、air、dua、suam 这类相邻元音词时，最该注意什么？', lexemeId:'bm_air', phoneme:'元音分读', options:['两个元音各自清晰分读成两个音节（ba·ik, a·ir, du·a, su·am），平滑衔接不吞音','把两个元音强行合并成一个英语长音','只读第一个元音，省掉第二个元音','在两个元音中间强行加一个 /r/'], answer:0, explain:'马来语除词尾 ai/au/oi 双元音外，大多数相邻元音（如 ba·ik、a·ir、bu·ah）都清晰分读两音节。' },
    { qid:'bma106_7', type:'dictation', prompt:'听音拼写该单词（音标提示：/to.loŋ/）：', lexemeId:'bm_tolong', phoneme:'o→/o/', answerText:'tolong', explain:'tolong /to.loŋ/：to + long。' },
    { qid:'bma106_8', type:'dictation', prompt:'听音拼写该单词（音标提示：/ba.iʔ/）：', lexemeId:'bm_baik', phoneme:'元音分读', answerText:'baik', explain:'baik /ba.iʔ/：ba·ik 两音节分读，尾 k 为喉塞音 /ʔ/。' }
  ],

  // BM-A1-07: 双元音 ai / au / oi (qCount: 8)
  'BM-A1-07': [
    { qid:'bma107_1', type:'audio_pick', prompt:'听目标词，辨认词尾双元音 ai (/ai/)：', lexemeId:'bm_kedai', phoneme:'ai→/ai/', options:['kedai','kecil','kereta','keluar'], answer:0, explain:'kedai /kə.dai/ 词尾 ai 顺滑合为一个双元音 /ai/。' },
    { qid:'bma107_2', type:'audio_pick', prompt:'听目标词，辨认词尾双元音 ai (/ai/)：', lexemeId:'bm_sampai', phoneme:'ai→/ai/', options:['sana','sampai','satu','sayur'], answer:1, explain:'sampai /sam.pai/ 词尾 -pai 一气呵成滑出 /ai/。' },
    { qid:'bma107_3', type:'audio_pick', prompt:'听目标词，辨认词尾双元音 au (/au/)：', lexemeId:'bm_kalau', phoneme:'au→/au/', options:['kami','kanan','kalau','kasih'], answer:2, explain:'kalau /ka.lau/ 词尾 -lau 发清晰滑动的双元音 /au/。' },
    { qid:'bma107_4', type:'audio_pick', prompt:'听目标词，辨认词尾双元音 au (/au/)：', lexemeId:'bm_atau', phoneme:'au→/au/', options:['atas','awak','anda','atau'], answer:3, explain:'atau /a.tau/ 词尾 -tau 发双元音 /au/。' },
    { qid:'bma107_5', type:'audio_pick', prompt:'听目标词，辨认含双元音 oi 的借词：', lexemeId:'bm_invois', phoneme:'oi→/oi/', options:['invois','ais','akaun','esok'], answer:0, explain:'invois /in.vois/ 中 oi 发清晰滑动的双元音 /oi/。' },
    { qid:'bma107_6', type:'mapping_match', prompt:'下面哪一组全部包含马来语词尾双元音 ai / au？', lexemeId:'bm_gerai', phoneme:'ai / au / oi', options:['kedai, gerai, sampai, kalau, atau','baik, air, buah, dua, suam','makan, nama, jalan, panas','meja, teh, sewa, boleh'], answer:0, explain:'kedai、gerai、sampai（ai）与 kalau、atau（au）均为标准词尾双元音。' },
    { qid:'bma107_7', type:'dictation', prompt:'听音拼写该单词（音标提示：/kə.dai/）：', lexemeId:'bm_kedai', phoneme:'ai→/ai/', answerText:'kedai', explain:'kedai /kə.dai/：首音节 e-pepet /ə/，尾音节双元音 /ai/。' },
    { qid:'bma107_8', type:'dictation', prompt:'听音拼写该单词（音标提示：/ka.lau/）：', lexemeId:'bm_kalau', phoneme:'au→/au/', answerText:'kalau', explain:'kalau /ka.lau/：ka + lau(/au/)。' }
  ],

  // BM-A1-08: 单元复习：马来语元音全测 (qCount: 12)
  'BM-A1-08': [
    { qid:'bma108_1', type:'audio_pick', prompt:'综合听辨（a→/a/）：选出你听到的单词：', lexemeId:'bm_makan', phoneme:'a→/a/', options:['makan','malam','mahal','mana'], answer:0, explain:'makan /ma.kan/ 两个 a 均读扁平清晰的 /a/。' },
    { qid:'bma108_2', type:'audio_pick', prompt:'综合听辨（e-pepet /ə/）：选出你听到的单词：', lexemeId:'bm_besar', phoneme:'e-pepet /ə/', options:['boleh','besar','balik','baru'], answer:1, explain:'besar /bə.sar/ 首音节发轻短央元音 /ə/。' },
    { qid:'bma108_3', type:'audio_pick', prompt:'综合听辨（e-taling /e/）：选出你听到的单词：', lexemeId:'bm_meja', phoneme:'e-taling /e/', options:['masa','muda','meja','malam'], answer:2, explain:'meja /me.dʒa/ 首音节发清晰开口的 /e/。' },
    { qid:'bma108_4', type:'audio_pick', prompt:'综合听辨（/ə/ + /e/ 同词）：选出你听到的单词：', lexemeId:'bm_kereta', phoneme:'/ə/ + /e/', options:['kedai','kecil','kerusi','kereta'], answer:3, explain:'kereta /kə.re.ta/ 依次包含 e-pepet /ə/ 与 e-taling /e/。' },
    { qid:'bma108_5', type:'audio_pick', prompt:'综合听辨（元音 i / u）：选出你听到的单词：', lexemeId:'bm_minum', phoneme:'i / u', options:['minum','minit','minggu','murah'], answer:0, explain:'minum /mi.num/ 为开音节 /i/ 接闭音节 /u/。' },
    { qid:'bma108_6', type:'audio_pick', prompt:'综合听辨（元音 o）：选出你听到的单词：', lexemeId:'bm_kopi', phoneme:'o→/o/', options:['kotor','kopi','kosong','kunci'], answer:1, explain:'kopi /ko.pi/ 首音节发纯圆唇单元音 /o/。' },
    { qid:'bma108_7', type:'audio_pick', prompt:'综合听辨（元音分读）：选出你听到的单词：', lexemeId:'bm_air', phoneme:'元音分读', options:['ais','ada','air','apa'], answer:2, explain:'air /a.ir/ 分读两音节 a·ir，区别于单音节借词 ais /ais/。' },
    { qid:'bma108_8', type:'audio_pick', prompt:'综合听辨（双元音 ai）：选出你听到的单词：', lexemeId:'bm_kedai', phoneme:'ai→/ai/', options:['kalau','kecil','kiri','kedai'], answer:3, explain:'kedai /kə.dai/ 兼含 e-pepet /ə/ 与词尾双元音 /ai/。' },
    { qid:'bma108_9', type:'mapping_match', prompt:'下列“马来语元音 → 发音 → 例词”全部对应正确的一项是？', lexemeId:'bm_teh', phoneme:'6元音+3双元音', options:['a→/a/(nama) · e-pepet→/ə/(besar) · e-taling→/e/(teh) · o→/o/(tolong) · ai→/ai/(kedai)','e-pepet→/e/(besar) · e-taling→/ə/(meja) · o→/oʊ/(kopi)','a→/æ/(makan) · i→/aɪ/(beli) · u→/ʌ/(susu)','ai→分读两音节(kedai) · a+i→单双元音(baik)'], answer:0, explain:'6 大元音（含两种 e）与 3 大双元音（ai/au/oi）全部对应准确。' },
    { qid:'bma108_10', type:'dictation', prompt:'单元综合听写（音标提示：/tə.ri.ma/）：', lexemeId:'bm_terima', phoneme:'e-pepet /ə/', answerText:'terima', explain:'terima /tə.ri.ma/：te(/tə/) + ri + ma。' },
    { qid:'bma108_11', type:'dictation', prompt:'单元综合听写（音标提示：/bo.leh/）：', lexemeId:'bm_boleh', phoneme:'e-taling /e/', answerText:'boleh', explain:'boleh /bo.leh/：bo + leh(/e/)。' },
    { qid:'bma108_12', type:'dictation', prompt:'单元综合听写（音标提示：/a.tau/）：', lexemeId:'bm_atau', phoneme:'au→/au/', answerText:'atau', explain:'atau /a.tau/：a + tau(/au/)。' }
  ]
};