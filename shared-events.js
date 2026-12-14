// Shared-housing event cards and monthly resolution.
(function(root){
 const approvedFaces={
  "broken-cup":[[68.887,11.953,9.738,80.523],[81.752,8.759,9.738,80.523],[91.423,6.113,9.738,80.523]],
  "chat":[[77.255,12.668,9.738,80.523],[90.883,6.43,9.738,80.523]],
  "clean":[[74.884,9.302,9.738,80.523],[85.116,12.372,9.738,80.523]],
  "cook":[[67.47,14.699,9.738,80.523],[83.052,14.779,9.738,80.523]],
  "deposit-handover":[[78.662,10.297,9.738,80.523],[90.021,7.113,9.738,80.523]],
  "entry-light":[[85.795,11.136,9.738,80.523]],
  "games":[[77.419,9.677,13.808,72.093],[88.172,6.452,13.808,72.093]],
  "guest":[[75.881,11.653,9.738,80.523],[88.437,9.124,9.738,80.523]],
  "internet":[[66.634,9.547,9.738,80.523],[77.165,12.598,9.738,80.523],[90.748,6.594,9.738,80.523]],
  "leak":[[73.555,11.646,9.738,80.523],[86.077,11.384,9.738,80.523]],
  "meal":[[77.255,12.668,9.738,80.523],[90.883,6.43,9.738,80.523]],
  "mock-interview":[[74.458,9.665,9.738,80.523],[85.108,12.032,9.738,80.523]],
  "movie":[[79.703,9.901,9.738,80.523],[90.594,6.634,9.738,80.523]],
  "next-building-parcel":[[76.701,10.0,9.738,80.523],[87.732,9.381,9.738,80.523]],
  "noise":[[77.628,9.354,9.738,80.523],[87.946,9.257,9.738,80.523]],
  "old-sofa":[[70.79,9.229,9.738,80.523],[80.971,8.944,9.738,80.523],[90.866,6.375,9.738,80.523]],
  "quilt":[[80.383,9.665,9.738,80.523],[91.005,6.316,9.738,80.523]],
  "ride":[[77.181,9.588,9.738,80.523],[87.728,9.684,9.738,80.523]],
  "roommate-birthday":[[76.386,9.959,9.738,80.523],[87.372,9.651,9.738,80.523]],
  "toolbox":[[77.628,9.354,9.738,80.523],[87.946,9.257,9.738,80.523]],
  "toolbox-neighbor":[[87.047,9.948,9.738,80.523]],
  "toolbox-shop":[[87.047,9.948,9.738,80.523]],
  "window-fireworks":[[86.448,10.601,9.738,80.523]]
 };
 function approvedFace(id){
  const hotspots=approvedFaces[id];
  return hotspots?{src:'assets/shared/approved-20261208/'+id+'.webp',hotspots}:null;
 }
 const carryoverCards=new Set(['internet','old-sofa','broken-cup']);
 const roundCash=n=>Math.round(n*100)/100;
 const choice=(label,hours=0,effects={})=>({label,hours,...effects});
 const cards=[
  {id:'cook',title:'今晚一起做饭',desc:'你刚回到家，就闻到厨房里飘来的香味。舍友正在洗菜，探出头问：“今晚一起吃吗？搭把手，很快就能开饭。”',choices:[choice('一起下厨，边做边聊',2,{cash:-10,happiness:6,stress:-4}),choice('我叫了外卖，今晚自己吃',1,{cash:-25,happiness:3,stress:-2})]},
  {id:'movie',title:'舍友电影夜',desc:'舍友把客厅灯调暗，抱来一桶爆米花：“今晚看部电影？零食一起分，沙发给你留了位置。”',choices:[choice('一起看，今晚就放松一下',3,{happiness:6,stress:-5}),choice('今晚想自己放松一下')]},
  {id:'ride',art:'assets/shared/ride-b4-20261102.webp',title:'顺路捎一程',desc:'你正准备出门，舍友拿起车钥匙：“我也往那边走，要不要一起？正好顺路。”',choices:[choice('那就搭个顺风车，谢谢啦',1,{happiness:3}),choice('今天想自己走走',2,{happiness:4})]},
  {id:'quilt',title:'阳台晒被子',desc:'难得碰上好天气，舍友抱着被子走向阳台：“要不要把你的也拿来晒晒？我们一起搭把手，晚上睡着舒服。”',choices:[choice('一起晒，今晚睡个舒服觉',2,{happiness:4,energy:-1}),choice('我只想瘫着')]},
  {id:'games',title:'客厅游戏局',desc:'舍友把桌游铺在茶几上，朝你晃了晃手里的卡牌：“就差你了！来一局？输赢不重要，开心最重要。”',choices:[choice('来了，今晚一起玩',2,{happiness:5,stress:-3}),choice('你们玩，我先歇会儿')]},
  {id:'meal',art:'assets/shared/meal-love-20261102.webp',title:'爱心晚餐',desc:'你忙了一天回到家，舍友指了指餐桌上的饭盒：“今天多做了一份，给你留着呢，热一下就能吃。”',choices:[choice('太贴心了，这顿我来洗碗',1,{cash:20,happiness:5,stress:-3}),choice('谢谢你，我已经吃过了')]},
  {id:'toolbox',title:'工具箱事件',desc:'你正准备下单买工具，舍友看了一眼：“这个我有呀！偶尔用一次，不用专门买，拿去用吧。”',choices:[choice('太好了，用完好好收拾再还你',0,{happiness:3,energy:-1}),choice('谢谢，我还是想买一套自己的',0,{cash:-30,happiness:2,energy:-1})]},
  {id:'chat',art:'assets/shared/chat-night-20261102.webp',title:'夜谈',desc:'你倒水时，发现舍友还坐在客厅。她拍了拍旁边的靠垫：“还不困？坐会儿吧，我想和你聊聊。”',choices:[choice('坐一会儿，聊聊最近的事',2,{happiness:5,stress:-5,energy:-1}),choice('今天困了，先去睡啦')]},
  {id:'clean',title:'公共区域大扫除',desc:'你和舍友早已约好，今天一起打扫公共区域。清洁工具都准备好了，大家正等着分工。',choices:[choice('一起动手，把家收拾清爽',3,{happiness:2,energy:-3}),choice('临时有事，请人替我打扫',1,{cash:-100,happiness:2,energy:-1})]},
  {id:'noise',title:'扰人清梦',desc:'已经很晚了，客厅里的游戏声和说笑声还没停。你明天需要早起，想了想，还是走出了房门。',choices:[choice('好好商量，约定晚上的安静时间',1,{happiness:2}),choice('今晚先戴耳塞，明天再聊',0,{stress:1})]},
  {id:'leak',title:'漏水的小插曲',desc:'厨房水槽下突然积了一摊水。你和舍友关好阀门，检查后发现接头老化，需要更换：“一起修一下，还是请师傅来？”',choices:[choice('一起动手，买配件慢慢修',4,{cash:-10,happiness:2,energy:-4}),choice('请师傅来，分摊维修费',1,{cash:-60,happiness:2,energy:-1})]},
  {id:'guest',title:'被打乱的生活',desc:'舍友没提前商量，就让朋友来借住。对方深夜打电话、随手拿你的东西，还把行李堆进你的私人空间。原本熟悉的家，突然让你很不自在。',choices:[choice('找舍友认真谈，明确借住期限和边界',2,{happiness:-2,energy:-1,stress:1}),choice('暂时忍着，尽量避开对方',0,{happiness:-5,energy:-1,stress:4})]},
  {id:'umbrella',retired:true,title:"门口多了一把伞",desc:"出门时突然下雨，室友在门口留了把备用伞。",art:'assets/shared/umbrella-20261124-shared-five1.webp',choices:[choice("借伞出门，回来晾好", 0, {"happiness":2,"stress":-2}), choice("等雨小一点再出门", 1, {"stress":-1})]},
  {id:'fridge',retired:true,title:"冰箱里哪格是我的？",desc:"两个人都备了饭，饭盒快把冰箱的公共层塞满了。",art:'assets/shared/fridge-20261124-shared-five1.webp',choices:[choice("拿便签一起分格", 1, {"stress":-3}), choice("先把自己的饭盒叠好")]},
  {id:'internet',title:"家里没网了",desc:"两个人都有事要上网，重启路由器也没用。",live:true,art:'assets/shared/internet-20261202.webp',choices:[choice("联系宽带客服，共同排查", 1, {"stress":-2}), choice("花 $10 买临时流量包，先把自己的事做完", 0, {"cash":-10,"stress":-1}), choice("先处理能离线做的事")]},
  {id:'interview',retired:true,title:"客厅借我二十分钟",desc:"室友临时要视频面试，问能不能借客厅一会儿。",art:'assets/shared/interview-20261124-shared-five1.webp',choices:[choice("这会儿先让给室友", 1, {"happiness":3}), choice("按原安排使用，提醒室友试试卧室")]},
  {id:'electric',retired:true,title:"电费怎么突然高了？",desc:"最近空调用得多，室友拿着电费账单来找你。",art:'assets/shared/electric-20261124-shared-five1.webp',choices:[choice("一起对账，商量下月怎么用", 1, {"stress":-3}), choice("先按原来的方式分摊") ]},
  {id:'entry-light',live:true,art:'assets/shared/entry-light-20261202.webp',title:'玄关的灯',desc:'你加班到很晚，回家时，玄关还亮着一盏小灯。鞋柜上压着室友留的便签：「我先睡啦，灯给你留着，进门记得关。」',choices:[choice('关灯，轻轻回房',0,{energy:1,happiness:2,stress:-1})]},
  {id:'old-sofa',live:true,art:'assets/shared/old-sofa-20261202.webp',title:'旧的不去，新的不来',desc:'客厅的旧沙发一坐就陷下去。房东答应换新的，但得先把旧沙发搬走。室友看了眼楼梯：「咱俩抬不下去。我周六有空，要不一起等师傅来？」',choices:[choice('我明晚有空，要不我来等？',1,{stress:-3}),choice('约周六，和室友一起等',1,{stress:-1,roommateAffinity:2}),choice("先记下回收电话，改天再约")]},
  {id:'mock-interview',live:true,art:'assets/shared/mock-interview-20261202.webp',title:'陪我练一次面试',desc:'晚饭后，室友拿着一张写了几道题的纸来找你：「我明天有个视频面试，自我介绍说到一半老是卡壳。你今晚有空陪我练一遍吗？」',choices:[choice('好，我来当面试官。',1,{energy:-2}),choice('我今晚可能抽不开身。要不你先用手机录一遍？卡住的地方，回听时会更容易发现。')]},
  {id:'next-building-parcel',live:true,art:'assets/shared/next-building-parcel-20261202.webp',title:'快递送到隔壁楼了',desc:'室友发来消息，说她买的台灯显示已送达，可你家门口什么也没有。你放大配送照片，认出那是隔壁楼的门垫。室友说她还有半小时才到家。',choices:[choice('我去问问物业，帮你取回来。',1,{roommateAffinity:2}),choice('我把楼号发你，你到家后联系快递员吧。')]},
  {id:'roommate-birthday',live:true,art:'assets/shared/roommate-birthday-20261202.webp',title:'给室友一个生日惊喜',desc:'你记得今天是室友的生日。下班路上，你经过楼下的蛋糕店，橱窗里正好有她喜欢的草莓蛋糕。她还没到家，你想趁这会儿给她准备个小惊喜。',choices:[choice('买个小蛋糕，等她回来吹蜡烛。',1,{cash:-20,roommateAffinity:4}),choice('写张小贺卡',0,{roommateAffinity:2})]},
  {id:'window-fireworks',live:true,title:'窗外有烟花',desc:'周六晚上，你刚洗完碗，就听见远处「砰」的一声。室友拉开窗帘：「快来，河对岸在放烟花！」你擦擦手，走到她身边。刚好一朵金色的烟花在河面上方散开。',art:'assets/shared/window-fireworks-20261202.webp',choices:[choice('和室友一起看烟花',0,{happiness:3})]},
  {id:'broken-cup',live:true,title:'杯子碎了',desc:'你回到家，室友有点不好意思地说：「我擦桌子时碰掉了你那个蓝杯子。你还记得在哪儿买的吗？我赔你一个。」',art:'assets/shared/broken-cup-20261202.webp',choices:[choice('就在楼下那家店买的。走，咱俩一起去挑一个。',1,{happiness:2,roommateAffinity:2}),choice('没关系，我还有别的杯子用呢。',0,{cash:-5}),choice("没事儿，先把碎片收好")]},
  {id:'deposit-handover',title:'押金怎么退',desc:'舍友搬走前，发现入住照片里就有这道划痕。验房原本约在你上班的时候，她问能不能改到你下班后。',art:'assets/shared/deposit-handover.webp',choices:[choice('约到下班后，陪舍友一起验房',1,{roommateAffinity:3}),choice('那天要上班，不好意思')]}
 ];
 // Confirmed artwork has different button heights; normalized hit regions follow each image.
 const boxes={cook:[[1438,1578],[1605,1747]],movie:[[1438,1578],[1606,1740]],ride:[[1438,1578],[1606,1740]],quilt:[[1440,1600],[1633,1739]],games:[[1440,1600],[1633,1739]],meal:[[1440,1600],[1634,1740]],toolbox:[[1408,1578],[1605,1793]],chat:[[1408,1600],[1634,1767]],clean:[[1408,1578],[1606,1788]],noise:[[1408,1600],[1630,1788]],leak:[[1408,1578],[1606,1789]],guest:[[1408,1600],[1630,1787]]};
 for(const c of cards){const height=['quilt','games'].includes(c.id)?1843:1844;c.hotspots=c.id==='deposit-handover'?[[72.8,14.3,3.8,92.4],[88,9.4,3.8,92.4]]:boxes[c.id]?.map(([top,bottom])=>[top/height*100,(bottom-top)/height*100])??[[70.4,13,3.8,92.4],[84.5,13,3.8,92.4]];}
 const roommateNames=['林小禾','陈雨桐','许佳宁','周晓棠'];
 function syncRoommate(s,random=Math.random){
  if(s.housing!=='shared'){
   if(!s.roommate)return false;
   delete s.roommate;
   return true;
  }
  const current=s.roommate;
  if(current&&current.replaceAfter==null){
   if(current.movedInMonth==null){current.movedInMonth=s.month;return true;}
   return false;
  }
  if(current&&s.month<=current.replaceAfter)return false;
  const names=roommateNames.filter(name=>name!==current?.name);
  s.roommate={name:names[Math.floor(random()*names.length)],affinity:20,movedInMonth:s.month};
  return true;
 }
 function data(s){return s.sharedEvents??={version:1,seen:{},records:{}};}
 function eligible(s){const seen=s.sharedEvents?.seen||{},pool=cards.filter(c=>!c.retired&&c.id!=='deposit-handover'&&(seen[c.id]==null||s.month-seen[c.id]>6)),unseen=pool.filter(c=>seen[c.id]==null);return unseen.length?unseen:pool;}
 function draw(s,random=Math.random){const d=data(s);if(d.records[s.month])return d.records[s.month];const r=d.records[s.month]={pool:'shared',month:s.month,status:'none',cardId:null};if(s.housing!=='shared')return r;syncRoommate(s,random);const roommate=s.roommate;const departing=s.month-roommate.movedInMonth>=12;const pool=eligible(s);if(random()>=.25||(!departing&&!pool.length))return r;const c=departing?cards.find(c=>c.id==='deposit-handover'):pool[Math.min(pool.length-1,Math.floor(random()*pool.length))];if(departing)r.roommateName=roommate.name;r.cardId=c.id;r.status='pending';r.presented=false;d.seen[c.id]=s.month;return r;}
 function missing(s,r,index,free,reserve=0){const card=cards.find(c=>c.id===r?.cardId),o=card?.choices[index];if(!o||r.status!=='pending'||r.month!==s.month)return ['此选项已失效'];
  if(r.cardId==='deposit-handover'&&(s.housing!=='shared'||s.roommate?.name!==r.roommateName))return ['舍友已更换'];
  if(carryoverCards.has(card.id))return [];
  if(o.fallback)return card.choices.some((c,i)=>!c.fallback&&!missing(s,r,i,free,reserve).length)?['仍有可用选项']:[];
  const a=[];if(s.cash+(o.cash||0)<0)a.push('现金不足');if(free<o.hours)a.push('自由时间不足');else if(o.hours&&free-o.hours<reserve)a.push('需保留必要宠物照护时间');return a;}
 function resolve(s,month,id,index,free,reserve=0){const r=s.sharedEvents?.records[month];if(!r||r.cardId!==id||missing(s,r,index,free,reserve).length)return false;const o=cards.find(c=>c.id===id).choices[index];r.status='resolved';r.choice=index;r.hours=o.hours;r.effects={};
  const cash=carryoverCards.has(id)?recordCarryover(s,r,o,free,reserve):o.cash;
if(id==='deposit-handover'){const before=s.roommate.affinity;s.roommate.affinity=Math.min(100,before+(o.roommateAffinity||0));s.roommate.replaceAfter=month;r.roommateAffinity=s.roommate.affinity;r.effects.roommateAffinity=s.roommate.affinity-before;}for(const k of ['cash','energy','stress','happiness']){const delta=k==='cash'?cash:o[k];if(!delta)continue;const before=s[k]||0;s[k]=k==='cash'?roundCash(before+delta):Math.max(0,Math.min(100,before+o[k]));r.effects[k]=s[k]-before;}if(id!=='deposit-handover'&&o.roommateAffinity&&s.housing==='shared'){syncRoommate(s);const before=s.roommate.affinity;s.roommate.affinity=Math.min(100,before+o.roommateAffinity);r.effects.roommateAffinity=s.roommate.affinity-before;}if(cash)(s.financeLedger??=[]).push({kind:cash>0?'sharedIncome':'sharedExpense',month,id,amount:Math.abs(cash)});if(id==='toolbox'&&index===1){const shop=!s.retired&&!s.unemployedMonths&&['咖啡师 Barista','咖啡师','Barista','值班主管 Shift Lead','值班主管','Shift Lead'].includes(s.job);r.followup={status:'pending',variant:shop?'shop':'neighbor'};}return true;}
 function recordCarryover(s,r,o,free,reserve){
  const used=Math.min(o.hours,Math.max(0,free-reserve)),hours=o.hours-used;
  if(hours>0){
   const id='sharedEvents:'+r.month+':'+r.cardId;
   const ledger=s.housingTimeDebt??={version:1,entries:{}};
   ledger.entries[id]={id,source:'sharedEvents',cardId:r.cardId,month:r.month,hours,remaining:hours,allocations:[]};
   r.deferredTime={id,hours,used};
  }
  if(!(o.cash<0))return o.cash;
  const paid=Math.min(-o.cash,Math.max(0,s.cash)),remaining=roundCash(-o.cash-paid);
  if(remaining>0)r.deferredCash={dueMonth:r.month+1,amount:remaining};
  return -paid;
 }
 function settleDeferredCash(s){
  for(const r of Object.values(s.sharedEvents?.records||{})){
   const debt=r.deferredCash;
   if(r.status!=='resolved'||!debt||debt.paidMonth!=null||debt.dueMonth>s.month)continue;
   s.cash=roundCash(s.cash-debt.amount);
   debt.paidMonth=s.month;
   (s.financeLedger??=[]).push({kind:'sharedExpense',month:s.month-1,id:r.cardId,amount:debt.amount});
  }
 }
 function used(s){return Object.values(s.sharedEvents?.records||{}).filter(r=>r.month===s.month&&r.status==='resolved').reduce((n,r)=>n+(r.hours||0),0);}
 function plan(s,r,index,free,reserve=0,rates={}){const o=cards.find(c=>c.id===r?.cardId)?.choices[index];if(!o||r.status!=='pending'||r.month!==s.month||!Number.isFinite(free)||free<0||!Number.isFinite(reserve)||reserve<0)return null;if(o.fallback&&missing(s,r,index,free,reserve).length)return null;const hours=o.hours?Math.max(0,o.hours+reserve-free):0;if(hours&&(!rates.working||hours>(rates.availableWorkHours||0)))return null;const round=n=>Math.round(n*100)/100;return {hours,wages:round(hours*(rates.wageRate||0)),tips:round(hours*(rates.tipRate||0)),cost:Math.max(0,-(o.cash||0))};}
 function resolveWithLeave(s,month,index,free,reserve,rates){const r=s.sharedEvents?.records[month],p=plan(s,r,index,free,reserve,rates);if(!p||!resolve(s,month,r.cardId,index,free+p.hours,reserve))return false;if(p.hours)r.leave={hours:p.hours,wages:p.wages,tips:p.tips,job:s.job};return true;}
 function leave(s){return Object.values(s.sharedEvents?.records||{}).filter(r=>r.month===s.month&&r.status==='resolved'&&r.leave).reduce((a,r)=>({hours:a.hours+r.leave.hours,wages:a.wages+r.leave.wages,tips:a.tips+r.leave.tips}),{hours:0,wages:0,tips:0});}
 const toolboxStories={
  shop:{desc:'新买的工具刚好派上用场！店里的柜门松了，你几分钟就修好了。店长笑着递来$50.00：“帮了大忙，这是给你的奖励！”',art:'assets/shared/toolbox-shop-20261102.webp',hotspots:[[1550/1844*100,215/1844*100]]},
  neighbor:{desc:'你提着新工具箱回家，正巧碰到邻居为松动的柜门发愁。你几分钟就帮忙修好了，对方坚持送你$50.00，感谢你解了燃眉之急。',art:'assets/shared/toolbox-neighbor-20261102.webp',hotspots:[[1575/1844*100,200/1844*100]]}
 };
 function toolboxPending(r){return r?.cardId==='toolbox'&&r.status==='resolved'&&r.choice===1&&r.followup?.status==='pending'&&!!toolboxStories[r.followup.variant];}
 function toolboxCard(r){return toolboxPending(r)?{id:'toolbox',title:'工具派上用场',...toolboxStories[r.followup.variant],choices:[choice('收下这份惊喜',0,{cash:50,happiness:2})]}:null;}
 function claimToolbox(s,month){const r=s.sharedEvents?.records[month];if(month!==s.month||!toolboxPending(r))return false;const before=s.happiness||0;s.cash=Math.round((s.cash+50)*100)/100;s.happiness=Math.max(0,Math.min(100,before+2));r.followup.status='resolved';r.followup.effects={cash:50,happiness:s.happiness-before};(s.financeLedger??=[]).push({kind:'sharedIncome',month,id:'toolbox',source:'toolboxFollowup',amount:50});return true;}
 const api={cards,approvedFace,settleDeferredCash,syncRoommate,data,eligible,draw,missing,resolve,used,plan,resolveWithLeave,leave,toolboxPending,toolboxCard,claimToolbox};root.SharedEvents=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
