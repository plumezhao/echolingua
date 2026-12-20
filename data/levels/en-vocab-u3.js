// ============================================================
// LEVELS: EN-C3 CEFR B1 职场生活与核心词根下（4 关，共 41 题）
// 规范：General American；统一 /ɛ/、保留长音 ː、闪音 t 标 /ɾ/；
//       语法关使用 sentence_order（排序造句）与 fill_blank（语境填空）；
//       答题中不显示中文释义；所有 lexemeId 均已存在于词库
// ============================================================

export const LEVEL_QUESTIONS = {
  // EN-C3-01: B1 职场与生活高频词 (qCount: 10)
  'EN-C3-01': [
    { qid:'c301_1', type:'audio_pick', prompt:'听目标词，选出你听到的 B1 职场高频词：', lexemeId:'en_supplier', phoneme:'CEFR B1', options:['supplier','support','supervisor','subscriber'], answer:0, explain:'supplier /səˈplaɪɚ/ 重音在第二音节 PLI，词尾美音轻卷舌 /ɚ/。' },
    { qid:'c301_2', type:'audio_pick', prompt:'听目标词，选出你听到的单词（注意 g 不发音）：', lexemeId:'en_campaign', phoneme:'CEFR B1', options:['company','campaign','complain','container'], answer:1, explain:'campaign /kæmˈpeɪn/ 中字母 g 不发音，ai 发双元音 /eɪ/。' },
    { qid:'c301_3', type:'audio_pick', prompt:'听目标词，选出你听到的单词：', lexemeId:'en_inventory', phoneme:'CEFR B1', options:['industry','interview','inventory','instrument'], answer:2, explain:'美音 inventory /ˈɪnvəntɔːri/ 首音节重读，-to- 发清晰 /tɔː/。' },
    { qid:'c301_4', type:'fill_blank', prompt:'根据职场语境，选出最贴切的 B1 名词填空：', sentence:'Customer ___ helped us improve the holiday gift box.', lexemeId:'en_feedback', phoneme:'B1 职场', options:['feedback','platform','luggage','weather'], answer:0, explain:'customer feedback 是高频职场搭配，表示“客户反馈”。' },
    { qid:'c301_5', type:'fill_blank', prompt:'根据项目排期语境，选出最贴切的 B1 名词填空：', sentence:'Our graduation promo ___ is December twentieth.', lexemeId:'en_deadline', phoneme:'B1 职场', options:['deposit','deadline','discount','delivery'], answer:1, explain:'deadline /ˈdɛdlaɪn/ 表示“截止日期”。' },
    { qid:'c301_6', type:'fill_blank', prompt:'根据库存语境，选出最贴切的 B1 形容词填空：', sentence:'Is this souvenir set still ___ in stock today?', lexemeId:'en_available', phoneme:'B1 职场', options:['unable','addicted','available','depressed'], answer:2, explain:'available in stock 表示“有现货可用”。' },
    { qid:'c301_7', type:'fill_blank', prompt:'根据派单语境，选出最贴切的 B1 动词填空：', sentence:'The nearest rider ___ the dispatch within seconds.', lexemeId:'en_accept', phoneme:'B1 职场', options:['refused','forgot','delayed','accepted'], answer:3, explain:'accept the dispatch 表示“接单”。' },
    { qid:'c301_8', type:'fill_blank', prompt:'根据办公语境，选出最贴切的 B1 动词填空：', sentence:'Please ___ the expense form before Friday noon.', lexemeId:'en_submit', phoneme:'B1 职场', options:['submit','subtract','subscribe','suppose'], answer:0, explain:'submit the form 表示“提交表格”。' },
    { qid:'c301_9', type:'dictation', prompt:'B1 职场高频词听写（音标提示：/ˈfiːdbæk/）：', lexemeId:'en_feedback', phoneme:'CEFR B1', answerText:'feedback', explain:'feedback /ˈfiːdbæk/：feed + back 合成词。' },
    { qid:'c301_10', type:'dictation', prompt:'B1 职场高频词听写，注意静音 g（音标提示：/kæmˈpeɪn/）：', lexemeId:'en_campaign', phoneme:'CEFR B1', answerText:'campaign', explain:'campaign /kæmˈpeɪn/：gn 中 g 不发音。' }
  ],

  // EN-C3-02: B1 核心词根家族（下）：struct / tract / ject (qCount: 10)
  'EN-C3-02': [
    { qid:'c302_1', type:'fill_blank', prompt:'【词根 struct=建造】结合前缀 con-(共同)，填入对应动词：', sentence:'They plan to ___ a new train line next year.', lexemeId:'en_construct', phoneme:'root-struct', answerText:'construct', explain:'con-(共同) + struct(建造) → construct /kənˈstrʌkt/。' },
    { qid:'c302_2', type:'fill_blank', prompt:'【词根 struct=建造】结合前缀 in-(向内)，填入对应动词：', sentence:'Please ___ the rider to call upon arrival.', lexemeId:'en_instruct', phoneme:'root-struct', answerText:'instruct', explain:'in-(向内) + struct(建立/指导) → instruct /ɪnˈstrʌkt/。' },
    { qid:'c302_3', type:'fill_blank', prompt:'【词根 struct=建造】结合后缀 -ure，填入对应名词：', sentence:'The project keeps a clean folder ___.', lexemeId:'en_structure', phoneme:'root-struct', answerText:'structure', explain:'struct(建造) + -ure → structure /ˈstrʌktʃɚ/。' },
    { qid:'c302_4', type:'fill_blank', prompt:'【词根 tract=拉/引】结合前缀 at-(向)，填入对应动词：', sentence:'Bright souvenir bundles ___ weekend shoppers.', lexemeId:'en_attract', phoneme:'root-tract', answerText:'attract', explain:'at-(向) + tract(拉) → attract /əˈtrækt/。' },
    { qid:'c302_5', type:'fill_blank', prompt:'【词根 tract=拉/引】结合前缀 dis-(分开)，填入对应动词：', sentence:'Phone alerts easily ___ me while studying.', lexemeId:'en_distract', phoneme:'root-tract', answerText:'distract', explain:'dis-(分开) + tract(拉) → distract /dɪˈstrækt/。' },
    { qid:'c302_6', type:'fill_blank', prompt:'【词根 tract=拉/引】结合前缀 ex-(向外)，填入对应动词：', sentence:'___ the zip archive into your project folder.', lexemeId:'en_extract_v', phoneme:'root-tract', answerText:'Extract', acceptTexts:['extract'], explain:'ex-(向外) + tract(拉) → extract /ɪkˈstrækt/。' },
    { qid:'c302_7', type:'fill_blank', prompt:'【词根 ject=投掷】结合前缀 re-(回)，填入对应动词：', sentence:'The quality check had to ___ two damaged boxes.', lexemeId:'en_reject', phoneme:'root-ject', answerText:'reject', explain:'re-(回) + ject(投掷) → reject /rɪˈdʒɛkt/。' },
    { qid:'c302_8', type:'fill_blank', prompt:'【词根 ject=投掷】结合前缀 ob-(对抗)，填入对应动词：', sentence:'Nobody will ___ to moving the meeting to Friday.', lexemeId:'en_object_v', phoneme:'root-ject', answerText:'object', explain:'ob-(对抗) + ject(投掷) → 动词 ob·JECT /əbˈdʒɛkt/。' },
    { qid:'c302_9', type:'mapping_match', prompt:'下列词根与同根词家族归类完全正确的一项是？', lexemeId:'en_objective', phoneme:'struct / tract / ject', options:['struct：structure, construct, instruct ｜ tract：attract, distract, contract ｜ ject：reject, object, subject','struct：structure, attract, reject ｜ tract：construct, extract','ject：inspect, respect, perspective ｜ struct：project, inject','tract：transport, export, import ｜ ject：contract, subtract'], answer:0, explain:'struct(建造)、tract(拉引)、ject(投掷) 是 B1–B2 最高产的三组拉丁词根。' },
    { qid:'c302_10', type:'audio_pick', prompt:'听词根派生词，选出含词根 tract 的单词：', lexemeId:'en_attraction', phoneme:'root-tract', options:['attention','attraction','instruction','production'], answer:1, explain:'at-(向) + tract(拉) + -ion → attraction /əˈtrækʃən/。' }
  ],

  // EN-C3-03: B1 完成时、被动语态与定语从句（语法关：全用 sentence_order + fill_blank，qCount: 9）
  'EN-C3-03': [
    { qid:'c303_1', type:'sentence_order', prompt:'【现在完成时】点击词块按正确语序组句：', lexemeId:'en_already', phoneme:'现在完成时', options:['the warehouse.','has already','The rider','left'], answerText:'The rider has already left the warehouse.', explain:'现在完成时结构：have/has + (already) + 过去分词(left)，强调动作已完成及对现在的影响。' },
    { qid:'c303_2', type:'fill_blank', prompt:'【现在完成时】用括号内动词 send 的过去分词填空：', sentence:'I have already ___ the invoice to our supplier. (send)', lexemeId:'en_send', phoneme:'现在完成时', answerText:'sent', explain:'send 的过去式和过去分词均为不规则变化 sent。' },
    { qid:'c303_3', type:'fill_blank', prompt:'【现在完成时】用括号内动词 live 的现在完成时填空（填两个词）：', sentence:'I ___ in Kuala Lumpur for six years. (have + live)', lexemeId:'en_live_v', phoneme:'现在完成时', answerText:'have lived', explain:'表示从过去持续至今的状态（for six years），用 have lived。' },
    { qid:'c303_4', type:'sentence_order', prompt:'【一般过去时被动语态】点击词块按正确语序组句：', lexemeId:'en_pack', phoneme:'被动语态', options:['before noon.','were packed','Twenty orders','by our team'], answerText:'Twenty orders were packed before noon by our team.', acceptTexts:['Twenty orders were packed by our team before noon.'], explain:'被动语态结构：be(were) + 过去分词(packed)，突出动作承受者 Twenty orders。' },
    { qid:'c303_5', type:'fill_blank', prompt:'【一般现在时被动语态】用括号内动词 save 的正确被动形式填空（填两个词）：', sentence:'Your study progress ___ locally on your device. (be + save)', lexemeId:'en_save', phoneme:'被动语态', answerText:'is saved', explain:'progress 为不可数名词，一般现在时被动用 is saved。' },
    { qid:'c303_6', type:'fill_blank', prompt:'【情态动词被动语态】用括号内动词 deliver 的正确形式填空（填两个词）：', sentence:'This parcel can ___ before five today. (be + deliver)', lexemeId:'en_deliver', phoneme:'被动语态', answerText:'be delivered', explain:'情态动词被动语态结构：can + be + 过去分词(delivered)。' },
    { qid:'c303_7', type:'sentence_order', prompt:'【定语从句 who】点击词块按正确语序组句：', lexemeId:'en_supplier', phoneme:'定语从句', options:['who sells','local snacks.','We found','a supplier'], answerText:'We found a supplier who sells local snacks.', explain:'先行词 a supplier 指人，用关系代词 who 引导定语从句，从句谓语 sells 与单数先行词保持一致。' },
    { qid:'c303_8', type:'fill_blank', prompt:'【定语从句 which/that】选出引导指物定语从句的关系代词：', sentence:'This is the app ___ works offline without any limit.', lexemeId:'en_use_v', phoneme:'定语从句', options:['which','who','where','when'], answer:0, explain:'先行词 the app 指物且在从句中作主语，用 which（或 that）。' },
    { qid:'c303_9', type:'sentence_order', prompt:'【定语从句 that】点击词块按正确语序组句：', lexemeId:'en_design', phoneme:'定语从句', options:['we designed','last week.','The poster','got great feedback'], answerText:'The poster we designed last week got great feedback.', acceptTexts:['The poster that we designed last week got great feedback.'], explain:'关系代词在定语从句中作宾语（designed 的宾语）时可直接省略，使表达更地道简洁。' }
  ],

  // EN-C3-04: B1 综合闯关复习 (qCount: 12)
  'EN-C3-04': [
    { qid:'c304_1', type:'audio_pick', prompt:'综合听辨：选出含词根 struct 的单词：', lexemeId:'en_construction', phoneme:'root-struct', options:['construction','connection','collection','correction'], answer:0, explain:'con-(共同) + struct(建造) + -ion → construction /kənˈstrʌkʃən/。' },
    { qid:'c304_2', type:'audio_pick', prompt:'综合听辨：选出含词根 tract 的单词：', lexemeId:'en_subtract', phoneme:'root-tract', options:['subject','subtract','submit','subscribe'], answer:1, explain:'sub-(在下) + tract(拉走) → subtract /səbˈtrækt/。' },
    { qid:'c304_3', type:'fill_blank', prompt:'【词根 struct】填入 instruct 对应的名词形式（-ion 结尾）：', sentence:'Read the short ___ card before starting the quiz.', lexemeId:'en_instruction', phoneme:'root-struct', answerText:'instruction', explain:'instruct + -ion → instruction /ɪnˈstrʌkʃən/。' },
    { qid:'c304_4', type:'fill_blank', prompt:'【词根 ject】填入前缀 sub-(在下) + ject 构成的名词：', sentence:'Write a clear ___ line for every work email.', lexemeId:'en_subject_n', phoneme:'root-ject', answerText:'subject', explain:'sub-(在下) + ject(投置) → 名词 SUB·ject /ˈsʌbdʒɛkt/。' },
    { qid:'c304_5', type:'fill_blank', prompt:'【B1 职场】选出最符合语境的 B1 高频词：', sentence:'Update the warehouse ___ every evening before closing.', lexemeId:'en_inventory', phoneme:'CEFR B1', options:['emotion','inventory','signature','container'], answer:1, explain:'warehouse inventory 表示“仓库库存”。' },
    { qid:'c304_6', type:'sentence_order', prompt:'【现在完成时】点击词块按正确语序组句：', lexemeId:'en_assign', phoneme:'现在完成时', options:['this rush order','have assigned','We','to a rider.'], answerText:'We have assigned this rush order to a rider.', explain:'assign A to B 表示“把 A 分配给 B”，现在完成时用 have assigned。' },
    { qid:'c304_7', type:'sentence_order', prompt:'【被动语态】点击词块按正确语序组句：', lexemeId:'en_produce_v', phoneme:'被动语态', options:['every week.','Two social posts','are produced','by our team'], answerText:'Two social posts are produced by our team every week.', acceptTexts:['Two social posts are produced every week by our team.'], explain:'一般现在时复数主语被动语态：are produced。' },
    { qid:'c304_8', type:'fill_blank', prompt:'【现在完成时】用括号内动词 write 的过去分词填空：', sentence:'We have ___ a short script for the promo video. (write)', lexemeId:'en_write', phoneme:'现在完成时', answerText:'written', explain:'write 的过去分词为 written（注意双写 t）。' },
    { qid:'c304_9', type:'fill_blank', prompt:'【被动语态】用括号内动词 check 的过去被动形式填空（填两个词）：', sentence:'Every gift box ___ before dispatch yesterday. (be + check)', lexemeId:'en_check', phoneme:'被动语态', answerText:'was checked', explain:'主语 Every gift box 为单数，过去被动用 was checked。' },
    { qid:'c304_10', type:'fill_blank', prompt:'【定语从句】选出最恰当的关系副词填空：', sentence:'This is the quiet cafe ___ I usually study after work.', lexemeId:'en_study', phoneme:'定语从句', options:['where','who','which','what'], answer:0, explain:'先行词 the quiet cafe 在从句中作地点状语（in the cafe），用关系副词 where。' },
    { qid:'c304_11', type:'dictation', prompt:'B1 综合听写（音标提示：/ˈstrʌktʃɚ/）：', lexemeId:'en_structure', phoneme:'root-struct', answerText:'structure', explain:'structure /ˈstrʌktʃɚ/：词根 struct + 词尾 -ure(/tʃɚ/)。' },
    { qid:'c304_12', type:'dictation', prompt:'B1 综合听写（音标提示：/rɪˈdʒɛkt/）：', lexemeId:'en_reject', phoneme:'root-ject', answerText:'reject', explain:'reject /rɪˈdʒɛkt/：re-(回) + ject(投掷)。' }
  ]
};