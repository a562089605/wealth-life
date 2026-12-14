// Confirmed small-apartment cards; party followup reserves its hour before purchase.
(function(root){
 const cards=[
 {
  "id": "flowers",
  "title": "新居的第一束花",
  "desc": "朋友来做客，带来一束花：“送你的，祝你在这里住得开心。”你捧着花看看房间，开始琢磨摆在哪里最合适。",
  "art": "assets/apartment/flowers-20261104.webp",
  "hotspots": [
   [
    76,
    10
   ],
   [
    87,
    10
   ]
  ],
  "choices": [
   {
    "label": "摆在客厅，让进门就有好心情",
    "cash": 0,
    "hours": 0,
    "happiness": 4,
    "energy": 0,
    "stress": -2,
    "health": 0
   },
   {
    "label": "放在卧室，给自己留一点温柔",
    "cash": 0,
    "hours": 0,
    "happiness": 3,
    "energy": 0,
    "stress": -3,
    "health": 0
   }
  ]
 },
 {
  "id": "pajamas",
  "title": "今晚，睡衣派对",
  "desc": "朋友们提议来你家办一场睡衣派对。换上舒服的睡衣，在客厅铺好软垫，摆上零食，今晚就一起看电影、玩小游戏，聊些平时来不及说的话。",
  "art": "assets/apartment/pajamas-20261104.webp",
  "hotspots": [
   [
    76,
    10
   ],
   [
    87,
    10
   ]
  ],
  "choices": [
   {
    "label": "准备零食和软垫，今晚一起尽兴",
    "cash": -50,
    "hours": 4,
    "happiness": 7,
    "energy": -2,
    "stress": -5,
    "health": 0
   },
   {
    "label": "简单准备，和朋友们轻松聚聚",
    "cash": -20,
    "hours": 2,
    "happiness": 4,
    "energy": -1,
    "stress": -3,
    "health": 0
   }
  ]
 },
 {
  "id": "display",
  "title": "一格一欢喜",
  "desc": "喜欢的娃娃和拼好的乐高，终于有机会好好摆出来了。你看着客厅空着的一面墙，想给这些小收藏安排一个属于它们的位置。",
  "art": "assets/apartment/display-20261104.webp",
  "hotspots": [
   [
    76,
    10
   ],
   [
    87,
    10
   ]
  ],
  "choices": [
   {
    "label": "买个展示柜，把心爱的收藏摆好",
    "cash": -150,
    "hours": 2,
    "happiness": 6,
    "energy": -2,
    "stress": 0,
    "health": 0
   },
   {
    "label": "动手改造旧书架，腾出收藏展示区",
    "cash": 0,
    "hours": 4,
    "happiness": 5,
    "energy": -2,
    "stress": 0,
    "health": 0
   }
  ]
 },
 {
  "id": "bricks",
  "title": "积木里的小世界",
  "desc": "拼到一半的乐高还摆在客厅桌上，不用为了睡觉收起来。看着模型渐渐成形，你有些期待它完成后的样子。",
  "art": "assets/apartment/bricks-20261104.webp",
  "hotspots": [
   [
    76,
    10
   ],
   [
    87,
    10
   ]
  ],
  "choices": [
   {
    "label": "放点音乐，今晚一口气拼好",
    "cash": 0,
    "hours": 3,
    "happiness": 5,
    "energy": 0,
    "stress": -3,
    "health": 0
   },
   {
    "label": "再拼一小段，慢慢享受过程",
    "cash": 0,
    "hours": 1,
    "happiness": 3,
    "energy": 0,
    "stress": -2,
    "health": 0
   }
  ]
 },
 {
  "id": "exercise",
  "title": "客厅动一动",
  "desc": "把茶几挪开一点，客厅刚好够铺开瑜伽垫。打开收藏的运动视频，今天就在家活动一下，让久坐的身体舒展开来。",
  "art": "assets/apartment/exercise-20261104.webp",
  "hotspots": [
   [
    76,
    10
   ],
   [
    87,
    10
   ]
  ],
  "choices": [
   {
    "label": "跟着视频，完整练一组",
    "cash": 0,
    "hours": 2,
    "happiness": 3,
    "energy": -2,
    "stress": -3,
    "health": 1
   },
   {
    "label": "轻轻拉伸，舒展一下筋骨",
    "cash": 0,
    "hours": 1,
    "happiness": 2,
    "energy": 0,
    "stress": -2,
    "health": 0
   }
  ]
 },
 {
  "id": "lastbus",
  "title": "末班车之后",
  "desc": "朋友错过了末班车，发来消息：“今晚能在你家沙发借住一晚吗？”你看看客厅，铺好沙发就能睡，自己的卧室也能照常休息。",
  "art": "assets/apartment/lastbus-20261104.webp",
  "hotspots": [
   [
    76,
    10
   ],
   [
    87,
    10
   ]
  ],
  "choices": [
   {
    "label": "让普通朋友来借住",
    "cash": 0,
    "hours": 1,
    "happiness": 0,
    "energy": -1,
    "stress": 0,
    "health": 0
   },
   {
    "label": "帮忙找附近的酒店",
    "cash": 0,
    "hours": 2,
    "happiness": 1,
    "energy": -2,
    "stress": 1,
    "health": 0
   }
  ]
 },
 {
  "id": "lighting",
  "title": "暖暖的",
  "desc": "晚上打开客厅顶灯，总觉得有些晃眼。你想调整一下照明，让看书、聊天和放松的时候，都有舒服的光陪着。",
  "art": "assets/apartment/lighting-20261104.webp",
  "hotspots": [
   [
    76,
    10
   ],
   [
    87,
    10
   ]
  ],
  "choices": [
   {
    "label": "添一盏落地灯，让客厅柔和些",
    "cash": -50,
    "hours": 2,
    "happiness": 4,
    "energy": -1,
    "stress": -2,
    "health": 0
   },
   {
    "label": "调整现有灯的位置，试试新感觉",
    "cash": 0,
    "hours": 1,
    "happiness": 2,
    "energy": 0,
    "stress": -1,
    "health": 0
   }
  ]
 },
 {
  "id": "company",
  "title": "陪伴",
  "desc": "朋友带着书来你家，你也有些工作想处理。两个人一起待在客厅，一个安静看书，一个低头忙碌。偶尔抬起头，就能看见对方，什么也不说，也觉得心里暖暖的。",
  "art": "assets/apartment/company-20261104.webp",
  "hotspots": [
   [
    76,
    10
   ],
   [
    87,
    10
   ]
  ],
  "choices": [
   {
    "label": "好盆友陪在身侧，心里暖暖的很幸福",
    "cash": 0,
    "hours": 0,
    "happiness": 4,
    "energy": 0,
    "stress": -3,
    "health": 0
   },
   {
    "label": "泡两杯茶，陪着彼此坐一会儿",
    "cash": 0,
    "hours": 1,
    "happiness": 5,
    "energy": 0,
    "stress": -4,
    "health": 0
   }
  ]
 },
 {
  "id": "clean",
  "title": "大扫除",
  "desc": "客厅积了灰，卧室也该整理了。住得宽松舒服，打扫时才发现，需要照顾的角落也多了一些。",
  "art": "assets/apartment/clean-20261104.webp",
  "hotspots": [
   [
    76,
    10
   ],
   [
    87,
    10
   ]
  ],
  "choices": [
   {
    "label": "自己动手，把家打扫清爽",
    "cash": 0,
    "hours": 3,
    "happiness": 3,
    "energy": -3,
    "stress": 0,
    "health": 0
   },
   {
    "label": "请人做一次基础清洁",
    "cash": -100,
    "hours": 1,
    "happiness": 3,
    "energy": -1,
    "stress": 0,
    "health": 0
   }
  ]
 },
 {
  "id": "spill",
  "title": "这下得收拾了",
  "desc": "你不小心把饮料打翻在客厅地毯上。擦掉表面的水渍后，还是留下了一片污痕。得趁早处理，免得变得更难清理。",
  "art": "assets/apartment/spill-20261104.webp",
  "hotspots": [
   [
    76,
    10
   ],
   [
    87,
    10
   ]
  ],
  "choices": [
   {
    "label": "买清洁用品，自己慢慢清理",
    "cash": -15,
    "hours": 2,
    "happiness": 0,
    "energy": -2,
    "stress": 0,
    "health": 0
   },
   {
    "label": "请专业清洁，省些力气",
    "cash": -100,
    "hours": 1,
    "happiness": 0,
    "energy": -1,
    "stress": 0,
    "health": 0
   }
  ]
 },
 {
  "id": "sing",
  "title": "我的家我的舞台",
  "desc": "听到一首喜欢的歌，你忍不住跟着哼起来。把客厅空出一点，拿起遥控器当麦克风，今晚也可以有一场属于自己的小演出。",
  "art": "assets/apartment/sing-20261104.webp",
  "hotspots": [
   [
    76,
    10
   ],
   [
    87,
    10
   ]
  ],
  "choices": [
   {
    "label": "认真练歌",
    "cash": 0,
    "hours": 3,
    "happiness": 5,
    "energy": -1,
    "stress": -4,
    "health": 0
   },
   {
    "label": "随心哼唱，开心就好",
    "cash": 0,
    "hours": 1,
    "happiness": 3,
    "energy": 0,
    "stress": -2,
    "health": 0
   }
  ]
 },
 {
  "id": "party",
  "title": "热热闹闹小聚会",
  "desc": "朋友们来你家聚会，有人惦记热腾腾的火锅和烧烤，有人已经翻起了歌单。难得凑在一起，今晚就选一种喜欢的方式，好好热闹一下。",
  "art": "assets/apartment/party-20261104.webp",
  "hotspots": [
   [
    76,
    10
   ],
   [
    87,
    10
   ]
  ],
  "choices": [
   {
    "label": "火锅配烧烤，今晚好好吃一顿",
    "cash": -100,
    "hours": 3,
    "happiness": 6,
    "energy": -2,
    "stress": -3,
    "health": 0
   },
   {
    "label": "兴致来了，开启KTV模式唱上几首",
    "cash": 0,
    "hours": 2,
    "happiness": 5,
    "energy": -1,
    "stress": -4,
    "health": 0
   }
  ]
 },
 {"id":"close-door","title":"早到的朋友","desc":"朋友比约好的时间早到了。沙发上还堆着收了一半的衣服，茶几旁放着几个没整理完的纸箱。她看了一眼，笑着问：「要不要我搭把手？」","art":"assets/apartment/close-door-20261124-apartment-five1.webp","hotspots":[[70.2,13.1,3.8,92.4],[84.3,13,3.8,92.4]],"choices":[{"cash":0,"hours":1,"happiness":1,"energy":0,"stress":0,"health":0,"label":"好呀，我们边聊边收拾","intimacy":1},{"cash":0,"hours":0,"happiness":0,"energy":0,"stress":-1,"health":0,"label":"没事，我先搬进卧室，你坐"}]},
 {"id":"meal-prep","title":"自制预制菜","desc":"周日晚上，你把这一周的食材放进冰箱。是今晚一次做够，分装冷冻，接下来每天热一份，还是留着食材，每天现做一顿？","art":"assets/apartment/meal-prep-20261124-apartment-five1.webp","hotspots":[[70.2,13.1,3.8,92.4],[84.3,13,3.8,92.4]],"choices":[{"cash":0,"hours":2,"happiness":0,"energy":-1,"stress":-4,"health":0,"label":"今晚一次做够，接下来每天热一份"},{"cash":0,"hours":0,"happiness":3,"energy":0,"stress":0,"health":0,"label":"每天现做，吃刚出锅的"}]},
 {"id":"neighbor-soup","title":"这栋楼从前的样子","desc":"你下楼取信，碰见隔壁邻居在大厅翻旧照片。她认出你，招手让你过来：「你看，这是我刚搬来时拍的。那时候楼下还是家面包店，每天早上出门都闻得到香味。」","art":"assets/apartment/neighbor-soup-20261124-apartment-five1.webp","hotspots":[[70.2,13.1,3.8,92.4],[84.3,13,3.8,92.4]],"choices":[{"cash":0,"hours":1,"happiness":4,"energy":0,"stress":0,"health":0,"label":"坐下来，细听这栋楼的往事"},{"cash":0,"hours":0,"happiness":2,"energy":-1,"stress":-1,"health":0,"label":"听上几句，就先上楼"}]},
 {"id":"wrong-parcel","title":"周末逛家居城","desc":"家居城周末有节日促销。你想起小公寓的沙发还缺个靠垫，客厅那面空墙也一直想挂幅画。正好有空，想去看看有没有喜欢的搭配。","art":"assets/apartment/wrong-parcel-20261124-apartment-five1.webp","hotspots":[[70.2,13.1,3.8,92.4],[84.3,13,3.8,92.4]],"choices":[{"cash":0,"hours":1,"happiness":2,"energy":0,"stress":0,"health":0,"label":"周末去逛逛，给家里找点灵感"},{"cash":0,"hours":0,"happiness":0,"energy":0,"stress":0,"health":0,"label":"再说吧"}]},
 {"id":"streetlight","title":"你相信光吗","desc":"夜里路灯正好照进卧室，拉上窗帘还是亮。","art":"assets/apartment/streetlight-20261124-apartment-five1.webp","hotspots":[[70.2,13.1,3.8,92.4],[84.3,13,3.8,92.4]],"choices":[{"cash":-28,"hours":0,"happiness":0,"energy":0,"stress":-3,"health":0,"label":"添一层遮光帘"},{"cash":0,"hours":1,"happiness":0,"energy":0,"stress":-2,"health":0,"label":"把床挪离窗边"}]},
 {"id": "family-tour", "title": "带家人看看我的家", "desc": "晚上和家人视频时，他们问你的小公寓是什么样的。你把镜头转过去，从客厅拍到厨房，边走边聊：「这边是我平时吃饭的地方，那边就是厨房。」", "live": true, "art": "assets/apartment/family-tour-20261205.webp", "choices": [{"hours": 0, "cash": 0, "energy": 0, "happiness": 3, "stress": 0, "health": 0, "label": "带家人看看小公寓"}]},
 {"id": "hot-water", "title": "洗到一半没热水", "desc": "你刚把头发冲干净，水就凉了。你关上水，裹着浴巾出来看手机。楼栋群里也有人在问，物业说热水设备坏了，预计一小时后恢复。", "live": true, "art": "assets/apartment/hot-water-20261205.webp", "choices": [{"hours": 0, "cash": 0, "energy": -1, "happiness": -2, "stress": 0, "health": 0, "label": "先把头发吹干"}]},
 {"id": "street-view", "title": "窗下车水马龙", "desc": "你端着咖啡走到窗边，往楼下看。路口刚亮起绿灯，车子一辆接一辆开过去，人行道上也热热闹闹的。隔着窗，喧嚣声隔得很远。你看了一会儿，心里一下子静了下来。", "live": true, "art": "assets/apartment/street-view-20261205.webp", "choices": [{"hours": 0, "cash": 0, "energy": 0, "happiness": 2, "stress": -1, "health": 0, "label": "在窗边喝完这杯咖啡"}]},
 {"id": "swap-shelf", "title": "楼下的闲置交换架", "desc": "物业在一楼大厅放了个闲置交换架。你想起搬来时带了两盏台灯，其中一盏一直收在柜子里。下楼时，你顺手把它带了下来，发现架上还摆着几件邻居留下的小东西。", "live": true, "art": "assets/apartment/swap-shelf-20261205.webp", "choices": [{"hours": 0, "cash": 0, "energy": 0, "happiness": 2, "stress": 0, "health": 0, "label": "放下台灯，顺便看看有什么。", "description": "你在架上翻到一本一直想看的食谱，带回家慢慢翻。"}, {"hours": 0, "cash": 0, "energy": 0, "happiness": 0, "stress": 0, "health": 0, "label": "贴张便签，留给用得上的人。"}]},
 {"id": "elevator-service", "title": "电梯暂停使用", "desc": "你拎着刚买的米和菜走进楼里，才看见电梯门上贴了张通知：「例行检修，约二十分钟后恢复。」旁边有张长椅，楼梯间的门也开着。", "live": true, "art": "assets/apartment/elevator-service-20261205.webp", "choices": [{"hours": 0, "cash": 0, "energy": -2, "happiness": 0, "stress": 0, "health": 0, "label": "走楼梯吧，早点把菜放回家。"}, {"hours": 0, "cash": 0, "energy": 0, "happiness": 0, "stress": 0, "health": 0, "label": "先坐会儿，等电梯好了再上去。"}]}
];
 // Pending cards keep the story and offer that were saved before this edition.
 const previousCards={
  "close-door":{"id":"close-door","title":"下班，把门关上","desc":"工作文件还摊在客厅，进卧室后终于可以先放下。","art":"assets/apartment/close-door-20261124-apartment-five1.webp","hotspots":[[70.2,13.1,3.8,92.4],[84.3,13,3.8,92.4]],"choices":[{"label":"把文件收好，安心休息","cash":0,"hours":1,"happiness":0,"energy":0,"stress":-3,"health":0},{"label":"直接进卧室歇一会儿","cash":0,"hours":0,"happiness":0,"energy":0,"stress":-1,"health":0}]},
  "meal-prep":{"id":"meal-prep","title":"多煮两份，明天也有饭","desc":"厨房腾得出地方，今晚可以顺手备好接下来两顿饭。","art":"assets/apartment/meal-prep-20261124-apartment-five1.webp","hotspots":[[70.2,13.1,3.8,92.4],[84.3,13,3.8,92.4]],"choices":[{"label":"多买些食材，一次备齐","cash":-8,"hours":1,"happiness":0,"energy":0,"stress":-4,"health":0},{"label":"今天只做一人份","cash":0,"hours":0,"happiness":0,"energy":0,"stress":0,"health":0}]},
  "neighbor-soup":{"id":"neighbor-soup","title":"一碗汤，两个门牌","desc":"邻居敲门送来一碗刚煮好的汤。","art":"assets/apartment/neighbor-soup-20261124-apartment-five1.webp","hotspots":[[70.2,13.1,3.8,92.4],[84.3,13,3.8,92.4]],"choices":[{"label":"热杯茶，请邻居进来聊会儿","cash":0,"hours":1,"happiness":4,"energy":0,"stress":0,"health":0},{"label":"在门口道谢，留着晚饭喝","cash":0,"hours":0,"happiness":2,"energy":0,"stress":0,"health":0}]},
  "wrong-parcel":{"id":"wrong-parcel","title":"门口的快递拿错了","desc":"拆箱前看了一眼标签，才发现包裹是隔壁楼的。","art":"assets/apartment/wrong-parcel-20261124-apartment-five1.webp","hotspots":[[70.2,13.1,3.8,92.4],[84.3,13,3.8,92.4]],"choices":[{"label":"现在送过去，省得对方等","cash":0,"hours":1,"happiness":2,"energy":0,"stress":0,"health":0},{"label":"留言给物业，请他们转交","cash":0,"hours":0,"happiness":0,"energy":0,"stress":0,"health":0}]},
 };
 function cardFor(r){
  const id=r?.cardId;
  return r?.revised===true||!Object.hasOwn(previousCards,id)?cards.find(c=>c.id===id):previousCards[id];
 }
 const friends=s=>(s.people||[]).filter(p=>p.id!=null&&p.relation>=30);
 function eventFriend(s,r){
  return r.friendId==null?null:(s.people||[]).find(p=>p.id===r.friendId);
 }
 function data(s){return s.apartmentEvents??={version:1,seen:{},records:{}};}
 function eligible(s){const seen=s.apartmentEvents?.seen||{},pool=cards.filter(c=>(seen[c.id]==null||s.month-seen[c.id]>6)&&(c.id!=='close-door'||friends(s).length)),unseen=pool.filter(c=>seen[c.id]==null);return unseen.length?unseen:pool;}
 function draw(s,random=Math.random){const d=data(s);if(d.records[s.month])return d.records[s.month];const r=d.records[s.month]={pool:'apartment',month:s.month,status:'none',cardId:null};if(s.housing!=='rent1')return r;const pool=eligible(s);if(random()>=.25||!pool.length)return r;const c=pool[Math.min(pool.length-1,Math.floor(random()*pool.length))];r.cardId=c.id;r.status='pending';r.presented=false;
  if(Object.hasOwn(previousCards,c.id))r.revised=true;
  if(c.id==='close-door'){
   const visitors=friends(s);
   r.friendId=visitors[Math.min(visitors.length-1,Math.floor(random()*visitors.length))].id;
  }
  d.seen[c.id]=s.month;return r;}
 function requiredHours(r,index){const o=cardFor(r)?.choices[index];return o?o.hours+(r.cardId==='party'&&index===1?1:0):0;}
 function missing(s,r,index,free,reserve=0){const o=cardFor(r)?.choices[index];if(!o||r.status!=='pending'||r.month!==s.month)return ['此选项已失效'];const a=[];if(o.intimacy&&!eventFriend(s,r))a.push('来访的朋友已不在联系人中');if(s.cash+(o.cash||0)<0)a.push('现金不足');const need=requiredHours(r,index);if(free<need)a.push('自由时间不足');else if(need&&free-need<reserve)a.push('需保留必要宠物照护时间');return a;}
 function resolve(s,month,id,index,free,reserve=0){const r=s.apartmentEvents?.records[month];if(!r||r.cardId!==id||missing(s,r,index,free,reserve).length)return false;const o=cardFor(r).choices[index];r.status='resolved';r.choice=index;r.hours=o.hours;r.effects={};for(const k of ['cash','health','energy','stress','happiness']){if(!o[k])continue;const before=s[k]||0;s[k]=k==='cash'?Math.round((before+o[k])*100)/100:Math.max(0,Math.min(100,before+o[k]));r.effects[k]=s[k]-before;}if(o.intimacy){
   const friend=eventFriend(s,r),before=friend.relation;
   friend.relation=Math.max(0,Math.min(100,before+o.intimacy));
   friend.lastContactMonth=month;
   r.effects.intimacy=friend.relation-before;
  }
  if(o.cash)(s.financeLedger??=[]).push({kind:o.cash>0?'apartmentIncome':'apartmentExpense',month,id,amount:Math.abs(o.cash)});if(id==='party'&&index===1)r.followup={status:'pending',reservedHours:1};return true;}
 function used(s){return Object.values(s.apartmentEvents?.records||{}).filter(r=>r.month===s.month&&r.status==='resolved').reduce((n,r)=>n+(r.hours||0)+(followupPending(r)?1:0),0);}
 function plan(s,r,index,free,reserve=0,rates={}){const o=cardFor(r)?.choices[index];if(!o||(o.intimacy&&!eventFriend(s,r))||r.status!=='pending'||r.month!==s.month||!Number.isFinite(free)||free<0||!Number.isFinite(reserve)||reserve<0)return null;const need=requiredHours(r,index),hours=need?Math.max(0,need+reserve-free):0;if(hours&&(!rates.working||hours>(rates.availableWorkHours||0)))return null;const round=n=>Math.round(n*100)/100;return {hours,wages:round(hours*(rates.wageRate||0)),tips:round(hours*(rates.tipRate||0)),cost:Math.max(0,-(o.cash||0))};}
 function resolveWithLeave(s,month,index,free,reserve,rates){const r=s.apartmentEvents?.records[month],p=plan(s,r,index,free,reserve,rates);if(!p||!resolve(s,month,r.cardId,index,free+p.hours,reserve))return false;if(p.hours)r.leave={hours:p.hours,wages:p.wages,tips:p.tips,job:s.job};return true;}
 function leave(s){return Object.values(s.apartmentEvents?.records||{}).filter(r=>r.month===s.month&&r.status==='resolved'&&r.leave).reduce((a,r)=>({hours:a.hours+r.leave.hours,wages:a.wages+r.leave.wages,tips:a.tips+r.leave.tips}),{hours:0,wages:0,tips:0});}
 function followupPending(r){return r?.cardId==='party'&&r.status==='resolved'&&r.choice===1&&r.followup?.status==='pending';}
 function followupCard(r){return followupPending(r)?{id:'knock',title:'敲门声响了',desc:'大家正唱得起劲，门外突然传来敲门声。邻居皱着眉说：“声音有点大，已经影响我们休息了，麻烦小声一点。”你赶紧暂停音乐，向对方道歉。',art:'assets/apartment/knock-20261104.webp',hotspots:[[77,16]],choices:[{label:'道个歉，把音量降下来',hours:1,energy:-1,stress:2}]}:null;}
 function claimFollowup(s,month){const r=s.apartmentEvents?.records[month];if(month!==s.month||!followupPending(r))return false;const before={energy:s.energy,stress:s.stress};s.energy=Math.max(0,Math.min(100,s.energy-1));s.stress=Math.max(0,Math.min(100,s.stress+2));r.hours+=1;r.followup.status='resolved';r.followup.reservedHours=0;r.followup.effects={hours:1,energy:s.energy-before.energy,stress:s.stress-before.stress};return true;}
 const api={cards,cardFor,data,eligible,draw,missing,resolve,used,plan,resolveWithLeave,leave,requiredHours,followupPending,followupCard,claimFollowup};root.ApartmentEvents=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
