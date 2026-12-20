// ============================================================
// LEVELS: EN-C2 CEFR A2 社交闲聊与核心词根上（4 关，共 41 题）
// 规范：General American；统一 /ɛ/、保留长音 ː、闪音 t 标 /ɾ/；
//       语法关使用 sentence_order（排序造句）与 fill_blank（语境填空）；
//       答题中不显示中文释义；所有 lexemeId 均已存在于词库
// ============================================================

export const LEVEL_QUESTIONS = {
  // EN-C2-01: A2 社交闲聊高频词 (qCount: 10)
  'EN-C2-01': [
    { qid:'c201_1', type:'audio_pick', prompt:'听目标词，选出你听到的 A2 社交高频词：', lexemeId:'en_sure', phoneme:'CEFR A2', options:['sure','share','sore','short'], answer:0, explain:'sure /ʃʊr/ 在口语中高频用于爽快回应请求，美音清晰卷舌。' },
    { qid:'c201_2', type:'audio_pick', prompt:'听目标词，选出你听到的单词：', lexemeId:'en_better', phoneme:'CEFR A2', options:['bitter','better','butter','batter'], answer:1, flapHint:true, explain:'better /ˈbɛɾɚ/ 含短元音 /ɛ/、美式闪音 /ɾ/ 与轻卷舌 /ɚ/。' },
    { qid:'c201_3', type:'audio_pick', prompt:'听目标词，选出你听到的单词：', lexemeId:'en_schedule', phoneme:'CEFR A2', options:['school','sketch','schedule','screen'], answer:2, explain:'schedule 美音读 /ˈskɛdʒuːl/，以 /sk/ 开头。' },
    { qid:'c201_4', type:'fill_blank', prompt:'根据社交/餐饮语境，选出最恰当的 A2 形容词填空：', sentence:'Make the curry mild, not too ___ please.', lexemeId:'en_spicy', phoneme:'A2 餐饮', options:['spicy','empty','heavy','modern'], answer:0, explain:'mild 与 spicy /ˈspaɪsi/ 形成口味对比。' },
    { qid:'c201_5', type:'fill_blank', prompt:'根据出行语境，选出最恰当的 A2 名词填空：', sentence:'Take the train to avoid heavy ___ at six o’clock.', lexemeId:'en_traffic', phoneme:'A2 出行', options:['flavor','traffic','ticket','helmet'], answer:1, explain:'heavy traffic 是固定高频搭配。' },
    { qid:'c201_6', type:'fill_blank', prompt:'根据日常沟通语境，选出最恰当的 A2 动词填空：', sentence:'Please ___ the pickup time with the rider first.', lexemeId:'en_confirm', phoneme:'A2 沟通', options:['cancel','forget','confirm','spend'], answer:2, explain:'confirm + 名词（pickup time / booking），高频实用动词。' },
    { qid:'c201_7', type:'fill_blank', prompt:'根据社交闲聊语境，选出最恰当的 A2 形容词填空：', sentence:'I like ___ cafes where I can read without loud music.', lexemeId:'en_quiet', phoneme:'A2 社交', options:['loud','tired','bitter','quiet'], answer:3, explain:'quiet /ˈkwaɪət/ 与后文 without loud music 语境呼应。' },
    { qid:'c201_8', type:'fill_blank', prompt:'根据日常语境，选出最恰当的 A2 副词填空：', sentence:'The cafe is full, so let us try the bakery ___ .', lexemeId:'en_instead', phoneme:'A2 社交', options:['instead','already','almost','clearly'], answer:0, explain:'instead /ɪnˈstɛd/ 放在句尾表示转而选择另一方案。' },
    { qid:'c201_9', type:'dictation', prompt:'A2 高频词听写（音标提示：/ˈmɛsɪdʒ/）：', lexemeId:'en_message', phoneme:'CEFR A2', answerText:'message', explain:'message /ˈmɛsɪdʒ/：注意双写 s 与软 g 词尾 -age。' },
    { qid:'c201_10', type:'dictation', prompt:'A2 高频词听写（音标提示：/ˈhæbɪt/）：', lexemeId:'en_habit', phoneme:'CEFR A2', answerText:'habit', explain:'habit /ˈhæbɪt/：单辅音 b 却切 VC/V 读短音 /æ/。' }
  ],

  // EN-C2-02: A2 核心词根家族（上）：port / vis / spect (qCount: 10)
  'EN-C2-02': [
    { qid:'c202_1', type:'fill_blank', prompt:'【词根 port=搬运】结合前缀 ex-(向外)，填入对应动词：', sentence:'Many local farms ___ tropical fruit to neighboring countries.', lexemeId:'en_export', phoneme:'root-port', answerText:'export', explain:'ex-(向外) + port(搬运) → export /ɪkˈspɔːrt/。' },
    { qid:'c202_2', type:'fill_blank', prompt:'【词根 port=搬运】结合前缀 im-(向内)，填入对应动词：', sentence:'You can ___ your own word list into this app.', lexemeId:'en_import_v', phoneme:'root-port', answerText:'import', explain:'im-(向内) + port(搬运) → import /ɪmˈpɔːrt/（动词重音在后）。' },
    { qid:'c202_3', type:'fill_blank', prompt:'【词根 port=搬运】结合后缀 -able(可…的)，填入对应形容词：', sentence:'I always pack a ___ charger for day trips.', lexemeId:'en_portable', phoneme:'root-port', answerText:'portable', explain:'port(搬运) + -able(可…的) → portable /ˈpɔːrɾəbəl/。' },
    { qid:'c202_4', type:'fill_blank', prompt:'【词根 vis=看】结合后缀 -or(人)，填入对应名词：', sentence:'Every ___ must sign in at the front desk.', lexemeId:'en_visitor', phoneme:'root-vis', answerText:'visitor', explain:'vis(看) + -itor(人) → visitor /ˈvɪzɪɾɚ/，美音含闪音 /ɾ/。' },
    { qid:'c202_5', type:'fill_blank', prompt:'【词根 vis=看】结合后缀 -ible(可…的)，填入对应形容词：', sentence:'Your weekly progress is clearly ___ on the stats chart.', lexemeId:'en_visible', phoneme:'root-vis', answerText:'visible', explain:'vis(看) + -ible(可…的) → visible /ˈvɪzəbəl/。' },
    { qid:'c202_6', type:'fill_blank', prompt:'【词根 vis=看】结合前缀 re-(再)，填入对应动词：', sentence:'Let us ___ the draft one more time before sending.', lexemeId:'en_revise', phoneme:'root-vis', answerText:'revise', explain:'re-(再) + vis(看) → revise /rɪˈvaɪz/。' },
    { qid:'c202_7', type:'fill_blank', prompt:'【词根 spect=看】结合前缀 in-(向内)，填入对应动词：', sentence:'Always ___ the boxes before signing the delivery slip.', lexemeId:'en_inspect', phoneme:'root-spect', answerText:'inspect', explain:'in-(向内) + spect(看) → inspect /ɪnˈspɛkt/。' },
    { qid:'c202_8', type:'fill_blank', prompt:'【词根 spect=看】结合前缀 re-(回/再)，填入对应名词：', sentence:'Good teamwork starts with mutual ___.', lexemeId:'en_respect', phoneme:'root-spect', answerText:'respect', explain:'re-(回头/再) + spect(看) → respect /rɪˈspɛkt/。' },
    { qid:'c202_9', type:'mapping_match', prompt:'下列哪一组全部属于同一词根家族且词根拆解完全正确？', lexemeId:'en_important', phoneme:'port / vis / spect', options:['port 家族：important, export, report, support, transport, portable','vis 家族：vision, visit, inspect, respect','spect 家族：aspect, perspective, portable, passport','port 家族：airport, passport, visible, video'], answer:0, explain:'port(搬运/承载)、vis/vid(看)、spect(看/观察) 各自构成清晰同根词网。' },
    { qid:'c202_10', type:'audio_pick', prompt:'听词根派生词，选出含词根 spect 的单词：', lexemeId:'en_perspective', phoneme:'root-spect', options:['protective','productive','perspective','positive'], answer:2, explain:'per-(穿透) + spect(看) + -ive → perspective /pɚˈspɛktɪv/。' }
  ],

  // EN-C2-03: A2 比较级、情态与将来时（语法关：全用 sentence_order + fill_blank，qCount: 9）
  'EN-C2-03': [
    { qid:'c203_1', type:'fill_blank', prompt:'【形容词比较级】用括号内形容词 fast 的比较级填空：', sentence:'The express train is much ___ than the bus. (fast)', lexemeId:'en_fast', phoneme:'比较级', answerText:'faster', explain:'单音节形容词变比较级直接加 -er：fast → faster。' },
    { qid:'c203_2', type:'fill_blank', prompt:'【不规则比较级】用括号内形容词 good 的比较级填空：', sentence:'Your voice already sounds much ___ today. (good)', lexemeId:'en_better', phoneme:'比较级', answerText:'better', explain:'good 的比较级为不规则变化 better /ˈbɛɾɚ/（最高级为 best）。' },
    { qid:'c203_3', type:'sentence_order', prompt:'【多音节比较级】点击词块按正确语序组句：', lexemeId:'en_expensive', phoneme:'比较级', options:['than the train.','more expensive','Airport taxis','are'], answerText:'Airport taxis are more expensive than the train.', explain:'多音节形容词（expensive）变比较级需在前面加 more，再接 than。' },
    { qid:'c203_4', type:'sentence_order', prompt:'【情态动词 can 礼貌请求】点击词块按正确语序组成疑问句：', lexemeId:'en_repeat', phoneme:'情态动词 can', options:['slowly?','that sentence','repeat','Can you'], answerText:'Can you repeat that sentence slowly?', explain:'情态动词 Can 提至主语 you 前，实义动词 repeat 用原形。' },
    { qid:'c203_5', type:'fill_blank', prompt:'【情态动词 should】选出最符合礼貌建议语气的情态动词填空：', sentence:'You ___ back up your files before updating the app.', lexemeId:'en_save', phoneme:'情态动词 should', options:['should','are','did','was'], answer:0, explain:'should + 动词原形用于给出温和合理的建议。' },
    { qid:'c203_6', type:'sentence_order', prompt:'【情态动词 should 建议】点击词块按正确语序组句：', lexemeId:'en_early', phoneme:'情态动词 should', options:['for the airport.','leave early','We','should'], answerText:'We should leave early for the airport.', explain:'主语(We) + 情态动词(should) + 动词原形(leave) + 状语(early for the airport)。' },
    { qid:'c203_7', type:'fill_blank', prompt:'【一般将来时 will】填入将来时助动词（只需填一个词）：', sentence:'The courier ___ arrive at the lobby in ten minutes.', lexemeId:'en_arrive', phoneme:'一般将来时', answerText:'will', explain:'will + 动词原形（arrive）表示将要发生的动作或即时判断。' },
    { qid:'c203_8', type:'sentence_order', prompt:'【be going to 将来计划】点击词块按正确语序组句：', lexemeId:'en_visit', phoneme:'一般将来时', options:['next month.','visit Bangkok','are going to','We'], answerText:'We are going to visit Bangkok next month.', explain:'be going to + 动词原形表达已经打算好的未来计划。' },
    { qid:'c203_9', type:'fill_blank', prompt:'【比较级】用括号内形容词 easy 的比较级填空（注意 y 变 i）：', sentence:'Short daily sessions are ___ to keep up than cramming. (easy)', lexemeId:'en_easy', phoneme:'比较级', answerText:'easier', explain:'以“辅音字母 + y”结尾的形容词变比较级时，去 y 变 i 加 -er：easy → easier。' }
  ],

  // EN-C2-04: A2 综合闯关复习 (qCount: 12)
  'EN-C2-04': [
    { qid:'c204_1', type:'audio_pick', prompt:'综合听辨：选出含词根 port 的单词：', lexemeId:'en_important', phoneme:'root-port', options:['important','impossible','impressive','informal'], answer:0, explain:'im-(向内) + port(承载) + -ant → important /ɪmˈpɔːrtənt/。' },
    { qid:'c204_2', type:'audio_pick', prompt:'综合听辨：选出含词根 vis 的单词：', lexemeId:'en_vision', phoneme:'root-vis', options:['mission','vision','version','session'], answer:1, explain:'vis(看) + -ion → vision /ˈvɪʒən/，词尾浊化为 /ʒən/。' },
    { qid:'c204_3', type:'fill_blank', prompt:'【A2 词汇】选出最符合语境的 A2 高频词：', sentence:'Keep the ___ so you can claim the expense later.', lexemeId:'en_receipt', phoneme:'CEFR A2', options:['helmet','receipt','corner','fever'], answer:1, explain:'receipt /rɪˈsiːt/（p 不发音），财务报销与购物高频词。' },
    { qid:'c204_4', type:'fill_blank', prompt:'【词根 port】根据前缀 trans-(跨越) + port(搬运) 填入名词：', sentence:'Public ___ is very convenient near the MRT station.', lexemeId:'en_transport_n', phoneme:'root-port', answerText:'transport', acceptTexts:['transportation'], explain:'trans-(跨越) + port(搬运) → transport /ˈtrænspɔːrt/（名词重音在前）。' },
    { qid:'c204_5', type:'fill_blank', prompt:'【词根 spect】根据前缀 ex-(向外) + spect(看) 填入动词：', sentence:'We ___ heavy rain later this afternoon.', lexemeId:'en_expect', phoneme:'root-spect', answerText:'expect', explain:'ex-(向外) + (s)pect(看) → expect /ɪkˈspɛkt/。' },
    { qid:'c204_6', type:'fill_blank', prompt:'【词根 vis】填入 vis 家族的形容词（-ual 结尾）：', sentence:'Clean ___ posters perform well on social media.', lexemeId:'en_visual', phoneme:'root-vis', answerText:'visual', explain:'vis(看) + -ual → visual /ˈvɪʒuəl/。' },
    { qid:'c204_7', type:'sentence_order', prompt:'【A2 比较级】点击词块按正确语序组句：', lexemeId:'en_cheap', phoneme:'比较级', options:['than mall stores.','are cheaper','Night market snacks','usually'], answerText:'Night market snacks are usually cheaper than mall stores.', acceptTexts:['Usually night market snacks are cheaper than mall stores.'], explain:'频度副词 usually 位于 be 动词之后、形容词比较级 cheaper 之前。' },
    { qid:'c204_8', type:'sentence_order', prompt:'【A2 情态动词】点击词块按正确语序组句：', lexemeId:'en_check', phoneme:'情态动词 should', options:['before riding out.','the weather','You should','check'], answerText:'You should check the weather before riding out.', explain:'主语 + should + 动词原形(check) + 宾语 + 时间状语。' },
    { qid:'c204_9', type:'fill_blank', prompt:'【A2 比较级】用括号内形容词 quiet 的比较级填空：', sentence:'This corner table is ___ than the one by the door. (quiet)', lexemeId:'en_quiet', phoneme:'比较级', answerText:'quieter', acceptTexts:['more quiet'], explain:'双音节形容词 quiet 常用比较级为 quieter（也可作 more quiet）。' },
    { qid:'c204_10', type:'fill_blank', prompt:'【A2 将来时】用 will 的否定缩写填空（也可填完整形式）：', sentence:'Saved examples ___ disappear when you refresh the page. (will not)', lexemeId:'en_disappear', phoneme:'一般将来时', answerText:"won't", acceptTexts:['will not'], explain:'will not 的标准缩写是 won’t /woʊnt/。' },
    { qid:'c204_11', type:'dictation', prompt:'A2 综合听写（音标提示：/ɪkˈspɔːrt/）：', lexemeId:'en_export', phoneme:'root-port', answerText:'export', explain:'export /ɪkˈspɔːrt/：ex-(向外) + port(搬运)。' },
    { qid:'c204_12', type:'dictation', prompt:'A2 综合听写（音标提示：/ˈdɛlɪvɚ/ → /dɪˈlɪvɚ/）：'.replace('/ˈdɛlɪvɚ/ → ', ''), lexemeId:'en_deliver', phoneme:'CEFR A2', answerText:'deliver', explain:'deliver /dɪˈlɪvɚ/：第二音节重读，词尾美音轻卷舌 /ɚ/。' }
  ]
};