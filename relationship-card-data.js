// Confirmed relationship review 2026-11-13; natural selector remains disabled.
(function(root){const data={
  "cards": [
    {"id":"nurse-training","title":"上司为你争取进修机会","role":"经理","minIntimacy":81,"oncePerSave":true,
     "art":"assets/career/hospital/nurse/paid-training.png",
     "story":"医院获得了一个带薪外出进修的名额。上司十分认可你的能力，特意为你争取到了这次机会。",
     "boxes":[[2,55.7,96,24.3],[2,80.9,96,16.7]],
     "options":[
      {"label":"接受进修机会","hours":0,"energy":0,"intimacy":0,"happiness":5,"stress":0,"cash":0,"trainingXP":20},
      {"label":"把机会留给其他同事","hours":0,"energy":0,"intimacy":3,"happiness":3,"stress":0,"cash":0}
     ]},
    {"id":"nurse-bbq","title":"上司邀请你参加家庭烧烤聚会","role":"经理","minIntimacy":50,
     "art":"assets/career/hospital/nurse/backyard-bbq.png",
     "story":"周末，上司在自家后院举办烧烤聚会，邀请你和几位同事一起参加。难得有机会，大家可以轻松聊聊天。",
     "boxes":[[2,60.2,96,24.1],[2,85.2,96,12.5]],
     "options":[
      {"label":"欣然赴约","hours":2,"energy":-2,"intimacy":6,"happiness":5,"stress":-5,"cash":0},
      {"label":"婉言谢绝","hours":0,"energy":0,"intimacy":0,"happiness":0,"stress":0,"cash":0}
     ]},
    {"id":"nurse-charity","title":"上司邀请你参加医院义卖会","role":"经理","minIntimacy":30,
     "art":"assets/career/hospital/nurse/charity-fair.png",
     "story":"医院正在举办慈善义卖活动，为有困难的患者筹集善款。上司邀请你一起参加，帮忙照看义卖摊位。",
     "boxes":[[2,60.2,96,24.1],[2,85.2,96,12.5]],
     "options":[
      {"label":"一起参加，尽一份心意！","hours":2,"energy":-3,"intimacy":5,"happiness":5,"stress":0,"cash":0},
      {"label":"这次就不参加了","hours":0,"energy":0,"intimacy":0,"happiness":0,"stress":0,"cash":0}
     ]},
    {"id": "school-director-late", "title": "最近怎么总是最后走？", "role": "经理", "schoolDirector": true, "minIntimacy": 10, "strictResources": true, "art": "assets/relationships/school-director/late.webp", "story": "放学铃响了好一会儿，教务主任经过办公室，见你桌上还有一摞作业没改完。\n\n「这周好几次看你最后走。」她在门口停了停，「是刚好赶在一块儿了，还是有什么我能帮你协调的？」", "options": [{"label": "请她坐一会儿，说说最近哪几件事总撞在同一天。", "cash": 0, "hours": 1, "stress": -3, "energy": 0, "happiness": 0, "intimacy": 2}, {"label": "没事，我可以处理好的。谢谢。", "cash": 0, "hours": 0, "stress": 0, "energy": 0, "happiness": 0, "intimacy": 1}], "boxes": []},
    {"id": "school-director-method", "title": "更优的办法", "role": "经理", "schoolDirector": true, "minIntimacy": 10, "strictResources": true, "art": "assets/relationships/school-director/method.webp", "story": "你正把班级名单抄进第三张表。刚抄到一半，才发现前两张的转学生名单还没更新。\n\n教务主任来拿材料，见你把三张表摊了一桌，笑了笑：「我带班那会儿，也干过这事。后来我就留一张底表，有学生转进转出，只改那一张。你这几张给我看看，我记得有两栏能直接用。」", "options": [{"label": "把三张表推过去，跟她一起看看哪些栏能直接用。", "cash": 0, "hours": 1, "stress": -3, "energy": 0, "happiness": 0, "intimacy": 2}, {"label": "请她把底表发给你，手上这几张先填完。", "cash": 0, "hours": 0, "stress": 0, "energy": 0, "happiness": 0, "intimacy": 1}], "boxes": []},
    {"id": "school-director-minutes", "title": "课后的十分钟", "role": "经理", "schoolDirector": true, "minIntimacy": 10, "strictResources": true, "art": "assets/relationships/school-director/minutes.webp", "story": "学期末，教务主任把下学期的课表递给你，指了指周四下午。\n\n「你不是每周留十分钟，让孩子带一道没弄懂的题来问吗？上周我路过你们班，有个孩子手里攥着张折了好几道的纸，在门口等你。他跟我说：『我就剩这一题了，想自己弄明白。』」\n\n她笑了笑：「很好，继续保持。」", "options": [{"label": "谢谢您，我会继续做下去的。", "cash": 0, "hours": 0, "stress": 0, "energy": 0, "happiness": 3, "intimacy": 2}], "boxes": []},
    {"id": "school-director-talk", "title": "再谈话", "role": "经理", "schoolDirector": true, "minIntimacy": 10, "strictResources": true, "art": "assets/relationships/school-director/talk.webp", "story": "放学前，一位家长发来消息，说孩子这周有两天不愿进校门，想当面和你聊聊。你只知道孩子最近课间常一个人待在教室，具体发生了什么，还得慢慢问。\n\n教务主任看完消息，说：「先请家长说说孩子在家提过什么。你讲你在班里看到的，有些事还没弄清楚，我们就一起记下来，回头再查。明天我陪你谈。」", "options": [{"label": "今天先跟她过一遍，把已经知道的情况和要问的问题列好。", "cash": 0, "hours": 1, "stress": 0, "energy": 0, "happiness": 0, "intimacy": 2, "communication": 5}, {"label": "谢谢她，约好明天碰面，先把这两天的观察记录带上。", "cash": 0, "hours": 0, "stress": -2, "energy": 0, "happiness": 0, "intimacy": 1}], "boxes": []},
    {"id": "school-director-lesson", "title": "公开课邀请", "role": "经理", "schoolDirector": true, "minIntimacy": 10, "strictResources": true, "art": "assets/relationships/school-director/lesson.webp", "story": "下个月，学校要办一次校内公开课。教务主任来找你商量：「我上回去听课，记得有个孩子算错了，你请他把自己的想法讲完，班上反而多了好几个人举手。下个月的公开课，你愿意选一节平时会上的课，让大家看看你是怎么接住这些回答的吗？愿意的话，我帮你排进课表。」", "options": [{"label": "答应上公开课，留一小时把课堂提问和板书顺一遍。", "cash": 0, "hours": 0, "stress": 0, "energy": 0, "happiness": 0, "intimacy": 2, "lessonHours": 1, "lessonXP": 5}, {"label": "这次先报名听课，看看别的老师遇到答错时怎么接。", "cash": 0, "hours": 0, "stress": 0, "energy": 0, "happiness": 0, "intimacy": 1, "lessonXP": 2, "lessonHours": 0}], "boxes": []},
    {"id": "school-classmate-morning", "title": "你明早也有课？", "role": "同学", "schoolClassmate": true, "minIntimacy": 0, "strictResources": true, "art": "assets/relationships/school-classmates/morning.webp", "story": "晚上上完课，你一边收电脑，一边翻明天要用的教案。坐在旁边的同学看了一眼，从包里抽出一叠还没改完的作业。\n\n「你明早也有课？」她笑了，「我刚才差点把学生的作业交给教授。」\n\n走到教学楼门口，她指了指街角还亮着灯的小店：「我还没吃晚饭，要不要一起去？正好想问问你，碰上白天上课、晚上还得交作业的时候，你都怎么排？」", "options": [{"label": "一起吃碗面，聊聊怎么把教课和进修排开。", "cash": -12, "hours": 1, "stress": -3, "energy": 0, "happiness": 0, "intimacy": 3}, {"label": "笑着给她看你手机上密密麻麻的提醒，挥手说明天见。", "cash": 0, "hours": 0, "stress": 0, "energy": 0, "happiness": 1, "intimacy": 1}], "boxes": []},
    {"id": "school-classmate-credit", "title": "你也有份", "role": "同学", "schoolClassmate": true, "minIntimacy": 0, "strictResources": true, "art": "assets/relationships/school-classmates/credit.webp", "story": "快交小组作业时，同学把报告发给你，请你再看一眼。你翻到最后一页，发现她在分工表里补了一行：「课堂记录整理」，后面写着你的名字。\n\n她发来一条消息：「刚才对分工，大家都记得谁上台讲。我说，那三周的课堂记录，是你一页一页对出来的，也得写上呀。」", "options": [{"label": "写得对。谢谢你帮我补上，我刚才还真没想起来提。", "cash": 0, "hours": 0, "stress": 0, "energy": 0, "happiness": 3, "intimacy": 2}], "boxes": []},
    {"id": "school-classmate-comedy", "title": "周末有场脱口秀", "role": "同学", "schoolClassmate": true, "minIntimacy": 0, "strictResources": true, "art": "assets/relationships/school-classmates/comedy.webp", "story": "周末，进修班的几个同学约着去看脱口秀。她把海报转给你，又补了一句：「这个演员以前也教小学。我上次听他讲家长群，笑得停不下来。好几句我当天才在群里看过。」\n\n「票 $15。你周六不是还要改作业吗？你要是来，我给你留个靠过道的位子，晚到也方便进。」", "options": [{"label": "买票一起去，听听这位前同行怎么讲讲台上的事。", "cash": -15, "hours": 2, "stress": 0, "energy": 0, "happiness": 5, "intimacy": 3}, {"label": "这周先歇一歇，请她看完挑一段最好笑的讲给你听。", "cash": 0, "hours": 0, "stress": 0, "energy": 0, "happiness": 0, "intimacy": 1}], "boxes": []},
    {"id": "school-classmate-seat", "title": "坐我旁边吧", "role": "同学", "schoolClassmate": true, "minIntimacy": 0, "strictResources": true, "art": "assets/relationships/school-classmates/seat.webp", "story": "进修课换了教室，你赶到时，前面的座位已经坐满了。同学从第二排冲你招手，把旁边椅子上的包拿了下来。\n\n「我记得你上次坐最后，说投影上的批注看不清。」她把讲义分给你一份，「今天发了纸质版，我顺手多拿了一张。」", "options": [{"label": "谢谢。今天总算能看清教授在改哪一句了。", "cash": 0, "hours": 0, "stress": -2, "energy": 0, "happiness": 0, "intimacy": 2}], "boxes": []},
    {"id": "school-classmate-paper", "title": "咱们的论文刊出来了", "role": "同学", "schoolClassmate": true, "minIntimacy": 80, "strictResources": true, "art": "assets/relationships/school-classmates/paper.webp", "story": "下班路上，同学忽然给你发来一条消息：「你现在方便点链接吗？」\n\n你以为她又发现哪张表有问题，站在路边点开一看，页面顶上是《教学与教师教育》（Teaching and Teacher Education），下面是你们的论文和两个并排的名字。\n\n还没等你回，她又发来一句：「我刚才把那页刷新了三遍。你也看看，我怕我高兴糊涂了。」\n\n「还有件事。学院刚发邮件，说这篇论文符合发表奖励条件，咱俩每人 $300。我看完论文，又回去确认了一遍金额。」", "options": [{"label": "我也看见了。咱俩的名字都在！这回真得庆祝一下。", "cash": 300, "hours": 0, "stress": 0, "energy": 0, "happiness": 5, "intimacy": 3}], "boxes": [], "oncePerSave": true, "incomeKind": "bonus"},
    {"id": "school-coworker-duty", "title": "换个值日", "role": "同事", "schoolCoworker": true, "minIntimacy": 0, "strictResources": true, "art": "assets/relationships/school-coworkers/duty.webp", "story": "周五轮到你在校门口值日，可你们班的几个孩子约好那天放学后排练，问你能不能留下来看一遍。隔壁班老师正好在看值日表，听见了便说：「我周五能替你站。下周二我得带孩子去图书馆，要不你替我那天？」", "options": [{"label": "和她换班，周五放学后留下来看孩子们排练。", "hours": 1, "energy": 0, "happiness": 0, "intimacy": 2, "stress": -2, "cash": 0}, {"label": "谢谢她，周五照常值日，让孩子们先自己排一遍。", "hours": 0, "energy": 0, "happiness": 0, "intimacy": 1, "stress": 0, "cash": 0}], "boxes": []},
    {"id": "school-coworker-window", "title": "窗边的位置", "role": "同事", "schoolCoworker": true, "minIntimacy": 0, "strictResources": true, "art": "assets/relationships/school-coworkers/window.webp", "story": "下午最后一节课前，隔壁班老师来找你：「我把我们班靠窗的座位换了，孩子们还是说看不清黑板。我刚才坐过去才发现，是这个点的太阳刚好照到黑板上。你们班也朝西，下午会这样吗？」\n\n你想起上周也有孩子一直歪着头抄板书。当时你还以为他在看窗外。", "options": [{"label": "放学后到对方班里试坐几个位置，再一起调整板书的位置，让靠窗的孩子也能看清。", "hours": 1, "energy": 0, "happiness": 0, "intimacy": 2, "stress": 0, "cash": 0, "instruction": 5}, {"label": "谢谢她提醒，下节课写板书时先避开反光的那一块。", "hours": 0, "energy": 0, "happiness": 0, "intimacy": 1, "stress": 0, "cash": 0}], "boxes": []},
    {"id": "school-coworker-basketball", "title": "下班后，一起打篮球去呀", "role": "同事", "schoolCoworker": true, "minIntimacy": 0, "strictResources": true, "art": "assets/relationships/school-coworkers/basketball.webp", "story": "放学后，隔壁班老师抱着篮球来办公室找你。\n\n「体育老师拉了几个人，想在操场打场三对三。我们这边还差一个，你来吗？」她朝窗外指了指，「他们都在热身了。说好了，友谊赛，打完一起收球。」", "options": [{"label": "走，算我一个！我去换双鞋。", "hours": 1, "energy": -2, "happiness": 0, "intimacy": 2, "stress": -3, "cash": 0}, {"label": "今天有点累，你们先打。下次开打记得叫我。", "hours": 0, "energy": 0, "happiness": 1, "intimacy": 1, "stress": 0, "cash": 0}], "boxes": []},
    {"id": "school-coworker-umbrella", "title": "伞先拿去", "role": "同事", "schoolCoworker": true, "minIntimacy": 0, "strictResources": true, "art": "assets/relationships/school-coworkers/umbrella.webp", "story": "放学时突然下起大雨。你站在教学楼门口，翻了两遍包才想起来，伞昨晚晾在家里了。\n\n隔壁班老师折回办公室，从柜子里拿出一把折叠伞递给你。「我今天坐另一位老师的车，门口就能上。你还得走到车站吧？伞先拿去，明天放我桌上就行。」", "options": [{"label": "太及时了。谢谢，明天我给你带回来。", "hours": 0, "energy": 0, "happiness": 2, "intimacy": 2, "stress": 0, "cash": 0}], "boxes": []},
    {"id": "school-coworker-carpool", "title": "明早我来接你", "role": "同事", "schoolCoworker": true, "minIntimacy": 80, "strictResources": true, "art": "assets/relationships/school-coworkers/carpool.webp", "story": "你和隔壁班老师一起走出校门。她见你又朝公交站走，问：「你每天都在那儿换车？」你报了站名，她笑了：「我开车上班天天经过你家附近那个路口。上学日你就在那儿等我吧，咱俩正好一路。」", "options": [{"label": "好，明早我在路口等你。我给你带早点。", "hours": 0, "energy": 0, "happiness": 0, "intimacy": 3, "stress": 0, "cash": 0, "commuteSaving": 30}], "boxes": []},
    {"id": "regular-oat-meet", "title": "又见面了！", "role": "熟客", "minIntimacy": 0, "regular": "oat", "regularMeet": true, "strictResources": true, "art": "assets/relationships/redraw/regular-oat-greeting.webp", "options": [{"hours": 0, "energy": 0, "happiness": 0, "intimacy": 0, "stress": 0, "cash": 0, "label": "停下来，互相介绍", "newRegular": true}, {"hours": 0, "energy": 0, "happiness": 0, "intimacy": 0, "stress": 0, "cash": 0, "label": "打个招呼，先走一步"}], "boxes": [], "story": "你在咖啡店门口遇到常点燕麦拿铁的客人。她笑着说：「又见面了！」"},
    {"id": "regular-oat-taste", "title": "新配方", "role": "熟客", "minIntimacy": 80, "regular": "oat", "regularMeet": false, "strictResources": true, "art": "assets/relationships/redraw/regular-oat-recipe.webp", "options": [{"hours": 0, "energy": 0, "happiness": 4, "intimacy": 5, "stress": -2, "cash": 0, "label": "请她试喝"}, {"hours": 0, "energy": 0, "happiness": 0, "intimacy": 0, "stress": 0, "cash": 0, "label": "隐藏新配方"}], "boxes": [], "story": "你上班时试调出一款新饮品。常点燕麦拿铁的林乔刚好来了，你想听听她的意见。"},
    {"id": "regular-americano-meet", "title": "橙子出逃记", "role": "熟客", "minIntimacy": 0, "regular": "americano", "regularMeet": true, "strictResources": true, "art": "assets/relationships/redraw/regular-americano-oranges.webp", "options": [{"hours": 0, "energy": 0, "happiness": 0, "intimacy": 0, "stress": 0, "cash": 0, "label": "帮他捡橙子，互相介绍", "newRegular": true}, {"hours": 0, "energy": 0, "happiness": 0, "intimacy": 0, "stress": 0, "cash": 0, "label": "打个招呼，继续回家"}], "boxes": [], "story": "你下班路上遇到常点热美式的客人。他的纸袋破了，几颗橙子滚到路边。"},
    {"id": "regular-americano-peach", "title": "偶遇", "role": "熟客", "minIntimacy": 0, "regular": "americano", "regularMeet": false, "strictResources": true, "art": "assets/relationships/redraw/regular-americano-market.webp", "options": [{"hours": 1, "energy": 0, "happiness": 2, "intimacy": 3, "stress": 0, "cash": 0, "label": "尝一口，留下聊聊"}, {"hours": 0, "energy": 0, "happiness": 0, "intimacy": 0, "stress": 0, "cash": 0, "label": "笑着道谢，继续逛"}], "boxes": [], "story": "你逛市集时碰见周屿。他提着一袋桃子，笑着问：「我刚买了些桃子，你要不要尝尝？」"},
    {"id": "regular-americano-bread", "title": "我送你", "role": "熟客", "minIntimacy": 80, "regular": "americano", "regularMeet": false, "strictResources": true, "art": "assets/relationships/redraw/regular-americano-ride.webp", "options": [{"hours": 0, "energy": 8, "happiness": 6, "intimacy": 0, "stress": 0, "cash": 0, "label": "搭个顺风车", "resultText": "车里暖烘烘的。你把淋湿的伞收好，靠着椅背歇了一会儿。"}], "boxes": [], "story": "你下班时，雨还没停。周屿取了车，经过店门口时降下车窗：「上来吧，顺路送你回去。」"},
    {
      "id": "manager-care",
      "title": "经理关心近况",
      "role": "经理",
      "minIntimacy": 15,
      "art": "assets/relationships/cards/manager-01-care.webp",
      "options": [
        {
          "label": "聊聊最近的压力",
          "hours": 1,
          "energy": 0,
          "intimacy": 3,
          "happiness": 0,
          "stress": -3,
          "cash": 0
        },
        {
          "label": "谢谢关心",
          "hours": 0,
          "energy": 1,
          "intimacy": 0,
          "happiness": 0,
          "stress": -1,
          "cash": 0
        }
      ],
      "boxes": [
        [
          3,
          59,
          94,
          26
        ],
        [
          3,
          86,
          94,
          12
        ]
      ]
    },
    {
      "id": "manager-experience",
      "title": "经理分享工作经验",
      "role": "经理",
      "minIntimacy": 30,
      "art": "assets/relationships/cards/manager-experience-20261113.webp",
      "options": [
        {
          "label": "和同事一起听",
          "hours": 1,
          "energy": 0,
          "intimacy": 4,
          "happiness": 0,
          "stress": 0,
          "cash": 0
        },
        {
          "label": "肚子饿了，先去吃饭",
          "hours": 0,
          "energy": 2,
          "intimacy": 0,
          "happiness": 0,
          "stress": -1,
          "cash": 0
        }
      ],
      "boxes": [
        [
          3,
          52,
          94,
          20
        ],
        [
          3,
          73,
          94,
          24
        ]
      ]
    },
    {
      "id": "manager-tasting",
      "title": "经理邀你试新品",
      "role": "经理",
      "minIntimacy": 0,
      "art": "assets/relationships/cards/manager-tasting-20261113.webp",
      "options": [
        {
          "label": "留下来试喝，聊聊建议",
          "hours": 1,
          "energy": -1,
          "intimacy": 3,
          "happiness": 0,
          "stress": 0,
          "cash": 0
        },
        {
          "label": "家里有事，要先走啦",
          "hours": 0,
          "energy": 0,
          "intimacy": 0,
          "happiness": 2,
          "stress": 0,
          "cash": 0
        }
      ],
      "coffeeOnly": true,
      "boxes": [
        [
          3,
          59,
          94,
          23
        ],
        [
          3,
          83,
          94,
          16
        ]
      ]
    },
    {
      "id": "manager-bonus",
      "title": "认可你的努力",
      "role": "经理",
      "minIntimacy": 30,
      "art": "assets/relationships/cards/manager-bonus-20261113.webp",
      "options": [
        {
          "label": "谢谢认可，继续加油",
          "hours": 0,
          "energy": 2,
          "intimacy": 2,
          "happiness": 4,
          "stress": -2,
          "cash": 50
        }
      ],
      "boxes": [
        [
          3,
          89,
          94,
          10
        ]
      ],
      "incomeKind": "bonus"
    },
    {
      "id": "manager-pickup",
      "title": "帮店里取货",
      "role": "经理",
      "minIntimacy": 0,
      "coffeeOnly": true,
      "strictResources": true,
      "payMode": "pickup",
      "options": [
        {
          "label": "好，我去取回来。",
          "hours": 2,
          "energy": -4,
          "intimacy": 4,
          "happiness": 0,
          "stress": 0,
          "cash": 46
        },
        {
          "label": "今天不方便，抱歉。",
          "hours": 0,
          "energy": 0,
          "intimacy": 0,
          "happiness": 0,
          "stress": 0,
          "cash": 0
        }
      ],
      "boxes": [
        [
          3,
          53,
          94,
          32
        ],
        [
          3,
          87,
          94,
          9
        ]
      ],
      "art": "assets/relationships/cards/manager-pickup-20261113.webp"
    },
    {
      "id": "manager-extra-shifts",
      "title": "经理请你多排几天班",
      "role": "经理",
      "minIntimacy": 80,
      "coffeeOnly": true,
      "strictResources": true,
      "payMode": "shifts",
      "options": [
        {
          "label": "好，我来帮忙。",
          "hours": 40,
          "energy": -15,
          "intimacy": 5,
          "happiness": 0,
          "stress": 8,
          "cash": 1007.86
        },
        {
          "label": "这个月排不开，抱歉。",
          "hours": 0,
          "energy": 0,
          "intimacy": 0,
          "happiness": 0,
          "stress": 0,
          "cash": 0
        }
      ],
      "boxes": [
        [
          3,
          51,
          94,
          38
        ],
        [
          3,
          90,
          94,
          8
        ]
      ],
      "art": "assets/relationships/cards/manager-extra-shifts-20261113.webp"
    },
    {
      "id": "coworker-chat",
      "title": "下班一起尝尝新餐厅",
      "role": "同事",
      "minIntimacy": 0,
      "art": "assets/relationships/cards/coworker-chat-20261113.webp",
      "options": [
        {
          "label": "去！",
          "hours": 1,
          "energy": 3,
          "intimacy": 3,
          "happiness": 0,
          "stress": -3,
          "cash": -25
        },
        {
          "label": "不去啦，下次吧。",
          "hours": 0,
          "energy": 0,
          "intimacy": 0,
          "happiness": 0,
          "stress": 0,
          "cash": 0
        }
      ],
      "boxes": [
        [
          3,
          53,
          94,
          32
        ],
        [
          3,
          86,
          94,
          12
        ]
      ]
    },
    {
      "id": "coworker-snack",
      "title": "分享小点心",
      "role": "同事",
      "minIntimacy": 0,
      "art": "assets/relationships/cards/coworker-snack-20261113.webp",
      "options": [
        {
          "label": "谢谢，一起尝尝",
          "hours": 0,
          "energy": 2,
          "intimacy": 2,
          "happiness": 3,
          "stress": -1,
          "cash": 0
        }
      ],
      "boxes": [
        [
          3,
          85,
          94,
          13
        ]
      ]
    },
    {
      "id": "coworker-bookshelf",
      "title": "帮同事搬家",
      "role": "同事",
      "minIntimacy": 0,
      "art": "assets/relationships/cards/coworker-bookshelf-20261113.webp",
      "options": [
        {
          "label": "没问题，我来帮忙。",
          "hours": 4,
          "energy": -8,
          "intimacy": 6,
          "happiness": 0,
          "stress": 0,
          "cash": 0,
          "followup": "moving-meal"
        },
        {
          "label": "那天不方便，抱歉啦。",
          "hours": 0,
          "energy": 0,
          "intimacy": 0,
          "happiness": 0,
          "stress": 0,
          "cash": 0
        }
      ],
      "boxes": [
        [
          3,
          59,
          94,
          25
        ],
        [
          3,
          85,
          94,
          13
        ]
      ]
    },
    {
      "id": "coworker-order",
      "title": "同事约你拼单",
      "role": "同事",
      "minIntimacy": 0,
      "art": "assets/relationships/cards/coworker-04-order.webp",
      "options": [
        {
          "label": "一起点一份",
          "hours": 0,
          "energy": 2,
          "intimacy": 2,
          "happiness": 3,
          "stress": 0,
          "cash": -15
        },
        {
          "label": "今天不买，谢谢啦",
          "hours": 0,
          "energy": 0,
          "intimacy": 0,
          "happiness": 0,
          "stress": 0,
          "cash": 0
        }
      ],
      "boxes": [
        [
          3,
          59,
          94,
          26
        ],
        [
          3,
          86,
          94,
          12
        ]
      ]
    },
    {
      "id": "coworker-job",
      "title": "帮忙布置画展",
      "role": "同事",
      "minIntimacy": 80,
      "art": "assets/relationships/cards/coworker-job-20261113.webp",
      "options": [
        {
          "label": "有空，我去帮忙。",
          "hours": 3,
          "energy": -6,
          "intimacy": 0,
          "happiness": 0,
          "stress": 0,
          "cash": 200
        },
        {
          "label": "最近没空，谢谢你想着我",
          "hours": 0,
          "energy": 0,
          "intimacy": 0,
          "happiness": 0,
          "stress": 0,
          "cash": 0
        }
      ],
      "boxes": [
        [
          3,
          59,
          94,
          28
        ],
        [
          3,
          89,
          94,
          10
        ]
      ]
    },
    {
      "id": "landlord-chat",
      "title": "和房东聊聊近况",
      "role": "房东",
      "minIntimacy": 0,
      "art": "assets/relationships/cards/landlord-chat-20261113.webp",
      "options": [
        {
          "label": "停下来聊一会儿",
          "hours": 1,
          "energy": 0,
          "intimacy": 3,
          "happiness": 0,
          "stress": -2,
          "cash": 0
        },
        {
          "label": "住得挺好，谢谢关心",
          "hours": 0,
          "energy": 0,
          "intimacy": 1,
          "happiness": 1,
          "stress": 0,
          "cash": 0
        }
      ],
      "currentLandlord": true,
      "boxes": [
        [
          3,
          59,
          94,
          22
        ],
        [
          3,
          82,
          94,
          16
        ]
      ]
    },
    {
      "id": "landlord-beef",
      "title": "房东分享牛腩",
      "role": "房东",
      "minIntimacy": 0,
      "art": "assets/relationships/cards/landlord-02-beef.webp",
      "options": [
        {
          "label": "谢谢，闻着就好香！",
          "hours": 0,
          "energy": 2,
          "intimacy": 2,
          "happiness": 3,
          "stress": 0,
          "cash": 0
        }
      ],
      "boxes": [
        [
          3,
          64,
          94,
          32
        ]
      ]
    },
    {
      "id": "landlord-plants",
      "title": "帮房东照看绿植",
      "role": "房东",
      "minIntimacy": 0,
      "art": "assets/relationships/cards/landlord-plants-20261113.webp",
      "options": [
        {
          "label": "没问题，我来照看",
          "hours": 1,
          "energy": -1,
          "intimacy": 4,
          "happiness": 0,
          "stress": 0,
          "cash": 0
        },
        {
          "label": "最近太忙啦，不好意思。",
          "hours": 0,
          "energy": 0,
          "intimacy": 0,
          "happiness": 0,
          "stress": 0,
          "cash": 0
        }
      ],
      "currentLandlord": true,
      "boxes": [
        [
          3,
          59,
          94,
          26
        ],
        [
          3,
          86,
          94,
          11
        ]
      ]
    },
    {
      "id": "landlord-aircon",
      "title": "深夜空调坏了",
      "role": "房东",
      "minIntimacy": 0,
      "art": "assets/relationships/cards/landlord-aircon-20261113.webp",
      "options": [
        {
          "label": "联系房东",
          "hours": 1,
          "energy": 0,
          "intimacy": 0,
          "happiness": 0,
          "stress": 2,
          "cash": 0,
          "followup": "aircon"
        },
        {
          "label": "开窗通风，先熬一晚",
          "hours": 0,
          "energy": -2,
          "intimacy": 0,
          "happiness": -2,
          "stress": 2,
          "cash": 0
        }
      ],
      "currentLandlord": true,
      "aircon": true,
      "boxes": [
        [
          3,
          54,
          94,
          20
        ],
        [
          3,
          75,
          94,
          21
        ]
      ]
    },
    {
      "id": "classmate-library",
      "title": "同学约你去图书馆",
      "role": "同学",
      "minIntimacy": 0,
      "art": "assets/relationships/cards/classmate-library-20261113.webp",
      "options": [
        {
          "label": "好呀，一起去",
          "hours": 3,
          "energy": -3,
          "intimacy": 3,
          "happiness": 0,
          "stress": 0,
          "cash": 0,
          "followup": "classmate"
        },
        {
          "label": "今天先不去了",
          "hours": 0,
          "energy": 0,
          "intimacy": 0,
          "happiness": 0,
          "stress": 0,
          "cash": 0
        }
      ],
      "boxes": [
        [
          3,
          60,
          94,
          25
        ],
        [
          3,
          86,
          94,
          12
        ]
      ]
    },
    {
      "id": "classmate-notes",
      "title": "向同学借笔记",
      "role": "同学",
      "minIntimacy": 0,
      "art": "assets/relationships/cards/classmate-02-borrow-notes.webp",
      "options": [
        {
          "label": "谢谢，帮大忙了！",
          "hours": 0,
          "energy": 0,
          "intimacy": 2,
          "happiness": 0,
          "stress": -2,
          "cash": 0
        }
      ],
      "boxes": [
        [
          3,
          64,
          94,
          32
        ]
      ]
    },
    {
      "id": "classmate-presentation",
      "title": "同学向你请教问题",
      "role": "同学",
      "minIntimacy": 0,
      "art": "assets/relationships/cards/classmate-presentation-20261113.webp",
      "options": [
        {
          "label": "好呀，我们一起看看。",
          "hours": 1,
          "energy": -1,
          "intimacy": 4,
          "happiness": 0,
          "stress": 0,
          "cash": 0
        },
        {
          "label": "这题我也不太会，不好意思。",
          "hours": 0,
          "energy": 0,
          "intimacy": 0,
          "happiness": 0,
          "stress": 0,
          "cash": 0
        }
      ],
      "boxes": [
        [
          3,
          59,
          94,
          25
        ],
        [
          3,
          86,
          94,
          12
        ]
      ]
    },
    {
      "id": "classmate-snack",
      "title": "下课后一起吃点东西",
      "role": "同学",
      "minIntimacy": 0,
      "art": "assets/relationships/cards/classmate-snack-20261113.webp",
      "options": [
        {
          "label": "好呀，一起去",
          "hours": 1,
          "energy": 2,
          "intimacy": 2,
          "happiness": 2,
          "stress": 0,
          "cash": -15
        },
        {
          "label": "我先回去啦",
          "hours": 0,
          "energy": 0,
          "intimacy": 0,
          "happiness": 0,
          "stress": 0,
          "cash": 0
        }
      ],
      "boxes": [
        [
          3,
          59,
          94,
          29
        ],
        [
          3,
          89,
          94,
          10
        ]
      ]
    },
    {
      "id": "classmate-plan",
      "title": "同学帮你梳理学习计划",
      "role": "同学",
      "minIntimacy": 80,
      "art": "assets/relationships/cards/classmate-plan-20261113.webp",
      "options": [
        {
          "label": "谢谢，这下有方向了！",
          "hours": 3,
          "energy": 0,
          "intimacy": 3,
          "happiness": 2,
          "stress": -5,
          "cash": 0,
          "studyMonths": 1
        },
        {
          "label": "暂时不用，谢谢你",
          "hours": 0,
          "energy": 0,
          "intimacy": 0,
          "happiness": 0,
          "stress": 0,
          "cash": 0
        }
      ],
      "boxes": [
        [
          3,
          55,
          94,
          30
        ],
        [
          3,
          87,
          94,
          10
        ]
      ]
    },
    {
      "id": "petfriend-chat",
      "title": "聊聊养宠日常",
      "role": "宠友",
      "minIntimacy": 0,
      "art": "assets/relationships/cards/petfriend-chat-20261113.webp",
      "options": [
        {
          "label": "一起聊聊养宠趣事",
          "hours": 1,
          "energy": 0,
          "intimacy": 3,
          "happiness": 0,
          "stress": -3,
          "cash": 0
        },
        {
          "label": "简单聊上几句",
          "hours": 0,
          "energy": 0,
          "intimacy": 1,
          "happiness": 0,
          "stress": 0,
          "cash": 0
        }
      ],
      "boxes": [
        [
          3,
          59,
          94,
          25
        ],
        [
          3,
          85,
          94,
          14
        ]
      ]
    },
    {
      "id": "petfriend-organizer",
      "title": "宠友送你护理券",
      "role": "宠友",
      "minIntimacy": 0,
      "art": "assets/relationships/cards/petfriend-organizer-20261113.webp",
      "options": [
        {
          "label": "太贴心了，谢谢你！",
          "hours": 0,
          "energy": 0,
          "intimacy": 2,
          "happiness": 3,
          "stress": 0,
          "cash": 0,
          "careCoupons": 3
        }
      ],
      "boxes": [
        [
          12,
          90,
          76,
          9
        ]
      ]
    },
    {
      "id": "petfriend-shop",
      "title": "宠友约你逛用品店",
      "role": "宠友",
      "minIntimacy": 0,
      "art": "assets/relationships/cards/petfriend-03-shop.webp",
      "options": [
        {
          "label": "走，一起看看",
          "hours": 1,
          "energy": 0,
          "intimacy": 3,
          "happiness": 2,
          "stress": 0,
          "cash": 0
        },
        {
          "label": "你慢慢逛，我先走啦",
          "hours": 0,
          "energy": 0,
          "intimacy": 0,
          "happiness": 0,
          "stress": 0,
          "cash": 0
        }
      ],
      "boxes": [
        [
          3,
          59,
          94,
          26
        ],
        [
          3,
          86,
          94,
          12
        ]
      ]
    },
    {
      "id": "petfriend-late",
      "title": "两只宠物起了冲突",
      "role": "宠友",
      "minIntimacy": 0,
      "art": "assets/relationships/cards/petfriend-late-20261113.webp",
      "options": [
        {
          "label": "安抚宠物，和宠友聊聊刚才的事。",
          "hours": 1,
          "energy": -2,
          "intimacy": 3,
          "happiness": 0,
          "stress": 0,
          "cash": 0
        },
        {
          "label": "今天先回家，让彼此缓一缓。",
          "hours": 0,
          "energy": 0,
          "intimacy": 0,
          "happiness": 0,
          "stress": -2,
          "cash": 0
        }
      ],
      "boxes": [
        [
          3,
          56,
          94,
          23
        ],
        [
          3,
          80,
          94,
          18
        ]
      ],
      "contactPets": true
    },
    {
      "id": "petfriend-job",
      "title": "宠友介绍咖啡店兼职",
      "role": "宠友",
      "minIntimacy": 80,
      "art": "assets/relationships/cards/petfriend-05-cafe-day-job.webp",
      "options": [
        {
          "label": "好呀，我去帮一天",
          "hours": 8,
          "energy": -8,
          "intimacy": 0,
          "happiness": 0,
          "stress": 0,
          "cash": 300
        },
        {
          "label": "最近没空，谢谢你想着我",
          "hours": 0,
          "energy": 0,
          "intimacy": 0,
          "happiness": 0,
          "stress": 0,
          "cash": 0
        }
      ],
      "boxes": [
        [
          3,
          59,
          94,
          26
        ],
        [
          3,
          86,
          94,
          12
        ]
      ],
      "incomeKind": "fixedIncludingTips"
    }
  ],
  "followups": {
    "classmate": {
      "title": "认识新同学",
      "art": "assets/relationships/cards/classmate-01-library-new-contact.webp",
      "options": [
        {
          "label": "你好，很高兴认识你！",
          "hours": 0,
          "energy": 0,
          "intimacy": 0,
          "happiness": 0,
          "stress": 0,
          "cash": 0
        }
      ],
      "boxes": [
        [
          6,
          86,
          88,
          11
        ]
      ]
    },
    "success": {
      "title": "房东送来备用风扇",
      "art": "assets/relationships/cards/success-20261113.webp",
      "options": [
        {
          "label": "太好了，谢谢！",
          "hours": 0,
          "energy": 1,
          "intimacy": 0,
          "happiness": 2,
          "stress": 0,
          "cash": 0
        }
      ],
      "boxes": [
        [
          12,
          70,
          76,
          8
        ]
      ]
    },
    "failure": {
      "title": "没能联系上房东",
      "art": "assets/relationships/cards/failure-20261113.webp",
      "options": [
        {
          "label": "先熬过今晚吧",
          "hours": 0,
          "energy": -2,
          "intimacy": 0,
          "happiness": -2,
          "stress": 0,
          "cash": 0
        }
      ],
      "boxes": [
        [
          6,
          86,
          88,
          11
        ]
      ]
    },
    "moving-meal": {
      "title": "搬完家，一起吃顿饭",
      "options": [
        {
          "label": "那我就不客气啦！",
          "hours": 0,
          "energy": 4,
          "intimacy": 2,
          "happiness": 3,
          "stress": -2,
          "cash": 0
        }
      ],
      "boxes": [
        [
          12,
          87,
          76,
          10
        ]
      ],
      "art": "assets/relationships/cards/moving-meal-20261113.webp"
    }
  }
};data.cards.push({id:'landlord-introduction',title:'牵线介绍业内人士',role:'房东',minIntimacy:80,currentLandlord:true,introduction:true,strictResources:true,art:'assets/relationships/cards/landlord-introduction-confirmed-20261207.webp',boxes:[[2,58.5,96,35]],options:[{label:'好呀，谢谢你帮忙介绍！',hours:1,energy:0,intimacy:3,happiness:0,stress:0,cash:0}]});
data.cards.push({
 id:'landlord-private-chef',title:'房东请你做私厨',role:'房东',minIntimacy:80,exclusiveMin:true,
 currentLandlord:true,chefPrivate:true,strictResources:true,incomeKind:'fixed',
 story:'周末有六位客人，想请你做一桌粤菜。食材我来准备。',
 art:'assets/relationships/cards/landlord-private-chef.webp',boxes:[[2,58.4,96,27.1],[2,86.4,96,11.5]],
 options:[
  {label:'接下这桌私厨',hours:6,cash:300,chefCookingXP:12,energy:-6,stress:3,intimacy:0,happiness:0},
  {label:'谢谢房东，这次抽不开身',hours:0,cash:0,energy:0,stress:0,intimacy:0,happiness:0}
 ]
});
const chefOption=(label,effects)=>({label,hours:0,cash:0,energy:0,stress:0,intimacy:0,happiness:0,...effects});
for(const card of [
 {key:'which-step',title:'哪一步慢了？',story:'今晚有两桌菜等久了。你有空的话，我们一起看看是哪一步耽搁了。',
  boxes:[[2,58.5,96,27],[2,86.5,96,12.5]],
  options:[chefOption('留下来一起复盘',{hours:1,chefSkill:'management',chefSkillXP:6,intimacy:2}),chefOption('回家歇一会儿',{energy:2,stress:-3})]},
 {key:'extra-table',title:'临时多了一桌',story:'刚接了一桌临时订位。你愿意多留三个小时吗？这班另外算钱。',
  boxes:[[2,58,96,27],[2,86,96,13]],incomeKind:'fixed',
  options:[chefOption('留下帮忙出菜',{hours:3,cash:100,energy:-4,stress:2}),chefOption('今天按时下班',{happiness:1,stress:-2})]},
 {key:'taste',title:'帮我尝一口',story:'我刚试了一版豉汁排骨，你尝尝，豉汁是不是抢了肉味？',
  boxes:[[2,57,96,20],[2,78,96,21]],
  options:[chefOption('留下来一起调味',{hours:1,chefSkill:'cooking',chefSkillXP:6,intimacy:2}),chefOption('尝一口，给句意见',{happiness:1,intimacy:1})]},
 {key:'greens',title:'这筐菜别浪费',story:'今天青菜订多了，带一份回家吧。想学分拣的话，也可以留下来。',
  boxes:[[2,58,96,23],[2,82,96,17]],incomeKind:'grocerySavings',
  options:[chefOption('留下学分拣，再带一份回家',{hours:1,cash:8,chefSkill:'prep',chefSkillXP:6}),chefOption('带一份青菜直接回家',{cash:8})]},
 {key:'anniversary',title:'这份红包给你',story:'店庆这几天辛苦了，这份红包是你的。要不要留下吃顿员工餐？',
  boxes:[[2,58,96,25],[2,84,96,15]],annualChefReward:true,incomeKind:'bonus',
  options:[chefOption('收下红包，留下吃饭',{hours:1,cash:200,happiness:3,intimacy:2}),chefOption('收下红包，先回家',{cash:200})]}
]){
 const {key,...definition}=card;
 data.cards.push({id:'chef-manager-'+key,role:'经理',minIntimacy:0,chefManager:true,
  strictResources:true,art:'assets/relationships/cards/chef-manager-'+key+'.webp',...definition});
}
data.cards.push({
 id:'school-landlord-renewal',title:'续租给你减一百',role:'房东',minIntimacy:80,
 currentLandlord:true,schoolRentRenewal:true,oncePerSave:true,strictResources:true,
 art:'assets/relationships/cards/school-landlord-renewal.webp',boxes:[[2,68,96,30]],
 options:[{label:'好，谢谢你。那我们续租吧。',hours:0,energy:0,intimacy:0,happiness:0,stress:0,cash:0,rentDiscount:100}]
});
data.cards.push({
 id:'doctor-manager-lecture',title:'上司邀请你参加医学讲座',role:'经理',minIntimacy:50,doctorOnly:true,
 story:'医院邀请了一位知名医学专家举办专题讲座。上司特意给你留了一个名额，问你有没有兴趣参加。',
 art:'assets/career/hospital/doctor/manager-lecture.png',boxes:[[2,60.3,96,22.9],[2,84.3,96,12]],
 options:[
  {label:'参加讲座，学习新知识',hours:2,energy:-2,doctorClinicalXP:10,intimacy:3,happiness:0,stress:0,cash:0},
  {label:'谢谢邀请，这次先不去了',hours:0,energy:0,intimacy:0,happiness:0,stress:0,cash:0}
 ]
});
data.cards.push({
 id:'doctor-manager-leave',title:'上司给你安排了额外休假',role:'经理',minIntimacy:80,exclusiveMin:true,doctorOnly:true,
 story:'最近科室的工作安排比较宽松，上司想到你平时的辛苦，特意协调排班，让你多休息一天。',
 art:'assets/career/hospital/doctor/manager-leave.png',boxes:[[2,59,96,29.5],[2,89.4,96,9]],
 options:[{label:'终于可以好好放松一下了！',hours:0,freeHours:8,energy:10,happiness:5,stress:-10,cash:0,intimacy:0},
  {label:'谢谢，不过我手头还有不少工作。',hours:0,energy:0,happiness:0,stress:0,cash:0,intimacy:0}]
});
const schoolLeadershipCards=[
 {
  id:'school-lead-grade-support',job:'年级组长',title:'先给哪个班搭把手？',
  story:'小学副校长请你看看年级里的两份求助：一个班缺阅读材料，另一个班缺人陪学生补练。现有支援有限，他想先听听你怎么安排。',
  art:'assets/school-career/map-c/makeup-test.webp',
  options:[
   {label:'和两位老师核实情况，排出支援顺序',hours:1,energy:-1,intimacy:3,happiness:0,stress:0,cash:0,administration:4},
   {label:'先把两位老师最急的需求汇报给副校长',hours:0,energy:0,intimacy:1,happiness:0,stress:0,cash:0,communication:2}
  ]
 },{
  id:'school-lead-feedback',job:'小学副校长',title:'把家长反馈带进校务会',
  story:'小学校长把近期的家长反馈交给你。几位家长描述的是同一段放学拥堵，却提出了不同办法。校长问你，开会前要先核实什么。',
  art:'assets/school-career/map-c/principal-teacher-vacancy.webp',
  options:[
   {label:'去校门看一次实际动线，整理两个可行办法',hours:1,energy:-1,intimacy:2,happiness:0,stress:0,cash:0,administration:4},
   {label:'先和校长确认最需要处理的路段',hours:0,energy:0,intimacy:2,happiness:0,stress:0,cash:0,communication:2}
  ]
 },{
  id:'school-lead-district-resources',job:'小学校长',title:'把学校的需要说清楚',
  story:'学区负责人来校走访，问下一轮资源分配最能帮到学校的是什么。你可以拿出已经收集的使用数据，也可以先问清这一轮资助的范围。',
  art:'assets/school-career/map-c/principal-homework-trial.webp',
  options:[
   {label:'带上使用数据，说明资源能帮到哪些班级',hours:1,energy:-1,intimacy:3,happiness:0,stress:0,cash:0,administration:4},
   {label:'先问清资助范围，再约时间补交资料',hours:0,energy:0,intimacy:2,happiness:0,stress:0,cash:0,communication:2}
  ]
 }
];
for(const {job,...card} of schoolLeadershipCards)data.cards.push({
 ...card,role:'经理',schoolSupervisorJob:job,minIntimacy:10,strictResources:true
});
// Independent town draws. The epilogue is optional reading, not another turn.
function agentOption(label,resultTitle,resultText,intimacy,happiness,afterTitle,afterText){
 return {label,resultTitle,resultText,intimacy,happiness,afterTitle,afterText,hours:0,energy:0,cash:0,stress:0};
}
const estateDir='assets/career/real-estate/manager/';
for(const card of [
 {id:'agent-rain',title:'雨夜来电',agentChoice:'rainChoice',minIntimacy:60,art:estateDir+'stories.webp',panel:1,
  story:'窗外下着雨，上司打来电话。跟了几个周末的客户，今天在另一家中介签了约。\n带客户看了十几套房，最后还是没谈成。听得出来，上司有些失落。',options:[
   agentOption("忙了这么久，换成我也挺失落的。", "说说心里话", "Morgan 叹了口气。“干这行这么多年，还是有点想不开。谢谢你听我唠叨。”", 9, 2, "工作之外", "午休时，Morgan 坐到你旁边。“最近在店里还习惯吗？上次光顾着跟你说我的事了，都没问问你。”"),
   agentOption("他们最后选的是哪套？是价格更合适吗？", "成交价", "“同一个小区，另一家帮他们谈下来的价格更低。看来我跟房东那边还得多沟通。”", 6, 3, "一次旁听", "征得房东同意后，Morgan 让你旁听了一次议价电话。挂断后，经理问你：“刚才房东说价格不能再低了，你听出来他最在意什么了吗？”"),
   agentOption("今天也挺晚了，先回去休息吧。", "准备下班", "“也是，明天上午还有两组客户要带看。你也早点下班，别忙太晚。”", 4, 5, "下班时间", "快下班了，你还在核对明天带看要用的资料。Morgan 拉过一把椅子。“你核对地址，户型图我来整理。咱们争取准点走。”")
  ]},
 {id:'agent-secret',title:'分享秘密',agentChoice:'secretChoice',minIntimacy:70,art:estateDir+'stories.webp',panel:2,
  story:'早会后，上司悄悄告诉你，自己报名参加了公司内部讲师选拔，打算教新人带看。\n下周才试讲，上司希望你暂时保密。',options:[
   agentOption("放心，我不说。你怎么想起教课了？", "第一回带看", "“我刚入行那会儿，带客户绕了半个小区，愣是没找着单元门。要是有人提前提醒我踩个点就好了。”", 9, 2, "名单贴出来了", "晨会上，新人培训的讲师名单公布了。散会后，Morgan 悄悄跟你说：“你还真守得住秘密。他们刚才都问我，怎么一点风声都没有。”"),
   agentOption("现在店里没人，要不拿我练练？", "十分钟试讲", "讲到第二套房子，计时器响了。Morgan 看看手里剩下的三页纸，笑了。“还好先跟你讲了一遍。”", 7, 4, "只讲一套房", "Morgan 把试讲用的那张户型图递给你。“我把另外几套都删了，还留了两分钟让大家提问。”\n你问结果怎么样。她摇摇头：“还得等通知。”"),
   agentOption("我刚来时，最怕答不上客户的问题。", "没把握的问题", "“比如客户问这面墙能不能拆？”你点点头。Morgan 翻到空白页，写下了这个问题。", 6, 3, "讲义第一页", "你在打印机旁看见一份讲义，第一行就是“这面墙能拆吗？”\nMorgan 说：“试讲没选上。不过下周店里来新人，我打算先拿这页带他们练练。”")
  ]},
 {id:'agent-advice',title:'寻求建议',agentChoice:'adviceChoice',minIntimacy:20,art:estateDir+'visits.webp',panel:1,
  story:'下午两点半，客户想把三点的看房改到四点。房东还没回复，客户又发来消息催问。\n你拿着手机去找上司商量。',options:[
   agentOption("客户催我给个准话，我怎么回？", "三点前回电", "“就说四点还没定，让他先别出发。跟他约好三点前回电话。到点了，就算房东没回，你也给他打一个。”", 7, 4, "一通没忘的电话", "上次没约成的客户又来了，点名找你帮忙约时间。\n“上回我都准备出门了，还好你准时打来电话，省得我白跑一趟。”"),
   agentOption("房东没回消息，我再打个电话吗？", "原来的约定", "“打吧。先告诉他，客户三点肯定来不了，别让他在家等。再问四点方不方便，没接就留条消息。”", 8, 3, "房东的备注", "再约这套房时，你翻到上次记的备注，“房东上夜班，下午两点后再打电话。”\n这回你两点半拨过去，响了两声就接通了。"),
   agentOption("客户只有今天有空，还有别的办法吗？", "顺路看一套", "Morgan 翻了翻房源表。“隔壁楼还有套空房。我问问带看的同事能不能安排，你先把户型图发给客户，看看他有没有兴趣。”", 6, 5, "得有电梯", "客户没看那套空房。直到这次再联系，你才知道，他父亲腿脚不便，没电梯的房子不考虑。\n你把“必须有电梯”补进了看房需求里。")
  ]}
])data.cards.push({...card,role:'经理',oncePerSave:true,estateManager:true});
// These cards have independent IDs so the shared manager events keep their original terms.
const estateOption=(label,effects={})=>({label,hours:0,energy:0,intimacy:0,happiness:0,stress:0,cash:0,...effects});
function estateCard(id,title,minIntimacy,scene,story,options,extra={}){
 data.cards.push({id,title,role:'经理',minIntimacy,estateManager:true,strictResources:true,
  art:estateDir+scene+'.webp',story,options,...extra});
}
estateCard('agent-care','最近忙得过来吗？',15,'visits',
 '最近几天，你总是最后一个离开门店。\n今天快下班时，上司给你端来一杯热茶，询问你最近工作上有没有遇到困难。',[
 estateOption('留下来聊聊最近的工作压力。',{hours:1,intimacy:3,stress:-3}),
 estateOption('谢谢关心，自己再调整一下。',{energy:1,stress:-1})
],{panel:0,replaces:'manager-care'});
estateCard('agent-experience','带看心得',30,'visits',
 '午休时间，上司正在和几位同事分享自己多年来积累的带看经验。\n你看了看时间，距离下午上班还有一个小时。',[
 estateOption('坐下来一起听听。',{hours:1,intimacy:3,clientXP:2}),
 estateOption('还是先去吃饭吧。',{energy:2,stress:-1})
],{panel:2,replaces:'manager-experience'});
estateCard('agent-bonus','认可你的努力',40,'stories',
 '在最近一次客户满意度回访中，有几位客户特别表扬了你耐心细致的服务。\n月度例会上，上司当众表扬了你，并颁发了本月的优秀服务奖。',[
 estateOption('谢谢认可，继续加油',{cash:50,intimacy:2,happiness:4,energy:2,stress:-2})
],{panel:0,replaces:'manager-bonus',incomeKind:'bonus'});
estateCard('agent-client','重要客户的接待',50,'client',
 '一位长期合作的客户预约了看房，时间恰好是你的休息日。\n上司对你近期的表现很满意，希望你能一起参与这次接待，协助准备房源资料。',[
 estateOption('接受安排，提前做好准备。',{hours:3,energy:-3,intimacy:5,clientXP:3}),
 estateOption('休息日已有安排，婉言谢绝。')
]);
estateCard('agent-training','争取来的培训名额',80,'training',
 '公司近期组织了一场房地产经纪业务培训，每家门店只有一个名额。\n上司看中了你的工作表现，主动向公司推荐了你。',[
 estateOption('珍惜这次机会，参加培训。',{hours:4,energy:-3,intimacy:5,dealXP:8}),
 estateOption('把机会留给其他同事。')
],{oncePerSave:true});
const peerDir='assets/career/real-estate/coworker/';
function peerCard(key,title,minIntimacy,story,options,extra={}){
 data.cards.push({id:'estate-peer-'+key,role:'同事',estatePeer:true,strictResources:true,
  title,minIntimacy,story,options,art:peerDir+key+'.webp',...extra});
}
peerCard('snack','分享小点心',0,
 '下午，同事带客户看完房，顺路买了一盒刚出炉的蛋挞。\n你刚挂断电话，同事就把盒子递了过来。',[
 estateOption('谢谢，一起尝尝！',{energy:2,happiness:3,intimacy:2,stress:-1})
],{legacyPeer:'coworker-snack'});
peerCard('noodles','街角的新面馆',15,
 '下班路上，你和同事经过街角新开的面馆。前几天还排着长队，今天窗边正好有空位。\n同事问你要不要一起尝尝招牌牛肉面。',[
 estateOption('好啊，正好饿了。',{hours:1,cash:-25,energy:3,intimacy:3,stress:-3}),
 estateOption('今天先回家，下次一起吧。')
],{legacyPeer:'coworker-chat'});
peerCard('help','临时帮忙',30,
 '同事还在外面带客户看房，下一组客户却提前到了门店。\n同事发来消息，问你能不能先帮忙接待一下。',[
 estateOption('请客户坐下，聊聊看房需求。',{hours:1,energy:-1,intimacy:4,clientXP:2}),
 estateOption('手头有事，请其他同事帮忙。')
]);
peerCard('move','帮同事搬家',50,
 '同事刚租了套离门店更近的公寓，打算趁休息日搬过去。\n他打包了好几箱书，问你那天能不能搭把手，一起搬上楼。',[
 estateOption('没问题，我来帮忙。',{hours:4,energy:-8,intimacy:6,followup:'estate-peer-meal'}),
 estateOption('那天不方便，抱歉啦。')
],{legacyPeer:'coworker-bookshelf',half:'top'});
data.followups['estate-peer-meal']={
 title:'搬完家，一起吃顿饭',art:peerDir+'move.webp',half:'bottom',
 story:'最后一箱书搬上楼，天都快黑了。\n为了谢谢你忙活了大半天，同事请你到楼下的小馆吃晚饭。',
 options:[estateOption('那我就不客气啦！',{energy:4,intimacy:2,happiness:3,stress:-2})]
};
peerCard('job','同事介绍的兼职',80,
 '同事认识的一位房产摄影师，周末要拍一套公寓，想找人帮忙布置现场。\n同事知道你擅长搭配软装，便向摄影师推荐了你，问你周末有没有空。',[
 estateOption('有空，我去帮忙。',{hours:3,energy:-6,cash:200}),
 estateOption('周末没空，谢谢你想着我。')
]);
// Use the existing event IDs, choices and history for shared rental and course cards.
data.cards.push({
 id:'estate-landlord-referral',role:'房东',minIntimacy:80,currentLandlord:true,estateReferral:true,
 title:'房东的朋友有套房要出租',art:'assets/career/real-estate/landlord-referral.webp',
 options:[estateOption('好呀，麻烦您帮我介绍一下。',{potentialListings:1,intimacy:2}),
          estateOption('最近手头有点忙，怕耽误她出租。')]
});
data.estateStories={
 'estate-landlord-referral':'下班回家，你在楼道里碰见了房东。\n“我朋友有套房子想出租，托我问问你。你要是方便，我把你微信推给她？”',
 'landlord-chat':'你在楼下碰见房东。房东笑着问你：“最近住得还习惯吗？”',
 'landlord-beef':'房东端来一碗牛腩：“今天炖得多，给你盛了一碗，趁热吃！”',
 'landlord-plants':'房东要出几天远门，临走前问你：“能帮我给楼下那几盆花浇浇水吗？”',
 'landlord-aircon':'夜里，空调突然不制冷了。屋里越来越闷，你拿起手机，犹豫着要不要联系房东。',
 success:'房东送来了一台备用风扇。凉风吹过来，今晚总算能睡个好觉了。',
 failure:'电话一直没人接。你打开窗户，屋里还是闷得让人睡不着。',
 'classmate-library':'下课后，同学叫住了你：“我准备去图书馆复习一会儿，一起吗？”',
 classmate:'在图书馆，同学把身边的朋友介绍给你。原来你们也在上同一门课。',
 'classmate-notes':'课上有几处没记全。下课后，你问旁边的同学能不能借笔记看看。对方爽快地递了过来。',
 'classmate-presentation':'下课后，同学指着笔记上的一道题问你：“这里我没太弄懂，你能给我讲讲吗？”',
 'classmate-snack':'走出教室，同学问你：“我有点饿了，要不要一起去吃点东西？”',
 'classmate-plan':'同学听你说最近复习有些吃力，提议一起梳理一下重点，重新排一排学习计划。'
};
root.RelationshipCardData=data;if(typeof module!=="undefined")module.exports=data;})(typeof window==="undefined"?globalThis:window);
