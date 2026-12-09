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
      ]
    },
    {
      "id": "rain-recess",
      "title": "雨后课间",
      "story": "雨刚停，操场还积着水，孩子们只能在室内过大课间。你负责巡看走廊，手上还有一叠作业等着批。隔壁班老师愿意替你巡看，请你放学后替他看一小时留校自习。你怎么安排？",
      "options": [
        {
          "label": "照常巡看",
          "description": "你说：「谢谢，我巡完再批，来得及。今天不用换班。」你提醒孩子们别在走廊追跑，巡到上课铃响。想到放学后不用再赶去值勤，你松了口气。",
          "effects": {
            "energy": -2,
            "stress": -2
          }
        },
        {
          "label": "换班批作业",
          "description": "你和隔壁班老师确认好交接，再回办公室批作业。放学后，你替他看一小时留校自习。",
          "effects": {
            "energy": -1,
            "hours": 1
          }
        }
      ]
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
            "energy": -2
          }
        },
        {
          "label": "陪她试讲",
          "description": "你留下来听她试讲一小时，帮她计时，记下哪些环节超时。讲完后，你把记录交给她，由她自己调整。",
          "effects": {
            "energy": -1,
            "hours": 1
          }
        }
      ]
    },
    {
      "id": "pencil-case",
      "title": "课间一起玩",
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
      ]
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
      ]
    },
    {
      "id": "teacher-word-relay",
      "title": "谁来接下一个？",
      "story": "今天复习动物单词，你把全班分成两队，轮流说一个英文单词。说过的不能重复，卡住了可以请一次队友帮忙。\n轮到平时很少开口的那个孩子时，他想了两秒，说：「Penguin！」接着笑着指向对面：「Your turn!」",
      "options": [
        {
          "label": "学生喜欢游戏学习",
          "effects": {
            "instruction": 5,
            "happiness": 2
          }
        }
      ]
    },
    {
      "id": "teacher-grading-correction",
      "title": "这道题是我改错了",
      "story": "试卷发下去后，一个孩子拿着卷子走到讲台边，小声问：「老师，我用的是您上次教的办法，这题错在哪儿？」\n你顺着他的算式看了一遍。答案没错，是你批改时看漏了一行，给他扣了两分。他还把那道题抄进了错题本。",
      "options": [
        {
          "label": "这题你做对了，是我改错了。我把分补上。",
          "effects": {
            "happiness": -2,
            "energy": -1,
            "stress": 1
          }
        }
      ]
    },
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
  ],
  "资深小学教师": [
    {
      "id": "transfer-breakfast",
      "title": "转学生的第一天",
      "story": "今天是转学生小浩第一天到学校，办完手续后回到班级，第一节课已经开始了。他手里还拿着没吃的早餐，小声问你：“我可以先在外面吃吗？”",
      "options": [
        {
          "label": "陪他吃完早餐",
          "description": "你和任课老师打声招呼，陪小浩在教室外的休息区吃完面包，再送他进班。",
          "effects": {
            "energy": -1
          }
        },
        {
          "label": "课后帮他跟上",
          "description": "你陪小浩吃完早餐，再送他进班。下课后，你和任课老师确认他错过了哪一段，再问小浩哪里没听懂，陪他翻到对应的课本页。",
          "effects": {
            "energy": -2,
            "communication": 2
          }
        }
      ]
    },
    {
      "id": "parent-ranking",
      "title": "想看排名的家长",
      "story": "成绩单刚发下去，有家长在群里问：「我家孩子这次排第几？」隔壁班老师拿着手机来找你：「我不想在群里说分数，但好几位家长都在问，我该怎么回？」",
      "options": [
        {
          "label": "先私下回复这位家长",
          "description": "你和同事商量好，请他私下回复家长：「这次不提供班级名次。我可以跟您说说孩子哪些题做得好，哪些地方还需要练习。」",
          "effects": {
            "energy": -1
          }
        },
        {
          "label": "整理一段群内回复",
          "description": "放学后，你留一小时和同事拟好一段说明，供同年级老师使用。群里说明这次不提供班级名次，也告诉家长怎么看成绩单。想了解孩子答题情况的家长，可以私聊本班老师。",
          "effects": {
            "hours": 1,
            "stress": -2
          }
        }
      ]
    },
    {
      "id": "campus-open-day",
      "title": "学校义卖活动日",
      "story": "学校办义卖，你和同事照看四年级的摊位。套圈圈的队伍越排越长，挡住了隔壁的商品摊。想买东西的家长进不去，游戏摊侧边还有一段空地，旁边刚好有一张空桌。你怎么安排？",
      "options": [
        {
          "label": "把队伍移到一侧",
          "description": "你请大家按原来的顺序，沿游戏摊侧边排队，给隔壁摊位留出通道。",
          "effects": {
            "energy": -1
          }
        },
        {
          "label": "改用号码牌",
          "description": "你按原来的排队顺序发号码牌，请同事叫号，并在小白板上写出当前号码。家长可以先去逛，快轮到时再回来。看到隔壁摊位的通道空了出来，你松了口气。",
          "effects": {
            "energy": -3,
            "stress": -2
          }
        }
      ]
    },
    {
      "id": "bean-sprouts",
      "title": "豆芽记",
      "story": "前几天，你带孩子们把绿豆放在湿棉花上，每天画一张观察图。今天刚进教室，就有孩子把小盒子捧给你看。你凑近一看，好几颗绿豆已经冒出了白根。孩子翻开本子，指着自己画的观察图说：“这是我的！”",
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
      "id": "printer-jam",
      "title": "打印机坏了",
      "story": "明早三个班都要用数学试卷，这次轮到你印。刚印完一个班，打印机就卡纸了。你按提示取出卡住的纸，故障灯还是亮着。你报修后，等隔壁办公室的老师用完打印机，再把剩下两个班的试卷印齐。你按班清点份数，把试卷分袋收好。忙完时，你比平常晚了一小时下班。",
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
  "年级组长": [
    {
      "id": "makeup-test",
      "title": "新教材到了",
      "story": "周四，下周要用的阅读教材到了，全堆在教务处。各班人数不同，领取前要先清点。教务处请你在周五放学前把教材分到各班。",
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
      ]
    },
    {
      "id": "exchange-bus",
      "title": "出发前的乘车名单",
      "story": "明天四年级要去友校交流。有的班人多，有的班人少。按原来的名单，一辆车坐不下，另一辆车的空位够一个小组和带队老师坐。两种安排都要更新名单，由带队老师在上下车时点名。",
      "options": [
        {
          "label": "几名学生换车",
          "description": "你和班主任商量，让几名学生坐另一辆车。那辆车上正好有教过他们的体育老师，你请他帮忙带这几个孩子，再把新名单发给两辆车的老师。",
          "effects": {
            "energy": -2
          }
        },
        {
          "label": "一个小组一起换车",
          "description": "你和班主任商量，让一个已经分好的活动小组跟带队老师一起换车。放学后，你多留一小时，和老师们重新确认两辆车的带队安排。第二天，这组孩子照常跟自己的老师集合。确认后，你把更新后的两车名单发给带队老师。",
          "effects": {
            "hours": 1,
            "stress": -2
          }
        }
      ]
    },
    {
      "id": "grading-standard",
      "title": "少写一步，怎么给分？",
      "story": "批改年级数学考卷时，一位老师拿着试卷来问你：有孩子答对了，但漏写一步。她给了部分分数，隔壁班老师却给满分。原评分表只写了每一步的配分，没说明省略步骤时怎么给分。各班都还没登记成绩，你打算怎么统一给分？",
      "options": [
        {
          "label": "商定给分口径",
          "description": "和出题老师商定这一题的给分口径，再发给各班，请老师复核。",
          "effects": {
            "energy": -2
          }
        },
        {
          "label": "一起试改几份",
          "description": "放学后留一小时，请各班带几份有疑问的答卷，一起试改。把常见写法和给分方式整理成范例，再请各班复核。",
          "effects": {
            "hours": 1,
            "instruction": 2
          }
        }
      ]
    },
    {
      "id": "hallway-display",
      "title": "长廊板报",
      "story": "你和各班老师商量，让每班做一段板报，画下自己班的校园生活。今天，孩子们把做好的板报带到长廊，一段接一段贴上墙。最后一段贴好，大家退到走廊对面看。有人指着墙说：「你看，我们班的画就在你们旁边！」",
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
      "story": "明天是四年级的校外活动日，原本要去校外活动中心参加闯关活动。放学前，场地方打来电话，说大雨造成屋顶漏水，明天无法开放。校外行程取消，学生明天照常到校。\n\n你和各班老师商量，明天改在各班教室开展活动。上午安排小组解谜和桌游，下午让学生分组做海报，再轮流上台分享。各班老师按班上的情况安排顺序，你负责确认各班都有材料，并发通知请家长明天照平常时间接送。等通知发完，你已经晚了一小时下班。",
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
      "story": "午餐前，总务处发现餐厅的排水管堵了，今天得暂停使用。厨房照常供餐，原本在餐厅吃饭的三个年级需要另找地方。一楼活动室可以用餐，但要分成两批。离第一批学生吃饭还有一节课，你怎么安排？",
      "options": [
        {
          "label": "各班回教室用餐",
          "description": "维持原用餐时间。总务处把餐车送到各楼层，年级组长确认各班收到。各班老师组织分餐，餐后把餐具送到楼层回收点。",
          "effects": {
            "energy": -2
          }
        },
        {
          "label": "开放活动室分批用餐",
          "description": "你和总务处、年级组长排好两批的开饭时间，给中间清洁餐桌留出空档，并把第二批的午休顺延。第二批先在教室等候，等餐桌清洁完再下楼。你留在现场协调供餐和清场，少休息了 1 小时。",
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
          "label": "先准备停课",
          "description": "和各处室拟好停课通知，列出要改期的活动。",
          "effects": {
            "hours": 1
          },
          "announcement": {
            "closed": {
              "story": "公告明确明天停班停课。你今晚发出拟好的停课通知，协调活动改期并交接好值勤。明天可以休息一整天。",
              "effects": {
                "stress": -2,
                "hours": -8,
                "happiness": 1
              },
              "art": "typhoon-a-closed"
            },
            "open": {
              "story": "你收起拟好的停课通知，逐一确认原定活动照常进行。明天的安排终于定下来了。",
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
              "story": "公告明确明天停班停课。你赶紧通知家长，联系校车停驶，重新安排值勤。今晚交接完，明天可以休息一整天。",
              "effects": {
                "energy": -1,
                "stress": 1,
                "hours": -8,
                "happiness": 1
              },
              "art": "typhoon-b-closed"
            },
            "open": {
              "story": "你把核对好的值勤和校车安排发给相关老师和司机。各班按原课表上课，你也松了一口气。",
              "effects": {
                "energy": -1,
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
              "story": "公告明确明天停班停课。你通知家长和各处室，取消校车和活动。今晚把安排交代清楚，明天可以休息一整天。",
              "effects": {
                "hours": -8,
                "happiness": 1
              },
              "art": "typhoon-c-closed"
            },
            "open": {
              "story": "你通过学校渠道通知家长明天照常上课，再联系值勤老师和校车司机，确认按原安排执行。消息都发出去，你总算松了口气。",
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
          "description": "保留六年级的测验时段，给五年级另找一节有空的电脑教室时段，再通知两边老师。",
          "effects": {
            "energy": -1
          }
        },
        {
          "label": "一起核对本周预约",
          "description": "先解决明天的冲突，放学后再留一小时，把两张表上已确认的预约合到教务处管理的共用表，并通知老师以后只用这张表登记。",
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
      "title": "校园移动阅读点",
      "story": "有些班离图书馆远，午休来回一趟，能看书的时间就不多了。你和图书馆老师商量，让装满童书的小书车在午休时轮流到各楼层停靠，由轮值老师照看。今天书车停在三楼，两个孩子挑了本绘本，坐到窗边一起读。",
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
      "story": "你提议在校园里圈出一块小菜田，让学生分组种菜、轮流浇水。校务会议没有通过原案，因为围栏会挡住通往器材室的小路。散会后，你和总务老师到另一块空地看看，确认推器材的小车还能顺利通过，再量尺寸、改平面图，准备下次再提。忙完时，你比平常晚了两小时下班。",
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
      "story": "上个月，几个班的学生联名给你写信，提议在午间广播里增设「午间故事广播会」，让大家轮流读自己写的故事。你和负责广播的老师商量，先试办一个月，每周五午饭后播五分钟。今天是第一期。广播里，一个孩子深吸一口气，说：「大家好，今天要读的故事，是我自己写的。」",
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
      "title": "施工声撞上了考试",
      "story": "学校隔壁正在翻修。施工负责人说，明天上午要拆旧墙，正好撞上六年级的统一测验。教务处确认，靠工地的两个班会受影响，校内有两间离工地较远的空教室，可以各安排一个班。接下来几周还有其他班级要考试，你怎么安排？",
      "options": [
        {
          "label": "先把明天的考场换好",
          "description": "请教务处给受影响的两个班换考场，今天就通知老师和学生。",
          "effects": {
            "stress": -2
          }
        },
        {
          "label": "换考场，再商量后续施工时段",
          "description": "先换好这两个班的考场。放学后留一小时，和施工负责人对照接下来几周的考试日程，商量把噪声较大的工序错开。",
          "effects": {
            "hours": 1,
            "communication": 4
          }
        }
      ],
      "image": "assets/school-career/principal/construction-exam.webp"
    },
    {
      "id": "principal-teacher-vacancy",
      "title": "下周谁来带班？",
      "story": "四年级班主任请了长假，接班的代理老师这周五就要离职。学校正在准备发布补聘公告。你先请同年级一位老师暂管班务，让代理老师离校前和她交接，再由她通知家长。教务处排好了下周的代课表，但长期接班的人选还没定。",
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
      "title": "先装饮水机，还是先搭遮阳棚？",
      "story": "校园改善经费这学期只够先做一项。现有饮水机检验合格，但高年级学生下课常要排队。操场旁也缺一个能坐下来乘凉的地方。你会先做哪一项？",
      "options": [
        {
          "label": "增设一处饮水站",
          "description": "请总务处核对给排水条件和走廊通行空间，在高年级教室附近选一个位置。建好后，学生可以分两处接水，原来的队伍会短一些。操场遮阳留待下次编预算。",
          "effects": {
            "administration": 3
          }
        },
        {
          "label": "增设操场遮阳区",
          "description": "请总务处在操场边选一处合适的位置，加装遮阳棚和长椅。建好后，学生上完体育课就能在阴凉处歇一会儿。饮水机暂时维持原有配置。",
          "effects": {
            "happiness": 2
          }
        }
      ],
      "image": "assets/school-career/principal/campus-budget.webp"
    },
    {
      "id": "principal-homework-trial",
      "title": "家长反映作业太多",
      "story": "家长座谈会上，几位家长反映，孩子最近常常写作业写到很晚。会后，你请教务处收集五年级一周的作业安排和学生的实际用时，发现有几天各科作业集中在一起，部分练习题也在反复考同一个知识点。你打算先怎么处理？",
      "options": [
        {
          "label": "协调各科作业量",
          "description": "请年级组长和各科老师一起核对下周的作业，把费时的任务分到不同天，再检查每天的总量。",
          "effects": {
            "administration": 3
          }
        },
        {
          "label": "先精简重复练习",
          "description": "请教务处和数学组一起看学生的作业，保留能看出学生是否掌握的题，减少重复练习。下周再对照实际用时和错题情况。",
          "effects": {
            "instruction": 3
          }
        }
      ],
      "image": "assets/school-career/principal/homework-feedback.webp"
    }
  ]
};
