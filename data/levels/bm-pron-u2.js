// ============================================================
// LEVELS: BM-A2 特殊辅音、喉塞 k、自然重音与发音阶段总毕业考（8 关，共 74 题）
// 规范：c=/tʃ/，g=/ɡ/，词尾 k=/ʔ/，ng=/ŋ/，ny=/ɲ/，sy=/ʃ/，kh=/x/；
//       BM-A2-07 重音关以听辨和跟读为主；答题中不显示中文释义；
//       所有 lexemeId 均已存在于马来语词库
// ============================================================

export const LEVEL_QUESTIONS = {
  // BM-A2-01: 特殊辅音 c (qCount: 8)
  'BM-A2-01': [
    { qid:'bma201_1', type:'audio_pick', prompt:'听目标词，辨认马来语字母 c 固定发 /tʃ/：', lexemeId:'bm_cari', phoneme:'c→/tʃ/', options:['cari','dari','hari','mari'], answer:0, explain:'cari /tʃa.ri/ 词首 c 读作清破擦音 /tʃ/，绝不读英语的 /k/ 或 /s/。' },
    { qid:'bma201_2', type:'audio_pick', prompt:'听目标词，辨认 c→/tʃ/：', lexemeId:'bm_cakap', phoneme:'c→/tʃ/', options:['kapal','cakap','cepat','cuaca'], answer:1, explain:'cakap /tʃa.kap/ 词首 c 发 /tʃ/，词中 k 发 /k/，对比鲜明。' },
    { qid:'bma201_3', type:'audio_pick', prompt:'听目标词，辨认词中 c→/tʃ/：', lexemeId:'bm_kecil', phoneme:'c→/tʃ/', options:['kedai','kerusi','kecil','keluar'], answer:2, explain:'kecil /kə.tʃil/ 中字母 c 依然稳读 /tʃ/。' },
    { qid:'bma201_4', type:'audio_pick', prompt:'听目标词，辨认词中 c→/tʃ/：', lexemeId:'bm_kunci', phoneme:'c→/tʃ/', options:['kuning','kurang','kotor','kunci'], answer:3, explain:'kunci /kun.tʃi/ 中间 ci 发 /tʃi/。' },
    { qid:'bma201_5', type:'audio_pick', prompt:'听目标词，辨认含两个 c (/tʃ/) 的词：', lexemeId:'bm_cuaca', phoneme:'c→/tʃ/', options:['cuaca','cepat','cikgu','cawan'], answer:0, explain:'cuaca /tʃu.a.tʃa/ 两个 c 均发清破擦音 /tʃ/。' },
    { qid:'bma201_6', type:'rule_choice', prompt:'在马来语中看到字母 c（如 cari, kecil, cuaca, cikgu），应该怎么读？', lexemeId:'bm_cari', phoneme:'c→/tʃ/', options:['无论后面接什么元音，一律发 /tʃ/（接近汉语“吃/七”的声母，略不送气）','像英语一样在 a/o/u 前读 /k/，在 e/i 前读 /s/','一律读作 /s/','一律读作 /k/'], answer:0, explain:'这是马来语最省心的规则之一：c 永远读 /tʃ/，零例外。' },
    { qid:'bma201_7', type:'dictation', prompt:'听音拼写该单词（音标提示：/tʃa.ri/）：', lexemeId:'bm_cari', phoneme:'c→/tʃ/', answerText:'cari', explain:'cari /tʃa.ri/：听到 /tʃ/ 就拼字母 c。' },
    { qid:'bma201_8', type:'dictation', prompt:'听音拼写该单词（音标提示：/tʃə.pat/）：', lexemeId:'bm_cepat', phoneme:'c→/tʃ/', answerText:'cepat', explain:'cepat /tʃə.pat/：c(/tʃ/) + e(/ə/) + pat。' }
  ],

  // BM-A2-02: 硬音 g 与词尾喉塞 k (qCount: 8)
  'BM-A2-02': [
    { qid:'bma202_1', type:'audio_pick', prompt:'听目标词，辨认词尾不送气喉塞音 k (/ʔ/)：', lexemeId:'bm_banyak', phoneme:'尾k→/ʔ/', options:['banyak','balik','bilik','baik'], answer:0, explain:'banyak /ba.ɲaʔ/ 词尾 k 收住气流发短促喉塞音 /ʔ/，不像英语那样送气爆破。' },
    { qid:'bma202_2', type:'audio_pick', prompt:'听目标词，辨认词首硬音 g (/ɡ/)：', lexemeId:'bm_gula', phoneme:'g→/ɡ/', options:['kunci','gula','guna','gudang'], answer:1, explain:'gula /ɡu.la/ 词首 g 永远发硬音 /ɡ/，不软化。' },
    { qid:'bma202_3', type:'audio_pick', prompt:'听目标词，辨认 e 前仍读硬音 g (/ɡ/)：', lexemeId:'bm_gerai', phoneme:'g→/ɡ/', options:['goreng','gudang','gerai','guna'], answer:2, explain:'gerai /ɡə.rai/ 中 g 在 e 前依然读硬音 /ɡ/（区别于英语软 g）。' },
    { qid:'bma202_4', type:'audio_pick', prompt:'听目标词，辨认词尾喉塞 k (/ʔ/)：', lexemeId:'bm_tidak', phoneme:'尾k→/ʔ/', options:['tiga','tengah','tunggu','tidak'], answer:3, explain:'tidak /ti.daʔ/ 词尾 k 发干脆的喉塞停顿 /ʔ/。' },
    { qid:'bma202_5', type:'audio_pick', prompt:'听目标词，辨认词尾喉塞 k (/ʔ/)：', lexemeId:'bm_masuk', phoneme:'尾k→/ʔ/', options:['masuk','masa','mahal','makan'], answer:0, explain:'masuk /ma.suʔ/ 词尾 k 轻轻收住喉门，不吐气。' },
    { qid:'bma202_6', type:'rule_choice', prompt:'马来语词尾的字母 k（如 banyak, tidak, balik, duduk）应如何发音？', lexemeId:'bm_banyak', phoneme:'尾k→/ʔ/', options:['在喉部轻轻截断气流形成喉塞音 /ʔ/，不向外送气爆破','像英语词首 k 一样用力送气读出 /kʰ/','直接读成鼻音 /ŋ/','拖出一个长长的 /kə/ 音节'], answer:0, explain:'把词尾 k 收成轻短喉塞 /ʔ/（类似广东话入声收尾），马来语腔调立刻地道。' },
    { qid:'bma202_7', type:'dictation', prompt:'听音拼写该单词，注意词尾喉塞 k（音标提示：/ti.daʔ/）：', lexemeId:'bm_tidak', phoneme:'尾k→/ʔ/', answerText:'tidak', explain:'tidak /ti.daʔ/：ti + dak(/ʔ/)。' },
    { qid:'bma202_8', type:'dictation', prompt:'听音拼写该单词，注意词尾喉塞 k（音标提示：/ba.liʔ/）：', lexemeId:'bm_balik', phoneme:'尾k→/ʔ/', answerText:'balik', explain:'balik /ba.liʔ/：ba + lik(/ʔ/)。' }
  ],

  // BM-A2-03: 轻弹舌音 r 与 l/r 辨音 (qCount: 8)
  'BM-A2-03': [
    { qid:'bma203_1', type:'audio_pick', prompt:'听目标词，体会马来语词首轻弹舌 r (/r/)：', lexemeId:'bm_rumah', phoneme:'r→/r/', options:['rumah','roti','resit','ramai'], answer:0, explain:'rumah /ru.mah/ 词首 r 舌尖轻弹上齿龈，不像美式英语那样向后卷舌儿化。' },
    { qid:'bma203_2', type:'audio_pick', prompt:'听目标词，辨认词中轻弹 r：', lexemeId:'bm_terima', phoneme:'r→/r/', options:['telur','terima','terus','tengah'], answer:1, explain:'terima /tə.ri.ma/ 词中 r 轻快弹舌过渡到 /i/。' },
    { qid:'bma203_3', type:'audio_pick', prompt:'听目标词，辨认词尾清晰 r（不儿化）：', lexemeId:'bm_besar', phoneme:'r→/r/', options:['belum','boleh','besar','bersih'], answer:2, explain:'besar /bə.sar/ 词尾 r 轻弹或轻收，切忌读成美式儿化音 /ɚ/。' },
    { qid:'bma203_4', type:'audio_pick', prompt:'听音区分词首 l 与 r：选出你听到的单词：', lexemeId:'bm_lama', phoneme:'l vs r', options:['ramai','rumah','rasa','lama'], answer:3, explain:'lama /la.ma/ 为清晰边音 /l/，舌尖贴上齿龈不弹颤。' },
    { qid:'bma203_5', type:'audio_pick', prompt:'听目标词，辨认同词中 l 与 r 的衔接：', lexemeId:'bm_luar', phoneme:'l vs r', options:['luar','lama','lobi','lima'], answer:0, explain:'luar /lu.ar/ 词首清晰边音 /l/，词尾轻弹 /r/。' },
    { qid:'bma203_6', type:'rule_choice', prompt:'马来语的 r 与美式英语的 r 最明显的区别是什么？', lexemeId:'bm_besar', phoneme:'r→/r/', options:['马来语 r 是舌尖轻弹上齿龈的清脆弹舌音（不儿化），美音 r 是舌尖悬空向后卷舌','两者发法完全一样，都要用力儿化','马来语的 r 全部不发音','马来语的 r 读作 /l/'], answer:0, explain:'大马日常口语中词尾 r 甚至会更柔和，但绝不带美式英语的卷舌儿化色彩。' },
    { qid:'bma203_7', type:'dictation', prompt:'听音拼写该单词（音标提示：/ro.ti/）：', lexemeId:'bm_roti', phoneme:'r→/r/', answerText:'roti', explain:'roti /ro.ti/：轻弹 r + o + ti。' },
    { qid:'bma203_8', type:'dictation', prompt:'听音拼写该单词（音标提示：/ba.ru/）：', lexemeId:'bm_baru', phoneme:'r→/r/', answerText:'baru', explain:'baru /ba.ru/：ba + ru。' }
  ],

  // BM-A2-04: 鼻音组合 ng 与 ny (qCount: 9)
  'BM-A2-04': [
    { qid:'bma204_1', type:'audio_pick', prompt:'听目标词，辨认腭化鼻音 ny (/ɲ/)：', lexemeId:'bm_banyak', phoneme:'ny→/ɲ/', options:['banyak','bawah','bukan','bila'], answer:0, explain:'banyak /ba.ɲaʔ/ 中 ny 读作单一腭化鼻音 /ɲ/（舌面贴硬腭），一气呵成读成 nya。' },
    { qid:'bma204_2', type:'audio_pick', prompt:'听目标词，辨认 ny (/ɲ/)：', lexemeId:'bm_tanya', phoneme:'ny→/ɲ/', options:['tangan','tanya','tarik','tahu'], answer:1, explain:'tanya /ta.ɲa/ 第二音节 nya 发柔和的腭化鼻音 /ɲa/。' },
    { qid:'bma204_3', type:'audio_pick', prompt:'听目标词，辨认词中 ny (/ɲ/)：', lexemeId:'bm_menyewa', phoneme:'ny→/ɲ/', options:['membuat','membayar','menyewa','menulis'], answer:2, explain:'menyewa /mə.ɲe.wa/ 中 meny- 触发 s 脱落，发出清晰的 /ɲe/。' },
    { qid:'bma204_4', type:'audio_pick', prompt:'听目标词，辨认词中纯后鼻音 ng (/ŋ/)：', lexemeId:'bm_dengan', phoneme:'ng→/ŋ/', options:['depan','dekat','datang','dengan'], answer:3, explain:'dengan /də.ŋan/ 中 ng 只发一个后鼻音 /ŋ/，绝不带出硬 /ɡ/。' },
    { qid:'bma204_5', type:'audio_pick', prompt:'听目标词，辨认词中纯后鼻音 ng (/ŋ/)：', lexemeId:'bm_tengah', phoneme:'ng→/ŋ/', options:['tengah','tengok','tunggu','tangga'], answer:0, explain:'tengah /tə.ŋah/ 首音节 e-pepet /ə/，中间 ng 为单音素后鼻音 /ŋ/。' },
    { qid:'bma204_6', type:'audio_pick', prompt:'听目标词，辨认词尾后鼻音 ng (/ŋ/)：', lexemeId:'bm_orang', phoneme:'ng→/ŋ/', options:['abang','orang','petang','kurang'], answer:1, explain:'orang /o.raŋ/ 词尾 ng 发干净的后鼻音 /ŋ/。' },
    { qid:'bma204_7', type:'rule_choice', prompt:'在马来语中，看到双字母组合 ng 和 ny 应该怎么切分音节？', lexemeId:'bm_dengan', phoneme:'ng / ny', options:['ng(/ŋ/) 和 ny(/ɲ/) 各自代表单个辅音音素，永远不可拆开（如 de·ngan, ba·nyak）','把 n 归前音节、把 g/y 归后音节拆开读','ny 里的 y 不发音，只读 /n/','ng 必须读成 /n-ɡ/ 两个音'], answer:0, explain:'牢记 ng = /ŋ/、ny = /ɲ/ 都是单音素，永远整体归属后一个音节开头（de·ngan, ta·nya）。' },
    { qid:'bma204_8', type:'dictation', prompt:'听音拼写该单词（音标提示：/ba.ɲaʔ/）：', lexemeId:'bm_banyak', phoneme:'ny→/ɲ/', answerText:'banyak', explain:'banyak /ba.ɲaʔ/：ba + nyak（ny=/ɲ/，尾 k=/ʔ/）。' },
    { qid:'bma204_9', type:'dictation', prompt:'听音拼写该单词（音标提示：/ta.ɲa/）：', lexemeId:'bm_tanya', phoneme:'ny→/ɲ/', answerText:'tanya', explain:'tanya /ta.ɲa/：ta + nya。' }
  ],

  // BM-A2-05: 易混对比：ng vs ngg (qCount: 10)
  'BM-A2-05': [
    { qid:'bma205_1', type:'minimal_pair', prompt:'听音区分单鼻音 ng (/ŋ/) 与鼻音+硬 g ngg (/ŋɡ/)（tangan vs tangga）：', lexemeId:'bm_tangan', pairId:'bm_tangga', phoneme:'/ŋ/ vs /ŋɡ/', options:['tangan','tangga'], answer:0, explain:'tangan /ta.ŋan/ 中只有单后鼻音 /ŋ/，丝毫不带硬音 /ɡ/。' },
    { qid:'bma205_2', type:'minimal_pair', prompt:'听音区分单鼻音 ng (/ŋ/) 与鼻音+硬 g ngg (/ŋɡ/)（tangan vs tangga）：', lexemeId:'bm_tangga', pairId:'bm_tangan', phoneme:'/ŋ/ vs /ŋɡ/', options:['tangan','tangga'], answer:1, explain:'tangga /taŋ.ɡa/ 中 ngg 拆成前音节尾 /ŋ/ + 后音节首硬爆破 /ɡ/。' },
    { qid:'bma205_3', type:'audio_pick', prompt:'听目标词，选出含 ngg (/ŋɡ/) 的单词：', lexemeId:'bm_minggu', phoneme:'ngg→/ŋɡ/', options:['minggu','minum','minit','malam'], answer:0, explain:'minggu /miŋ.ɡu/ 清晰听到后鼻音 /ŋ/ 紧接硬音 /ɡ/。' },
    { qid:'bma205_4', type:'audio_pick', prompt:'听目标词，选出含 ngg (/ŋɡ/) 的单词：', lexemeId:'bm_tunggu', phoneme:'ngg→/ŋɡ/', options:['tengah','tunggu','tangan','tolong'], answer:1, explain:'tunggu /tuŋ.ɡu/ 切作 TUNG·gu，含明显硬音 /ɡ/。' },
    { qid:'bma205_5', type:'audio_pick', prompt:'听目标词，选出只含纯 ng (/ŋ/)（不带 /ɡ/）的单词：', lexemeId:'bm_dengar', phoneme:'ng→/ŋ/', options:['tunggu','minggu','dengar','tangga'], answer:2, explain:'dengar /də.ŋar/ 拼作单 ng，绝对不要多读出 /ɡ/。' },
    { qid:'bma205_6', type:'audio_pick', prompt:'听目标词，辨认含 ngg (/ŋɡ/) 的高频词：', lexemeId:'bm_pengguna', phoneme:'ngg→/ŋɡ/', options:['penghantar','penulisan','pembeli','pengguna'], answer:3, explain:'pengguna /pəŋ.ɡu.na/ 由 peng- + guna 拼成，自然发 /ŋɡ/。' },
    { qid:'bma205_7', type:'audio_pick', prompt:'听目标词，辨认含 ngg (/ŋɡ/) 的词：', lexemeId:'bm_pelanggan', phoneme:'ngg→/ŋɡ/', options:['pelanggan','pelajar','pekerja','pemandu'], answer:0, explain:'pelanggan /pə.laŋ.ɡan/ 中 ngg 清晰读出 /ŋɡ/。' },
    { qid:'bma205_8', type:'mapping_match', prompt:'下列全部只含纯 /ŋ/（不带 /ɡ/）的一组词是？', lexemeId:'bm_tangan', phoneme:'/ŋ/ vs /ŋɡ/', options:['tangan, dengan, dengar, tengah, tengok','tangga, minggu, tunggu, pengguna, pelanggan','tangga, tangan, minggu, dengar','tunggu, dengan, pelanggan, tengah'], answer:0, explain:'记住最稳的视觉判断：单 g（ng）只读 /ŋ/，双 g（ngg）才读 /ŋɡ/。' },
    { qid:'bma205_9', type:'dictation', prompt:'听音辨别是 ng 还是 ngg 并拼写（音标提示：/taŋ.ɡa/）：', lexemeId:'bm_tangga', phoneme:'ngg→/ŋɡ/', answerText:'tangga', explain:'tangga /taŋ.ɡa/：听到硬音 /ɡ/ 就要写双 g（ngg）。' },
    { qid:'bma205_10', type:'dictation', prompt:'听音辨别是 ng 还是 ngg 并拼写（音标提示：/ta.ŋan/）：', lexemeId:'bm_tangan', phoneme:'ng→/ŋ/', answerText:'tangan', explain:'tangan /ta.ŋan/：纯后鼻音无 /ɡ/，只写单 g（ng）。' }
  ],

  // BM-A2-06: 外来组合 sy / kh / gh (qCount: 8)
  'BM-A2-06': [
    { qid:'bma206_1', type:'audio_pick', prompt:'听目标词，辨认外来组合 sy (/ʃ/)：', lexemeId:'bm_syarikat', phoneme:'sy→/ʃ/', options:['syarikat','sekarang','semalam','selamat'], answer:0, explain:'syarikat /ʃa.ri.kat/ 中 sy 发清摩擦音 /ʃ/（同英语 sh）。' },
    { qid:'bma206_2', type:'audio_pick', prompt:'听目标词，辨认外来组合 sy (/ʃ/)：', lexemeId:'bm_syarat', phoneme:'sy→/ʃ/', options:['saya','syarat','sana','sama'], answer:1, explain:'syarat /ʃa.rat/ 词首 sy 发 /ʃ/。' },
    { qid:'bma206_3', type:'audio_pick', prompt:'听目标词，辨认词中 sy (/ʃ/)：', lexemeId:'bm_mesyuarat', phoneme:'sy→/ʃ/', options:['makanan','minuman','mesyuarat','maklumat'], answer:2, explain:'mesyuarat /mə.ʃu.a.rat/ 中 sy 发 /ʃ/，职场高频词。' },
    { qid:'bma206_4', type:'audio_pick', prompt:'听目标词，辨认外来组合 kh (/x/)：', lexemeId:'bm_khabar', phoneme:'kh→/x/', options:['kakak','kasih','kawan','khabar'], answer:3, explain:'khabar /xa.bar/ 中 kh 发清软腭摩擦音 /x/（口语常略轻如 /h/ 或 /k/）。' },
    { qid:'bma206_5', type:'audio_pick', prompt:'听目标词，辨认词中 kh (/x/)：', lexemeId:'bm_perkhidmatan', phoneme:'kh→/x/', options:['perkhidmatan','penghantaran','pertukaran','pendaftaran'], answer:0, explain:'perkhidmatan /pər.xid.ma.tan/ 词根 khidmat 含外来组合 kh(/x/)。' },
    { qid:'bma206_6', type:'mapping_match', prompt:'下列外来辅音组合与发音对应完全正确的一项是？', lexemeId:'bm_syarikat', phoneme:'sy / kh / gh', options:['sy→/ʃ/(syarikat, syarat) · kh→/x/(khabar) · gh→/ɣ/（如 ghaib，多见阿拉伯借词）','sy→/s/(syarikat) · kh→/tʃ/(khabar) · gh→不发音','sy→/z/ · kh→/p/ · gh→/f/','三组组合在马来语里全都不发音'], answer:0, explain:'日常最高频的是 sy(/ʃ/) 和 kh(/x/)；gh(/ɣ/) 主要出现在少数阿拉伯语借词中。' },
    { qid:'bma206_7', type:'dictation', prompt:'听音拼写该单词（音标提示：/ʃa.ri.kat/）：', lexemeId:'bm_syarikat', phoneme:'sy→/ʃ/', answerText:'syarikat', explain:'syarikat /ʃa.ri.kat/：听到 /ʃ/ 在马来语里拼 sy。' },
    { qid:'bma206_8', type:'dictation', prompt:'听音拼写该单词（音标提示：/xa.bar/）：', lexemeId:'bm_khabar', phoneme:'kh→/x/', answerText:'khabar', explain:'khabar /xa.bar/：Apa khabar? 中的高频问候词。' }
  ],

  // BM-A2-07: 音节结构与自然重音（以听辨和跟读为主，qCount: 9）
  'BM-A2-07': [
    { qid:'bma207_1', type:'audio_pick', prompt:'【听辨跟读】听自然节奏并跟读一遍，选出你听到的三音节词：', lexemeId:'bm_terima', phoneme:'自然重音', options:['terima','tetapi','tenaga','terbuka'], answer:0, explain:'terima 读作 te·RI·ma /tə.ri.ma/：马来语重音比英语柔和得多，常轻落在倒数第二音节。' },
    { qid:'bma207_2', type:'audio_pick', prompt:'【听辨跟读】听多音节借词节奏并跟读，选出你听到的词：', lexemeId:'bm_universiti', phoneme:'自然重音', options:['teknologi','universiti','aplikasi','promosi'], answer:1, explain:'universiti 读作 u·ni·ver·SI·ti /u.ni.vər.si.ti/，每个音节平稳清晰，倒数第二音节略显突出。' },
    { qid:'bma207_3', type:'audio_pick', prompt:'【听辨跟读】听多音节词平稳节奏并跟读，选出你听到的词：', lexemeId:'bm_teknologi', phoneme:'自然重音', options:['telefon','tempahan','teknologi','tambahan'], answer:2, explain:'teknologi 读作 tek·no·LO·gi /tɛk.no.lo.ɡi/，听感平稳流畅。' },
    { qid:'bma207_4', type:'audio_pick', prompt:'【听辨跟读】听 e-pepet 词的自然重音后移（be·SAR），选出你听到的词：', lexemeId:'bm_besar', phoneme:'e-pepet 后移', options:['baru','boleh','balik','besar'], answer:3, explain:'当倒数第二音节是轻短的 e-pepet（/ə/）时，重音自然滑到末音节：be·SAR /bə.sar/。' },
    { qid:'bma207_5', type:'audio_pick', prompt:'【听辨跟读】听 e-pepet 词的自然节奏并跟读，选出你听到的词：', lexemeId:'bm_selamat', phoneme:'自然重音', options:['selamat','semalam','sebelah','sekarang'], answer:0, explain:'selamat 读作 se·LA·mat /sə.la.mat/，首音节 se- 轻带过。' },
    { qid:'bma207_6', type:'audio_pick', prompt:'【听辨跟读】听长词清晰音节切分并跟读，选出你听到的词：', lexemeId:'bm_cenderamata', phoneme:'多音节节奏', options:['keselamatan','cenderamata','perkhidmatan','penghantaran'], answer:1, explain:'cenderamata 读作 cen·de·ra·MA·ta /tʃən.də.ra.ma.ta/，按音节逐拍读匀非常容易上手。' },
    { qid:'bma207_7', type:'syllable_build', prompt:'按马来语 CV/CVC 音节切分规律，选出 makanan 的自然音节切分：', lexemeId:'bm_makanan', phoneme:'CV/CVC 切分', options:['ma·KA·nan','mak·A·nan','m·aka·nan','maka·NAN'], answer:0, explain:'单辅音归后音节：ma·KA·nan /ma.ka.nan/，倒数第二音节轻重读。' },
    { qid:'bma207_8', type:'dictation', prompt:'【听辨跟读拼写】听清每个音节并拼出该词（音标提示：/ma.ka.nan/）：', lexemeId:'bm_makanan', phoneme:'自然重音', answerText:'makanan', explain:'makanan /ma.ka.nan/：ma + ka + nan，音节清晰平稳。' },
    { qid:'bma207_9', type:'dictation', prompt:'【听辨跟读拼写】听清每个音节并拼出该词（音标提示：/sə.la.mat/）：', lexemeId:'bm_selamat', phoneme:'自然重音', answerText:'selamat', explain:'selamat /sə.la.mat/：se + la + mat。' }
  ],

  // BM-A2-08: 马来语发音阶段总毕业考（覆盖 A1 + A2 全部核心音素，qCount: 12）
  'BM-A2-08': [
    { qid:'bma208_1', type:'audio_pick', prompt:'【元音 a 验收】听目标词，选出你听到的单词：', lexemeId:'bm_makan', phoneme:'a→/a/', options:['makan','malam','mahal','masa'], answer:0, explain:'makan /ma.kan/：扁平清晰 /a/ 与基础直拼。' },
    { qid:'bma208_2', type:'audio_pick', prompt:'【e-pepet vs e-taling 验收】听目标词，选出你听到的单词：', lexemeId:'bm_kereta', phoneme:'/ə/ + /e/', options:['kedai','kereta','kecil','kerusi'], answer:1, explain:'kereta /kə.re.ta/ 同时检验 e-pepet /ə/ 与 e-taling /e/。' },
    { qid:'bma208_3', type:'audio_pick', prompt:'【双元音 ai 验收】听目标词，选出你听到的单词：', lexemeId:'bm_kedai', phoneme:'ai→/ai/', options:['kalau','kecil','kedai','kanan'], answer:2, explain:'kedai /kə.dai/：词尾双元音 /ai/。' },
    { qid:'bma208_4', type:'audio_pick', prompt:'【特殊辅音 c 验收】听目标词，选出你听到的单词：', lexemeId:'bm_cari', phoneme:'c→/tʃ/', options:['hari','dari','baru','cari'], answer:3, explain:'cari /tʃa.ri/：马来语 c 永远发 /tʃ/。' },
    { qid:'bma208_5', type:'audio_pick', prompt:'【ny 与喉塞 k 验收】听目标词，选出你听到的单词：', lexemeId:'bm_banyak', phoneme:'ny + 尾k', options:['banyak','balik','baik','bukan'], answer:0, explain:'banyak /ba.ɲaʔ/：腭化鼻音 /ɲ/ + 词尾喉塞 /ʔ/。' },
    { qid:'bma208_6', type:'minimal_pair', prompt:'【ng vs ngg 验收】听音区分 tangan 与 tangga：', lexemeId:'bm_tangga', pairId:'bm_tangan', phoneme:'/ŋ/ vs /ŋɡ/', options:['tangan','tangga'], answer:1, explain:'tangga /taŋ.ɡa/ 含硬音 /ɡ/；tangan /ta.ŋan/ 只有纯后鼻音 /ŋ/。' },
    { qid:'bma208_7', type:'audio_pick', prompt:'【外来组合 sy 验收】听目标词，选出你听到的单词：', lexemeId:'bm_syarikat', phoneme:'sy→/ʃ/', options:['syarikat','sekarang','semalam','selamat'], answer:0, explain:'syarikat /ʃa.ri.kat/：sy 发清摩擦音 /ʃ/。' },
    { qid:'bma208_8', type:'audio_pick', prompt:'【外来组合 kh 验收】听目标词，选出你听到的单词：', lexemeId:'bm_khabar', phoneme:'kh→/x/', options:['kakak','khabar','kasih','kawan'], answer:1, explain:'khabar /xa.bar/：kh 发 /x/。' },
    { qid:'bma208_9', type:'audio_pick', prompt:'【多音节节奏验收】听目标词并跟读，选出你听到的单词：', lexemeId:'bm_universiti', phoneme:'自然重音', options:['teknologi','aplikasi','universiti','promosi'], answer:2, explain:'universiti /u.ni.vər.si.ti/：音节平稳清晰，轻重音在倒数第二音节。' },
    { qid:'bma208_10', type:'mapping_match', prompt:'【BM 发音全检】下列“字母/组合 → 马来语音标 → 例词”全部正确的一项是？', lexemeId:'bm_syarikat', phoneme:'BM 发音全验收', options:['c→/tʃ/(cari) · 尾k→/ʔ/(banyak) · ny→/ɲ/(tanya) · ng→/ŋ/(tangan) · sy→/ʃ/(syarikat)','c→/k/(cari) · 尾k→/kʰ/(banyak) · ny→/n/(tanya) · ng→/ŋɡ/(tangan)','e-pepet→/e/(besar) · e-taling→/ə/(meja) · g→/dʒ/(gerai)','r→美式卷舌(besar) · kh→不发音(khabar) · ai→分读(kedai)'], answer:0, explain:'马来语发音全部核心规则已完全打通！' },
    { qid:'bma208_11', type:'dictation', prompt:'【毕业听写 1】听音拼写该单词（音标提示：/tʃa.ri/）：', lexemeId:'bm_cari', phoneme:'c→/tʃ/', answerText:'cari', explain:'cari /tʃa.ri/：c 固定发 /tʃ/。' },
    { qid:'bma208_12', type:'dictation', prompt:'【毕业听写 2】听音拼写该单词（音标提示：/ba.ɲaʔ/）：', lexemeId:'bm_banyak', phoneme:'ny + 尾k', answerText:'banyak', explain:'banyak /ba.ɲaʔ/：恭喜通关「A. 发音音节」全部 16 关，现已解锁「B. 词缀引擎」！' }
  ]
};