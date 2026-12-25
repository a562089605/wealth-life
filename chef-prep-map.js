// Illustrated career encounters for the restaurant kitchen.
window.ChefPrepMapCards=(()=>{
 const prepCards=[
  {id:'banquet',title:'宴席临时加了两桌',story:'今晚的宴席临时加了两桌。店长问你能不能提前来一小时，多备些配菜，加班费另算。',rows:[[61.8,20],[83.5,15]],
   options:[{label:'提前来帮忙备菜',hours:1,energy:-2,cash:25,skill:'prep',xp:3},{label:'没办法早到'}]},
  {id:'soy-sauce',title:'第一锅豉油鸡汁',story:'下班后，师傅问你想不想留下试一小锅，练练什么时候该转小火。',rows:[[61.8,19.3],[82.6,15.9]],
   options:[{label:'留下来试一小锅',hours:1,energy:-2,skill:'cooking',xp:5},{label:'今天先回家歇歇',energy:2,stress:-2}]},
  {id:'staff-meal',title:'员工餐，今天你掌勺？',story:'午市过后，师傅问你要不要炒一锅番茄炒蛋，给大家做员工餐。',rows:[[61.8,19.3],[82.6,15.9]],
   options:[{label:'我来炒，师傅帮我看火',skill:'cooking',xp:4,energy:1},{label:'今天让师傅做，我先歇会儿',energy:3,stress:-2}]},
  {id:'stations',title:'砧板还是炉台？',story:'晚市开档前，砧板和炉台都要人搭把手。你这一班只需要帮一边。',rows:[[61.8,19.3],[82.6,15.9]],
   options:[{label:'去砧板，跟着给鲈鱼改刀',skill:'prep',xp:5,energy:-2},{label:'去炉台，帮忙盯第一轮蒸鱼',skill:'cooking',xp:4,stress:1}]},
  {id:'new-colleague',title:'新来的跟你一组',story:'师傅说：这套分装你已经做熟了，能带新同事过一遍备料单和标签吗？',rows:[[61.2,18.9],[81.4,17]],
   options:[{label:'我带他走一遍备料流程',skill:'management',xp:3,stress:1},{label:'请师傅带他，我先备完这批菜',skill:'prep',xp:3,energy:-1}]}
 ];
 const cookCards=[
  {id:'first-wok',title:'你来掌第一锅',story:'晚市有一桌点了三份干炒牛河。师傅问你要不要独立炒第一份，他在旁边看着。',rows:[[61.7,19],[82,16.5]],
   options:[{label:'第一份我来炒',skill:'cooking',xp:6,stress:3},{label:'师傅先炒，我在旁边看',skill:'cooking',xp:2}]},
  {id:'tangerine-peel',title:'这批陈皮味道更浓',story:'新到的陈皮比平时香，照原配方做蒸排骨容易盖过肉味。旧料还够今天用。',rows:[[61.7,19],[82,16.5]],
   options:[{label:'用新陈皮蒸一小碟试味',skill:'cooking',xp:5,stress:1},{label:'今天先用熟悉的那批'}]},
  {id:'portions',title:'大份小份，别拿混了',story:'晚市的蒸排骨分大份和小份，两种托盘长得一样。开档前，你可以负责分区交接，也可以上秤分装。',rows:[[63.5,17],[82,16.5]],
   options:[{label:'把大小份分区，跟蒸档交接',skill:'management',xp:5,stress:1},{label:'我来称重分装',skill:'prep',xp:4,energy:-1}]},
  {id:'difference',title:'区别在哪里？',story:'开档前，前厅新同事问你：白切鸡和豉油鸡，客人问起来该怎么介绍？',rows:[[61.7,19],[82,16.5]],
   options:[{label:'带前厅试吃，讲讲两道菜的区别',skill:'management',xp:4,happiness:1},{label:'请领班来讲，我先歇一会儿',energy:2,stress:-1}]},
  {id:'menu-photo',title:'菜单拍摄',story:'歇市后，摄影师来补拍菜单。店长问你愿不愿意下班后留一小时，炒一份干炒牛河给菜单拍照。',rows:[[67.4,17.7],[86.7,11.4]],
   options:[{label:'留一小时，做菜单上的那一盘',hours:1,skill:'cooking',xp:5,happiness:2},{label:'让师傅负责拍摄'}]}
 ];
 const sousCards=[
  {id:'returned-dish',title:'同一道菜，退了两次',story:'晚市，两桌客人都说豉汁蒸排骨偏咸。你和主厨暂停这批出菜，前厅已安排替换菜。',rows:[[61.2,19.5],[82.8,14.5]],
   options:[{label:'带人复核腌料和分量',skill:'management',xp:6,stress:2},{label:'我来试味，把关替换菜',skill:'cooking',xp:4,stress:1}]},
  {id:'closing-stock',title:'收档盘点',story:'晚市收档，冷藏柜里有两盒备料的数量和登记对不上。',rows:[[61,18.6],[80.6,18]],
   options:[{label:'和师傅一起复点库存',skill:'management',xp:5,stress:2},{label:'请师傅复点，我来称重分装备料。',skill:'prep',xp:3}]},
  {id:'lead-shift',title:'独立带班',story:'周二午市，主厨问你要不要独立带一班。你接班的话，他就趁午市和店长核对下周菜单。',rows:[[63.7,18],[82.5,16.2]],
   options:[{label:'这一班由我带',skill:'management',xp:7,stress:3},{label:'今天先跟主厨带一班',skill:'management',xp:3}]},
  {id:'seasonal-dish',title:'时令菜试做',story:'今天到了一批嫩芥兰，主厨想在开市前试一道腊味炒芥兰。',rows:[[61,18.6],[80.6,18]],
   options:[{label:'我来试炒一份',skill:'cooking',xp:6,energy:-2},{label:'我来择菜切配，请师傅掌锅',skill:'prep',xp:4}]},
  {id:'roster',title:'排班调整',story:'两位师傅想换班，灶台上也有一道菜等着试味。',rows:[[61,18.6],[80.6,18]],
   options:[{label:'和两位师傅核对可换的班次',skill:'management',xp:6,stress:2},{label:'把调班需求交给主厨，我去试味',skill:'cooking',xp:3}]}
 ];
 const headChefCards=[
  {id:'banquet-menu',title:'宴席菜单确认',story:'周末有一场十二桌的宴席，两道热菜都要用蒸柜。开席时间已定，菜单还没和客人确认，店长请你定下最终菜单。',rows:[[59.5,18.4],[79,19]],
   options:[{label:'保留两道蒸菜，重新安排出菜顺序',skill:'management',xp:8,stress:3,happiness:2},{label:'把其中一道换成豉椒炒牛肉，亲自试炒一份',skill:'cooking',xp:6,energy:-2}]},
  {id:'stove-out',title:'炉台临时停用',story:'晚市开档前，一口炉灶点不着火，已经停用。前厅还没开始接单，店长来问今晚的菜单要怎么安排。',rows:[[59.5,18.4],[79,19]],
   options:[{label:'保留菜单，重新分配炉台和出菜顺序',skill:'management',xp:7,stress:3,happiness:2},{label:'暂停两道最占炉台的菜，和前厅核对可售菜单',skill:'management',xp:4,stress:-1}]},
  {id:'beef-yield',title:'牛肉出成率',story:'新到的一批牛肉筋膜比平时多，按原来的方法修切，能用来炒菜的分量偏少。开档前，你要和砧板师傅确定这批牛肉怎么处理。',rows:[[59.5,18.4],[79,19]],
   options:[{label:'亲自修切一块，示范怎么沿筋膜下刀',skill:'prep',xp:7,energy:-2,happiness:2},{label:'让师傅称重抽检，我按净重核算可出份数',skill:'management',xp:5,stress:1}]},
  {id:'cantonese-demo',title:'粤菜示范',story:'餐厅办了一场粤菜体验活动。店长问你，打烊后能不能留一小时，给报名的客人示范干炒牛河。餐厅会当场结一笔示范费。',rows:[[59.5,18.4],[79,19]],
   options:[{label:'留一小时，现场示范干炒牛河',cash:60,hours:1,skill:'cooking',xp:5,energy:-2},{label:'做完晚市，按时下班',energy:2,stress:-2}]},
  {id:'signature-flavor',title:'招牌菜定味',story:'午市结束后，你发现两位师傅做的豉油鸡咸淡有差别。趁下一轮备菜前，你想把店里的招牌味道统一下来。',rows:[[59,18],[78,20]],
   options:[{label:'亲自调一小锅豉油汁，和两位师傅试味',skill:'cooking',xp:7,energy:-2,happiness:2},{label:'让两位师傅各做一小份，我组织试味并定下配方',skill:'management',xp:6,stress:1,happiness:1}]}
 ];
 const decks={'备料厨工':prepCards,'厨师':cookCards,'副主厨':sousCards,'主厨':headChefCards};
 const prefixes={'备料厨工':'prep','厨师':'cook','副主厨':'sous','主厨':'head-chef'};
 const skillNames={prep:'备料与刀工',cooking:'烹饪技法',management:'厨房管理'};
 const bounded=value=>Math.max(0,Math.min(100,value));
 const skillXP=skill=>Math.max(0,Math.min(500,Math.floor(Number(state.chefCareer?.xp?.[skill])||0)));
 const eligible=move=>!!move&&move===state?.town?.movement&&!!decks[state.job]&&
  isTownCareerLanding(move)&&canDrawTownCareer()&&!isRecoveryMonth(state)&&!timeReturnPending()&&
  !move.relationshipLifeCard&&!move.careerDrawExhausted;
 const beforeTime=currentCareerTime;
 currentCareerTime=function(){
  const time=beforeTime(),draw=state?.chefPrepMapDraw;
  return draw?.hours&&draw.month===state.month?{...time,free:Math.max(0,time.free-draw.hours)}:time;
 };
 const attempts=new WeakMap();
 function drawFor(move,cards){
  const existing=state.chefPrepMapDraw;
  if(existing?.month===state.month)return existing;
  if(move.opened)return null;
  const record=attempts.get(move)||{month:state.month,moveId:move.id,card:cards[Math.floor(Math.random()*cards.length)].id,status:'pending'};
  const result=CareerLearningRules.atomic(state,()=>{
   state.chefPrepMapDraw=record;
   move.opened=true;
  },save);
  if(result.ok)return record;
  const retry=state.town.movement,owner=state,chosen=slot;
  attempts.set(retry,record);
  showEvent('职业事件','暂未保存',result.reason,[],[['重试',()=>{
   if(state===owner&&slot===chosen&&state.town?.movement===retry){clearModals();resumeTownMove();}
  },true]]);
  return {failed:true};
 }
 function blocked(option){
  if(option.hours&&currentCareerTime().free-necessaryPetCareHours()<option.hours)return '可用自由时间不足';
  if(option.energy<0&&state.energy< -option.energy)return '能量不足';
  return '';
 }
 function describe(option){
  const changes=[];
  if(option.hours)changes.push('自由时间 −'+option.hours+'小时');
  if(option.energy)changes.push('能量 '+(option.energy>0?'+':'')+option.energy);
  if(option.cash)changes.push('现金 +$'+option.cash);
  if(option.stress)changes.push('压力 '+(option.stress>0?'+':'')+option.stress);
  if(option.happiness)changes.push('幸福度 +'+option.happiness);
  if(option.skill)changes.push(skillNames[option.skill]+'经验 +'+Math.min(option.xp,500-skillXP(option.skill)));
  return changes.join('，');
 }
 function settle(move,card,index){
  const draw=state.chefPrepMapDraw,option=card.options[index];
  const gain=option.skill?Math.min(option.xp,500-skillXP(option.skill)):0;
  if(gain)((state.chefCareer??={}).xp??={})[option.skill]=skillXP(option.skill)+gain;
  state.energy=bounded(state.energy+(option.energy||0));
  state.stress=bounded(state.stress+(option.stress||0));
  if(option.happiness)state.happiness=bounded(state.happiness+option.happiness);
  const eventId='chef-'+prefixes[state.job]+'-'+card.id;
  if(option.cash){
   state.cash=roundCash(state.cash+option.cash);
   (state.financeLedger??=[]).push({id:eventId+':'+state.month+':'+move.id,kind:'careerExtraIncome',
    source:'chefPrepMap',eventId,month:state.month,title:card.title,amount:option.cash,instant:true});
  }
  Object.assign(draw,{status:'resolved',choice:index,hours:option.hours||0,xp:gain});
  Object.assign(move,{resolved:true,landingRecorded:true,completedMonth:state.month});
  (state.town.history??=[]).push({id:move.id,die:move.die,to:move.to,month:state.month,
   type:'career',offerId:eventId,outcome:index===0?'A':'B'});
 }
 function open(move){
  if(!eligible(move))return false;
  const cards=decks[state.job],draw=drawFor(move,cards);
  if(draw?.failed)return true;
  if(draw?.status!=='pending'||draw.moveId!==move.id)return false;
  const card=cards.find(item=>item.id===draw.card);
  if(!card)return false;
  const owner=state,chosen=slot;
  const dialog=document.createElement('dialog');
  dialog.className='chef-prep-map-dialog';
  dialog.setAttribute('aria-label',card.title);
  const frame=document.createElement('div'),img=document.createElement('img'),msg=document.createElement('p');
  frame.className='chef-prep-map-frame';
  img.alt=card.title+'。'+card.story;
  img.width=1024;
  img.height=1536;
  img.onerror=()=>{frame.classList.add('text-only');const story=document.createElement('p');story.textContent=img.alt;img.replaceWith(story);};
  const artVersion=state.job==='主厨'?'?v=chef-portrait-refresh1':'';
  img.src='assets/career/restaurant/'+prefixes[state.job]+'-map-'+card.id+'.webp'+artVersion;
  msg.setAttribute('role','status');
  frame.append(img);
  const notices=[];
  card.options.forEach((option,index)=>{
   const button=document.createElement('button');
   button.type='button';
   const effects=describe(option);
   button.textContent=effects?option.label+'。'+effects:option.label;
   button.setAttribute('aria-label',option.label);
   const [top,height]=card.rows[index];
   button.style.top=top+'%';
   button.style.height=height+'%';
   const reason=blocked(option);
   button.disabled=!!reason;
   if(reason)notices.push(option.label+'：'+reason+'。');
   if(option.skill&&500-skillXP(option.skill)<option.xp)notices.push(option.label+'：'+skillNames[option.skill]+'实际到账 +'+Math.min(option.xp,500-skillXP(option.skill))+' XP。');
   button.onclick=()=>{
    const current=state.town?.movement,record=state.chefPrepMapDraw;
    if(!dialog.isConnected||state!==owner||slot!==chosen||!eligible(current)||record?.status!=='pending'||
       record.month!==draw.month||record.moveId!==current.id||record.card!==card.id)return;
    const block=blocked(option);
    if(block){msg.textContent=block;return;}
    const result=CareerLearningRules.atomic(state,()=>settle(current,card,index),save);
    if(!result.ok){msg.textContent=result.reason;return;}
    dialog.close();
    dialog.remove();
    clearModals();
    render();
    finish();
   };
   frame.append(button);
  });
  msg.textContent=notices.join(' ');
  dialog.append(frame,msg);
  dialog.oncancel=event=>event.preventDefault();
  document.querySelector('.chef-prep-map-dialog')?.remove();
  document.body.append(dialog);
  dialog.showModal();
  return true;
 }
 return {open};
})();
