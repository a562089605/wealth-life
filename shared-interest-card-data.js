// Shared-interest events use the town life category draw.
(function(root){
 const data={
  "version": 1,
  "naturalDrawEnabled": true,
  "triggerProbability": null,
  "cards": [
    {
      "id": "tasting-invite",
      "title": "一起品鉴咖啡",
      "scene": "联系人发来消息：“发现一家店有咖啡品鉴活动，你也喜欢这个，要不要一起去？”",
      "file": "design/hobbies-20261113/shared-tasting-invitation-confirmed.png",
      "sha256": "b8525d111654b960bc2d5d6531a387b5eda9c3d2962accc54e1c9df6b05a0a7f",
      "hobby": "tasting",
      "options": [
        {
          "label": "好呀，一起去",
          "effects": {
            "cash": -30,
            "hours": 2,
            "energy": -1,
            "xp": 10,
            "happiness": 4,
            "stress": -4,
            "intimacy": 3
          }
        },
        {
          "label": "这次先不去了",
          "effects": {}
        }
      ],
      "art": "assets/hobbies/events/tasting-invite.webp"
    },
    {
      "id": "tasting-notes",
      "title": "聊聊最近喝到的咖啡",
      "scene": "对方说：“我最近去了一家咖啡店，咖啡特别好喝！”",
      "file": "design/hobbies-20261113/shared-tasting-conversation-confirmed.png",
      "sha256": "3b07105c3e403ee2b4aca4168170dc1b4d38d89e8e12c69729967deed5ee5195",
      "hobby": "tasting",
      "options": [
        {
          "label": "好啊好啊，快跟我说说！",
          "effects": {
            "hours": 1,
            "xp": 5,
            "happiness": 2,
            "stress": -2,
            "intimacy": 3
          }
        },
        {
          "label": "我这会儿有点事，下次聊呀。",
          "effects": {}
        }
      ],
      "art": "assets/hobbies/events/tasting-notes.webp"
    },
    {
      "id": "tasting-news",
      "title": "分享咖啡新发现",
      "scene": "对方发来一家有趣咖啡店的照片，与你分享新发现。",
      "file": "design/hobbies-20261113/shared-tasting-discovery-confirmed.png",
      "sha256": "313584ed322ac79b34d3795ff1118eecd91213c561568821aed58c44b795cd27",
      "hobby": "tasting",
      "options": [
        {
          "label": "谢谢分享，看着就不错！",
          "effects": {
            "happiness": 2,
            "intimacy": 2
          }
        }
      ],
      "art": "assets/hobbies/events/tasting-news.webp"
    },
    {
      "id": "tasting-queue",
      "title": "一起去探店",
      "scene": "对方发现了一家新开的咖啡店，问你：“就在这家喝，还是换一家看看？”",
      "file": "design/hobbies-20261113/shared-tasting-explore-confirmed.png",
      "sha256": "dc3eea78750dcd8870e3c65e4132ee22832c8115fb350f8af2bbdd5e2f6ff7cf",
      "hobby": "tasting",
      "options": [
        {
          "label": "就在这家喝吧！",
          "effects": {
            "cash": -30,
            "hours": 1,
            "energy": -1,
            "xp": 5,
            "intimacy": 3
          }
        },
        {
          "label": "换一家看看吧。",
          "effects": {
            "hours": 1
          }
        }
      ],
      "followup": {
        "choice": 1,
        "weights": [
          1,
          1,
          1
        ],
        "outcomes": [
          {
            "id": "queue",
            "title": "换了一家，还是要排队",
            "effects": {
              "cash": -30,
              "hours": 1,
              "energy": -1,
              "stress": 1,
              "xp": 5,
              "intimacy": 3
            },
            "file": "design/hobbies-20261113/shared-tasting-explore-queue-followup-confirmed.png",
            "sha256": "5a6b6ff78396c1d6d9d4ee97ec65321cc196a162eac3f543757bd62002213fb1",
            "art": "assets/hobbies/events/tasting-queue-queue.webp",
            "scene": "你们又找了一家店，没想到也要排队。边等边聊，终于喝上了咖啡。",
            "label": "总算喝上啦！"
          },
          {
            "id": "no-queue",
            "title": "这家不用排队",
            "effects": {
              "cash": -30,
              "hours": 1,
              "energy": -1,
              "xp": 5,
              "intimacy": 3
            },
            "file": "design/hobbies-20261113/shared-tasting-explore-no-queue-followup-confirmed.png",
            "sha256": "73f652e6c51e0c684bb3a3817ddf57e149cdb2849d26e25cb8e09214e3cf315f",
            "art": "assets/hobbies/events/tasting-queue-no-queue.webp",
            "scene": "又走了一段路，终于找到一家不用排队的咖啡店。你们坐下来，喝着咖啡聊起了各自喜欢的风味。",
            "label": "这家选得不错！"
          },
          {
            "id": "no-suitable-cafe",
            "title": "没找到合适的店",
            "effects": {
              "hours": 1,
              "energy": -1,
              "stress": 1,
              "intimacy": 1
            },
            "file": "design/hobbies-20261113/shared-tasting-explore-no-suitable-followup-confirmed.png",
            "sha256": "bdb86050e50f8e81b0d2a618118341c3c7076f308ece5a8d61165029f214d2c7",
            "art": "assets/hobbies/events/tasting-queue-no-suitable-cafe.webp",
            "scene": "走了几家，都没找到合适的咖啡店。你们有点累了，便约好下次再来，一起往回走。",
            "label": "下次再一起喝吧。"
          }
        ]
      },
      "art": "assets/hobbies/events/tasting-queue.webp"
    },
    {
      "id": "tasting-compare",
      "title": "一起做风味对比",
      "scene": "对方约你比较几种不同烘焙程度的咖啡，记录各自感受。",
      "file": "design/hobbies-20261113/shared-tasting-compare-confirmed.png",
      "sha256": "3bb48a4989162f96cafb7447de486c7b3ed74e7e80fe89a4336043bb795aaaf9",
      "hobby": "tasting",
      "options": [
        {
          "label": "好呀，一起尝尝！",
          "effects": {
            "cash": -40,
            "hours": 3,
            "energy": -2,
            "xp": 15,
            "happiness": 4,
            "stress": -3,
            "intimacy": 4
          }
        },
        {
          "label": "这次先不去了。",
          "effects": {}
        }
      ],
      "art": "assets/hobbies/events/tasting-compare.webp"
    },
    {
      "id": "baking-invite",
      "title": "一起去学做点心",
      "scene": "对方发来消息：“有家店可以学做饼干，你不是也喜欢烘焙吗？要不要一起去试试？”",
      "file": "design/hobbies-20261113/shared-baking-invite-confirmed.png",
      "sha256": "7cdb8a24456ee3036cf3f0f3fe6d7e93cca828bc9eeb782c3289070201960d97",
      "hobby": "baking",
      "options": [
        {
          "label": "好呀，一起去学学！",
          "effects": {
            "cash": -45,
            "hours": 3,
            "energy": -2,
            "xp": 10,
            "happiness": 4,
            "stress": -4,
            "intimacy": 3
          }
        },
        {
          "label": "这次先不去了。",
          "effects": {}
        }
      ],
      "art": "assets/hobbies/events/baking-invite.webp"
    },
    {
      "id": "baking-decoration",
      "title": "一起装饰饼干",
      "scene": "对方发来消息：“我看到几款特别可爱的糖霜饼干，有点想自己做。你要不要一起？”",
      "file": "design/hobbies-20261113/shared-baking-decoration-confirmed.png",
      "sha256": "c774007b56eb89e42529b26a776630c42e6656e09cf707c55c20a9125cb84226",
      "hobby": "baking",
      "options": [
        {
          "label": "好呀，咱们也试试！",
          "effects": {
            "cash": -25,
            "hours": 2,
            "energy": -1,
            "xp": 5,
            "happiness": 3,
            "stress": -2,
            "intimacy": 3
          }
        },
        {
          "label": "这次先不去了。",
          "effects": {}
        }
      ],
      "art": "assets/hobbies/events/baking-decoration.webp"
    },
    {
      "id": "baking-treat",
      "title": "分享亲手做的点心",
      "scene": "对方带来一盒自己烤的小点心：“这次做得还不错，带了点给你，尝尝？”",
      "file": "design/hobbies-20261113/shared-baking-treat-confirmed.png",
      "sha256": "d8c7dbd38f2c8f1eb7784d1f67c3370add97e3f1b5709635af8cbb360a50d54f",
      "hobby": "baking",
      "options": [
        {
          "label": "谢谢，还惦记着给我留一份！",
          "effects": {
            "happiness": 2,
            "intimacy": 2,
            "energy": 2
          }
        }
      ],
      "art": "assets/hobbies/events/baking-treat.webp"
    },
    {
      "id": "baking-burnt",
      "title": "耳环掉进面糊了",
      "scene": "你们正一起做杯子蛋糕，对方的耳环不小心掉进了面糊。两人赶紧停下来，这下得先找耳环了。",
      "file": "design/hobbies-20261113/shared-baking-earring-confirmed.png",
      "sha256": "2a14abb224ba65055f4764138e164edb0ae0cad861cffef8b6a32240564ca69d",
      "hobby": "baking",
      "options": [
        {
          "label": "别急，找出来后咱们重新做。",
          "effects": {
            "cash": -40,
            "hours": 2,
            "energy": -2,
            "xp": 5,
            "intimacy": 3
          }
        },
        {
          "label": "先把耳环找回来，蛋糕下次再做吧。",
          "effects": {
            "cash": -20,
            "hours": 1,
            "energy": -1,
            "stress": 1,
            "intimacy": 1
          }
        }
      ],
      "art": "assets/hobbies/events/baking-burnt.webp"
    },
    {
      "id": "baking-cake",
      "title": "合作做一个小蛋糕",
      "scene": "对方发来消息：“我想试着做个水果蛋糕，一个人忙不过来。你有空吗？咱们一起做，做好一起吃！”",
      "file": "design/hobbies-20261113/shared-baking-cake-confirmed.png",
      "sha256": "fbcaaec722306ceb7f2effa2e0f5c823eb955ba097ec9f2bada5500097d2103a",
      "hobby": "baking",
      "options": [
        {
          "label": "好呀，咱们分工！",
          "effects": {
            "cash": -55,
            "hours": 4,
            "energy": -3,
            "xp": 15,
            "happiness": 5,
            "stress": -3,
            "intimacy": 4
          }
        },
        {
          "label": "这次先不去了。",
          "effects": {}
        }
      ],
      "art": "assets/hobbies/events/baking-cake.webp"
    },
    {
      "id": "photography-invite",
      "title": "咖啡店的网红小角落",
      "scene": "对方发来消息：“发现一家咖啡店，窗边的光特别好看。要不要一起去坐坐，顺便拍点照片？”",
      "file": "design/hobbies-20261113/shared-photography-invite-confirmed.png",
      "sha256": "d754f50906bc17a66ffe4b1a50b98fa5e97e1c514c25de1f5c1bad5448de92fc",
      "hobby": "photography",
      "options": [
        {
          "label": "好呀，一起去拍拍！",
          "effects": {
            "cash": -20,
            "hours": 2,
            "energy": -1,
            "xp": 10,
            "happiness": 4,
            "stress": -4,
            "intimacy": 3
          }
        },
        {
          "label": "这次先不去了。",
          "effects": {}
        }
      ],
      "art": "assets/hobbies/events/photography-invite.webp"
    },
    {
      "id": "photography-composition",
      "title": "交流构图心得",
      "scene": "对方翻出最近拍的照片：“这几张总觉得差点意思，你帮我看看？我也想看看你最近拍了什么。”",
      "file": "design/hobbies-20261113/shared-photography-composition-confirmed.png",
      "sha256": "5c9b7009f34bda18da8f4c1dd14e731c7ba8676ecf20b9b843b852f62b5a8848",
      "hobby": "photography",
      "options": [
        {
          "label": "交流交流",
          "effects": {
            "hours": 1,
            "energy": -1,
            "xp": 5,
            "stress": -2,
            "intimacy": 3
          }
        },
        {
          "label": "我这会儿有点事，下次聊呀。",
          "effects": {}
        }
      ],
      "art": "assets/hobbies/events/photography-composition.webp"
    },
    {
      "id": "photography-share",
      "title": "收到一组好看的照片",
      "scene": "对方发来几张最近拍的街景：“今天碰到的光特别好看，忍不住拍了几张，发给你看看！”",
      "file": "design/hobbies-20261113/shared-photography-share-confirmed.png",
      "sha256": "0a48c8dc2c8f28012dfc929b626dbb29608b990bf297fcfb5f64bc177db49b19",
      "hobby": "photography",
      "options": [
        {
          "label": "拍得真好，谢谢分享！",
          "effects": {
            "happiness": 2,
            "intimacy": 2
          }
        }
      ],
      "art": "assets/hobbies/events/photography-share.webp"
    },
    {
      "id": "photography-rain",
      "title": "出门采风",
      "scene": "对方发来消息：“本来想约你拍阳光，结果下雨了。不过这会儿雨停了，街上的倒影挺好看，要不要一起去拍？”",
      "file": "design/hobbies-20261113/shared-photography-outing-confirmed.png",
      "sha256": "83abb8262f25115f0c34f3a4663f606d6ab5a3aeafd2e89f8d6e6e7e18808a6c",
      "hobby": "photography",
      "options": [
        {
          "label": "好呀，试试拍倒影！",
          "effects": {
            "hours": 1,
            "energy": -1,
            "xp": 5,
            "happiness": 2,
            "stress": -2,
            "intimacy": 3
          }
        },
        {
          "label": "今天先不去了，下次吧。",
          "effects": {}
        }
      ],
      "art": "assets/hobbies/events/photography-rain.webp"
    },
    {
      "id": "photography-dusk",
      "title": "登山拍日出",
      "scene": "对方发来消息：“听说山顶的日出特别漂亮，要不要一起早点出发，爬上去拍日出？”",
      "file": "design/hobbies-20261113/shared-photography-sunrise-confirmed.png",
      "sha256": "439655b0484333c9608750eb71ab0ba2595ef839454cb105e356bf5409c4cff0",
      "hobby": "photography",
      "options": [
        {
          "label": "走呀，一起去拍日出！",
          "effects": {
            "cash": -15,
            "hours": 3,
            "energy": -2,
            "xp": 15,
            "happiness": 4,
            "stress": -3,
            "intimacy": 4
          }
        },
        {
          "label": "这次先不去了。",
          "effects": {}
        }
      ],
      "art": "assets/hobbies/events/photography-dusk.webp"
    },
    {
      "id": "drawing-invite",
      "title": "把春天画下来",
      "scene": "对方发来消息：“公园里的花开得正好，我想带画本去坐坐。你要不要一起？挑个喜欢的地方画一画。”",
      "file": "design/hobbies-20261113/shared-drawing-spring-confirmed.png",
      "sha256": "4f7e8bac1f927d6661d6473420ee04f7d74b71c9a3db2233bbdb5ae258c7646e",
      "hobby": "drawing",
      "options": [
        {
          "label": "好呀，一起去写生！",
          "effects": {
            "hours": 2,
            "energy": -1,
            "xp": 10,
            "happiness": 4,
            "stress": -4,
            "intimacy": 3
          }
        },
        {
          "label": "这次先不去了。",
          "effects": {}
        }
      ],
      "art": "assets/hobbies/events/drawing-invite.webp"
    },
    {
      "id": "drawing-sketch",
      "title": "这里我看着不太对…",
      "scene": "你们正一起画画，对方把画本递过来：“这里总觉得有点别扭，你觉得怎么改比较好？”",
      "file": "design/hobbies-20261113/shared-drawing-feedback-confirmed.png",
      "sha256": "611f542f512f8d2656fa3dc5049bf7c1796924798f6f2824932ba73b4070fec1",
      "hobby": "drawing",
      "options": [
        {
          "label": "我觉得这里可以这样改……",
          "effects": {
            "hours": 2,
            "energy": -1,
            "xp": 10,
            "happiness": 1,
            "intimacy": 3
          }
        },
        {
          "label": "稍等我一下，我先把这几笔画完。",
          "effects": {
            "hours": 1,
            "energy": -1,
            "xp": 5,
            "intimacy": 1
          }
        }
      ],
      "art": "assets/hobbies/events/drawing-sketch.webp"
    },
    {
      "id": "drawing-card",
      "title": "收到一张手绘小卡",
      "scene": "对方递给你一张小卡：“上次聊到的那个街角，我试着画了下来。送给你，留个纪念！”",
      "file": "design/hobbies-20261113/shared-drawing-card-confirmed.png",
      "sha256": "0a8b1c707f7f0d4ac4f91ae52bcb35708545242407de404fa479019d23551fe5",
      "hobby": "drawing",
      "options": [
        {
          "label": "画得真好，我会好好留着！",
          "effects": {
            "happiness": 3,
            "intimacy": 2
          }
        }
      ],
      "art": "assets/hobbies/events/drawing-card.webp"
    },
    {
      "id": "drawing-colors",
      "title": "一起去画墙绘",
      "scene": "朋友发来消息：“我接了个画墙绘的活，设计和材料都备好了。你来帮我描线、上色，做完分你100美元，怎么样？”",
      "file": "design/hobbies-20261113/shared-drawing-mural-confirmed.png",
      "sha256": "6afa632a12679d4f6abc8bf259c65204873342094b48b0b4975e5e828cfdff7b",
      "hobby": "drawing",
      "options": [
        {
          "label": "好呀，一起去！",
          "effects": {
            "cash": 100,
            "hours": 4,
            "energy": -3,
            "xp": 10,
            "intimacy": 3
          }
        },
        {
          "label": "那天我实在是没空，谢谢。",
          "effects": {}
        }
      ],
      "art": "assets/hobbies/events/drawing-colors.webp"
    },
    {
      "id": "drawing-town",
      "title": "一起去看画展",
      "scene": "朋友发来消息：“镇上有个画展，听说有几幅画挺有意思。你要不要一起去看看？咱们边看边聊。”",
      "file": "design/hobbies-20261113/shared-drawing-exhibition-confirmed.png",
      "sha256": "988d52ab1dcf8dee19a25a7d37af312d601b2bb90ede35ee3da5920b44b9b819",
      "hobby": "drawing",
      "options": [
        {
          "label": "好呀，一起去看看！",
          "effects": {
            "cash": -20,
            "hours": 2,
            "energy": -1,
            "xp": 5,
            "happiness": 3,
            "stress": -2,
            "intimacy": 3
          }
        },
        {
          "label": "这次先不去了。",
          "effects": {}
        }
      ],
      "art": "assets/hobbies/events/drawing-town.webp"
    },
  {
    "id": "reading-thought",
    "title": "想起你",
    "scene": "傍晚，书友经过公园的荷塘，拍了张照片发给你。照片里，你们上次坐过的长椅空着。\n「今天路过这儿，风一吹，真能闻见荷花香。刚在网上翻到一句：『荷风送香气，竹露滴清响。』上回咱俩光顾着聊天了，谁也没留意。」\n过了一会儿，书友又发来一句：「下次我们来这里读书吧。」",
    "file": "assets/hobbies/events/reviewed/reading-thought-confirmed.webp",
    "sha256": "e68aac828e6806d4caee46780aa63700f4b826c6d7d6f4d2c85823b7998c9956",
    "hobby": "personalReading",
    "options": [
      {
        "label": "好啊，我带书来。",
        "effects": {
          "happiness": 3,
          "intimacy": 3
        }
      }
    ],
    "art": "assets/hobbies/events/reviewed/reading-thought-confirmed.webp",
    "reviewed": true,
    "readingRedraw": true
  },
  {
    "id": "reading-spoiler",
    "title": "还差三页",
    "scene": "你和朋友约好读完这本推理小说再聊。眼看就要揭晓凶手，你翻过一页，发现最后三页被撕掉了。\n你拍了张照片发过去：「我这本缺了结局。」\n朋友秒回一条语音。你刚点开，就听见：「啊？就是管家啊。」",
    "file": "assets/hobbies/events/reviewed/reading-spoiler-confirmed.webp",
    "sha256": "d6e8c78e769b0e5ee7ea5ea48385589350ce1ec025a159561cf088213ddd59ff",
    "hobby": "personalReading",
    "options": [
      {
        "label": "……我还没问呢。",
        "effects": {
          "happiness": -2,
          "intimacy": 1
        }
      }
    ],
    "art": "assets/hobbies/events/reviewed/reading-spoiler-confirmed.webp",
    "reviewed": true,
    "readingRedraw": true
  },
  {
    "id": "reading-restock",
    "title": "心心念念的畅销书",
    "scene": "等了整整一个月，那本畅销书终于到货。你和{person}刚约好下班去买，{person}就收到出差通知。\n「我得直接去车站。等我回来，估计又卖光了。」",
    "file": "assets/hobbies/events/reviewed/reading-restock-confirmed.webp",
    "sha256": "0af6fbd68957e191b21569668d84111c53ca3d9e4367be6fd4ccab91419b03e6",
    "hobby": "personalReading",
    "options": [
      {
        "label": "我帮你也买一本，等你回来给你。",
        "effects": {
          "cash": -30,
          "happiness": 2,
          "intimacy": 4
        }
      },
      {
        "label": "我先买一本，读完借你。",
        "effects": {
          "cash": -15,
          "happiness": 2,
          "intimacy": 1
        }
      }
    ],
    "art": "assets/hobbies/events/reviewed/reading-restock-confirmed.webp",
    "reviewed": true,
    "readingRedraw": true
  },
  {
    "id": "reading-bookshop",
    "title": "一起去签售会",
    "scene": "书友约你去书店参加签售会。普通版 $15，带书签的签售套装 $25。首批号码已经发完，店员说如果有人没来，就按登记顺序叫候补。",
    "file": "assets/hobbies/events/reviewed/reading-bookshop-confirmed.webp",
    "sha256": "3841508d01148408f3f00b6084949a35a1708df84aa7e860642c18e4f8cc2819",
    "hobby": "personalReading",
    "options": [
      {
        "label": "买普通版吧，陪我翻一会儿？",
        "effects": {
          "cash": -15,
          "hours": 1,
          "xp": 5,
          "happiness": 4
        }
      },
      {
        "label": "我们登记候补，一起等叫号吧。",
        "effects": {
          "hours": 1,
          "energy": -1,
          "intimacy": 3
        }
      }
    ],
    "art": "assets/hobbies/events/reviewed/reading-bookshop-confirmed.webp",
    "followup": {
      "choice": 1,
      "weights": [
        3,
        2
      ],
      "outcomes": [
        {
          "id": "found",
          "title": "轮到我们了",
          "scene": "有位读者没来，店员在柜台叫到你们：「现在可以买签售套装领号了。」",
          "art": "assets/hobbies/events/reviewed/reading-bookshop-found-confirmed.webp",
          "file": "assets/hobbies/events/reviewed/reading-bookshop-found-confirmed.webp",
          "sha256": "c4d80afd586e384e4d7dc9eea98b948e303abcf7f387af0dee4a9bb2dbe5ac88",
          "options": [
            {
              "label": "花 $25 买套装，领号去签名。",
              "effects": {
                "cash": -25,
                "happiness": 5
              }
            },
            {
              "label": "谢谢，把名额留给下一位吧。",
              "effects": {}
            }
          ],
          "readingRedraw": true
        },
        {
          "id": "missed",
          "title": "没排到签名",
          "scene": "最后一个候补号码叫完了。店员收起登记表，朝你们摆摆手：「今天的签售名额都用完了。」",
          "art": "assets/hobbies/events/reviewed/reading-bookshop-missed-confirmed.webp",
          "file": "assets/hobbies/events/reviewed/reading-bookshop-missed-confirmed.webp",
          "sha256": "52e8bedf0738740141f4e7bb3b644bd666da5bb375cb5ef03bdd7add194dee3e",
          "label": "下次再来吧。",
          "effects": {
            "happiness": -1
          },
          "readingRedraw": true
        }
      ]
    },
    "reviewed": true,
    "legacy": {
      "title": "找了好久的那本书",
      "scene": "你在旧书店找到了那本一直没买到的书。封面有折痕，书页里还有铅笔批注。书友说，隔壁街那家店可能有新书，但再过半小时就关门了。",
      "art": "assets/hobbies/events/reviewed/reading-bookshop.webp"
    },
    "readingRedraw": true
  },
  {
    "id": "reading-film",
    "title": "你喜欢的书拍成电影了",
    "scene": "你最喜欢的那本书拍成了电影。预告片里，主角推开门，门后却站着一个原著里早就离开的人。书友发来消息：「今晚首映。要不要去看看他们到底改成什么样了？」",
    "file": "assets/hobbies/events/reviewed/reading-film-confirmed.webp",
    "sha256": "25780b0a85c10f0fc55637b4e864adb7f64ae490f7b3031178b2168c7905ec97",
    "hobby": "personalReading",
    "options": [
      {
        "label": "走，看完出来一起聊。",
        "effects": {
          "cash": -15,
          "hours": 2,
          "happiness": 4,
          "intimacy": 3
        }
      },
      {
        "label": "你先去吧，看完告诉我值不值得看。别剧透啊！",
        "effects": {}
      }
    ],
    "art": "assets/hobbies/events/reviewed/reading-film-confirmed.webp",
    "reviewed": true,
    "readingRedraw": true
  },
  {
    "id": "fitness-invite",
    "title": "一起去健身房",
    "scene": "{person}发来消息：「今天要不要一起去健身房？」",
    "hobby": "fitness",
    "options": [
      {
        "label": "好呀，一起去",
        "effects": {
          "intimacy": 3
        },
        "workout": true
      },
      {
        "label": "这次先不去了",
        "effects": {}
      }
    ],
    "art": "assets/hobbies/events/fitness-invite.webp"
  },
  {
    "id": "fitness-notes",
    "title": "聊聊最近的训练",
    "scene": "{person}说：「最近感觉练得没那么有效果了。」",
    "hobby": "fitness",
    "options": [
      {
        "label": "聊聊各自怎么练",
        "effects": {
          "hours": 1,
          "intimacy": 2
        }
      },
      {
        "label": "先聊到这儿",
        "effects": {}
      }
    ],
    "art": "assets/hobbies/events/fitness-notes.webp"
  },
  {
    "id": "fitness-news",
    "title": "分享健身新发现",
    "scene": "{person}发来照片：新开的健身房有免费私教体验课。",
    "previousScene": "{person}发来照片：镇上新开了一家健身房。",
    "hobby": "fitness",
    "options": [
      {
        "label": "去上一堂体验课",
        "effects": {
          "hours": 1,
          "energy": -2,
          "xp": 10
        }
      },
      {
        "label": "谢谢你告诉我",
        "effects": { "intimacy": 1 }
      }
    ],
    "art": "assets/hobbies/events/fitness-news.webp"
  },
  {
    "id": "fitness-visit",
    "title": "健身房今天有点挤",
    "scene": "你们到门口才发现，常用的器械都有人。",
    "hobby": "fitness",
    "options": [
      {
        "label": "留在这儿等一会儿",
        "effects": {
          "hours": 1,
          "intimacy": 2
        }
      },
      {
        "label": "换一家看看",
        "effects": {}
      }
    ],
    "art": "assets/hobbies/events/fitness-visit.webp",
    "followup": {
      "choice": 0,
      "alternate": {
        "id": "alternate-gym",
        "title": "另一家有空位",
        "scene": "你们走到街角的另一家健身房，正好有空着的器械。",
        "art": "assets/hobbies/events/fitness-visit-alternate-approved.webp",
        "options": [
          { "label": "一起练一会儿", "workout": true, "effects": {} },
          { "label": "今天先不练了", "effects": {} }
        ]
      },
      "weights": [
        70,
        30
      ],
      "outcomes": [
        {
          "id": "wait-train",
          "title": "器械空出来了",
          "scene": "你们聊了一会儿，终于轮到你们了。",
          "art": "assets/hobbies/events/fitness-visit-train-approved.webp",
          "options": [
            {
              "label": "一起去练",
              "workout": true,
              "effects": {}
            },
            {
              "label": "结束这次活动",
              "effects": {}
            }
          ]
        },
        {
          "id": "wait-leave",
          "title": "等太久了",
          "scene": "等了好久，器械还是没空。你们决定今天先不练了。",
          "art": "assets/hobbies/events/fitness-visit-leave-approved.webp",
          "options": [
            {
              "label": "算了，不练了吧",
              "effects": {
                "stress": 1
              }
            }
          ]
        }
      ]
    }
  },
  {
    "id": "fitness-class",
    "title": "一起上健身课",
    "scene": "{person}问：「要不要一起去上健身课？」",
    "hobby": "fitness",
    "options": [
      {
        "label": "一起去上课",
        "effects": {
          "intimacy": 2
        },
        "workout": true
      },
      {
        "label": "今天按自己的计划练",
        "effects": {}
      }
    ],
    "art": "assets/hobbies/events/fitness-class.webp"
  },
    {
      "id": "reading-audiobook",
      "title": "一起录的有声书",
      "scene": "出版社之前请你和书友一起录一本你们都喜欢的小说。你读旁白，书友读对白。今天，书友发来链接：「上架了！你听，最后那句重录三遍的台词，他们用了最后一版。」出版社也发来了付款通知，你的录制报酬从下个月起分 12 个月到账。",
      "hobby": "personalReading",
      "options": [
        {
          "label": "点开听听我们的声音",
          "effects": {
            "happiness": 4,
            "intimacy": 2
          }
        }
      ],
      "art": "assets/hobbies/events/reviewed/reading-audiobook-confirmed.webp",
      "file": "assets/hobbies/events/reviewed/reading-audiobook-confirmed.webp",
      "sha256": "aada88abebdc729ebbe2ac46c24cd2ce0ae09c505d9712daf28b82b2c8d07d72",
      "reviewed": true,
      "minIntimacy": 80,
      "oncePerSave": true,
      "installments": {
        "amount": 80,
        "months": 12
      },
      "readingRedraw": true
    },
    {
      "id": "garden-seeds",
      "title": "同一包种子",
      "scene": "上回你和朋友分了一包罗勒种子，各自带回家种。今天，朋友发来一张照片。同一天播的种，你那盆已经长出几片叶子，朋友那盆才刚发芽。朋友问：「你怎么养的？」",
      "hobby": "gardening",
      "options": [
        {
          "label": "把养护方法整理成笔记发给朋友，方便他照着做。",
          "effects": {
            "hours": 1,
            "xp": 5,
            "intimacy": 2
          }
        },
        {
          "label": "打个电话，听听他是怎么养的，再说说自己的做法。",
          "effects": {
            "hours": 1,
            "intimacy": 3
          }
        }
      ],
      "art": "assets/hobbies/events/reviewed/garden-seeds.webp",
      "file": "assets/hobbies/events/reviewed/garden-seeds.webp",
      "sha256": "43fbf016f337dbc160842a0534cb8e1f23c153b65ffc20638643f1c9a978f30b",
      "reviewed": true
    },
    {
      "id": "garden-cutting",
      "title": "一枝薄荷",
      "scene": "你去朋友家时，朋友正在修剪窗边那盆薄荷。剪下的几枝还很新鲜，朋友挑了一枝递给你：「这枝你带回去吧，先插在水里，长根了再种。」",
      "hobby": "gardening",
      "options": [
        {
          "label": "留下来，仔细问问朋友薄荷该怎么换水、什么时候移栽。",
          "effects": {
            "hours": 1,
            "xp": 5,
            "intimacy": 2
          }
        },
        {
          "label": "收下这一枝，回家放在窗边。",
          "effects": {
            "happiness": 2
          }
        }
      ],
      "art": "assets/hobbies/events/reviewed/garden-cutting.webp",
      "file": "assets/hobbies/events/reviewed/garden-cutting.webp",
      "sha256": "22e298d381d5786bb862fac6513867623c3ca3dcd3ce06a9495d15f36255039c",
      "reviewed": true
    },
    {
      "id": "garden-water",
      "title": "周末帮我浇个水",
      "scene": "朋友发来一条消息：「我周末不在家，阳台那盆绣球前两天就有点蔫。你周日要是路过，能帮我看看吗？钥匙我可以留给你。」",
      "hobby": "gardening",
      "options": [
        {
          "label": "行，我周日过去看看。",
          "effects": {
            "hours": 1,
            "xp": 5,
            "intimacy": 2
          }
        },
        {
          "label": "我周日有事去不了，我找人去可以吗？",
          "effects": {
            "intimacy": 1
          }
        }
      ],
      "art": "assets/hobbies/events/reviewed/garden-water.webp",
      "file": "assets/hobbies/events/reviewed/garden-water.webp",
      "sha256": "7006b9369e37e6325f2428fa03993ddb836f0f3bbbafffb15e04f190e80d5526",
      "reviewed": true
    },
    {
      "id": "garden-strawberries",
      "title": "甜甜的草莓",
      "scene": "见面时，朋友递给你一小盒草莓：「我阳台上种的，今天早上刚摘。一下子熟了好多，就给你带了点。尝尝，这几颗特别甜。」",
      "hobby": "gardening",
      "options": [
        {
          "label": "一起尝尝，顺便跟朋友请教怎么把阳台草莓养得这么甜。",
          "effects": {
            "hours": 1,
            "xp": 10,
            "intimacy": 2
          }
        },
        {
          "label": "谢谢。",
          "effects": {
            "happiness": 3,
            "intimacy": 2
          }
        }
      ],
      "art": "assets/hobbies/events/reviewed/garden-strawberries.webp",
      "file": "assets/hobbies/events/reviewed/garden-strawberries.webp",
      "sha256": "6bc79f110d24172ed0e99b7c472c5702cdbb278c492b4c997a01635d4342602e",
      "reviewed": true
    },
    {
      "id": "garden-pots",
      "title": "花盆倒了一排",
      "scene": "昨晚风很大。早上，朋友发来一张照片：阳台上倒了一排花盆，泥土撒得到处都是。他把镜头拉近：「你看，盆都裂了，这株倒是一片叶子都没掉。」过了一会儿，他又问：「你家是不是还有个空盆？」",
      "hobby": "gardening",
      "options": [
        {
          "label": "带个空盆过去，和朋友一起把倒下的几盆重新栽好。",
          "effects": {
            "hours": 2,
            "energy": -1,
            "xp": 10,
            "intimacy": 4,
            "happiness": 3
          }
        },
        {
          "label": "我们约个时间你来拿吧。",
          "effects": {
            "intimacy": 2
          }
        }
      ],
      "art": "assets/hobbies/events/reviewed/garden-pots.webp",
      "file": "assets/hobbies/events/reviewed/garden-pots.webp",
      "sha256": "539fefb850f25d1c3d7beadbabef66781e649a32f32bf598b59f95e934390c35",
      "reviewed": true
    }
  ]
};
 const cookingOption=(label,effects,skill)=>({label,effects,...(skill?{skill}:{})});
 const o=cookingOption;
 const yogaArt=id=>'assets/hobbies/yoga/'+id+'.png';
 const yoga=(id,title,scene,rows,options,extra={})=>({
  id:'yoga-'+id,hobby:'yoga',art:yogaArt(id),title,scene,optionRows:rows,options,...extra
 });
 const lesson={hours:2,energy:-2,xp:10,intimacy:3};
 const result=(id,title,scene,label,effects)=>({id,title,scene,label,effects,art:yogaArt(id),optionRows:[[89,99]]});
 data.cards.push(
  yoga('trial','瑜伽馆免费体验','新开的瑜伽馆正在举办体验活动，教练邀请你参加一节免费的入门课。',[[73,92],[92,100]],[
   o('参加免费体验',{hours:2,energy:-2,stress:-5,happiness:3,xp:10}),o('下次再来',{})]),
  yoga('contact01','一起去练瑜伽','今晚有一节舒缓瑜伽课，要不要一起去放松一下？',[[57,88],[89,99]],[
   {...o('好呀，一起去',{...lesson,cash:-20}),yogaLesson:true},o('今天先不去了',{})],{oncePerContact:true}),
  yoga('contact02','公园里的晨光瑜伽','周末公园有免费的户外瑜伽活动，一起去迎接清晨的阳光吧！',[[60,88],[89,99]],[
   o('带上瑜伽垫，一起去',{hours:2,energy:-2,stress:-5,happiness:4,xp:5,intimacy:3}),o('今天想多睡一会儿',{})]),
  yoga('contact03','交流瑜伽心得','最近我总是做不好树式平衡，你有什么练习心得吗？',[[60,81],[82,99]],[
   o('一起交流，分享练习技巧',{hours:1,xp:5,happiness:2,intimacy:4}),o('分享一个教学视频',{intimacy:1})]),
  yoga('contact04','双人瑜伽挑战','瑜伽馆周末有双人瑜伽体验课，我们一起挑战一下吧！',[[54,86],[87,96]],[
   o('一起报名参加',{cash:-25,hours:2,energy:-3,xp:15,stress:-6,happiness:5,intimacy:5}),o('这次先不参加了',{})],
   {followup:{choice:0,weights:[30,50,20],outcomes:[
    result('outcome01','默契十足','你们配合得格外默契，稳稳完成了双人船式。教练还邀请你们为其他学员做示范！','太有默契了！',{xp:10,happiness:3,intimacy:5}),
    result('outcome02','笑成一团','刚刚抬起双腿，你们就失去了平衡，双双倒在瑜伽垫上。看着彼此狼狈的样子，你们忍不住笑成一团。','哈哈，再来一次！',{happiness:3,intimacy:3}),
    result('outcome03','教练的特别指导','你们尝试了几次，始终找不到平衡。教练走过来，耐心地指导你们调整姿势和呼吸节奏，终于掌握了动作的诀窍。','原来如此！',{xp:15,intimacy:2})
   ]}}),
  yoga('contact05','好友送来的瑜伽课','我的瑜伽馆会员有一张好友体验券，送给你吧！',[[53,85],[86,99]],[
   {...o('收下礼券，参加课程',lesson),yogaLesson:true},o('谢谢你的好意',{intimacy:1})],{oncePerContact:true,above:80})
 );
 data.cookingCards=[
  {id:'cooking-market',title:'街市挑食材',scene:'摊主说，今天的丝瓜特别嫩。',optionRows:[[56.6,67.4],[68.5,78.7],[79.7,88.1]],options:[
   o('请摊主教我挑丝瓜',{hours:1,skillXP:5},'prep'),
   o('跟摊主聊聊当季菜',{hours:1,happiness:2,stress:-2}),o('继续逛街市',{})]},
  {id:'cooking-wedding',title:'邻居嫁女',scene:'邻居家嫁女，街坊正张罗家常午宴。',optionRows:[[54.7,66.7],[67.6,78.4],[79.4,95.1]],options:[
   o('帮忙炒几桌菜',{hours:3,skillXP:10},'cooking'),
   o('帮忙安排出菜',{hours:1,skillXP:4},'management'),
   {...o('以街坊客人的身份赴宴',{hours:2,happiness:3,energy:3,stress:-3,cash:8}),note:'省一顿饭'}]},
  {id:'cooking-snacks',title:'做小吃',scene:'街坊正在做煎堆，问你要不要一起试试。',optionRows:[[57.5,70.4],[71.6,83.7],[84.9,93.2]],options:[
   o('跟街坊学做煎堆',{hours:3,cash:-8,xp:10}),
   o('买一份煎堆尝尝',{hours:1,cash:-3,happiness:3,stress:-2}),o('打声招呼就走',{})]},
  {id:'cooking-wonton',title:'做云吞',scene:'云吞师傅正在拌馅，问你要不要一起包。',optionRows:[[59.3,71.3],[72.3,83.5],[84.4,93.3]],options:[
   o('跟师傅学包云吞',{hours:2,skillXP:8},'prep'),
   o('坐下吃碗鲜虾云吞',{hours:1,cash:-6,happiness:4,energy:2}),o('下次再来',{})]},
  {id:'cooking-contest',title:'社区厨艺赛',scene:'同一道干炒牛河，看谁能在限时内出锅。',optionRows:[[61.4,73.4],[74.5,86],[86.8,95.4]],options:[
   o('报名参赛',{hours:2,skillXP:12,stress:2},'cooking'),
   o('当大众评委，试吃投票',{hours:1,happiness:3}),
   o('留下看一轮比赛',{hours:1,stress:-2})]}
 ].map(card=>({...card,hobby:'cooking',art:'assets/hobbies/cooking/map/'+card.id+'.webp'}));
 // Each design appears once per save, paired with a contact who shares the hobby.
 const nailArtFiles={pink:'salon',veil:'ring',light:'cherry',blue:'flower',tide:'seaside'};
 data.nailCards=[
  {id:'pink',minXP:50,title:'一起去做美甲',
   scene:'{person}发来消息：“我常去的美甲店最近有两人同行优惠，要不要一起去？”',
   options:[o('好呀，一起去',{cash:-35,hours:2,happiness:5,stress:-4,intimacy:4}),o('这次先不去了',{})]},
  {id:'veil',minXP:100,title:'缺个手模',
   scene:'{person}发来消息：“我刚做了套小花穿戴甲，想拍几张上手照。今天有空来当我的手模吗？”',
   options:[o('好呀，我来试戴！',{hours:1,happiness:3,intimacy:3}),o('今天没空，但这套小花真好看！',{intimacy:1})]},
  {id:'light',minXP:200,title:'和你做同款',
   scene:'你刚做好一款樱桃美甲，{person}看了看你的手，笑着说：“好可爱！我也想要一个，咱俩做同款吧！”',
   options:[o('“好呀，把手伸过来！”',{hours:2,energy:-2,xp:10,intimacy:4}),o('“下次吧，今天有点累了。”',{})]},
  {id:'blue',minXP:300,title:'花市里的那抹蓝',
   scene:'逛花市时，{person}指着一簇蓝紫色的绣球花说：“你画花瓣，我来配色，咱们一起设计一套怎么样？”',
   options:[o('找张长椅，一起画甲样',{hours:1,xp:5,intimacy:3}),o('买一枝送给对方，留着配色',{cash:-6,happiness:2,intimacy:2}),o('“先拍下来，下次再画吧。”',{})]},
  {id:'tide',minXP:400,title:'海边的第一笔订单',
   scene:'海边市集的摊主想花 $90 订一套贝壳雕花穿戴甲，材料由摊主提供。{person}问你：“我做底色，你做雕花，报酬咱俩平分？”',
   options:[o('一起接单，每人分 $45',{hours:4,energy:-3,cash:45,xp:10,intimacy:4}),o('“我今天没空，给你看看我的雕花步骤吧。”',{intimacy:1})]}
 ].map(card=>({...card,id:'nail-'+card.id,hobby:'nailArt',oncePerSave:true,reviewed:true,art:'assets/hobbies/events/nails/'+nailArtFiles[card.id]+'.webp'}));
 root.SharedInterestCardData=data;
 if(typeof module!=="undefined")module.exports=data;
})(typeof window==="undefined"?globalThis:window);
