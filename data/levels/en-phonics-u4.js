// ============================================================
// LEVELS: EN-B4 不发音字母与高频词尾（6 关，共 53 题）
// 规范：General American；统一 /ɛ/、保留长音 ː、闪音 t 标 /ɾ/；
//       EN-B4-02 中 lk 明确写作“l 不发音（walk, talk）”，绝不写 lk→/k/；
//       答题中不显示中文释义；所有 lexemeId 均已存在于词库
// ============================================================

export const LEVEL_QUESTIONS = {
  // EN-B4-01: 词首不发音字母：kn / wr / gn (qCount: 8)
  'EN-B4-01': [
    { qid:'b401_1', type:'audio_pick', prompt:'听目标词，识别词首 k 不发音（kn）的单词：', lexemeId:'en_know', phoneme:'kn→/n/', options:['know','now','glow','grow'], answer:0, explain:'know /noʊ/ 词首 kn 中字母 k 静音不发音，直接由 /n/ 起音，ow 发 /oʊ/。' },
    { qid:'b401_2', type:'audio_pick', prompt:'听目标词，识别词首 w 不发音（wr）的单词：', lexemeId:'en_write', phoneme:'wr→/r/', options:['white','write','wait','wet'], answer:1, explain:'write /raɪt/ 词首 wr 中字母 w 不发音，直接发美式卷舌 /r/。' },
    { qid:'b401_3', type:'audio_pick', prompt:'听目标词，识别含 wr（w 不发音）与闪音 /ɾ/ 的单词：', lexemeId:'en_writer', phoneme:'wr→/r/', options:['waiter','wider','writer','water'], answer:2, flapHint:true, explain:'writer /ˈraɪɾɚ/ 词首 w 不发音，词中 t 触发美式闪音 /ɾ/。' },
    { qid:'b401_4', type:'audio_pick', prompt:'听目标词，识别词尾 gn 中 g 不发音的单词：', lexemeId:'en_design', phoneme:'gn→/n/', options:['decide','describe','desire','design'], answer:3, explain:'design /dɪˈzaɪn/ 中 gn 的字母 g 不发音，直接读作 /zaɪn/。' },
    { qid:'b401_5', type:'audio_pick', prompt:'听目标词，识别 gn 中 g 不发音的单词：', lexemeId:'en_assign', phoneme:'gn→/n/', options:['assign','assist','assume','assess'], answer:0, explain:'assign /əˈsaɪn/ 词尾 gn 的 g 不发音；衍生名词 assignment /əˈsaɪnmənt/ 的 g 同样不发音。' },
    { qid:'b401_6', type:'rule_choice', prompt:'关于 kn / wr / gn 静音字母规律及其同根词变化，哪项正确？', lexemeId:'en_signal', phoneme:'kn/wr/gn 例外', options:['kn 静音 k(know)、wr 静音 w(write)、词首或词尾同音节 gn 静音 g(design, campaign)；但当 g 和 n 跨音节拆分时（如 signal, signature），g 会恢复发音 /ɡ/','只要单词里出现 g 和 n 相邻，g 就永远不发音','kn 中的 n 不发音，只读 k','wr 中的 r 不发音，只读 w'], answer:0, explain:'记住这一组高能对照：design /dɪˈzaɪn/（g 不发音）vs signal /ˈsɪɡnəl/、signature /ˈsɪɡnətʃɚ/（g 恢复读 /ɡ/）。' },
    { qid:'b401_7', type:'mapping_match', prompt:'下面哪一组单词全部包含不发音字母（k / w / g 静音）？', lexemeId:'en_campaign', phoneme:'kn/wr/gn', options:['know, write, design, assign, campaign','signal, signature, significant','keep, work, gap, good','quick, pack, check, ticket'], answer:0, explain:'know(k 静音)、write(w 静音)、design/assign/campaign(g 静音) 全部符合本关静音规律。' },
    { qid:'b401_8', type:'dictation', prompt:'听音拼写该单词，注意词首静音 w（音标提示：/raɪt/，表示“写”）：', lexemeId:'en_write', phoneme:'wr→/r/', answerText:'write', explain:'write /raɪt/：w 不发音，与 right /raɪt/ 同音但拼写和词义不同。' }
  ],

  // EN-B4-02: 词尾不发音：mb / bt / lk / gh (qCount: 8)
  // 严格要求：lk 写“l 不发音（walk, talk）”，绝不写 lk→/k/
  'EN-B4-02': [
    { qid:'b402_1', type:'audio_pick', prompt:'听目标词，识别词中 l 不发音（walk, talk 类）的单词：', lexemeId:'en_walk', phoneme:'l 不发音', options:['walk','wall','work','wake'], answer:0, explain:'walk /wɔːk/ 中字母 l 不发音，不要读出 /l/，al 直接发后长音 /ɔː/ 接 /k/。' },
    { qid:'b402_2', type:'audio_pick', prompt:'听目标词，识别 l 不发音的单词：', lexemeId:'en_talk', phoneme:'l 不发音', options:['tall','talk','take','task'], answer:1, explain:'talk /tɔːk/ 与 walk /wɔːk/ 同属一类：字母 l 不发音，a 读后长音 /ɔː/。' },
    { qid:'b402_3', type:'audio_pick', prompt:'听目标词，识别 gh 不发音的单词：', lexemeId:'en_light', phoneme:'gh 不发音', options:['late','lot','light','let'], answer:2, explain:'light /laɪt/ 中 gh 完全不发音，igh 组合发 /aɪ/。' },
    { qid:'b402_4', type:'audio_pick', prompt:'听目标词，识别 gh 不发音的单词：', lexemeId:'en_flight', phoneme:'gh 不发音', options:['flat','float','fleet','flight'], answer:3, explain:'flight /flaɪt/ 中 gh 不发音，直接由 /aɪ/ 过渡到 /t/。' },
    { qid:'b402_5', type:'audio_pick', prompt:'听目标词，识别词中 gh 不发音的单词：', lexemeId:'en_neighbor', phoneme:'gh 不发音', options:['neighbor','never','number','neither'], answer:0, explain:'neighbor /ˈneɪbɚ/ 中 eigh 的 gh 不发音，eigh 整体发双元音 /eɪ/。' },
    { qid:'b402_6', type:'rule_choice', prompt:'关于词尾及词中不发音字母 mb / bt / lk / gh 的规则，哪项表述完全准确？', lexemeId:'en_walk', phoneme:'mb/bt/l/gh 不发音', options:['词尾 mb（climb, thumb）和 bt（doubt, debt）中 b 不发音；walk、talk 中 l 不发音；light、neighbor 中 gh 不发音','walk 和 talk 中的 l 必须重读成暗 /ɫ/','climb 和 doubt 中的 b 必须清晰爆破读出','所有带 gh 的单词里 gh 都永远不发音'], answer:0, explain:'牢记四类高频静音字母：b 不发音（climb, doubt）、l 不发音（walk, talk）、gh 不发音（light, neighbor）。' },
    { qid:'b402_7', type:'mapping_match', prompt:'下面哪一项指出了本关规则中的真实高频例外？', lexemeId:'en_enough', phoneme:'gh/l 例外', options:['enough /ɪˈnʌf/ 中词尾 gh 反而读 /f/；milk /mɪlk/ 中的 l 仍正常发音','walk 和 talk 中的 l 读成 /r/','light 和 night 中的 gh 读成 /ɡ/','climb 中的 m 不发音'], answer:0, explain:'词尾 gh 多数静音（light, flight），但 enough /ɪˈnʌf/ 中读 /f/；l 不发音主要见于 alk/alm（walk, talk），而 milk /mɪlk/ 中 l 正常发暗 /ɫ/。' },
    { qid:'b402_8', type:'dictation', prompt:'听音拼写该单词，注意 l 不发音（音标提示：/tɔːk/）：', lexemeId:'en_talk', phoneme:'l 不发音', answerText:'talk', explain:'talk /tɔːk/：拼写含字母 l，但发音时 l 不发音。' }
  ],

  // EN-B4-03: 常见词尾：-tion / -sion (qCount: 9)
  'EN-B4-03': [
    { qid:'b403_1', type:'audio_pick', prompt:'听目标词，辨认高频词尾 -tion (/ʃən/)：', lexemeId:'en_station', phoneme:'-tion→/ʃən/', options:['station','status','stating','stayed'], answer:0, explain:'station /ˈsteɪʃən/ 词尾 -tion 稳定发清摩擦弱读音节 /ʃən/。' },
    { qid:'b403_2', type:'audio_pick', prompt:'听目标词，辨认元音后浊化词尾 -sion (/ʒən/)：', lexemeId:'en_vision', phoneme:'-sion→/ʒən/', options:['mission','vision','session','lesson'], answer:1, explain:'vision /ˈvɪʒən/ 中 -sion 前是元音 i，因此浊化读 /ʒən/。' },
    { qid:'b403_3', type:'audio_pick', prompt:'听目标词，辨认元音后浊化 -sion (/ʒən/)：', lexemeId:'en_decision', phoneme:'-sion→/ʒən/', options:['discussion','direction','decision','position'], answer:2, explain:'decision /dɪˈsɪʒən/ 重音落在 -sion 前一音节 CI 上，尾音发 /ʒən/。' },
    { qid:'b403_4', type:'audio_pick', prompt:'听目标词，辨认双 s 后清读 -ssion (/ʃən/)：', lexemeId:'en_permission', phoneme:'-ssion→/ʃən/', options:['position','prediction','promotion','permission'], answer:3, explain:'permission /pɚˈmɪʃən/ 中 -sion 前是辅音 s（双写 ss），保持清音 /ʃən/。' },
    { qid:'b403_5', type:'audio_pick', prompt:'听目标词，辨认 -tion 前移重音规律：', lexemeId:'en_information', phoneme:'-tion→/ʃən/', options:['information','introduction','instruction','inspection'], answer:0, explain:'information /ˌɪnfɚˈmeɪʃən/ 主重音精准落在 -tion 紧挨着的前一音节 MA 上。' },
    { qid:'b403_6', type:'stress_pick', prompt:'根据“-tion / -sion 重音前移一格”规律，production 的正确重音划分是？', lexemeId:'en_production', phoneme:'-tion 重音', options:['PRO·duc·tion','pro·DUC·tion','pro·duc·TION','PRO·DUC·tion'], answer:1, explain:'-tion/-sion 是强力“重音磁铁”，主重音稳落在其紧邻的前一音节：pro·DUC·tion /prəˈdʌkʃən/。' },
    { qid:'b403_7', type:'rule_choice', prompt:'关于 -tion 与 -sion 的读音分化及常见例外，哪项正确？', lexemeId:'en_question', phoneme:'-tion/-sion 例外', options:['-tion 常规读 /ʃən/；-sion 在元音/r 后多浊化为 /ʒən/(vision, version)，在辅音/双 s 后读 /ʃən/(permission, extension)；例外：question 中 s+tion 读 /stʃən/','所有 -sion 结尾的词都一律读浊音 /ʒən/','-tion 和 -sion 永远承担单词的主重音','question 的词尾也读作 /ʃən/'], answer:0, explain:'记住三档清晰分工：station /ʃən/、vision /ʒən/、例外 question /ˈkwɛstʃən/。' },
    { qid:'b403_8', type:'mapping_match', prompt:'下列哪一组全部属于“词尾读浊音 /ʒən/”的 -sion 词？', lexemeId:'en_conversion', phoneme:'-sion→/ʒən/', options:['vision, decision, version, revision, conversion','station, attention, production, education','permission, expression, mission, extension','question, suggestion, mention'], answer:0, explain:'vision、decision、version、revision、conversion 均在元音或 r 后接 -sion，全部读 /ʒən/。' },
    { qid:'b403_9', type:'dictation', prompt:'高频词尾听写（音标提示：/ˈsteɪʃən/）：', lexemeId:'en_station', phoneme:'-tion→/ʃən/', answerText:'station', explain:'station /ˈsteɪʃən/：st + a(/eɪ/) + tion(/ʃən/)。' }
  ],

  // EN-B4-04: 常见词尾：-ture / -sure (qCount: 8)
  'EN-B4-04': [
    { qid:'b404_1', type:'audio_pick', prompt:'听目标词，辨认美式卷舌词尾 -ture (/tʃɚ/)：', lexemeId:'en_future', phoneme:'-ture→/tʃɚ/', options:['future','feature','nature','picture'], answer:0, explain:'future /ˈfjuːtʃɚ/ 词尾 -ture 在美音中发清破擦加轻卷舌 /tʃɚ/。' },
    { qid:'b404_2', type:'audio_pick', prompt:'听目标词，辨认词尾 -ture (/tʃɚ/)：', lexemeId:'en_structure', phoneme:'-ture→/tʃɚ/', options:['stricter','structure','scripture','sweater'], answer:1, explain:'structure /ˈstrʌktʃɚ/ 重音在首音节，尾音节 -ture 发 /tʃɚ/。' },
    { qid:'b404_3', type:'audio_pick', prompt:'听目标词，辨认词尾 -ture (/tʃɚ/)：', lexemeId:'en_capture', phoneme:'-ture→/tʃɚ/', options:['chapter','caption','capture','capital'], answer:2, explain:'capture /ˈkæptʃɚ/ 中 -ture 读轻快卷舌 /tʃɚ/，切忌重读成 /tjʊr/。' },
    { qid:'b404_4', type:'audio_pick', prompt:'听目标词，辨认三音节词尾 -ture (/tʃɚ/)：', lexemeId:'en_signature', phoneme:'-ture→/tʃɚ/', options:['signal','significant','similar','signature'], answer:3, explain:'signature /ˈsɪɡnətʃɚ/ 中 g 正常发音 /ɡ/，词尾 -ture 发 /tʃɚ/。' },
    { qid:'b404_5', type:'audio_pick', prompt:'听目标词，辨认双 s 后清读词尾 -ssure (/ʃɚ/)：', lexemeId:'en_pressure', phoneme:'-ssure→/ʃɚ/', options:['pressure','pleasure','measure','treasure'], answer:0, explain:'pressure /ˈprɛʃɚ/ 因词尾是双写 -ssure，发清摩擦轻卷舌 /ʃɚ/。' },
    { qid:'b404_6', type:'rule_choice', prompt:'关于非重读词尾 -ture 与 -sure 的美式读法及例外，哪项正确？', lexemeId:'en_infrastructure', phoneme:'-ture/-sure', options:['非重读 -ture 读 /tʃɚ/(future, structure)；元音后 -sure 多读浊音 /ʒɚ/(measure, pleasure)，双 s 后 -ssure 读清音 /ʃɚ/(pressure)；例外：重读单音节 sure 读 /ʃʊr/','美音中 -ture 尾音不卷舌，一律读 /tʃə/','-sure 无论前面是什么字母都只读 /sʊr/','pressure 中的 -sure 读浊音 /ʒɚ/'], answer:0, explain:'记住非重读规律（-ture→/tʃɚ/、-sure→/ʒɚ/、-ssure→/ʃɚ/）与重读词 sure /ʃʊr/ 的区别。' },
    { qid:'b404_7', type:'mapping_match', prompt:'下面哪一组单词的词尾全部读作美式 /tʃɚ/？', lexemeId:'en_restructure', phoneme:'-ture→/tʃɚ/', options:['future, structure, capture, signature, restructure','vision, decision, version, revision','pressure, sure, station, mission','table, possible, visible, flexible'], answer:0, explain:'五个词均以非重读 -ture 收尾，全部稳定发 /tʃɚ/。' },
    { qid:'b404_8', type:'dictation', prompt:'高频词尾听写（音标提示：/ˈfjuːtʃɚ/）：', lexemeId:'en_future', phoneme:'-ture→/tʃɚ/', answerText:'future', explain:'future /ˈfjuːtʃɚ/：f 后保留 /j/，词尾 -ture 发 /tʃɚ/。' }
  ],

  // EN-B4-05: 常见词尾：-ous / -ble / -ight (qCount: 8)
  'EN-B4-05': [
    { qid:'b405_1', type:'audio_pick', prompt:'听目标词，辨认成音节词尾 -ble (/bəl/)：', lexemeId:'en_table', phoneme:'-ble→/bəl/', options:['table','label','cable','stable'], answer:0, explain:'table /ˈteɪbəl/ 词尾 -ble 发轻弱成音节 /bəl/，结尾舌尖轻抵齿龈发暗 /ɫ/。' },
    { qid:'b405_2', type:'audio_pick', prompt:'听目标词，辨认形容词词尾 -ible (/əbəl/)：', lexemeId:'en_possible', phoneme:'-ble→/bəl/', options:['portable','possible','capable','flexible'], answer:1, explain:'possible /ˈpɑːsəbəl/ 词尾 -ible 轻读不重音，收尾暗 /ɫ/。' },
    { qid:'b405_3', type:'audio_pick', prompt:'听目标词，辨认词尾 -ight (/aɪt/)：', lexemeId:'en_light', phoneme:'-ight→/aɪt/', options:['late','lot','light','lit'], answer:2, explain:'light /laɪt/ 中 -ight 整体发 /aɪt/，gh 静音。' },
    { qid:'b405_4', type:'audio_pick', prompt:'听目标词，辨认词尾 -ight (/aɪt/)：', lexemeId:'en_insight', phoneme:'-ight→/aɪt/', options:['inside','instead','inspect','insight'], answer:3, explain:'insight /ˈɪnsaɪt/ 词尾 -sight 中 gh 不发音，读 /saɪt/。' },
    { qid:'b405_5', type:'audio_pick', prompt:'听目标词，辨认词尾 -able (/əbəl/) 与美式闪音 /ɾ/：', lexemeId:'en_portable', phoneme:'-ble→/bəl/', options:['portable','possible','predictable','reliable'], answer:0, flapHint:true, explain:'portable /ˈpɔːrɾəbəl/ 词尾 -able 弱读 /əbəl/，中间 t 弹成闪音 /ɾ/。' },
    { qid:'b405_6', type:'rule_choice', prompt:'关于高频词尾 -ous、-ble、-ight 的读音规律及常见例外，哪项正确？', lexemeId:'en_flexible', phoneme:'-ous/-ble/-ight', options:['-ous 弱读 /əs/(famous, nervous，切忌读成 /aʊs/)；-ble 轻读 /bəl/(table, flexible)；-ight 稳读 /aɪt/(light, flight)；例外：eigh 如 neighbor 读 /eɪ/','-ous 永远重读成 /aʊs/','-ble 结尾的 e 必须读作 /iː/','-ight 里的 gh 必须读成 /f/'], answer:0, explain:'特别注意形容词后缀 -ous 永远弱读 /əs/（不是 house 的 /aʊs/）；-ble 轻读 /bəl/；-ight 读 /aɪt/。' },
    { qid:'b405_7', type:'mapping_match', prompt:'下列“词尾 → 读音 → 典型例词”全部对应正确的一项是？', lexemeId:'en_visible', phoneme:'-ous/-ble/-ight', options:['-ous→/əs/(famous) · -ble→/bəl/(table, visible) · -ight→/aɪt/(light, night)','-ous→/aʊs/(famous) · -ble→/bliː/(table) · -ight→/ɪɡt/(light)','-ous→/uːs/(nervous) · -ble→/bʌl/(able) · -ight→/eɪt/(right)','-ous→/oʊs/(serious) · -ble→/beɪl/(possible) · -ight→/ɔːt/(flight)'], answer:0, explain:'见 -ous 秒读 /əs/，见 -ble 轻读 /bəl/，见 -ight 整体读 /aɪt/。' },
    { qid:'b405_8', type:'dictation', prompt:'词尾听写（音标提示：/ˈteɪbəl/）：', lexemeId:'en_table', phoneme:'-ble→/bəl/', answerText:'table', explain:'table /ˈteɪbəl/：ta(/teɪ/) + ble(/bəl/)。' }
  ],

  // EN-B4-06: 单元复习：静音字母与高频词尾 (qCount: 12)
  'EN-B4-06': [
    { qid:'b406_1', type:'audio_pick', prompt:'综合听辨（词首 kn 静音 k）：选出你听到的单词：', lexemeId:'en_know', phoneme:'kn→/n/', options:['know','now','no','glow'], answer:0, explain:'know /noʊ/ 词首 k 不发音，注意与 no 同音。' },
    { qid:'b406_2', type:'audio_pick', prompt:'综合听辨（词首 wr 静音 w）：选出你听到的单词：', lexemeId:'en_write', phoneme:'wr→/r/', options:['white','write','wait','wide'], answer:1, explain:'write /raɪt/ 词首 w 不发音。' },
    { qid:'b406_3', type:'audio_pick', prompt:'综合听辨（词尾 gn 静音 g）：选出你听到的单词：', lexemeId:'en_design', phoneme:'gn→/n/', options:['decide','desire','design','device'], answer:2, explain:'design /dɪˈzaɪn/ 中字母 g 不发音。' },
    { qid:'b406_4', type:'audio_pick', prompt:'综合听辨（l 不发音）：选出你听到的单词：', lexemeId:'en_walk', phoneme:'l 不发音', options:['work','wall','wake','walk'], answer:3, explain:'walk /wɔːk/ 中字母 l 不发音，al 读后长音 /ɔː/。' },
    { qid:'b406_5', type:'audio_pick', prompt:'综合听辨（-sion 浊读 /ʒən/）：选出你听到的单词：', lexemeId:'en_vision', phoneme:'-sion→/ʒən/', options:['vision','mission','version','session'], answer:0, explain:'vision /ˈvɪʒən/ 中元音后的 -sion 浊化读 /ʒən/。' },
    { qid:'b406_6', type:'audio_pick', prompt:'综合听辨（-ture 卷舌 /tʃɚ/）：选出你听到的单词：', lexemeId:'en_future', phoneme:'-ture→/tʃɚ/', options:['feature','future','nature','capture'], answer:1, explain:'future /ˈfjuːtʃɚ/ 词尾 -ture 发美式卷舌 /tʃɚ/。' },
    { qid:'b406_7', type:'audio_pick', prompt:'综合听辨（-ight 静音 gh）：选出你听到的单词：', lexemeId:'en_flight', phoneme:'-ight→/aɪt/', options:['flat','fleet','flight','float'], answer:2, explain:'flight /flaɪt/ 中 -ight 读 /aɪt/，gh 静音。' },
    { qid:'b406_8', type:'audio_pick', prompt:'综合听辨（-ble 轻读 /bəl/）：选出你听到的单词：', lexemeId:'en_reliable', phoneme:'-ble→/bəl/', options:['available','acceptable','readable','reliable'], answer:3, explain:'reliable /rɪˈlaɪəbəl/ 词尾 -able 轻读 /əbəl/。' },
    { qid:'b406_9', type:'mapping_match', prompt:'下列全部“静音字母”说明无误的一项是？', lexemeId:'en_talk', phoneme:'静音字母全检', options:['know(k不发音) · write(w不发音) · design(g不发音) · walk/talk(l不发音) · light(gh不发音)','know(n不发音) · write(r不发音) · walk(k不发音) · light(t不发音)','signal(g不发音) · milk(l不发音) · enough(gh不发音)','design(s不发音) · flight(f不发音) · talk(t不发音)'], answer:0, explain:'精准避开所有静音雷区，同时记住 signal(g 发音)、milk(l 发音)、enough(gh 读 /f/) 三个对照例外。' },
    { qid:'b406_10', type:'stress_pick', prompt:'根据词尾重音规律，选出 attention 的正确重音音节：', lexemeId:'en_attention', phoneme:'-tion 重音', options:['AT·ten·tion','at·TEN·tion','at·ten·TION','AT·TEN·tion'], answer:1, explain:'-tion 前一音节重读：at·TEN·tion /əˈtɛnʃən/。' },
    { qid:'b406_11', type:'dictation', prompt:'单元综合听写（音标提示：/wɔːk/，注意 l 不发音）：', lexemeId:'en_walk', phoneme:'l 不发音', answerText:'walk', explain:'walk /wɔːk/：拼写含不发音的 l。' },
    { qid:'b406_12', type:'dictation', prompt:'单元综合听写（音标提示：/ˈvɪʒən/）：', lexemeId:'en_vision', phoneme:'-sion→/ʒən/', answerText:'vision', explain:'vision /ˈvɪʒən/：词根 vis + -ion 浊读 /ʒən/。' }
  ]
};