const schoolMapCards = {
  "小学教师": [
    {
      "id": "group-discussion",
      "title": "大家都要发言",
      "story": "离全班汇报还有五分钟。第四组还没整理好要讲的内容，小雨一直在说对故事结尾的看法。小明指着书上的一句话，几次想接话都没开口。你走到桌边，会怎么做？",
      "options": [
        {
          "label": "鼓励发言",
          "description": "先肯定小雨的想法，请小明说说他指的那句话，再让小组自己整理汇报内容。",
          "effects": {
            "energy": -1
          }
        },
        {
          "label": "当场邀请，课后再鼓励",
          "description": "你也请小明先说说他指的那句话，再让小组自己整理。课后，你单独找到他：“你刚才说得很清楚。下次有想法，也可以勇敢说出来。”小明点点头，说下次想再试试。你也放下心来。",
          "effects": {
            "energy": -3,
            "stress": -2
          }
        }
      ],
      "image": "assets/school-career/review-20261211/group-discussion.webp"
    },
    {
      "id": "rain-recess",
      "title": "雨后课间",
      "story": "雨刚停，操场还积着水，孩子们只能在室内过大课间。你负责巡看走廊，手上还有一叠作业等着批。隔壁班老师愿意替你巡看，请你放学后替他看一小时留校自习。你怎么安排？",
      "options": [
        {
          "label": "照常巡看",
          "description": "巡完走廊后，你把批改拆到当天剩下的空档，前后花了两小时。放学前把作业发回去，你终于松了口气。",
          "effects": {
            "hours": 2,
            "stress": -2
          }
        },
        {
          "label": "换班批作业",
          "description": "和隔壁班老师确认交接，趁大课间先批今天要发的几本。放学后替他看一小时留校自习。",
          "effects": {
            "hours": 1,
            "communication": 5
          }
        }
      ],
      "image": "assets/school-career/review-20261211/rain-recess.webp"
    },
    {
      "id": "open-lesson-help",
      "title": "互帮互助",
      "story": "快下班时，隔壁班老师拿着教案来找你：“明天我要上公开课，怕前面讲太久，留给学生练习的时间不够。你能帮我看看吗？”你打算怎么帮？",
      "options": [
        {
          "label": "帮她看教案",
          "description": "你逐段看教案，标出哪些讲解可以缩短、哪些例题可以合并，帮她给学生留出练习时间。",
          "effects": {
            "energy": -2,
            "instruction": 5
          }
        },
        {
          "label": "陪她试讲",
          "description": "你留下来听她试讲一小时，帮她计时，记下哪些环节超时。讲完后，你把记录交给她，由她自己调整。",
          "effects": {
            "energy": -1,
            "hours": 1,
            "communication": 5
          }
        }
      ]
    },
    {
      "id": "pencil-case",
      "title": "一起来玩",
      "story": "新转来的小宇这几天课间总坐在座位上。今天，他站在一旁看几个同学搭积木，想过去，又没开口。你轻声问他：「想一起搭吗？我陪你过去。」小宇点点头。你带他走到桌边，问大家能不能让小宇一起搭。几个孩子笑着说：「当然可以，一起来吧！」\n\n过了一会儿，你再往那边看，小宇正和大家一起搭桥。一个孩子递给他一块长积木，他接过来，还笑着招呼大家一起扶住桥面。",
      "options": [
        {
          "label": "继续",
          "description": "",
          "effects": {
            "happiness": 2
          }
        }
      ],
      "image": "assets/school-career/map/recess-play-together.webp"
    },
    {
      "id": "handmade-card",
      "title": "教师节的手绘卡片",
      "story": "你整理办公桌时，翻到了教师节收到的手绘卡片。封面上画着一个大太阳，里面写着“老师，节日快乐”。你想起那个孩子递来卡片时的笑脸，把卡片重新摆在桌上。",
      "options": [
        {
          "label": "继续",
          "description": "",
          "effects": {
            "happiness": 3
          }
        }
      ],
      "image": "assets/school-career/review-20261211/handmade-card.webp"
    },
    {
      "id": "weekend-grading",
      "title": "周末加班改试卷",
      "story": "期末考试结束后，阅卷组要在周一上午提交成绩。你负责批改分到手的一批语文作文，批完还要核对分数有没有登错。周六、周日你都到学校阅卷，每天忙了六小时。",
      "options": [
        {
          "label": "继续",
          "description": "",
          "effects": {
            "hours": 12,
            "energy": -4,
            "stress": 2
          }
        }
      ],
      "image": "assets/school-career/review-20261211/weekend-grading.webp"
    },
    {
      "id": "teacher-word-relay",
      "title": "单词接龙",
      "story": "今天复习动物单词，你把全班分成两队，轮流说一个英文单词。说过的不能重复，卡住了可以请一次队友帮忙。\n轮到平时很少开口的那个孩子时，他想了两秒，说：「Penguin！」接着笑着指向对面：「Your turn!」",
      "options": [
        {
          "label": "继续",
          "effects": {
            "instruction": 5,
            "happiness": 2
          }
        }
      ],
      "image": "assets/school-career/review-20261211/teacher-word-relay.webp"
    },
    {
      "id": "teacher-grading-correction",
      "title": "知错就要改",
      "story": "试卷发下去后，一个孩子拿着卷子走到讲台边，小声问：「老师，我用的是您上次教的办法，这题错在哪儿？」\n你顺着他的算式看了一遍。答案没错，是你批改时看漏了一行，给他扣了两分。他还把那道题抄进了错题本。",
      "options": [
        {
          "label": "承认批错，补回分数",
          "description": "",
          "effects": {
            "communication": 5
          }
        }
      ],
      "image": "assets/school-career/review-20261211/teacher-grading-correction.webp"
    }
  ],
  "资深小学教师": [
    {
      "id": "transfer-breakfast",
      "title": "新老师的烦恼",
      "story": "隔壁班的新老师连着两天来借你的计时器。今天还回来时，他说：「我一说开始分组，孩子就忙着搬椅子、找同伴。等大家坐好，已经过了快十分钟。」他明天还要做分组活动，问你能不能帮他看看。",
      "options": [
        {
          "label": "去看前十分钟",
          "description": "到他班上旁听，记下孩子从哪一步开始乱。下课后请他回想当时说了什么，一起找出哪句指令需要说清楚。",
          "effects": {
            "communication": 5
          }
        },
        {
          "label": "一起重排分组流程",
          "description": "和他拿明天的活动走一遍：先公布分组、再移动座位，最后才发材料。请他用自己的话把顺序讲一遍。",
          "effects": {
            "instruction": 5
          }
        }
      ],
      "image": "assets/school-career/review-20261211/transfer-breakfast.webp"
    },
    {
      "id": "parent-ranking",
      "title": "想看排名的家长",
      "story": "成绩单刚发下去，有家长在群里问：「我家孩子这次排第几？」隔壁班老师拿着手机来找你：「我不想在群里说分数，但好几位家长都在问，我该怎么回？」",
      "options": [
        {
          "label": "陪同事私下回复",
          "description": "和同事一起看这位学生的答题情况。请他私下回复：「这次不提供班级名次。我可以跟您说说孩子哪些题做得好，哪里还需要练习。」",
          "effects": {
            "energy": -1,
            "communication": 5
          }
        },
        {
          "label": "整理一段群内说明",
          "description": "先请同事在班群回复：「这次不提供班级名次。」放学后留一小时，一起写一段其他老师也能用的说明，告诉家长怎么看成绩单。想了解孩子答题情况，可以私聊本班老师。",
          "effects": {
            "hours": 1,
            "communication": 10
          }
        }
      ],
      "image": "assets/school-career/review-20261211/parent-ranking.webp"
    },
    {
      "id": "campus-open-day",
      "title": "学校义卖活动日",
      "story": "学校办义卖，你和同事照看四年级的摊位。套圈圈的队伍越排越长，挡住了隔壁商品摊的入口。游戏摊侧边的空地刚好站得下现在排队的人，旁边还有一张空桌。你抬头一看，又有几个家庭朝摊位走过来。你怎么安排？",
      "options": [
        {
          "label": "把队伍移到一侧",
          "description": "请大家照原顺序往游戏摊侧边排，把隔壁摊的入口让出来。队伍排好后，活动可以照常进行。",
          "effects": {
            "communication": 5
          }
        },
        {
          "label": "改用号码牌",
          "description": "暂停接新客，按排队顺序发号码牌。请同事在空桌旁叫号，用白板写出目前的号码，让家长可以先去逛摊。",
          "effects": {
            "administration": 5
          }
        }
      ],
      "image": "assets/school-career/review-20261211/campus-open-day.webp"
    },
    {
      "id": "bean-sprouts",
      "title": "豆芽记",
      "story": "前几天，你带孩子们把绿豆放在湿棉花上，每天画一张观察图。今天刚进教室，就有孩子把小盒子捧给你看。你凑近一看，好几颗绿豆已经冒出了白根。孩子翻到昨天那页，又指了指今天的图：“老师你看，昨天还是一颗豆子，今天多了一条白尾巴！”",
      "options": [
        {
          "label": "继续",
          "description": "",
          "effects": {
            "happiness": 3
          }
        }
      ],
      "image": "assets/school-career/review-20261211/bean-sprouts.webp"
    },
    {
      "id": "printer-jam",
      "title": "打印机坏了",
      "story": "明早第一节课，三个班都要用数学试卷，这次轮到你印。刚印完一个班，打印机就卡纸了。你按提示取出卡纸，故障灯还是亮着。你先报修，再等隔壁办公室的老师用完打印机，把剩下两个班的试卷印齐。等你清点完份数、按班分袋，已经比平常晚了一小时下班。",
      "options": [
        {
          "label": "继续",
          "description": "",
          "effects": {
            "hours": 1,
            "stress": 2
          }
        }
      ],
      "image": "assets/school-career/review-20261211/printer-jam.webp"
    }
  ],
  "年级组长": [
    {
      "id": "makeup-test",
      "title": "新教材到了",
      "story": "周四，下周要用的阅读教材到了，全堆在教务处。各班人数不同，领取前要先清点。教务处请你在周五放学前确认每个班都领齐教材。",
      "options": [
        {
          "label": "逐班送到教室",
          "description": "你按各班人数点好教材，分几趟送到教室，请各班老师签收。",
          "effects": {
            "energy": -2
          }
        },
        {
          "label": "设置统一领取点",
          "description": "周四放学后，你花一小时整理各班份数、贴好班级标签，做一张签收表。请各班老师在周五放学前到教务处领取。",
          "effects": {
            "hours": 1,
            "administration": 2
          }
        }
      ],
      "image": "assets/school-career/review-20261211/makeup-test.webp"
    },
    {
      "id": "exchange-bus",
      "title": "出发前的乘车名单",
      "story": "明天四年级要去友校交流。按原名单，1号车有几名学生没座位，2号车的空位够一个活动小组和带队老师一起坐。无论怎么调，两辆车都要更新名单，由带队老师在上下车时点名。你怎么安排？",
      "options": [
        {
          "label": "几名学生换车",
          "description": "你和班主任商量，让几名学生坐另一辆车。那辆车上正好有教过他们的体育老师，你请他帮忙带这几个孩子。你逐个确认换车的孩子都知道去哪里集合，再把新名单发给两辆车的老师。",
          "effects": {
            "energy": -2
          }
        },
        {
          "label": "一个小组一起换车",
          "description": "你和班主任商量，让一个已经分好的活动小组跟带队老师一起换车。放学后，你多留一小时，和老师们重新确认两辆车的带队安排。你发出更新后的两车名单。想到明早这组孩子还是跟原来的老师集合，你也松了口气。",
          "effects": {
            "hours": 1,
            "stress": -2
          }
        }
      ],
      "image": "assets/school-career/review-20261211/exchange-bus.webp"
    },
    {
      "id": "grading-standard",
      "title": "给分也是一个挑战",
      "story": "批改年级数学考卷时，一位老师拿着试卷来问你：有孩子答对了，但漏写一步。她给了部分分数，隔壁班老师却给满分。原评分表只写了每一步的配分，没说明省略步骤时怎么给分。各班都还没登记成绩，你打算怎么统一给分？",
      "options": [
        {
          "label": "商定给分口径",
          "description": "你和出题老师对照两份给分不同的答卷，商定这道题哪些步骤必须写清楚。你把评分标准发给各班，请老师按同一标准复核这道题。",
          "effects": {
            "energy": -2
          }
        },
        {
          "label": "一起试改几份",
          "description": "放学后，你多留一小时，请各班老师带几份写法不同的答卷来，先各自给分，再一起讨论分歧。你把常见写法和对应分数整理成范例，发给各班老师对照复核。",
          "effects": {
            "hours": 1,
            "instruction": 2
          }
        }
      ],
      "image": "assets/school-career/review-20261211/grading-standard.webp"
    },
    {
      "id": "hallway-display",
      "title": "长廊板报",
      "story": "布置年级板报时，你和各班老师约好，每班画一件最想记住的校园小事。到了贴画那天，有人画了运动会，有人画了教室窗边的绿豆。你把各班的画排好，孩子们一张张贴上墙。贴到最后，有个孩子指着隔壁班的画说：「老师，接力赛这段我们也画了！他们画的是起跑，我们画的是冲线。」",
      "options": [
        {
          "label": "继续",
          "description": "",
          "effects": {
            "happiness": 3
          }
        }
      ]
    },
    {
      "id": "venue-closure",
      "title": "雨天也有新玩法",
      "story": "明天四年级原本要去校外活动中心闯关。快放学时，场地方打来电话，说屋顶漏水，明天无法开放。你得在今天把新安排通知家长。\n\n你和各班老师商量，把活动改到各班教室。上午玩小组解谜和桌游，下午分组做海报、上台分享。各班老师按班上的情况排顺序，你逐班确认材料齐了，再发通知请家长照常接送。等通知发完，你比平时晚了一小时下班。",
      "options": [
        {
          "label": "继续",
          "description": "",
          "effects": {
            "hours": 1,
            "stress": 2
          }
        }
      ]
    }
  ],
  "小学副校长": [
    {
      "id": "lunch-venue",
      "title": "今天去哪儿吃午饭？",
      "story": "午餐前，餐厅的排水管堵了，今天得暂停使用。厨房照常供餐，总务处确认可以把餐送到各楼层。一楼活动室也能用，但三个年级得分两批进去。离第一批学生开饭只剩一节课，你怎么安排？",
      "options": [
        {
          "label": "各班回教室用餐",
          "description": "各班照常开饭。你和总务处确认送餐路线和各楼层的餐具回收点，请各班老师在教室组织分餐。开饭时，你逐层查看，和年级组长确认每班都收到餐。",
          "effects": {
            "energy": -2
          }
        },
        {
          "label": "开放活动室分批用餐",
          "description": "你和总务处、年级组长排好两批的开饭时间，中间留出清洁餐桌的时间。第二批先在教室等候，由各班老师带队下楼，午休也相应顺延。你留在现场协调换批，比平常少休息了一小时。",
          "effects": {
            "hours": 1,
            "administration": 2
          }
        }
      ],
      "art": "lunch-venue"
    },
    {
      "id": "typhoon-notice",
      "title": "明天停不停课？",
      "story": "预报说台风明天会接近。家长陆续问明天要不要到校，县市政府还没公告。今晚你先怎么安排？",
      "options": [
        {
          "label": "先拟好停课通知",
          "description": "你和各处室先拟好停课通知，列出要改期的活动，等正式公告再发送。",
          "effects": {
            "hours": 1
          },
          "announcement": {
            "closed": {
              "story": "县市政府公告，明天停班停课。你发出先前拟好的通知，和各处室确认哪些活动改期，再把值勤安排交接好。今晚的事都办妥了，明天原本上班的时间也空了出来。",
              "effects": {
                "stress": -2,
                "hours": -8,
                "happiness": 1
              },
              "art": "typhoon-a-closed"
            },
            "open": {
              "story": "县市政府公告，明天照常上课。你收起拟好的停课通知，逐一和各处室确认原定活动照常进行。等最后一个处室回复，明天的安排终于定下来了，你也松了口气。",
              "effects": {
                "energy": -1,
                "stress": -1
              },
              "art": "typhoon-a-open"
            }
          }
        },
        {
          "label": "先核对到校安排",
          "description": "各班按原课表准备，你先核对到校值勤和校车。",
          "effects": {
            "energy": -2
          },
          "announcement": {
            "closed": {
              "story": "县市政府公告，明天停班停课。你发出停课通知，拿着刚核对过的名单联系校车司机，确认明天停驶，再和各处室交接停课期间的值勤。临时改动让你一阵忙乱，等最后一项交接完，明天原本上班的时间也空了出来。",
              "effects": {
                "stress": 1,
                "hours": -8,
                "happiness": 1
              },
              "art": "typhoon-b-closed"
            },
            "open": {
              "story": "县市政府公告，明天照常上课。你把先前核对好的值勤表和校车安排发给相关老师和司机，再通知家长明天按原时间到校。各班照原课表上课，你也松了口气。",
              "effects": {
                "stress": -2
              },
              "art": "typhoon-b-open"
            }
          }
        },
        {
          "label": "等公告再通知",
          "description": "先告诉家长去哪里看学校通知，今晚由你盯公告。",
          "effects": {
            "stress": 1
          },
          "announcement": {
            "closed": {
              "story": "县市政府公告，明天停班停课。你在学校通知栏发出消息，请家长明天不用送孩子到校。随后，你请总务处确认校车停驶，和各处室交接值勤，并通知相关老师原定活动暂停。等各处室都回复确认，明天原本上班的时间也空了出来。",
              "effects": {
                "hours": -8,
                "happiness": 1
              },
              "art": "typhoon-c-closed"
            },
            "open": {
              "story": "县市政府公告，明天照常上课。你在学校通知栏发出消息，请家长按平常时间送孩子到校。你再逐一联系值勤老师和校车司机，确认明早按原安排执行。等最后一位司机回复，你终于不用再盯着公告了。",
              "effects": {
                "energy": -2,
                "stress": -1
              },
              "art": "typhoon-c-open"
            }
          }
        }
      ],
      "art": "typhoon-notice"
    },
    {
      "id": "computer-lab",
      "title": "电脑教室撞期了",
      "story": "五年级明天要用电脑教室做简报，六年级同一节要做线上测验。两边老师都说自己先借了。你一查，教务处和电脑教室各有一张预约表，两张没有同步。六年级的线上测验时段已统一排定，五年级的简报课还能调。",
      "options": [
        {
          "label": "先排开明天那一节",
          "description": "你保留六年级的测验时段，替五年级另找一节空档。和两边老师确认后，你把新时段补到两张预约表上。",
          "effects": {
            "energy": -1
          }
        },
        {
          "label": "合并两张预约表",
          "description": "你先排开明天的两堂课。放学后，你多留一小时，和教务处、电脑教室负责人把确认过的时段合进同一张表。核对完本周的预约后，你请教务处停用旧表，再通知老师以后只在共用表上登记。",
          "effects": {
            "hours": 1,
            "administration": 3
          }
        }
      ],
      "art": "computer-lab"
    },
    {
      "id": "lunchtime-library",
      "title": "书车到楼下啦",
      "story": "你和图书馆老师排了一张书车停靠表。每天午休，书车轮流停在不同的教学楼前，孩子们可以就地翻看，也可以登记借走。\n\n今天轮到东教学楼。你从东楼门口经过时，正好看见一个孩子还了上次借的恐龙图鉴，又从车上挑了一本星空绘本。他把书递给老师登记，转头对同学说：「这本借回去，下午我们一起看。」",
      "options": [
        {
          "label": "继续",
          "description": "",
          "effects": {
            "happiness": 3
          }
        }
      ],
      "art": "lunchtime-library"
    },
    {
      "id": "proposal-rejected",
      "title": "提案被驳回",
      "story": "你想在校园里开一块小菜田，让孩子们分组种菜、轮流浇水。校务会上，总务老师指着平面图提醒：「围栏如果设在这里，器材车就进不了器材室。」原案没有通过。\n\n散会后，你和总务老师去看另一块空地，推着器材车走了一遍，确认通道够宽。你回办公室重画平面图，标出菜田和通道的位置。改完已比平时晚了两小时，新方案还得等下次会议再审。",
      "options": [
        {
          "label": "继续",
          "description": "",
          "effects": {
            "hours": 2,
            "stress": 3
          }
        }
      ],
      "art": "proposal-rejected"
    }
  ],
  "小学校长": [
    {
      "id": "principal-accessible-stage",
      "title": "午间故事广播会",
      "story": "上个月，几个班的学生联名给你写信，想在午间广播里轮流读自己写的故事。你和负责广播的老师商量，先试办一个月，每周五午饭后播五分钟。\n\n今天是第一期。你走过教学楼，听见广播里有个孩子深吸一口气：「大家好，今天要读的故事，是我自己写的。」",
      "options": [
        {
          "label": "继续",
          "description": "",
          "effects": {
            "happiness": 4
          }
        }
      ],
      "image": "assets/school-career/principal/story-radio.webp"
    },
    {
      "id": "principal-press-visit",
      "title": "上课铃响之前",
      "story": "最近，不少家长因为上班早，提前把孩子送到学校。校门还没开，孩子们只能在门口等。教务处确认，图书馆旁的活动室可以用来照看早到的学生。家长希望每天都能提前进校，但学校要先安排好值勤人手。你怎么决定？",
      "options": [
        {
          "label": "先开放两个早晨",
          "description": "你请教务处根据到校记录，选早到学生最多的两天试行。先用现有值勤人手，下周再看实际人数，决定要不要增加开放日。",
          "effects": {
            "stress": -2
          },
          "next": {
            "title": "早到也有人等你",
            "story": "两个早晨试行下来，活动室都有孩子来，老师也照看得过来。你和教务处确认下周五天都排得出值勤和替班人手，便发通知告诉家长：从下周起，每个上课日都会提前开门，早到的孩子可以到活动室等候。",
            "options": [
              {
                "label": "继续",
                "description": "",
                "effects": {
                  "communication": 2,
                  "administration": 2
                }
              }
            ]
          }
        },
        {
          "label": "每天开放，重排值勤",
          "description": "你多留一小时，和教务处排好五天的值勤与替班，给提前到岗的老师调减其他值勤。你通知家长，从第一周起，每个上课日都可以提前送孩子到校。",
          "effects": {
            "hours": 1,
            "administration": 4
          }
        }
      ],
      "image": ""
    },
    {
      "id": "principal-teacher-vacancy",
      "title": "教师变动安排",
      "story": "四年级一位班主任请了长假，接班的代理老师这周五也要离职。补聘公告还在准备，你得先把下周安排好。\n\n你请同年级一位老师暂管班务，让代理老师离校前和她交接。教务处排好代课表后，你请暂管老师通知家长，说明下周的上课安排，以及有事可以找谁。下周有老师带班了，长期接班的人选还没定。",
      "options": [
        {
          "label": "继续",
          "description": "",
          "effects": {
            "stress": 4
          }
        }
      ],
      "image": "assets/school-career/principal/teacher-vacancy.webp"
    },
    {
      "id": "principal-campus-budget",
      "title": "校庆",
      "story": "校庆这天，毕业校友回到学校。孩子们在教室里展示自己做的实验、写的故事，还带校友看了他们画的校园地图。成果展结束后，你向校友介绍学校目前最需要改善的地方。校友会发起募捐，愿意把这笔款交给学校，用于校园改善。",
      "options": [
        {
          "label": "查看募捐结果",
          "description": "",
          "effects": {
            "communication": 3
          },
          "next": {
            "title": "这笔捐款先用在哪儿？",
            "story": "校庆过后，总务处核对了到账捐款和两份工程报价。操场的跑道有些地方已经开裂，几个班一起上体育课时也常挤在一块。饭堂到了夏天又闷又热，孩子们吃完饭就想赶紧出去。操场旁有一块空地可以并入，饭堂也具备安装空调的条件。这笔捐款只够先完成一项，你怎么选？",
            "options": [
              {
                "label": "翻新并扩大操场",
                "description": "你请总务处把操场工程排在暑假，翻新开裂的跑道和旧场地，再把旁边的空地并入操场。开学后，几个班可以分区上体育课。",
                "effects": {
                  "administration": 2
                },
                "summerProject": "track",
                "result": "暑假结束前，跑道和旧场地翻新完毕，旁边的空地也并入了操场。开学后，几个班可以分区上体育课。你把完工照片和款项明细发给校友会。"
              },
              {
                "label": "改造饭堂并安装空调",
                "description": "你请总务处把饭堂工程排在暑假，调整座位和取餐动线，并安装空调。开学后，孩子们排队取餐更顺，天热时也能在凉快的饭堂里吃完午饭。",
                "effects": {
                  "administration": 2
                },
                "summerProject": "canteen",
                "result": "饭堂在开学前调整好了座位和取餐路线，也装好了空调。开学后，孩子们排队取餐更顺，天热时也能凉快地吃午饭。你把完工照片和款项明细发给校友会。"
              }
            ]
          }
        }
      ],
      "image": ""
    },
    {
      "id": "principal-homework-trial",
      "title": "每个班都能上科学实验课吗？",
      "story": "教务处试排下学期的课表，发现全校只有一间实验室。照现在的排法，有些班每周都能进去做实验，有些班只能在教室看老师演示。实验室每周能用的节数已经排满，下周就要定课表。你怎么安排？",
      "options": [
        {
          "label": "全校轮用实验室",
          "description": "你请教务处排好各班轮用实验室的顺序。轮到哪个班，就给哪个班排好时段，把需要专用设备的实验集中在那周做。其他周照常在教室上科学课。",
          "effects": {
            "administration": 3
          }
        },
        {
          "label": "把实验材料送进教室",
          "description": "你请科学组把能在普通教室做的实验配成材料箱，交给各班轮用，再把实验室留给需要专用设备的课程。你多留一小时，跟老师试做一轮，确认每组孩子都有材料动手。",
          "effects": {
            "hours": 1,
            "instruction": 4
          }
        }
      ],
      "image": ""
    }
  ]
};

// Cards already drawn by older saves remain playable.
const retiredSchoolMapCards = [
  {
    "id": "teacher-eight-minutes",
    "title": "最后八分钟",
    "story": "离下课还有八分钟。你巡到后排，发现好几个孩子都在同一步算错。原本已经准备收练习本，现在还来得及停下来讲一遍。",
    "options": [
      {
        "label": "现在讲一遍。",
        "effects": {
          "instruction": 5,
          "energy": -1
        }
      },
      {
        "label": "今天先不讲。",
        "effects": {}
      }
    ]
  },
  {
    "id": "teacher-writing-time",
    "title": "老师，再等一下",
    "story": "今天最后一节课是课堂写作。收卷时间到了，有几个孩子已经写完，背上书包等放学。后排还有人在赶最后一段，抬头问你：「老师，能再等一下吗？我就差几句了。」",
    "options": [
      {
        "label": "再给五分钟，等大家写完一起收。",
        "effects": {
          "instruction": 5,
          "energy": -2
        }
      },
      {
        "label": "写完的先交，先放学。没写完的再写五分钟。",
        "effects": {
          "instruction": 3,
          "energy": -1
        }
      },
      {
        "label": "时间到了，现在收。",
        "effects": {}
      }
    ]
  },
  {
    "id": "teacher-other-method",
    "title": "我有另一种解法",
    "story": "你刚在黑板上写完标准解法，一个孩子举手说：「老师，我没列竖式，也算出了同一个答案。」你看了一眼他的草稿，发现他算得比黑板上的方法还快。不过，全班还有一道新题没做，你得决定剩下的课堂时间怎么用。",
    "options": [
      {
        "label": "你上来讲讲，大家听完可以提问。",
        "effects": {
          "instruction": 5,
          "energy": -1
        }
      },
      {
        "label": "先做下一题。做完的同学可以试试你的办法。",
        "effects": {
          "instruction": 2
        }
      }
    ]
  },
  {
    "id": "teacher-material-checklist",
    "title": "一张清单就够了",
    "story": "家长会上，你刚说完下周手工课要带材料，就有家长问：「纸盒要买多大的？」另一位家长已经打开了购物软件：「胶带也得买一卷吗？」\n你这才发现，大家把课前准备听成了购物清单。你拿起讲台上的空纸盒比划了一下：「家里的空盒就行。剪刀和胶带教室都有，大家轮着用。」\n散会前，那位家长把购物车里的材料删了，笑着说：「那我回家把快递盒留一个。」",
    "options": [
      {
        "label": "我把要带的东西发到群里，照这张清单准备就行。",
        "effects": {
          "communication": 5,
          "happiness": 2
        }
      }
    ]
  },
  {
    "id": "teacher-late-notice",
    "title": "通知发迟了",
    "story": "下午，学校通知明天的合唱排练取消。你在办公室口头告诉了几个孩子，想着放学前再往班群发一条。等你想起来时，已经晚上九点了。\n一位家长很快回了消息：「我刚跟同事换好班，准备明早送孩子早点到校。」",
    "options": [
      {
        "label": "抱歉，排练取消的消息应该早点发。",
        "effects": {
          "happiness": -2,
          "stress": 1
        }
      }
    ]
  }
];
