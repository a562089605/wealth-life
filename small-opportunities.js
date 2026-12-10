const SMALL_OPPORTUNITY_RULES={
 'dryer-partnership':{cost:500,hours:0,monthly:40,workHours:0,certain:true,once:true},
 'community-lockers':{cost:360,hours:2,monthly:25,workHours:0,certain:true,once:true},
 'apartment-coffee':{cost:600,hours:0,monthly:55,workHours:3,certain:true,once:true,closeAfterMisses:true},
 'market-tents':{cost:6000,hours:8,monthly:1000,workHours:0,certain:true,once:true},

 'ice-cream-freezer':{cost:240,hours:2,monthly:20,workHours:0,certain:true,once:true},
 'breakfast-pickup':{cost:180,hours:0,monthly:35,workHours:2,certain:true,once:true},
 'flower-stand':{cost:220,hours:0,monthly:40,workHours:2,certain:true,once:true,closeAfterMisses:true},

 freelance:{cost:0,reward:180,success:{energy:8},failure:{energy:1}},
 photo:{cost:900,hours:3,energy:4,monthly:65,workHours:3,workEnergy:4},
 editing:{cost:1400,hours:3,energy:5,monthly:95,workHours:3,workEnergy:5},
 rental:{cost:800,stress:2,monthly:40,workHours:2},
 'weekend-coffee':{cost:240,hours:4,energy:6,reward:360,recovery:120,coffee:true},
 'pet-photos':{cost:0,hours:2,energy:2,stress:1,reward:40,certain:true},
 'bakery-bulk':{cost:0,monthly:400,workHours:16,workEnergy:8,workStress:8,stressLimit:72,certain:true},
 tutor:{cost:80,hours:3,energy:5,reward:260,failure:{hours:0,energy:0}},
 repair:{cost:200,hours:4,energy:8,reward:480},
 craft:{cost:450,hours:5,energy:5,monthly:30,immediate:true},
 'market-research':{cost:20,hours:1,energy:3,reward:90},
 garden:{cost:0,hours:3,energy:6,reward:140,failure:{hours:1,energy:1}},
 resale:{cost:600,monthly:40,certain:true,once:true},
 design:{cost:75,hours:3,energy:5,happiness:2,reward:210},
 sound:{cost:300,reward:500,recovery:200,deferred:true},
};
const APPROVED_OPPORTUNITY_OFFERS=Object.entries(SMALL_OPPORTUNITY_CARDS)
 .filter(([,card])=>card.main.approved)
 .map(([id,card])=>({id,name:card.main.title,cost:SMALL_OPPORTUNITY_RULES[id].cost}));
const SMALL_MARKET_IDS=new Set(['valley-stock','steady-fund','river-stock','river-fund','flower-equity']);
const SMALL_ART='assets/small-opportunities/';
function smallOpportunityAvailable(id,s=state){
 return !SMALL_OPPORTUNITY_RULES[id]?.once ||
  !(s.smallOpportunityContracts||[]).some(contract=>contract.id===id);
}
function smallOpportunityProject(project){
 const rules=SMALL_OPPORTUNITY_RULES[project.id];
 return rules?{...project,cost:rules.cost}:project;
}
function smallOpportunityBlock(rules){
 if((rules.hours||0)>0&&currentCareerTime().free<rules.hours)return '自由时间不足';
 if(state.energy<Math.max(rules.energy||0,rules.success?.energy||0))return '能量不足';
 return '';
}
function smallOpportunityEffects(s,{hours=0,energy=0,stress=0,happiness=0}){
 if(hours){
  const used=s.opportunityTime;
  s.opportunityTime={month:s.month,hours:(used?.month===s.month?used.hours:0)+hours};
 }
 for(const [key,value] of [['energy',-energy],['stress',stress],['happiness',happiness]]){
  if(value)s[key]=Math.max(0,Math.min(100,(s[key]||0)+value));
 }
}
function smallCoffeeXp(success){
 const d=state.hobbyLearning??={version:1,xp:{},sequence:0,receipts:[]};
 d.xp??={};
 const gain=Math.min(success?5:3,Math.max(0,800-HobbyLearning.xp(state,'pourOver')));
 d.xp.pourOver=HobbyLearning.xp(state,'pourOver')+gain;
 const effects={service:success?4:2};
 coffeeSkillGain(effects);
 return {gain,service:effects.service};
}
function smallOpportunityArt(id,stage){
 return SMALL_ART+id+'-'+stage+'.webp';
}
function smallOpportunityDisplay(type,card,actions,message=''){
 showEvent(type,card.title,'',[],actions);
 if($('eventTitle').textContent!==card.title)return;
 if(card.approved){showApprovedOpportunity(card,message);return;}
 if(!card.art){$('eventData').style.display='block';}
 const pane=document.createElement('div');
 pane.className='small-opportunity-face';
 const picture=document.createElement('img');
 picture.className='small-opportunity-scene';
 if(card.art)picture.src=SMALL_ART+card.art;
 picture.alt='';
 if(card.art)pane.append(picture);
 if(card.body){
  const story=document.createElement('p');
  story.textContent=card.body;
  pane.append(story);
 }
 if(card.rows.length){
  const list=document.createElement('dl');
  for(const [label,value,icon] of card.rows){
   const row=document.createElement('div'),key=document.createElement('dt'),amount=document.createElement('dd');
   const img=document.createElement('img');
   img.src='assets/confirmed-20261128/effect-'+icon+'.webp';
   img.alt='';
   key.append(img,label);
   amount.textContent=value;
   row.append(key,amount);
   list.append(row);
  }
  pane.append(list);
 }
 if(message){
  const notice=document.createElement('p');
  notice.setAttribute('role','status');
  notice.textContent=message;
  pane.append(notice);
 }
 $('eventData').replaceChildren(pane);
 $('eventData').style.display='block';
}
function showApprovedOpportunity(card,message){
 const data=$('eventData'), actions=$('actions');
 const frame=document.createElement('div');
 frame.className='approved-opportunity';
 const picture=document.createElement('img');
 picture.src=SMALL_ART+card.art;
 picture.alt=card.title;
 frame.append(picture);
 const [left,right,top,bottom]=card.approved;
 const buttons=actions.querySelectorAll('button');
 [buttons[0],buttons[buttons.length-1]].forEach((button,index)=>{
  button.classList.add('approved-opportunity-action');
  Object.assign(button.style,{
   left:(index?right:left)+'%',top:top+'%',
   width:(index?96-right:right-left-1)+'%',height:(bottom-top)+'%'
  });
  frame.append(button);
 });
 data.replaceChildren(frame);
 if(message){
  const notice=document.createElement('p');
  notice.setAttribute('role','status');
  notice.textContent=message;
  data.append(notice);
 }
 data.style.display='block';
}
function openSmallOpportunity(move,offer,project,message=''){
 const id=project.id,rules=SMALL_OPPORTUNITY_RULES[id],owner=state,chosenSlot=slot;
 const deckTitle=offer.deck==='big'?'大机会':'小机会';
 const valid=()=>owner===state&&chosenSlot===slot&&townOpportunityMove()===move&&move.offers===offer&&!offer.resolved;
 const shortfall=rules.cost>0?roundCash(rules.cost-state.cash):0,block=smallOpportunityBlock(rules);
 const unavailable=!smallOpportunityAvailable(id);
 const settle=()=>{
  if(!valid()||(rules.cost>0&&state.cash<rules.cost)||smallOpportunityBlock(rules)||!smallOpportunityAvailable(id))return;
  const chance=rules.certain?1:opportunityChance(project);
  const success=chance===1||Math.random()<chance;
  const income=(success?rules.reward:rules.recovery)||0;
  const result=CareerLearningRules.atomic(state,()=>{
   if(rules.cost&&!spendConfirmed('opportunity',rules.cost,{offer:id}))return false;
   smallOpportunityEffects(state,{...rules,...(success?rules.success:rules.failure)});
   const xp=rules.coffee?smallCoffeeXp(success):null;
   if(success&&rules.monthly){
    (state.smallOpportunityContracts??=[]).push({id,start:state.month+(rules.immediate?0:1),misses:0});
   }
   if(rules.deferred){
    (state.smallOpportunityDeferred??=[]).push({id,month:state.month,income,success});
   }else if(income){
    townProjectCredit(state,id,income,state.month,SMALL_OPPORTUNITY_CARDS[id].main.title);
   }
   Object.assign(offer,{resolved:SMALL_OPPORTUNITY_CARDS[id].main.title,success,cost:rules.cost,
    income:rules.deferred?0:income,newMonthlyIncome:success?(rules.monthly||0):0,chance});
   return {xp};
  },save);
  if(!result.ok){openTownOpportunity(result.reason);return;}
  if(rules.deferred){finish();return;}
  const base=SMALL_OPPORTUNITY_CARDS[id][success?'success':'failure'];
  const card={...base,rows:[...base.rows]};
  if(result.xp)card.rows.push(['手冲咖啡经验','+'+result.xp.gain+' XP','energy'],['服务经验','+'+result.xp.service+' XP','happiness']);
  smallOpportunityDisplay(deckTitle,card,[['继续',finish,true]]);
 };
 const actions=[[SMALL_OPPORTUNITY_CARDS[id].main.action??(id==='pet-photos'?'去帮忙布置':id==='bakery-bulk'?'接下这条配送线':id==='resale'?'确认出资':id==='sound'?'确认出资':'确认参与'),settle,true,shortfall>0||!!block||unavailable]];
 if(shortfall>0)actions.push(['申请贷款',()=>{
  if(valid())openBankLoan(shortfall,{returnDirect:true,after:()=>{if(valid())openTownOpportunity();}});
 },false]);
 actions.push([SMALL_OPPORTUNITY_CARDS[id].main.approved?'放弃机会':'不参与，保留现金',()=>{
  if(!valid())return;
  const result=CareerLearningRules.atomic(state,()=>{offer.resolved='未选择';return {};},save);
  if(result.ok)finish();else openTownOpportunity(result.reason);
 },false]);
 const base=SMALL_OPPORTUNITY_CARDS[id].main;
 const card=rules.deferred?{...base,body:base.body+' 本月月底结算。'}:rules.coffee?{...base,rows:[...base.rows,
  ['客流好 · 手冲与服务','+5／+4 XP','happiness'],
  ['客流冷清 · 手冲与服务','+3／+2 XP','happiness']]}:base;
 smallOpportunityDisplay(deckTitle,card,actions,message||block||(unavailable?'已经持有该项目。':''));
}
function smallOpportunityCredit(s,settlement,id,amount){
 townProjectCredit(s,id,amount,s.month,SMALL_OPPORTUNITY_CARDS[id].main.title);
 settlement.dreamMapIncome=(settlement.dreamMapIncome||0)+amount;
 settlement.netCF=roundCash(settlement.netCF+amount);
}
function settleSmallOpportunities(s,settlement){
 for(const contract of s.smallOpportunityContracts||[]){
  const rules=SMALL_OPPORTUNITY_RULES[contract.id];
  if(rules&&!contract.cancelled&&contract.start<=s.month&&(!rules.workHours||contract.fulfilled===s.month)){
   smallOpportunityCredit(s,settlement,contract.id,rules.monthly);
  }
 }
 const payments=s.smallOpportunityDeferred||[];
 for(const item of payments.filter(payment=>payment.month===s.month)){
  smallOpportunityCredit(s,settlement,item.id,item.income);
  (settlement.smallOpportunityNotices??=[]).push({id:item.id,stage:item.success?'success':'failure'});
 }
 if(payments.length)s.smallOpportunityDeferred=payments.filter(payment=>payment.month!==s.month);
}
function prepareSmallOpportunityMonth(s,settlement){
 for(const contract of s.smallOpportunityContracts||[]){
  const rules=SMALL_OPPORTUNITY_RULES[contract.id];
  if(!rules?.workHours||contract.cancelled||contract.start>s.month||contract.checked===s.month)continue;
  contract.checked=s.month;
  if(contract.misses>=3)contract.cancelled=true;
  else if(currentCareerTime().free>=rules.workHours&&s.energy>=(rules.workEnergy||0)&&
   (rules.stressLimit==null||s.stress<rules.stressLimit)){
   smallOpportunityEffects(s,{hours:rules.workHours,energy:rules.workEnergy,stress:rules.workStress});
   contract.misses=0;
   contract.fulfilled=s.month;
   continue;
  }else{
   contract.misses++;
   if(rules.closeAfterMisses&&contract.misses>=3)contract.cancelled=true;
  }
  (settlement.smallOpportunityNotices??=[]).push({id:contract.id,misses:contract.misses,cancelled:!!contract.cancelled});
 }
}
function showSmallOpportunityNotices(settlement,after){
 const notices=settlement.smallOpportunityNotices||[];
 function next(index){
  const notice=notices[index];
  if(!notice){after();return;}
  const cards=SMALL_OPPORTUNITY_CARDS[notice.id];
  if(!cards){next(index+1);return;}
  const art=notice.id==='bakery-bulk'?'bakery-bulk':'photo';
  const card=notice.stage?cards[notice.stage]:{
   title:notice.cancelled?'订单已取消':notice.misses===3?'本月最后一次宽限':'本月履约暂缓',
   body:notice.cancelled?(SMALL_OPPORTUNITY_RULES[notice.id].closeAfterMisses?'连续停业满三个月，项目已关闭。':'你连续三个月没能履约，合作于本月月初取消。'):
    '月初条件不足，已通知合作方。本月不扣资源，也没有收入。'+
    (notice.misses===3?'订单会在下月月初取消。':'连续三个月未履约会取消订单，中途正常履约一次就清零。'),
   rows:[['项目',cards.main.title,'cash'],['连续未履约',notice.misses+' 个月','hours'],['本月收入',priceText(0),'cash']],
   art:art+(notice.cancelled?'-cancelled.webp':'-pause.webp')
  };
  smallOpportunityDisplay('机会结算',card,[['继续',()=>next(index+1),true]]);
 }
 next(0);
}
function smallOpportunityForecast(s){
 return (s.smallOpportunityContracts||[]).flatMap(contract=>{
  const rules=SMALL_OPPORTUNITY_RULES[contract.id];
  return rules&&!contract.cancelled&&contract.start<=s.month&&(!rules.workHours||contract.fulfilled===s.month)?
   [{id:contract.id,amount:rules.monthly,title:SMALL_OPPORTUNITY_CARDS[contract.id].main.title}]:[];
 });
}
