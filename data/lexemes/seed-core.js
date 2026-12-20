// ============================================================
// CONTENT SEED: 批次 2.0 核心种子词库 + 样例精编题 + 原听说读演示素材
// 全站美式音标统一 /ɛ/、保留 ː；一词多义配例句义项；同形异读分条目；马来语派生词含词根提示
// ============================================================

export const SEED_LEXEMES = [
  { id:'en_sit', lang:'en', lemma:'sit', ipa:'/sɪt/', syllables:'SIT', pos:'v.', glosses:['坐下'], examples:[{text:'Please sit here.', translation:'请坐这里。', gloss:'坐下'}], cefr:'A1', tags:['ipa','/ɪ/'], source:'builtin' },
  { id:'en_set', lang:'en', lemma:'set', ipa:'/sɛt/', syllables:'SET', pos:'v.', glosses:['设定；设置','放置'], examples:[{text:'Set your daily goal first.', translation:'先设定你的每日目标。', gloss:'设定；设置'}], cefr:'A1', tags:['ipa','/ɛ/'], source:'builtin' },
  { id:'en_sheep', lang:'en', lemma:'sheep', ipa:'/ʃiːp/', syllables:'SHEEP', pos:'n.', glosses:['绵羊'], examples:[{text:'I saw ten sheep on the hill.', translation:'我看见山坡上有十只绵羊。', gloss:'绵羊'}], cefr:'A1', tags:['ipa','/iː/'], source:'builtin' },
  { id:'en_ship', lang:'en', lemma:'ship', ipa:'/ʃɪp/', syllables:'SHIP', pos:'n.', glosses:['船','发货'], examples:[{text:'The ship arrived this morning.', translation:'这艘船今天早上到了。', gloss:'船'}], cefr:'A1', tags:['ipa','/ɪ/'], source:'builtin' },
  { id:'en_seat', lang:'en', lemma:'seat', ipa:'/siːt/', syllables:'SEAT', pos:'n.', glosses:['座位'], examples:[{text:'Is this seat taken?', translation:'这个座位有人吗？', gloss:'座位'}], cefr:'A1', tags:['ipa','/iː/'], source:'builtin' },
  { id:'en_bed', lang:'en', lemma:'bed', ipa:'/bɛd/', syllables:'BED', pos:'n.', glosses:['床'], examples:[{text:'Go to bed before midnight.', translation:'午夜前去睡觉。', gloss:'床'}], cefr:'A1', tags:['ipa','/ɛ/'], source:'builtin' },
  { id:'en_bad', lang:'en', lemma:'bad', ipa:'/bæd/', syllables:'BAD', pos:'adj.', glosses:['坏的；糟糕的'], examples:[{text:'The weather is bad today.', translation:'今天天气很糟糕。', gloss:'坏的；糟糕的'}], cefr:'A1', tags:['ipa','/æ/'], source:'builtin' },
  { id:'en_pen', lang:'en', lemma:'pen', ipa:'/pɛn/', syllables:'PEN', pos:'n.', glosses:['钢笔；圆珠笔'], examples:[{text:'Can I borrow your pen?', translation:'我能借一下你的笔吗？', gloss:'钢笔；圆珠笔'}], cefr:'A1', tags:['ipa','/ɛ/'], source:'builtin' },
  { id:'en_pain', lang:'en', lemma:'pain', ipa:'/peɪn/', syllables:'PAIN', pos:'n.', glosses:['疼痛'], examples:[{text:'I have a pain in my back.', translation:'我后背疼。', gloss:'疼痛'}], cefr:'A2', tags:['ipa','/eɪ/'], source:'builtin' },
  { id:'en_cup', lang:'en', lemma:'cup', ipa:'/kʌp/', syllables:'CUP', pos:'n.', glosses:['杯子'], examples:[{text:'A cup of hot coffee, please.', translation:'请给我一杯热咖啡。', gloss:'杯子'}], cefr:'A1', tags:['ipa','/ʌ/'], source:'builtin' },
  { id:'en_cop', lang:'en', lemma:'cop', ipa:'/kɑːp/', syllables:'COP', pos:'n.', glosses:['警察（口语）'], examples:[{text:'The cop directed traffic smoothly.', translation:'警察顺畅地指挥着交通。', gloss:'警察（口语）'}], cefr:'A2', tags:['ipa','/ɑː/'], source:'builtin' },
  { id:'en_hot', lang:'en', lemma:'hot', ipa:'/hɑːt/', syllables:'HOT', pos:'adj.', glosses:['热的','辣的'], examples:[{text:'It is very hot outside today.', translation:'今天外面非常热。', gloss:'热的'}], cefr:'A1', tags:['ipa','/ɑː/'], source:'builtin' },
  { id:'en_hut', lang:'en', lemma:'hut', ipa:'/hʌt/', syllables:'HUT', pos:'n.', glosses:['小屋'], examples:[{text:'We rested in a wooden hut.', translation:'我们在一个小木屋里休息。', gloss:'小屋'}], cefr:'A2', tags:['ipa','/ʌ/'], source:'builtin' },
  { id:'en_full', lang:'en', lemma:'full', ipa:'/fʊl/', syllables:'FULL', pos:'adj.', glosses:['满的','饱的'], examples:[{text:'I am full after lunch.', translation:'午饭后我吃饱了。', gloss:'饱的'}], cefr:'A1', tags:['ipa','/ʊ/','/ɫ/'], source:'builtin' },
  { id:'en_fool', lang:'en', lemma:'fool', ipa:'/fuːl/', syllables:'FOOL', pos:'n.', glosses:['傻瓜'], examples:[{text:'Do not act like a fool.', translation:'别表现得像个傻瓜。', gloss:'傻瓜'}], cefr:'A2', tags:['ipa','/uː/'], source:'builtin' },
  { id:'en_look', lang:'en', lemma:'look', ipa:'/lʊk/', syllables:'LOOK', pos:'v.', glosses:['看','看起来'], examples:[{text:'Look at the phonetic chart.', translation:'看这张音标表。', gloss:'看'}], cefr:'A1', tags:['ipa','/ʊ/'], source:'builtin' },
  { id:'en_about', lang:'en', lemma:'about', ipa:'/əˈbaʊt/', syllables:'a·BOUT', pos:'prep.', glosses:['关于','大约'], examples:[{text:'Tell me about your plan.', translation:'跟我说说你的计划。', gloss:'关于'}], cefr:'A1', tags:['ipa','/ə/'], source:'builtin' },
  { id:'en_bird', lang:'en', lemma:'bird', ipa:'/bɝd/', syllables:'BIRD', pos:'n.', glosses:['鸟'], examples:[{text:'A small bird sang outside.', translation:'一只小鸟在外面唱歌。', gloss:'鸟'}], cefr:'A1', tags:['ipa','/ɝ/'], source:'builtin' },
  { id:'en_bud', lang:'en', lemma:'bud', ipa:'/bʌd/', syllables:'BUD', pos:'n.', glosses:['花蕾；嫩芽'], examples:[{text:'The rose bud opened today.', translation:'玫瑰花蕾今天绽放了。', gloss:'花蕾；嫩芽'}], cefr:'B1', tags:['ipa','/ʌ/'], source:'builtin' },
  { id:'en_work', lang:'en', lemma:'work', ipa:'/wɝk/', syllables:'WORK', pos:'v.', glosses:['工作','运转'], examples:[{text:'I work in Kuala Lumpur.', translation:'我在吉隆坡工作。', gloss:'工作'}], cefr:'A1', tags:['ipa','/ɝ/'], source:'builtin' },
  { id:'en_teacher', lang:'en', lemma:'teacher', ipa:'/ˈtiːtʃɚ/', syllables:'TEA·cher', pos:'n.', glosses:['老师'], morphology:{root:'teach(教)', suffix:'-er(人)'}, examples:[{text:'Our teacher speaks clearly.', translation:'我们的老师说话很清晰。', gloss:'老师'}], cefr:'A1', tags:['ipa','/ɚ/'], source:'builtin' },
  { id:'en_water', lang:'en', lemma:'water', ipa:'/ˈwɔːɾɚ/', syllables:'WA·ter', pos:'n.', glosses:['水'], examples:[{text:'Drink warm water every morning.', translation:'每天早上喝温水。', gloss:'水'}], cefr:'A1', tags:['ipa','/ɾ/','flap-t'], source:'builtin' },
  { id:'en_better', lang:'en', lemma:'better', ipa:'/ˈbɛɾɚ/', syllables:'BET·ter', pos:'adj.', glosses:['更好的'], examples:[{text:'Your pronunciation sounds much better.', translation:'你的发音听起来好多了。', gloss:'更好的'}], cefr:'A1', tags:['ipa','/ɾ/','flap-t'], source:'builtin' },
  { id:'en_duty', lang:'en', lemma:'duty', ipa:'/ˈduːɾi/', syllables:'DU·ty', pos:'n.', glosses:['职责；义务','关税'], examples:[{text:'It is my duty to check the list.', translation:'核对清单是我的职责。', gloss:'职责；义务'}], cefr:'B1', tags:['phonics','yod-dropping','flap-t'], source:'builtin' },
  { id:'en_news', lang:'en', lemma:'news', ipa:'/nuːz/', syllables:'NEWS', pos:'n.', glosses:['新闻；消息'], examples:[{text:'I listen to English news while driving.', translation:'我开车时听英文新闻。', gloss:'新闻；消息'}], cefr:'A1', tags:['phonics','yod-dropping'], source:'builtin' },
  { id:'en_pig', lang:'en', lemma:'pig', ipa:'/pɪɡ/', syllables:'PIG', pos:'n.', glosses:['猪'], examples:[{text:'The story is about three little pigs.', translation:'这个故事是关于三只小猪的。', gloss:'猪'}], cefr:'A1', tags:['ipa','/p/'], source:'builtin' },
  { id:'en_big', lang:'en', lemma:'big', ipa:'/bɪɡ/', syllables:'BIG', pos:'adj.', glosses:['大的'], examples:[{text:'That is a big step forward.', translation:'那是向前迈出的一大步。', gloss:'大的'}], cefr:'A1', tags:['ipa','/b/'], source:'builtin' },
  { id:'en_ten', lang:'en', lemma:'ten', ipa:'/tɛn/', syllables:'TEN', pos:'num.', glosses:['十'], examples:[{text:'Let us study for ten minutes.', translation:'我们学十分钟吧。', gloss:'十'}], cefr:'A1', tags:['ipa','/t/'], source:'builtin' },
  { id:'en_den', lang:'en', lemma:'den', ipa:'/dɛn/', syllables:'DEN', pos:'n.', glosses:['兽穴；小书房'], examples:[{text:'The fox returned to its den.', translation:'狐狸回到了它的洞穴。', gloss:'兽穴；小书房'}], cefr:'B1', tags:['ipa','/d/'], source:'builtin' },
  { id:'en_cap', lang:'en', lemma:'cap', ipa:'/kæp/', syllables:'CAP', pos:'n.', glosses:['鸭舌帽','瓶盖'], examples:[{text:'He wore a blue cap.', translation:'他戴着一顶蓝色鸭舌帽。', gloss:'鸭舌帽'}], cefr:'A1', tags:['ipa','/k/'], source:'builtin' },
  { id:'en_gap', lang:'en', lemma:'gap', ipa:'/ɡæp/', syllables:'GAP', pos:'n.', glosses:['缺口；差距'], examples:[{text:'Mind the gap when boarding.', translation:'上车时小心站台缝隙。', gloss:'缺口；差距'}], cefr:'A2', tags:['ipa','/ɡ/'], source:'builtin' },
  { id:'en_bath', lang:'en', lemma:'bath', ipa:'/bæθ/', syllables:'BATH', pos:'n.', glosses:['沐浴；洗澡'], examples:[{text:'I took a warm bath tonight.', translation:'我今晚洗了个热水澡。', gloss:'沐浴；洗澡'}], cefr:'A1', tags:['ipa','/θ/'], source:'builtin' },
  { id:'en_bathe', lang:'en', lemma:'bathe', ipa:'/beɪð/', syllables:'BATHE', pos:'v.', glosses:['给……洗澡；沐浴'], examples:[{text:'She bathed the puppy gently.', translation:'她温柔地给小狗洗了澡。', gloss:'给……洗澡；沐浴'}], cefr:'B1', tags:['ipa','/ð/'], source:'builtin' },
  { id:'en_breath', lang:'en', lemma:'breath', ipa:'/brɛθ/', syllables:'BREATH', pos:'n.', glosses:['呼吸；一口气'], examples:[{text:'Take a deep breath and try again.', translation:'深吸一口气再试一次。', gloss:'呼吸；一口气'}], cefr:'A2', tags:['ipa','/θ/'], source:'builtin' },
  { id:'en_breathe', lang:'en', lemma:'breathe', ipa:'/briːð/', syllables:'BREATHE', pos:'v.', glosses:['呼吸'], examples:[{text:'Breathe slowly before you speak.', translation:'开口前慢慢呼吸。', gloss:'呼吸'}], cefr:'A2', tags:['ipa','/ð/'], source:'builtin' },
  { id:'en_cloth', lang:'en', lemma:'cloth', ipa:'/klɔːθ/', syllables:'CLOTH', pos:'n.', glosses:['布；抹布'], examples:[{text:'Wipe the desk with a clean cloth.', translation:'用干净的抹布擦桌子。', gloss:'布；抹布'}], cefr:'A2', tags:['ipa','/θ/'], source:'builtin' },
  { id:'en_clothe', lang:'en', lemma:'clothe', ipa:'/kloʊð/', syllables:'CLOTHE', pos:'v.', glosses:['给……穿衣'], examples:[{text:'They worked hard to feed and clothe the kids.', translation:'他们努力工作供孩子们吃穿。', gloss:'给……穿衣'}], cefr:'B2', tags:['ipa','/ð/'], source:'builtin' },
  { id:'en_think', lang:'en', lemma:'think', ipa:'/θɪŋk/', syllables:'THINK', pos:'v.', glosses:['思考；认为'], examples:[{text:'Think before you answer.', translation:'回答前先想一想。', gloss:'思考；认为'}], cefr:'A1', tags:['ipa','/θ/'], source:'builtin' },
  { id:'en_sink', lang:'en', lemma:'sink', ipa:'/sɪŋk/', syllables:'SINK', pos:'n.', glosses:['水槽；水池','下沉'], examples:[{text:'Put the cups in the kitchen sink.', translation:'把杯子放进厨房水槽里。', gloss:'水槽；水池'}], cefr:'A2', tags:['ipa','/s/'], source:'builtin' },
  { id:'en_see', lang:'en', lemma:'see', ipa:'/siː/', syllables:'SEE', pos:'v.', glosses:['看见','明白'], examples:[{text:'I see what you mean.', translation:'我明白你的意思。', gloss:'明白'}], cefr:'A1', tags:['ipa','/s/'], source:'builtin' },
  { id:'en_she', lang:'en', lemma:'she', ipa:'/ʃiː/', syllables:'SHE', pos:'pron.', glosses:['她'], examples:[{text:'She practices English every night.', translation:'她每晚都练习英语。', gloss:'她'}], cefr:'A1', tags:['ipa','/ʃ/'], source:'builtin' },
  { id:'en_zip', lang:'en', lemma:'zip', ipa:'/zɪp/', syllables:'ZIP', pos:'n.', glosses:['拉链'], examples:[{text:'The zip on my bag broke.', translation:'我包上的拉链坏了。', gloss:'拉链'}], cefr:'A2', tags:['ipa','/z/'], source:'builtin' },
  { id:'en_best', lang:'en', lemma:'best', ipa:'/bɛst/', syllables:'BEST', pos:'adj.', glosses:['最好的'], examples:[{text:'This is the best coffee shop nearby.', translation:'这是附近最好的咖啡馆。', gloss:'最好的'}], cefr:'A1', tags:['ipa','/b/'], source:'builtin' },
  { id:'en_vest', lang:'en', lemma:'vest', ipa:'/vɛst/', syllables:'VEST', pos:'n.', glosses:['背心；马甲'], examples:[{text:'Wear a reflective vest at night.', translation:'晚上穿反光背心。', gloss:'背心；马甲'}], cefr:'A2', tags:['ipa','/v/'], source:'builtin' },
  { id:'en_fan', lang:'en', lemma:'fan', ipa:'/fæn/', syllables:'FAN', pos:'n.', glosses:['风扇','粉丝'], examples:[{text:'Turn on the ceiling fan, please.', translation:'请打开吊扇。', gloss:'风扇'}], cefr:'A1', tags:['ipa','/f/'], source:'builtin' },
  { id:'en_van', lang:'en', lemma:'van', ipa:'/væn/', syllables:'VAN', pos:'n.', glosses:['厢式货车'], examples:[{text:'The delivery van arrived early.', translation:'送货面包车提前到了。', gloss:'厢式货车'}], cefr:'A2', tags:['ipa','/v/'], source:'builtin' },
  { id:'en_light', lang:'en', lemma:'light', ipa:'/laɪt/', syllables:'LIGHT', pos:'n.', glosses:['光；灯','轻的'], examples:[{text:'Turn off the light before leaving.', translation:'离开前关灯。', gloss:'光；灯'}], cefr:'A1', tags:['ipa','/l/'], source:'builtin' },
  { id:'en_right', lang:'en', lemma:'right', ipa:'/raɪt/', syllables:'RIGHT', pos:'adj.', glosses:['正确的','右边的'], examples:[{text:'Your answer is right.', translation:'你的答案是正确的。', gloss:'正确的'}], cefr:'A1', tags:['ipa','/r/'], source:'builtin' },
  { id:'en_sin', lang:'en', lemma:'sin', ipa:'/sɪn/', syllables:'SIN', pos:'n.', glosses:['过错；罪过'], examples:[{text:'It is a sin to waste good food.', translation:'浪费好食物太可惜了。', gloss:'过错；罪过'}], cefr:'B1', tags:['ipa','/n/'], source:'builtin' },
  { id:'en_sing', lang:'en', lemma:'sing', ipa:'/sɪŋ/', syllables:'SING', pos:'v.', glosses:['唱歌'], examples:[{text:'They sing together every Friday.', translation:'他们每周五一起唱歌。', gloss:'唱歌'}], cefr:'A1', tags:['ipa','/ŋ/'], source:'builtin' },
  { id:'en_make', lang:'en', lemma:'make', ipa:'/meɪk/', syllables:'MAKE', pos:'v.', glosses:['制作；制定'], examples:[{text:'Let us make a study plan.', translation:'我们来制定一个学习计划。', gloss:'制作；制定'}], cefr:'A1', tags:['phonics','a_e'], source:'builtin' },
  { id:'en_time', lang:'en', lemma:'time', ipa:'/taɪm/', syllables:'TIME', pos:'n.', glosses:['时间','次数'], examples:[{text:'Take your time and read aloud.', translation:'慢慢来，大声读出来。', gloss:'时间'}], cefr:'A1', tags:['phonics','i_e'], source:'builtin' },
  { id:'en_voice', lang:'en', lemma:'voice', ipa:'/vɔɪs/', syllables:'VOICE', pos:'n.', glosses:['声音；嗓音'], examples:[{text:'Pick a natural US voice in settings.', translation:'在设置里选一个自然的美音语音。', gloss:'声音；嗓音'}], cefr:'A2', tags:['ipa','/ɔɪ/'], source:'builtin' },
  { id:'en_now', lang:'en', lemma:'now', ipa:'/naʊ/', syllables:'NOW', pos:'adv.', glosses:['现在'], examples:[{text:'Start reviewing right now.', translation:'现在就开始复习吧。', gloss:'现在'}], cefr:'A1', tags:['ipa','/aʊ/'], source:'builtin' },
  { id:'en_no', lang:'en', lemma:'no', ipa:'/noʊ/', syllables:'NO', pos:'adv.', glosses:['不；没有'], examples:[{text:'No problem, we can do it later.', translation:'没问题，我们可以稍后处理。', gloss:'不；没有'}], cefr:'A1', tags:['ipa','/oʊ/'], source:'builtin' },
  { id:'en_cute', lang:'en', lemma:'cute', ipa:'/kjuːt/', syllables:'CUTE', pos:'adj.', glosses:['可爱的'], examples:[{text:'That cat is really cute.', translation:'那只猫真可爱。', gloss:'可爱的'}], cefr:'A1', tags:['phonics','u_e'], source:'builtin' },
  { id:'en_rule', lang:'en', lemma:'rule', ipa:'/ruːl/', syllables:'RULE', pos:'n.', glosses:['规则；规律'], examples:[{text:'This spelling rule is easy to remember.', translation:'这条拼写规律很容易记。', gloss:'规则；规律'}], cefr:'A2', tags:['phonics','u_e'], source:'builtin' },
  { id:'en_tune', lang:'en', lemma:'tune', ipa:'/tuːn/', syllables:'TUNE', pos:'n.', glosses:['曲调；旋律'], examples:[{text:'She hummed a cheerful tune.', translation:'她哼着轻快的曲调。', gloss:'曲调；旋律'}], cefr:'B1', tags:['phonics','u_e','yod-dropping'], source:'builtin' },
  { id:'en_chair', lang:'en', lemma:'chair', ipa:'/tʃɛr/', syllables:'CHAIR', pos:'n.', glosses:['椅子'], examples:[{text:'Pull up a chair and sit down.', translation:'拉把椅子坐下吧。', gloss:'椅子'}], cefr:'A1', tags:['phonics','air'], source:'builtin' },
  { id:'en_job', lang:'en', lemma:'job', ipa:'/dʒɑːb/', syllables:'JOB', pos:'n.', glosses:['工作；岗位'], examples:[{text:'Good job finishing this unit!', translation:'完成这一单元做得真棒！', gloss:'工作；岗位'}], cefr:'A1', tags:['ipa','/dʒ/'], source:'builtin' },
  { id:'en_sure', lang:'en', lemma:'sure', ipa:'/ʃʊr/', syllables:'SURE', pos:'adj.', glosses:['确信的；当然'], examples:[{text:'Sure, I can help you check it.', translation:'当然，我可以帮你核对一下。', gloss:'确信的；当然'}], cefr:'A1', tags:['phonics','ure'], source:'builtin' },
  { id:'en_know', lang:'en', lemma:'know', ipa:'/noʊ/', syllables:'KNOW', pos:'v.', glosses:['知道；认识'], examples:[{text:'Do you know this phonics rule?', translation:'你知道这条自然拼读规律吗？', gloss:'知道；认识'}], cefr:'A1', tags:['phonics','silent-k'], source:'builtin' },
  { id:'en_future', lang:'en', lemma:'future', ipa:'/ˈfjuːtʃɚ/', syllables:'FU·ture', pos:'n.', glosses:['未来'], examples:[{text:'Daily practice shapes your future.', translation:'每天的练习塑造你的未来。', gloss:'未来'}], cefr:'A2', tags:['phonics','-ture'], source:'builtin' },
  { id:'en_important', lang:'en', lemma:'important', ipa:'/ɪmˈpɔːrtənt/', syllables:'im·POR·tant', pos:'adj.', glosses:['重要的'], morphology:{prefix:'im-(向内)', root:'port(搬运/承载)', suffix:'-ant(形容词)'}, family:['en_export'], examples:[{text:'Stress placement is very important.', translation:'重音位置非常重要。', gloss:'重要的'}], cefr:'A1', tags:['root-port','cefr-a1'], source:'builtin' },
  { id:'en_export', lang:'en', lemma:'export', ipa:'/ɪkˈspɔːrt/', syllables:'ex·PORT', pos:'v.', glosses:['导出','出口'], morphology:{prefix:'ex-(向外)', root:'port(搬运)'}, family:['en_important'], examples:[{text:'Export your JSON backup regularly.', translation:'定期导出你的 JSON 备份。', gloss:'导出'}], cefr:'B1', tags:['root-port','cefr-b1'], source:'builtin' },
  { id:'en_vision', lang:'en', lemma:'vision', ipa:'/ˈvɪʒən/', syllables:'VI·sion', pos:'n.', glosses:['视力；视野','愿景'], morphology:{root:'vis(看)', suffix:'-ion(名词)'}, examples:[{text:'She has a clear vision for the product.', translation:'她对产品有清晰的愿景。', gloss:'愿景'}], cefr:'B1', tags:['root-vis','/ʒ/'], source:'builtin' },
  { id:'en_present_n', lang:'en', lemma:'present', ipa:'/ˈprɛzənt/', syllables:'PRE·sent', pos:'n.', glosses:['礼物','现在'], morphology:{prefix:'pre-(在…前)', root:'sent(存在)'}, family:['en_present_v'], examples:[{text:'I bought a birthday present for my friend.', translation:'我给朋友买了一份生日礼物。', gloss:'礼物'}], cefr:'A1', tags:['homograph','stress'], source:'builtin' },
  { id:'en_present_v', lang:'en', lemma:'present', ipa:'/prɪˈzɛnt/', syllables:'pre·SENT', pos:'v.', glosses:['展示；呈现'], morphology:{prefix:'pre-(在…前)', root:'sent(存在)'}, family:['en_present_n'], examples:[{text:'He will present the report tomorrow.', translation:'他明天将展示这份报告。', gloss:'展示；呈现'}], cefr:'B1', tags:['homograph','stress'], source:'builtin' },

  // --- BM 种子词（派生词均带词根提示，带待核对标签）---
  { id:'bm_makan', lang:'ms', lemma:'makan', ipa:'/ma.kan/', syllables:'MA·kan', pos:'v.', glosses:['吃 (eat)'], family:['bm_makanan'], examples:[{text:'Sudah makan tengah hari?', translation:'吃午饭了吗？', gloss:'吃 (eat)'}], cefr:'A1', tags:['daily','待核对'], source:'builtin', needsReview:true },
  { id:'bm_makanan', lang:'ms', lemma:'makanan', ipa:'/ma.ka.nan/', syllables:'ma·KA·nan', pos:'n.', glosses:['食物（词根 makan）'], morphology:{root:'makan(吃)', suffix:'-an(事物)'}, family:['bm_makan'], examples:[{text:'Makanan di kedai ini sedap.', translation:'这家店的食物很好吃。', gloss:'食物（词根 makan）'}], cefr:'A1', tags:['affix','待核对'], source:'builtin', needsReview:true },
  { id:'bm_minum', lang:'ms', lemma:'minum', ipa:'/mi.num/', syllables:'MI·num', pos:'v.', glosses:['喝 (drink)'], examples:[{text:'Saya mahu minum teh tarik kurang manis.', translation:'我想喝少糖拉茶。', gloss:'喝 (drink)'}], cefr:'A1', tags:['daily','待核对'], source:'builtin', needsReview:true },
  { id:'bm_nama', lang:'ms', lemma:'nama', ipa:'/na.ma/', syllables:'NA·ma', pos:'n.', glosses:['名字 (name)'], examples:[{text:'Nama saya Peixiang.', translation:'我的名字是佩翔。', gloss:'名字 (name)'}], cefr:'A1', tags:['daily','待核对'], source:'builtin', needsReview:true },
  { id:'bm_besar', lang:'ms', lemma:'besar', ipa:'/bə.sar/', syllables:'be·SAR', pos:'adj.', glosses:['大的 (big)'], examples:[{text:'Bilik ini sangat besar.', translation:'这间房非常大。', gloss:'大的 (big)'}], cefr:'A1', tags:['e-pepet','待核对'], source:'builtin', needsReview:true },
  { id:'bm_meja', lang:'ms', lemma:'meja', ipa:'/me.dʒa/', syllables:'ME·ja', pos:'n.', glosses:['桌子 (table)'], examples:[{text:'Letak buku di atas meja.', translation:'把书放在桌子上。', gloss:'桌子 (table)'}], cefr:'A1', tags:['e-taling','待核对'], source:'builtin', needsReview:true },
  { id:'bm_kedai', lang:'ms', lemma:'kedai', ipa:'/kə.dai/', syllables:'ke·DAI', pos:'n.', glosses:['商店；店铺 (shop)'], examples:[{text:'Kedai makan itu buka sampai malam.', translation:'那家餐馆营业到晚上。', gloss:'商店；店铺 (shop)'}], cefr:'A1', tags:['daily','待核对'], source:'builtin', needsReview:true },
  { id:'bm_terima', lang:'ms', lemma:'terima', ipa:'/tə.ri.ma/', syllables:'te·RI·ma', pos:'v.', glosses:['接收；收到 (receive)'], examples:[{text:'Terima kasih banyak.', translation:'非常感谢。', gloss:'接收；收到 (receive)'}], cefr:'A1', tags:['daily','待核对'], source:'builtin', needsReview:true },
  { id:'bm_tolong', lang:'ms', lemma:'tolong', ipa:'/to.loŋ/', syllables:'TO·long', pos:'v.', glosses:['帮忙；请 (help/please)'], examples:[{text:'Boleh tolong hantar ke lobi?', translation:'能帮忙送到大堂吗？', gloss:'帮忙；请 (help/please)'}], cefr:'A1', tags:['daily','待核对'], source:'builtin', needsReview:true },
  { id:'bm_cari', lang:'ms', lemma:'cari', ipa:'/tʃa.ri/', syllables:'CA·ri', pos:'v.', glosses:['寻找 (search)'], examples:[{text:'Saya cari bilik sewa dekat MRT.', translation:'我在找靠近地铁站的出租房。', gloss:'寻找 (search)'}], cefr:'A1', tags:['consonant-c','待核对'], source:'builtin', needsReview:true },
  { id:'bm_banyak', lang:'ms', lemma:'banyak', ipa:'/ba.ɲaʔ/', syllables:'BA·nyak', pos:'adj.', glosses:['很多 (many/much)'], examples:[{text:'Hari ini banyak pesanan.', translation:'今天有很多订单。', gloss:'很多 (many/much)'}], cefr:'A1', tags:['ny','k-glottal','待核对'], source:'builtin', needsReview:true },
  { id:'bm_syarikat', lang:'ms', lemma:'syarikat', ipa:'/ʃa.ri.kat/', syllables:'sya·RI·kat', pos:'n.', glosses:['公司 (company)'], examples:[{text:'Dia bekerja di syarikat teknologi.', translation:'他在一家科技公司工作。', gloss:'公司 (company)'}], cefr:'A2', tags:['sy','待核对'], source:'builtin', needsReview:true },
  { id:'bm_beli', lang:'ms', lemma:'beli', ipa:'/bə.li/', syllables:'BE·li', pos:'v.', glosses:['买 (buy)'], family:['bm_membeli'], examples:[{text:'Saya mahu beli kopi panas.', translation:'我想买热咖啡。', gloss:'买 (buy)'}], cefr:'A1', tags:['daily','待核对'], source:'builtin', needsReview:true },
  { id:'bm_membeli', lang:'ms', lemma:'membeli', ipa:'/məm.bə.li/', syllables:'mem·BE·li', pos:'v.', glosses:['买（词根 beli）'], morphology:{prefix:'mem-(主动动词)', root:'beli(买)'}, family:['bm_beli'], examples:[{text:'Dia membeli buah di pasar.', translation:'她在市场买水果。', gloss:'买（词根 beli）'}], cefr:'A1', tags:['meN-','待核对'], source:'builtin', needsReview:true },
  { id:'bm_ajar', lang:'ms', lemma:'ajar', ipa:'/a.dʒar/', syllables:'A·jar', pos:'v.', glosses:['教 (teach)'], family:['bm_belajar','bm_mengajar','bm_pelajar','bm_pelajaran'], examples:[{text:'Ajar saya bahasa Melayu.', translation:'教我马来语吧。', gloss:'教 (teach)'}], cefr:'A1', tags:['root-ajar','待核对'], source:'builtin', needsReview:true },
  { id:'bm_belajar', lang:'ms', lemma:'belajar', ipa:'/bə.la.dʒar/', syllables:'be·LA·jar', pos:'v.', glosses:['学习（词根 ajar）'], morphology:{prefix:'ber-(特例变 bel-)', root:'ajar(教)'}, family:['bm_ajar','bm_mengajar','bm_pelajar','bm_pelajaran'], examples:[{text:'Saya belajar bahasa setiap hari.', translation:'我每天学习语言。', gloss:'学习（词根 ajar）'}], cefr:'A1', tags:['ber-','root-ajar','待核对'], source:'builtin', needsReview:true },
  { id:'bm_mengajar', lang:'ms', lemma:'mengajar', ipa:'/mə.ŋa.dʒar/', syllables:'me·NGA·jar', pos:'v.', glosses:['教课（词根 ajar）'], morphology:{prefix:'meng-(主动)', root:'ajar(教)'}, family:['bm_ajar','bm_belajar','bm_pelajar','bm_pelajaran'], examples:[{text:'Cikgu mengajar dengan sabar.', translation:'老师耐心地教课。', gloss:'教课（词根 ajar）'}], cefr:'A2', tags:['meN-','root-ajar','待核对'], source:'builtin', needsReview:true },
  { id:'bm_pelajar', lang:'ms', lemma:'pelajar', ipa:'/pə.la.dʒar/', syllables:'pe·LA·jar', pos:'n.', glosses:['学生（词根 ajar）'], morphology:{prefix:'pe-(人)', root:'ajar(教)'}, family:['bm_ajar','bm_belajar','bm_mengajar','bm_pelajaran'], examples:[{text:'Ramai pelajar tinggal di sini.', translation:'很多学生住在这里。', gloss:'学生（词根 ajar）'}], cefr:'A1', tags:['peN-','root-ajar','待核对'], source:'builtin', needsReview:true },
  { id:'bm_pelajaran', lang:'ms', lemma:'pelajaran', ipa:'/pə.la.dʒa.ran/', syllables:'pe·la·JA·ran', pos:'n.', glosses:['课程（词根 ajar）'], morphology:{prefix:'pe-...-an(环缀)', root:'ajar(教)'}, family:['bm_ajar','bm_belajar','bm_mengajar','bm_pelajar'], examples:[{text:'Pelajaran hari ini sangat berguna.', translation:'今天的课程非常有用。', gloss:'课程（词根 ajar）'}], cefr:'A2', tags:['circumfix','root-ajar','待核对'], source:'builtin', needsReview:true },
  { id:'bm_teknologi', lang:'ms', lemma:'teknologi', ipa:'/tɛk.no.lo.ɡi/', syllables:'tek·no·LO·gi', pos:'n.', glosses:['科技（英语借词 technology）'], examples:[{text:'Teknologi membantu kita belajar lebih cepat.', translation:'科技帮我们学得更快。', gloss:'科技（英语借词 technology）'}], cefr:'A2', tags:['loanword','待核对'], source:'builtin', needsReview:true },
  { id:'bm_universiti', lang:'ms', lemma:'universiti', ipa:'/u.ni.vər.si.ti/', syllables:'u·ni·ver·SI·ti', pos:'n.', glosses:['大学（英语借词 university）'], examples:[{text:'Universiti ini terletak di Selangor.', translation:'这所大学位于雪兰莪。', gloss:'大学（英语借词 university）'}], cefr:'A1', tags:['loanword','待核对'], source:'builtin', needsReview:true }
];

export const SAMPLE_LEVEL_QUESTIONS = {
  'EN-A4-07': [
    { qid:'a407_1', type:'audio_pick', prompt:'听美式闪音 /ɾ/，选出你听到的单词：', lexemeId:'en_water', phoneme:'/ɾ/', options:['water','waiter','wall','work'], answer:0, flapHint:true, explain:'美音中 water 的 t 位于元音间且后接非重读音节，轻弹成闪音 /ɾ/。' },
    { qid:'a407_2', type:'audio_pick', prompt:'听目标词，辨认美式闪音 /ɾ/：', lexemeId:'en_better', phoneme:'/ɾ/', options:['bed','better','best','bitter'], answer:1, flapHint:true, explain:'better /ˈbɛɾɚ/ 中的 tt 读轻弹闪音 /ɾ/，听感接近极轻的 d。' },
    { qid:'a407_3', type:'audio_pick', prompt:'听目标词（含省 /j/ 与闪音 /ɾ/）：', lexemeId:'en_duty', phoneme:'/ɾ/', options:['duty','dirty','date','day'], answer:0, flapHint:true, explain:'美音 duty /ˈduːɾi/ 同时体现了 d 后省 /j/ 与 t 闪音 /ɾ/。' }
  ],
  'EN-A4-08': [
    { qid:'a408_1', type:'minimal_pair', prompt:'听音区分清爆破 /k/ 与浊爆破 /ɡ/：', lexemeId:'en_cap', pairId:'en_gap', phoneme:'/k/-/ɡ/', options:['cap','gap'], answer:0, explain:'cap /kæp/ 强送气清爆破；gap /ɡæp/ 声带震动浊爆破。' },
    { qid:'a408_2', type:'minimal_pair', prompt:'听音区分 /p/ 与 /b/：', lexemeId:'en_big', pairId:'en_pig', phoneme:'/p/-/b/', options:['pig','big'], answer:1, explain:'pig /pɪɡ/ 双唇送气；big /bɪɡ/ 双唇浊爆破。' },
    { qid:'a408_3', type:'minimal_pair', prompt:'听音区分 /t/ 与 /d/：', lexemeId:'en_ten', pairId:'en_den', phoneme:'/t/-/d/', options:['ten','den'], answer:0, explain:'ten /tɛn/ 清爆破；den /dɛn/ 浊爆破。' }
  ],
  'EN-A5-10': [
    { qid:'a510_1', type:'minimal_pair', prompt:'听音辨别 /θ/（清）与 /ð/（浊）：', lexemeId:'en_bath', pairId:'en_bathe', phoneme:'/θ/-/ð/', options:['bath','bathe'], answer:0, explain:'bath /bæθ/ 结尾清咬舌音 /θ/；bathe /beɪð/ 结尾浊咬舌音 /ð/。' },
    { qid:'a510_2', type:'minimal_pair', prompt:'听音选出你听到的单词：', lexemeId:'en_breathe', pairId:'en_breath', phoneme:'/θ/-/ð/', options:['breath','breathe'], answer:1, explain:'breath /brɛθ/ 为名词；breathe /briːð/ 为动词，末尾震动声带。' },
    { qid:'a510_3', type:'minimal_pair', prompt:'听音区分 cloth 与 clothe：', lexemeId:'en_cloth', pairId:'en_clothe', phoneme:'/θ/-/ð/', options:['cloth','clothe'], answer:0, explain:'cloth /klɔːθ/ 是名词“布”；clothe /kloʊð/ 是动词“穿衣”。' },
    { qid:'a510_4', type:'minimal_pair', prompt:'听音区分咬舌 /θ/ 与平舌 /s/：', lexemeId:'en_think', pairId:'en_sink', phoneme:'/θ/-/s/', options:['think','sink'], answer:0, explain:'think /θɪŋk/ 需轻伸舌尖在上下齿间，避免读成 sink /sɪŋk/。' }
  ],
  'EN-B2-02': [
    { qid:'b202_1', type:'audio_pick', prompt:'听美音读法，选出含 /juː/ 的词：', lexemeId:'en_cute', phoneme:'u_e', options:['cute','rule','tune','cup'], answer:0, explain:'cute 读 /kjuːt/ 保留 /j/；rule /ruːl/ 与美音 tune /tuːn/ 均发 /uː/。' },
    { qid:'b202_2', type:'rule_choice', prompt:'美音中 t/d/n/s/l 后（如 tune, duty, news）常发生什么现象？', lexemeId:'en_tune', phoneme:'u_e', options:['省略 /j/，读纯长音 /uː/','必须发 /juː/','读短音 /ʌ/','读 /ʊ/'], answer:0, explain:'美音中 t/d/n/s/l 后常省略 /j/，如 tune /tuːn/、duty /ˈduːɾi/、news /nuːz/。' },
    { qid:'b202_3', type:'audio_pick', prompt:'听目标词，选出正确单词：', lexemeId:'en_rule', phoneme:'u_e', options:['roll','rule','cute','full'], answer:1, explain:'r 后不带 /j/，rule 读 /ruːl/。' }
  ],
  'BM-B1-02': [
    { qid:'bmb102_1', type:'rule_choice', prompt:'词根 beli（买）加上主动前缀 meN- 后变成？', lexemeId:'bm_membeli', phoneme:'mem-', options:['mebeli','membeli','menbeli','mengbeli'], answer:1, explain:'b 开头词根加 mem- 且保留 b：membeli = 买（词根 beli）。' },
    { qid:'bmb102_2', type:'audio_pick', prompt:'听读音，选出正确马来语单词：', lexemeId:'bm_membeli', phoneme:'mem-', options:['beli','membeli','belajar','makanan'], answer:1, explain:'membeli /məm.bə.li/ = 买（词根 beli）。' }
  ]
};

export const LEGACY_CONTENT = {
  scenarios: {
    en: [
      { title:'供应商沟通 / 确认发货', lines:[
        { sp:'对方', text:'Hi, we will ship the batch tomorrow morning.', zh:'你好，我们明天上午发这批货。' },
        { sp:'你', text:'Sure, please send me the tracking number once ready.', zh:'好的，准备好后请把单号发给我。' }
      ]},
      { title:'咖啡馆点单 / 日常闲聊', lines:[
        { sp:'店员', text:'Would you like hot or iced coffee today?', zh:'今天要热咖啡还是冰咖啡？' },
        { sp:'你', text:'A hot latte with less sugar, please.', zh:'请给我一杯少糖热拿铁。' }
      ]}
    ],
    ms: [
      { title:'Mamak 档点餐', lines:[
        { sp:'老板', text:'Mahu makan sini atau bungkus?', zh:'在这里吃还是打包？' },
        { sp:'你', text:'Makan sini. Satu teh tarik kurang manis, tolong.', zh:'堂食。请来一杯少糖拉茶。' }
      ]},
      { title:'快递与收货沟通', lines:[
        { sp:'骑手', text:'Saya sudah sampai di lobi.', zh:'我已经到大堂了。' },
        { sp:'你', text:'Baik, terima kasih banyak. Saya turun sekarang.', zh:'好的，非常感谢。我现在下去。' }
      ]}
    ]
  },
  readings: {
    en: {
      title:'短文：Morning Routine in KL',
      paragraphs:[
        { text:'Every morning, I drink warm water and check my study plan for ten minutes.', zh:'每天早上，我喝温水并用十分钟查看我的学习计划。' },
        { text:'It is very important to breathe slowly and make clear sounds.', zh:'慢慢呼吸并把发音读清晰是非常重要的。' }
      ],
      clozeTemplate:'每天早上喝一杯温 [water] 后，我会花 [ten] 分钟做发音练习。我觉得把重音位置找准非常 [important]，这样下次 [present] 汇报时声音会更自信。',
      clozeIds:['en_water','en_ten','en_important','en_present_v']
    },
    ms: {
      title:'短文：Belajar Setiap Hari',
      paragraphs:[
        { text:'Saya belajar bahasa Melayu di kedai kopi dekat universiti.', zh:'我在大学附近的咖啡店学习马来语。' },
        { text:'Pelajaran hari ini tentang cara membeli makanan dengan sopan.', zh:'今天的课程是关于如何礼貌地买食物。' }
      ],
      clozeTemplate:'下班后我去大学附近的 [kedai] 吃晚饭，顺便 [belajar] 十个新词。今天的 [pelajaran] 教我怎么用礼貌的说法去 [membeli] 食物。',
      clozeIds:['bm_kedai','bm_belajar','bm_pelajaran','bm_membeli']
    }
  },
  videos: {
    en: {
      title:'Vlog 精听示例：Coffee Break Pronunciation',
      cues:[
        { start:0, end:4, text:'Take a deep breath before you speak.', zh:'开口前先深吸一口气。' },
        { start:4, end:8, text:'Good pronunciation makes every job easier.', zh:'好的发音让每份工作都更顺手。' },
        { start:8, end:12, text:'Your voice already sounds much better today.', zh:'你的声音今天听起来已经好多了。' }
      ]
    },
    ms: {
      title:'马来语情景精听：Di Kedai Makan',
      cues:[
        { start:0, end:4, text:'Makanan di kedai ini sangat sedap.', zh:'这家店的食物非常好吃。' },
        { start:4, end:8, text:'Boleh tolong beri saya air suam?', zh:'能帮忙给我一杯温水吗？' },
        { start:8, end:12, text:'Terima kasih banyak, jumpa lagi.', zh:'非常感谢，下次见。' }
      ]
    }
  }
};