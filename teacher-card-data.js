// Teacher encounters and career-specific referrals.
RelationshipCardData.cards.push(...[
  {
    "id": "teacher-01-after-class-question",
    "title": "课后请教",
    "role": "教师",
    "minIntimacy": 0,
    "strictResources": true,
    "art": "assets/relationships/cards/teacher-01-after-class-question-20261113.webp",
    "boxes": [
      [
        3,
        60,
        94,
        19
      ],
      [
        3,
        80,
        94,
        17
      ]
    ],
    "options": [
      {
        "hours": 1,
        "energy": 0,
        "intimacy": 3,
        "happiness": 0,
        "stress": -3,
        "cash": 0,
        "label": "上前请教，弄清楚疑惑"
      },
      {
        "hours": 0,
        "energy": 0,
        "intimacy": 0,
        "happiness": 0,
        "stress": 0,
        "cash": 0,
        "label": "先记下来，回去自己看看"
      }
    ]
  },
  {
    "id": "teacher-02-assignment-encouragement",
    "title": "作业上的鼓励",
    "role": "教师",
    "minIntimacy": 0,
    "strictResources": true,
    "art": "assets/relationships/cards/teacher-02-assignment-encouragement-20261113.webp",
    "boxes": [
      [
        3,
        80,
        94,
        17
      ]
    ],
    "options": [
      {
        "hours": 0,
        "energy": 0,
        "intimacy": 2,
        "happiness": 3,
        "stress": -2,
        "cash": 0,
        "label": "受到鼓励，继续努力"
      }
    ]
  },
  {
    "id": "teacher-03-revise-assignment",
    "title": "修改作业",
    "role": "教师",
    "minIntimacy": 0,
    "strictResources": true,
    "art": "assets/relationships/cards/teacher-03-revise-assignment-20261113.webp",
    "boxes": [
      [
        3,
        57,
        94,
        23
      ],
      [
        3,
        81,
        94,
        17
      ]
    ],
    "options": [
      {
        "hours": 2,
        "energy": -2,
        "intimacy": 3,
        "happiness": 0,
        "stress": -2,
        "cash": 0,
        "label": "立刻认真改"
      },
      {
        "hours": 1,
        "energy": -1,
        "intimacy": 0,
        "happiness": 0,
        "stress": 1,
        "cash": 0,
        "label": "简单改"
      }
    ]
  },
  {
    "id": "teacher-04-campus-lecture",
    "title": "一起听场讲座",
    "role": "教师",
    "minIntimacy": 0,
    "strictResources": true,
    "art": "assets/relationships/cards/teacher-04-campus-lecture-20261113.webp",
    "boxes": [
      [
        3,
        58,
        94,
        24
      ],
      [
        3,
        83,
        94,
        14
      ]
    ],
    "options": [
      {
        "hours": 2,
        "energy": -2,
        "intimacy": 4,
        "happiness": 2,
        "stress": 0,
        "cash": 0,
        "label": "去听讲座，结束后和老师聊聊"
      },
      {
        "hours": 0,
        "energy": 0,
        "intimacy": 0,
        "happiness": 0,
        "stress": 0,
        "cash": 0,
        "label": "这次先不去了"
      }
    ]
  },
  {
    id: 'teacher-05-manager-introduction',
    title: '老师牵线当店长',
    role: '教师',
    minIntimacy: 0,
    managerOffer: true,
    art: 'assets/relationships/teacher-scenes/teacher-05-manager-introduction.webp',
    boxes: [],
    options: [
      {label:'了解店长岗位',hours:0,energy:0,intimacy:0,happiness:0,stress:0,cash:0},
      {label:'暂时不考虑，谢谢老师',hours:0,energy:0,intimacy:0,happiness:0,stress:0,cash:0}
    ]
  },
  {
    id:'teacher-rehab-referral',
    title:'老师推荐你担任康复科负责人',
    role:'教师',
    minIntimacy:80,
    oncePerSave:true,
    rehabReferral:true,
    // Both layouts must be approved before this can enter the map pool.
    art:'assets/career/hospital/rehab-therapist/teacher-referral.png',
    boxes:[[2,58.5,96,26.6],[2,86.2,96,11.9]],
    offer:{
      key:'rehab-director-offer',title:'外院聘用报价',
      art:'assets/career/hospital/rehab-therapist/teacher-director-offer.png',
      boxes:[[2,80,48.5,18],[51.5,80,46.5,18]],
      options:[{label:'确认入职'},{label:'返回介绍卡'}]
    },
    options:[
      {label:'了解康复科负责人岗位',hours:0,energy:0,intimacy:0,happiness:0,stress:0,cash:0},
      {label:'暂时不考虑，谢谢老师',hours:0,energy:0,intimacy:0,happiness:0,stress:0,cash:0}
    ]
  },
  {
    id:'school-recommendation',
    title:'导师的推荐信',
    role:'教师',
    minIntimacy:0,
    schoolOffer:true,
    art:'assets/school-career/mentor/school-recommendation.webp',
    boxes:[],
    options:[
      {label:'带着推荐信去应聘',hours:0,energy:0,intimacy:0,happiness:0,stress:0,cash:0},
      {label:'谢谢导师，我想留在原校',hours:0,energy:0,intimacy:0,happiness:0,stress:0,cash:0}
    ]
  }
]);
