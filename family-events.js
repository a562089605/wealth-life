// Confirmed family housing events, 2026-11-02. Pure state rules; no save migration resets.
(function(root){
 const choice=(label,hours=0,effects={})=>({label,hours,...effects});
 const cards=[
  {id:'lamplight',title:'灯下话家常',desc:'回到家，家人问起你最近过得怎么样。你可以坐下来聊聊，也可以告诉他们，今天想先自己休息。',art:'assets/family/approved-20261207/lamplight.webp',hotspots:[[71.853,12.172,3.59,92.821],[84.976,12.172,3.59,92.821]],choices:[choice('坐下来，和家人聊聊',1,{happiness:4,stress:-3}),choice('今天有些累，想自己待一会儿')]},
  {id:'dinner',title:'家庭聚餐',desc:'家人提议周末一起外出聚餐。你可以请大家吃一顿，聊聊最近的生活，也可以告诉他们，这周很累，想要休息。',art:'assets/family/approved-20261207/dinner.webp',hotspots:[[70.949,17.714,3.59,92.821],[89.549,7.794,3.59,92.821]],choices:[choice('一起去聚餐',3,{cash:-200,happiness:6,stress:-4}),choice('这周很累，想要休息')]},
  {id:'memories',title:'旧物里的时光',desc:'回到家，家人正在收拾储物间。翻看旧物时，你们聊起了过去的小故事。要不要一起整理，让家里更清爽一些？',art:'assets/family/approved-20261207/memories.webp',hotspots:[[69.799,19.028,3.59,92.821],[89.7,7.681,3.59,92.821]],choices:[choice('帮家人一起整理',4,{energy:-3,happiness:4}),choice('今天有些累，想先休息')]},
  {id:'love',title:'爱子心无尽',desc:'家人递给你一个小红包：“在外面工作辛苦了，给自己买点喜欢的，别总舍不得。”简简单单的一句话，藏着满满的牵挂。',art:'assets/family/approved-20261207/love.webp',hotspots:[[65.78,12.997,3.59,92.821],[79.599,17.933,3.59,92.821]],choices:[choice('收下红包，谢谢家人的支持',0,{cash:100,happiness:4}),choice('心意收下，钱留给家人，告诉他们自己最近过得不错',0,{happiness:4,stress:-3})]},
  {id:'disagreement',title:'家庭小摩擦',desc:'因为作息和家务安排，你和家人有了一点分歧，语气也渐渐急了起来。你想坐下来把话说开，还是先给彼此一点空间？',art:'assets/family/approved-20261207/disagreement.webp',hotspots:[[62.686,17.089,3.59,92.821],[80.559,17.089,3.59,92.821]],choices:[choice('坐下来，慢慢把话说开',2,{happiness:2,stress:-3}),choice('先各自冷静，整理自己的心情',1,{happiness:1})]},
  {id:'fridge',title:'家里的旧冰箱',desc:'家里的冰箱用了很多年，最近终于停止了工作。家人商量着换一台新的，你可以出钱添置，也可以先让家人安排。',art:'assets/family/approved-20261207/fridge.webp',hotspots:[[66.546,18.142,3.59,92.821],[85.52,11.983,3.59,92.821]],choices:[choice('这次我来，给家里换台新冰箱',0,{cash:-650,happiness:5}),choice('最近手头有些紧，先让家人安排')]},
  {id:'care',title:'殷殷盼早康',desc:'家里有人生病了，需要休息两天。你可以亲自准备饭菜、陪伴照顾，也可以请人帮忙，让家人得到照料。',art:'assets/family/approved-20261207/care.webp',hotspots:[[61.278,17.734,3.59,92.821],[79.826,17.734,3.59,92.821]],choices:[choice('这两天，让我照顾你',12,{energy:-6,stress:4}),choice('请人帮忙，好好照顾家人',2,{cash:-300,stress:2})]},
  {id:'blessing',title:'新岁有福',desc:'过年了，家人笑着把红包递到你手里：“新的一年，平平安安，顺顺利利！”你也向家人送上了新年祝福。',choices:[choice('收下红包，给家人拜年',0,{cash:500,happiness:5})]},
  {id:'movie',title:'家庭电影夜',desc:'家人挑好了一部老电影，招呼你一起看。灯光调暗，大家窝进沙发，给今晚留一点轻松的时间。',art:'assets/family/approved-20261207/movie.webp',hotspots:[[68.276,19.759,3.59,92.821],[88.942,8.339,3.59,92.821]],choices:[choice('一起看，今晚就放松一下',3,{happiness:5,stress:-4}),choice('今晚不想看电影')]},
  {id:'portrait',title:'拍一张全家福',desc:'翻看旧相册时，才发现上次一家人合照已经是很久以前。家人提议：“找个时间，再一起拍张全家福吧。”',art:'assets/family/approved-20261207/portrait.webp',hotspots:[[64.423,18.644,3.59,92.821],[83.922,13.513,3.59,92.821]],choices:[choice('去照相馆，认真拍一张',3,{cash:-350,happiness:6}),choice('在家用手机，留下这一刻',2,{happiness:3})]},
  {id:'teacher',title:'小老师',desc:'家人想和远方的亲友视频聊天，却找不到通话按钮，拿着手机问你：“这个怎么弄呀？”',art:'assets/family/approved-20261207/teacher.webp',hotspots:[[64.423,18.644,3.59,92.821],[83.922,13.513,3.59,92.821]],choices:[choice('教家人自己打视频',2,{happiness:4,energy:-1}),choice('帮家人拨通，陪着聊',1,{happiness:2})]},
  {id:'flowers',title:'一起逛花市',desc:'家人听说附近的花市开得正热闹，邀你一起去走走。挑几盆喜欢的花草，也给家里添一点新颜色。',art:'assets/family/approved-20261207/flowers.webp',hotspots:[[61.278,17.734,3.59,92.821],[79.826,17.734,3.59,92.821]],choices:[choice('一起逛，挑些花草带回家',3,{cash:-60,happiness:5,stress:-3}),choice('陪家人逛逛，看看花也开心',3,{happiness:3,stress:-2})]},
  {id:'breakfast',title:'给你留了早餐',desc:'早出门的这天，家人在桌上留了早餐和一张纸条。',art:'assets/family/approved-20261207/breakfast.webp',hotspots:[[62.953,19.414,3.59,92.821],[83.258,14.071,3.59,92.821]],choices:[choice('坐下来吃完再出门',1,{energy:4,happiness:2}),choice('带上早餐路上吃',0,{energy:2})]},
  {id:'dumplings',title:'周末一起包饺子',desc:'家人备好了馅料，想多包一些冻起来，忙时也有现成的吃。',art:'assets/family/approved-20261207/dumplings.webp',hotspots:[[68.276,19.759,3.59,92.821],[88.942,8.339,3.59,92.821]],choices:[choice('一起包，多备几顿',2,{energy:-2,happiness:4}),choice('今天先忙自己的事')]},
  {id:'supplies',title:'外出采购',desc:'洗衣液见底了，纸巾也只剩最后一卷。家人托你回家时带一点，先够这几天用就行。如果有空，也可以去超市把接下来要用的备齐。',art:'assets/family/approved-20261207/supplies.webp',hotspots:[[65.78,12.997,3.59,92.821],[79.599,17.933,3.59,92.821]],choices:[choice('先买应急的',0,{cash:-12,stress:-1}),choice('去超市采购',1,{cash:-22,stress:-4}),choice('这次请家人帮忙买',0,{fallback:true})]},
  {id:'family-tasting',title:'爸妈快回来了',desc:'爸妈今天旅行回来。出门前，你听他们说这趟带了不少东西。眼看火车快到站了，你想着，要不要去接他们，顺手帮忙提行李。',art:'assets/family/approved-20261207/family-tasting.webp',hotspots:[[65.78,17.933,3.59,92.821],[84.535,12.997,3.59,92.821]],choices:[choice('去车站接爸妈，帮忙提行李',1,{happiness:3}),choice('在家泡好茶，等爸妈回来',0,{happiness:1,stress:1})]},
  {id:'balcony-tomato',title:'收获季',desc:'阳台上第一颗番茄红了。家人招呼你过来看：“快看，咱们种的番茄熟了！”',art:'assets/family/approved-20261207/balcony-tomato.webp',hotspots:[[64.423,13.513,3.59,92.821],[78.79,18.644,3.59,92.821]],choices:[choice('摘下来，今晚加道菜',0,{happiness:3}),choice('拍张照，给第一次收获留个纪念',0,{happiness:1,stress:-2})]},
  {id:'after-dinner-walk',title:'饭后走一走',desc:'吃完晚饭，爸妈准备出门走走、消消食，顺口问你：「要不要一起去？」',art:'assets/family/approved-20261207/after-dinner-walk.webp',hotspots:[[64.423,18.644,3.59,92.821],[83.922,13.513,3.59,92.821]],choices:[choice('陪爸妈出去走走',1,{happiness:3,stress:-2}),choice('今天想在家歇一会儿',0,{energy:2})]},
  {id:'family-moving-day',title:'搬家日',desc:'新家的钥匙拿到了，旧家也收拾得差不多了。爸妈问你：家具和纸箱是咱们自己搬，还是请搬家公司来搬？',art:'assets/family/approved-20261207/family-moving-day.webp',hotspots:[[61.278,17.734,3.59,92.821],[79.826,17.734,3.59,92.821]],choices:[choice('全家自己搬',4,{energy:-4,happiness:3}),choice('请搬家公司',1,{cash:-120,happiness:3}),choice('这次先由爸妈安排',0,{fallback:true})]},
  {id:'parents-anniversary',title:'爸妈的结婚纪念日',desc:'翻开日历，你才发现今天是爸妈的结婚纪念日。晚饭前还有点时间，你想给他们准备个小惊喜。',art:'assets/family/parents-anniversary-20261125.webp',hotspots:[[61.9,16.9,2.8,94.4],[80,17.3,2.8,94.4]],choices:[choice('用旧照片做张贺卡',2,{happiness:5}),choice('买个小蛋糕一起庆祝',0,{cash:-30,happiness:3}),choice('这次先送上祝福',0,{fallback:true})]}
 ];
 function data(s){return s.familyEvents??={version:1,seen:{},records:{}};}
 function eligible(s){const seen=s.familyEvents?.seen||{};const available=cards.filter(c=>seen[c.id]==null||s.month-seen[c.id]>6);const unseen=available.filter(c=>seen[c.id]==null);return unseen.length?unseen:available;}
 function draw(s,random=Math.random){
  const d=data(s);if(d.records[s.month])return d.records[s.month];
  const r={month:s.month,status:'none',cardId:null};d.records[s.month]=r;
  if(s.housing!=='family')return r;
  const pool=eligible(s);if(random()>=.25||!pool.length)return r;
  const c=pool[Math.min(pool.length-1,Math.floor(random()*pool.length))];
  r.cardId=c.id;r.status='pending';r.presented=false;d.seen[c.id]=s.month;return r;
 }
 function missing(s,r,index,free,reserve=0){const c=cards.find(c=>c.id===r?.cardId),o=c?.choices[index];if(!o||r.status!=='pending'||r.month!==s.month)return ['此选项已失效'];if(o.fallback&&c.choices.some((choice,i)=>!choice.fallback&&!missing(s,r,i,free,reserve).length))return [c.id==='supplies'?'仍有可用的购买方式':'仍有可用选项'];const a=[];if(s.cash+(o.cash||0)<0)a.push('现金不足');if(free<o.hours)a.push('自由时间不足');else if(o.hours&&free-o.hours<reserve)a.push('需保留必要宠物照护时间');return a;}
 function resolve(s,month,id,index,free,reserve=0){const r=s.familyEvents?.records[month];if(!r||r.cardId!==id||missing(s,r,index,free,reserve).length)return false;
  const o=cards.find(c=>c.id===id).choices[index];r.status='resolved';r.choice=index;r.hours=o.hours;r.effects={};
  for(const k of ['cash','energy','stress','happiness']){if(!o[k])continue;const before=s[k]||0;s[k]=k==='cash'?Math.round((before+o[k])*100)/100:Math.max(0,Math.min(100,before+o[k]));r.effects[k]=s[k]-before;}
  if(o.cash)(s.financeLedger??=[]).push({kind:o.cash>0?'familyIncome':'familyExpense',month,id,amount:Math.abs(o.cash)});
  return true;
 }
 function used(s){return Object.values(s.familyEvents?.records||{}).filter(r=>r.month===s.month&&r.status==='resolved').reduce((n,r)=>n+(r.hours||0),0);}
 // Only the compulsory care card can exchange missing free hours for unpaid leave.
 // Rates come from the existing career quote, not new family-card pay rules.
 function carePlan(s,r,index,free,reserve=0,rates={}){
  const o=cards.find(c=>c.id===r?.cardId)?.choices[index];
  if(r?.cardId!=='care'||r.status!=='pending'||r.month!==s.month||!o)return null;
  if(!Number.isFinite(free)||free<0||!Number.isFinite(reserve)||reserve<0)return null;
  const hours=Math.max(0,o.hours+reserve-free);
  if(hours&&(!rates.working||hours>(rates.availableWorkHours||0)))return null;
  const round=n=>Math.round(n*100)/100;
  return {hours,wages:round(hours*(rates.wageRate||0)),tips:round(hours*(rates.tipRate||0)),cost:Math.max(0,-(o.cash||0))};
 }
 function resolveCare(s,month,index,free,reserve,rates){
  const r=s.familyEvents?.records[month],p=carePlan(s,r,index,free,reserve,rates);
  if(!p||!resolve(s,month,'care',index,free+p.hours,reserve))return false;
  if(p.hours)r.leave={hours:p.hours,wages:p.wages,tips:p.tips,job:s.job};
  return true;
 }
 function leave(s){return Object.values(s.familyEvents?.records||{}).filter(r=>r.month===s.month&&r.status==='resolved'&&r.leave).reduce((a,r)=>({hours:a.hours+r.leave.hours,wages:a.wages+r.leave.wages,tips:a.tips+r.leave.tips}),{hours:0,wages:0,tips:0});}
 const api={cards,data,eligible,draw,missing,resolve,used,carePlan,resolveCare,leave};root.FamilyEvents=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);

