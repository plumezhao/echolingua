// ============================================================
// LEVELS: EN-C1 CEFR A1 基础生存（4 关，共 40 题）
// 规范：General American；统一 /ɛ/、保留长音 ː、闪音 t 标 /ɾ/；
//       语法关使用 sentence_order（排序造句）与 fill_blank（语境填空）；
//       答题中不显示中文释义；所有 lexemeId 均已存在于词库
// ============================================================

export const LEVEL_QUESTIONS = {
  // EN-C1-01: A1 生存高频词 (qCount: 10)
  'EN-C1-01': [
    { qid:'c101_1', type:'audio_pick', prompt:'听目标词，选出你听到的日常高频词：', lexemeId:'en_water', phoneme:'CEFR A1', options:['water','waiter','weather','winter'], answer:0, flapHint:true, explain:'water /ˈwɔːɾɚ/ 在美音中含后长音 /ɔː/、闪音 /ɾ/ 与词尾轻卷舌 /ɚ/。' },
    { qid:'c101_2', type:'audio_pick', prompt:'听目标词，选出你听到的单词：', lexemeId:'en_station', phoneme:'CEFR A1', options:['status','station','section','season'], answer:1, explain:'station /ˈsteɪʃən/ 中 -tion 稳定发 /ʃən/，出行高频词。' },
    { qid:'c101_3', type:'audio_pick', prompt:'听目标词，选出你听到的单词：', lexemeId:'en_tomorrow', phoneme:'CEFR A1', options:['today','together','tomorrow','tonight'], answer:2, explain:'tomorrow /təˈmɑːroʊ/ 首音节弱读 /tə/，主重音落在第二音节 MOR。' },
    { qid:'c101_4', type:'fill_blank', prompt:'根据英文语境，选出最贴切的 A1 高频动词填空：', sentence:'Can I ___ with my phone at this counter?', lexemeId:'en_pay', phoneme:'A1 购物', options:['pay','sleep','walk','rain'], answer:0, explain:'pay with + 支付方式，表示“用……付款”。' },
    { qid:'c101_5', type:'fill_blank', prompt:'根据英文语境，选出最贴切的 A1 高频名词填空：', sentence:'The ___ includes shipping and local tax.', lexemeId:'en_price', phoneme:'A1 购物', options:['park','price','bread','head'], answer:1, explain:'price /praɪs/ 常与 include 搭配表达“价格包含……”。' },
    { qid:'c101_6', type:'fill_blank', prompt:'根据英文语境，选出最贴切的 A1 高频动词填空：', sentence:'Please ___ in the lobby for five minutes.', lexemeId:'en_wait', phoneme:'A1 日常', options:['eat','buy','wait','teach'], answer:2, explain:'wait in the lobby 表示“在大堂等待”。' },
    { qid:'c101_7', type:'fill_blank', prompt:'根据英文语境，选出最贴切的 A1 高频形容词填空：', sentence:'Dinner will be ___ in ten minutes.', lexemeId:'en_ready', phoneme:'A1 日常', options:['cold','small','slow','ready'], answer:3, explain:'be ready in ten minutes 表示“十分钟后就准备好”。' },
    { qid:'c101_8', type:'fill_blank', prompt:'根据英文语境，选出最贴切的 A1 高频词填空（注意同形异读词性）：', sentence:'What time does the mall ___ tonight?', lexemeId:'en_close_v', phoneme:'A1 同形异读', options:['close','clean','come','call'], answer:0, explain:'动词 close /kloʊz/ 词尾发浊音 /z/，表示“关闭/打烊”。' },
    { qid:'c101_9', type:'dictation', prompt:'听音拼写该日常高频词（音标提示：/ˈbrɛkfəst/）：', lexemeId:'en_breakfast', phoneme:'CEFR A1', answerText:'breakfast', explain:'breakfast /ˈbrɛkfəst/：注意 ea 在此读短元音 /ɛ/。' },
    { qid:'c101_10', type:'dictation', prompt:'听音拼写该日常高频词（音标提示：/ˈmʌni/）：', lexemeId:'en_money', phoneme:'CEFR A1', answerText:'money', explain:'money /ˈmʌni/：高频不规则拼写，o 读 /ʌ/。' }
  ],

  // EN-C1-02: A1 基础词缀入门 (qCount: 9)
  'EN-C1-02': [
    { qid:'c102_1', type:'fill_blank', prompt:'结合词缀后缀 -er（做某事的人），填入 teach 的派生名词：', sentence:'She is a great phonics ___ at our school.', lexemeId:'en_teacher', phoneme:'-er', answerText:'teacher', explain:'动词 teach + -er → teacher /ˈtiːtʃɚ/，后缀 -er 表示动作的执行者。' },
    { qid:'c102_2', type:'fill_blank', prompt:'结合词缀后缀 -er，填入 work 的派生名词：', sentence:'Every warehouse ___ checked the packing list.', lexemeId:'en_worker', phoneme:'-er', answerText:'worker', explain:'work + -er → worker /ˈwɝkɚ/。' },
    { qid:'c102_3', type:'fill_blank', prompt:'结合否定前缀 un-，填入 happy 的反义形容词：', sentence:'The customer felt ___ about the late parcel.', lexemeId:'en_unhappy', phoneme:'un-', answerText:'unhappy', explain:'un- 加在形容词前构成反义：happy → unhappy /ʌnˈhæpi/。' },
    { qid:'c102_4', type:'fill_blank', prompt:'结合前缀 re-（再/重新），填入 use 的派生动词：', sentence:'We can ___ sturdy cardboard boxes for local orders.', lexemeId:'en_reuse', phoneme:'re-', answerText:'reuse', explain:'re-(再) + use(使用) → reuse /ˌriːˈjuːz/。' },
    { qid:'c102_5', type:'fill_blank', prompt:'结合形容词后缀 -ful（充满/有…的），填入 help 的派生形容词：', sentence:'Those pronunciation tips are very ___.', lexemeId:'en_helpful', phoneme:'-ful', answerText:'helpful', explain:'help + -ful → helpful /ˈhɛlpfəl/，后缀 -ful 常构成形容词。' },
    { qid:'c102_6', type:'fill_blank', prompt:'结合形容词后缀 -ful，填入 use 的派生形容词：', sentence:'Keep a notebook of ___ travel phrases.', lexemeId:'en_useful', phoneme:'-ful', answerText:'useful', explain:'use + -ful → useful /ˈjuːsfəl/。' },
    { qid:'c102_7', type:'fill_blank', prompt:'结合否定前缀 un-，填入 able 的反义形容词：', sentence:'He was ___ to join the morning meeting.', lexemeId:'en_unable', phoneme:'un-', answerText:'unable', explain:'un- + able → unable /ʌnˈeɪbəl/。' },
    { qid:'c102_8', type:'mapping_match', prompt:'下列“基础词缀 → 构词逻辑 → 例词”完全对应的一项是？', lexemeId:'en_driver', phoneme:'un-/re-/-er/-ful', options:['un-(反义: unhappy) · re-(再次: reuse) · -er(执行者: driver) · -ful(形容词: helpful)','un-(再次: unhappy) · re-(反义: reuse) · -er(形容词: driver) · -ful(执行者: helpful)','-er(过去式: worker) · -ful(复数: useful) · re-(否定: review)','un-(场所: unable) · -ful(副词: careful) · -er(否定: teacher)'], answer:0, explain:'掌握 un-、re-、-er、-ful 四个高频词缀，认识 1 个词根就能推导出整串常用词。' },
    { qid:'c102_9', type:'audio_pick', prompt:'听派生词发音，选出你听到的单词：', lexemeId:'en_review', phoneme:'re-', options:['reuse','return','review','repeat'], answer:2, explain:'re-(再) + view(看) → review /rɪˈvjuː/。' }
  ],

  // EN-C1-03: A1 基础句型与时态（语法关：全用 sentence_order + fill_blank，qCount: 9）
  'EN-C1-03': [
    { qid:'c103_1', type:'sentence_order', prompt:'【一般现在时】点击词块按正确语序排列成句：', lexemeId:'en_water', phoneme:'一般现在时', options:['warm water','every morning.','I','drink'], answerText:'I drink warm water every morning.', explain:'基本主谓宾 + 时间状语语序：Subject(I) + Verb(drink) + Object(warm water) + Time(every morning)。' },
    { qid:'c103_2', type:'fill_blank', prompt:'【一般现在时第三人称单数】用括号内动词 work 的正确形式填空：', sentence:'She ___ at a local tech company in KL. (work)', lexemeId:'en_work', phoneme:'一般现在时', answerText:'works', explain:'主语 She 为第三人称单数，一般现在时动词加 -s → works。' },
    { qid:'c103_3', type:'sentence_order', prompt:'【一般现在时疑问句】将词块排序组成一般疑问句：', lexemeId:'en_open', phoneme:'一般疑问句', options:['at ten?','the shop','Does','open'], answerText:'Does the shop open at ten?', explain:'第三人称单数一般疑问句用 Does 提前，后面的实义动词 open 还原为原形。' },
    { qid:'c103_4', type:'fill_blank', prompt:'【一般现在时否定】用 do 的正确否定形式填空（可用缩写或完整形式）：', sentence:'I ___ drink coffee late at night. (not)', lexemeId:'en_coffee', phoneme:'一般现在时', answerText:"don't", acceptTexts:['do not'], explain:'主语 I 的一般现在时否定用 don’t / do not + 动词原形。' },
    { qid:'c103_5', type:'sentence_order', prompt:'【现在进行时】点击词块按正确语序组句：', lexemeId:'en_wait', phoneme:'现在进行时', options:['in the lobby.','is','The rider','waiting'], answerText:'The rider is waiting in the lobby.', explain:'现在进行时结构为 be(is) + V-ing(waiting)，表达此刻正在发生的动作。' },
    { qid:'c103_6', type:'fill_blank', prompt:'【现在进行时】用括号内动词 make 的正确形式填空（只需填一个词）：', sentence:'We are ___ a new study plan right now. (make)', lexemeId:'en_make', phoneme:'现在进行时', answerText:'making', explain:'以不发音 e 结尾的动词变 -ing 时去 e 加 ing：make → making。' },
    { qid:'c103_7', type:'sentence_order', prompt:'【一般过去时】点击词块按正确语序组句：', lexemeId:'en_yesterday', phoneme:'一般过去时', options:['yesterday.','thirty cards','I','reviewed'], answerText:'I reviewed thirty cards yesterday.', explain:'出现明确过去时间 yesterday，动词用一般过去式 reviewed，时间状语置于句尾。' },
    { qid:'c103_8', type:'fill_blank', prompt:'【一般过去时】用括号内不规则动词 go 的正确过去式填空：', sentence:'We ___ to the night market last Sunday. (go)', lexemeId:'en_go', phoneme:'一般过去时', answerText:'went', explain:'go 为高频不规则动词，一般过去式是 went。' },
    { qid:'c103_9', type:'fill_blank', prompt:'【一般过去时疑问】在句首填入正确助动词构成过去时疑问句：', sentence:'___ you send the receipt yesterday?', lexemeId:'en_send', phoneme:'一般过去时', answerText:'Did', explain:'一般过去时疑问句统一把助动词 Did 提至句首，后面动词 send 保持原形。' }
  ],

  // EN-C1-04: A1 综合闯关复习 (qCount: 12)
  'EN-C1-04': [
    { qid:'c104_1', type:'audio_pick', prompt:'综合听辨：选出你听到的 A1 核心词：', lexemeId:'en_time', phoneme:'CEFR A1', options:['time','team','tame','ten'], answer:0, explain:'time /taɪm/ 含双元音 /aɪ/ 与词尾合唇 /m/。' },
    { qid:'c104_2', type:'audio_pick', prompt:'综合听辨：选出你听到的 A1 派生词：', lexemeId:'en_teacher', phoneme:'-er', options:['teach','teacher','teaches','teaching'], answer:1, explain:'teacher /ˈtiːtʃɚ/ = teach + -er，美音词尾轻卷舌 /ɚ/。' },
    { qid:'c104_3', type:'fill_blank', prompt:'【A1 词汇】选出最符合英文语境的名词：', sentence:'Do not forget your room ___ before leaving.', lexemeId:'en_key', phoneme:'A1 日常', options:['tea','key','sun','bus'], answer:1, explain:'room key 表示“房间钥匙”。' },
    { qid:'c104_4', type:'fill_blank', prompt:'【A1 词缀】填入 care + 后缀 -ful 构成的形容词：', sentence:'Please be ___ on the wet road tonight.', lexemeId:'en_careful', phoneme:'-ful', answerText:'careful', explain:'care + -ful → careful /ˈkɛrfəl/。' },
    { qid:'c104_5', type:'fill_blank', prompt:'【A1 词缀】填入 prefix un- 构成的反义词：', sentence:'I was ___ to answer the phone during the meeting. (able)', lexemeId:'en_unable', phoneme:'un-', answerText:'unable', explain:'un- + able → unable /ʌnˈeɪbəl/。' },
    { qid:'c104_6', type:'sentence_order', prompt:'【A1 一般现在时】点击词块按正确语序组句：', lexemeId:'en_study', phoneme:'一般现在时', options:['after dinner.','fifteen minutes','I','study for'], answerText:'I study for fifteen minutes after dinner.', explain:'主语 + 动词 + 持续时长(for fifteen minutes) + 时间状语(after dinner)。' },
    { qid:'c104_7', type:'sentence_order', prompt:'【A1 一般过去时】点击词块按正确语序组句：', lexemeId:'en_buy', phoneme:'一般过去时', options:['some fresh fruit','bought','We','at the market.'], answerText:'We bought some fresh fruit at the market.', explain:'buy 的过去式为 bought，地点状语 at the market 放句尾。' },
    { qid:'c104_8', type:'fill_blank', prompt:'【A1 时态】用括号内动词 start 的正确形式填空：', sentence:'Our weekly meeting ___ at nine sharp every Monday. (start)', lexemeId:'en_start', phoneme:'一般现在时', answerText:'starts', explain:'主语 Our weekly meeting 为单数，表固定规律用一般现在时 starts。' },
    { qid:'c104_9', type:'fill_blank', prompt:'【A1 时态】用括号内动词 listen 的现在进行时形式填空（只填一个词）：', sentence:'She is ___ to an English podcast right now. (listen)', lexemeId:'en_listen', phoneme:'现在进行时', answerText:'listening', explain:'is + listening 构成现在进行时（注意 listen 中的 t 不发音）。' },
    { qid:'c104_10', type:'fill_blank', prompt:'【A1 时态】用括号内不规则动词 take 的过去式填空：', sentence:'The express train ___ twenty minutes yesterday. (take)', lexemeId:'en_take', phoneme:'一般过去时', answerText:'took', explain:'take 的一般过去式为不规则变化 took。' },
    { qid:'c104_11', type:'dictation', prompt:'A1 综合听写（音标提示：/ˈwɔːɾɚ/）：', lexemeId:'en_water', phoneme:'CEFR A1', answerText:'water', flapHint:true, explain:'water /ˈwɔːɾɚ/：美音含闪音 /ɾ/ 与轻卷舌 /ɚ/。' },
    { qid:'c104_12', type:'dictation', prompt:'A1 综合听写（音标提示：/ˈwiːkˌɛnd/）：', lexemeId:'en_weekend', phoneme:'CEFR A1', answerText:'weekend', explain:'weekend /ˈwiːkˌɛnd/：week + end 合成词。' }
  ]
};