const SMALL_OPPORTUNITY_RULES={
 'dryer-partnership':{cost:500,hours:0,monthly:40,recovery:20,periods:25,workHours:0,certain:true,once:true},
 'community-lockers':{cost:360,hours:2,monthly:25,workHours:0,certain:true,once:true},
 'apartment-coffee':{cost:600,hours:0,monthly:90,workHours:3,certain:true,once:true,pausable:true},
 'market-tents':{cost:6000,hours:8,monthly:450,recovery:250,periods:24,workHours:0,certain:true,once:true},

 'ice-cream-freezer':{cost:240,hours:2,monthly:20,recovery:12,periods:20,workHours:0,certain:true,once:true,requiresTime:true},
 'breakfast-pickup':{cost:180,hours:0,monthly:50,pausable:true,workHours:2,certain:true,once:true},
 'flower-stand':{cost:220,hours:0,monthly:40,workHours:2,certain:true,once:true,closeAfterMisses:true},

 freelance:{cost:0,hours:4,energy:8,reward:180,certain:true},
 photo:{cost:600,buyback:480,pausable:true,hours:3,energy:4,fixedChance:.75,monthly:80,workHours:2,workEnergy:2},
 editing:{cost:300,buyback:180,pausable:true,activeLimit:2,hours:3,energy:5,chance:.8,monthly:95,workHours:3,workEnergy:5},
 rental:{cost:800,stress:2,monthly:40,workHours:2},
 'weekend-coffee':{cost:240,hours:4,energy:6,reward:360,recovery:120,fixedChance:.75,coffee:true},
 'pet-photos':{cost:0,hours:2,energy:2,stress:1,reward:80,certain:true},
 'bakery-bulk':{cost:0,monthly:400,pausable:true,activeLimit:1,workHours:12,workEnergy:6,workStress:4,stressLimit:72,certain:true},
 tutor:{cost:80,hours:3,energy:5,reward:260,failure:{hours:0,energy:1}},
 repair:{cost:200,hours:3,energy:4,reward:340,recovery:140},
 craft:{cost:450,hours:3,energy:5,monthly:30,immediate:true,periods:25,recovery:18,buyback:360,limit:2},
 'market-research':{cost:20,hours:1,energy:3,reward:90},
 garden:{cost:0,hours:3,energy:6,chance:.95,reward:140,failure:{hours:1,energy:1}},
 resale:{cost:600,monthly:40,periods:30,recovery:20,certain:true,once:true},
 design:{cost:75,hours:3,energy:5,happiness:2,reward:210},
 sound:{cost:300,reward:500,recovery:200,deferred:true},
 'dog-walk':{cost:120,monthly:16,recovery:10,periods:12,certain:true,once:true},
 'parcel-pickup':{cost:360,hours:2,monthly:25,recovery:12,periods:30,requiresTime:true,certain:true,once:true},
 'swap-market':{cost:120,workHours:3,certain:true,once:true,pausable:true,salesFee:.09,venueRent:100},
};
const APPROVED_OPPORTUNITY_OFFERS=Object.entries(SMALL_OPPORTUNITY_CARDS)
 .filter(([id,card])=>card.main.approved||['dog-walk','parcel-pickup','swap-market'].includes(id))
 .map(([id,card])=>({id,name:card.main.title,cost:SMALL_OPPORTUNITY_RULES[id].cost}));
const RETIRED_SMALL_OFFERS=new Set(['flower-stand','community-lockers','rental']);
const SMALL_ART='assets/small-opportunities/';
// All signed contracts count, even after transfer or expiry. Failed attempts create none.
function signedContracts(id,s=state){
 return (s.smallOpportunityContracts||[]).filter(contract=>contract.id===id);
}
function smallOpportunityAvailable(id,s=state){
 if(id==='weekend-coffee'&&s.weekendCoffeeCompleted)return false;
 const rules=SMALL_OPPORTUNITY_RULES[id];
 // Pausing reserves the slot. Only ending a contract releases it.
 if(rules?.activeLimit)return signedContracts(id,s).filter(c=>!c.cancelled).length<rules.activeLimit;
 const limit=rules?.once?1:rules?.limit;
 return !limit||signedContracts(id,s).length<limit;
}
function smallOpportunityProject(project){
 const rules=SMALL_OPPORTUNITY_RULES[project.id];
 return rules?{...project,cost:rules.cost}:project;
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
function smallOpportunityDisplay(type,card,actions,message=''){
 showEvent(type,card.title,'',[],actions);
 if($('eventTitle').textContent!==card.title)return;
 if(card.reviewed){showReviewedOpportunity(card,message);return;}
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
 if(card.rows?.length){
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
function smallOpportunityChance(project,rules){
 return rules.certain?1:rules.fixedChance??opportunityChance({...project,chance:rules.chance??project.chance});
}
function openSmallOpportunity(move,offer,project,message=''){
 const id=project.id,rules=SMALL_OPPORTUNITY_RULES[id],owner=state,chosenSlot=slot;
 const deckTitle=offer.deck==='big'?'大机会':'小机会';
 const valid=()=>owner===state&&chosenSlot===slot&&townOpportunityMove()===move&&move.offers===offer&&!offer.resolved;
 const shortfall=rules.cost>0?roundCash(rules.cost-state.cash):0;
 const shortage=()=>{
  const time=currentCareerTime().free<(rules.hours||0);
  const energy=state.energy<Math.max(rules.energy||0,rules.success?.energy||0);
  return {time,energy};
 };
 const unavailable=!smallOpportunityAvailable(id);
 const settle=()=>{
  if(!valid()||(rules.cost>0&&state.cash<rules.cost)||!smallOpportunityAvailable(id))return;
  const {time,energy}=shortage();
  if(((rules.coffee||rules.requiresTime)&&time)||(rules.coffee&&energy))return;
  const chance=smallOpportunityChance(project,rules);
  const success=chance===1||Math.random()<chance;
  const income=(success?rules.reward:rules.buyback??rules.recovery)||0;
  let coffeeXp;
  const result=CareerLearningRules.atomic(state,()=>{
   if(rules.cost&&!spendConfirmed('opportunity',rules.cost,{offer:id}))return false;
   smallOpportunityEffects(state,{...rules,...(success?rules.success:rules.failure)});
   if(time||energy){
    const prior=state.forcedTimeReturn?.month===state.month?state.forcedTimeReturn:null;
    const reasons=new Set(prior?.reasons||[]);
    if(time)reasons.add('本月自由时间已用完');
    if(energy)reasons.add('能量低于20');
    state.forcedTimeReturn={month:state.month,id:prior?.id||'opportunity-'+id,debt:prior?.debt||0,reasons:[...reasons]};
   }
   if(rules.coffee){
    coffeeXp=smallCoffeeXp(success);
    state.weekendCoffeeCompleted=true;
   }
   if(success&&(rules.monthly||rules.salesFee)){
    const contract={id,start:state.month+(rules.immediate?0:1),misses:0};
    if(rules.pausable)Object.assign(contract,{
     monthly:rules.monthly,pausable:true,workHours:rules.workHours,workEnergy:rules.workEnergy||0,
     workStress:rules.workStress||0,salesFee:rules.salesFee,venueRent:rules.venueRent
    });
    if(rules.periods)Object.assign(contract,{
     monthly:rules.monthly,recovery:rules.recovery,periods:rules.periods
    });
    (state.smallOpportunityContracts??=[]).push(contract);
   }
   if(rules.deferred){
    (state.smallOpportunityDeferred??=[]).push({id,month:state.month,income,success});
   }else if(income){
    const title=SMALL_OPPORTUNITY_CARDS[id].main.title;
    townProjectCredit(state,id,income,state.month,rules.buyback&&!success?title+(id==='editing'?' · 软件退款':' · 设备回购'):title);
   }
   Object.assign(offer,{resolved:SMALL_OPPORTUNITY_CARDS[id].main.title,success,cost:rules.cost,
    income:rules.deferred?0:income,newMonthlyIncome:success?(rules.monthly||0):0,chance});
   return {};
  },save);
  if(!result.ok){openTownOpportunity(result.reason);return;}
  if(rules.deferred){finish();return;}
  if(!success&&rules.buyback){
   const software=id==='editing';
   return showContractRows(id,id==='craft'?'租约未签成':'未接到订单',id+'-failure',[
    ['已支付',priceText(rules.cost)],[software?'软件退款':'设备回购',priceText(income)],
    ['本次净损失',priceText(rules.cost-income)],['本次消耗',rules.hours+' 小时 · '+rules.energy+' 点能量']
   ],(software?'软件退款':'设备回购款')+'已到账。未签约，不占名额。',[['继续',finish,true]],true);
  }
  const base=SMALL_OPPORTUNITY_CARDS[id][success?'success':'failure'];
  const resultCard=reviewedOpportunityCard(id,success?'success':'failure',base);
  const experience=coffeeXp?[
   ['手冲经验',coffeeXp.gain],['服务经验',coffeeXp.service]
  ].filter(([,gain])=>gain>0):[];
  if(coffeeXp){
   const count=experience.length;
   if(count){
    resultCard.reviewed.art=resultCard.reviewed.art.replace('.webp',count===2?'-two-experience.webp':'-experience.webp');
    resultCard.reviewed.buttons=[[29,count===2?87.2:86.5,42,10]];
   }
   const artHeight=1536+count*73;
   resultCard.coffeeTable={
    position:[5.1, (success?893:887)*100/artHeight,90.3,(403+count*73)*100/artHeight],
    rows:[
     ['售出',Math.round(income/6)+' 杯'],
     ['营业额',priceText(income)],
     ['摊位、设备和材料支出',priceText(rules.cost)],
     [success?'本次净赚':'本次净亏',priceText(Math.abs(income-rules.cost))],
     ['出摊消耗',rules.hours+' 小时、'+rules.energy+' 点能量'],
     ...experience.map(([label,gain])=>[label,'+'+gain+' XP'])
    ]
   };
  }
  if(success&&(rules.periods||rules.pausable))return showMapContract(id,[['继续',finish,true]],true);
  smallOpportunityDisplay(deckTitle,resultCard,[['继续',finish,true]]);
 };
 const {time,energy}=shortage();
 const resourceBlocked=((rules.coffee||rules.requiresTime)&&time)||(rules.coffee&&energy);
 const fundingAvailable=shortfall>0&&!unavailable&&!resourceBlocked;
 const actions=[[REVIEWED_OPPORTUNITIES[id]?.action??SMALL_OPPORTUNITY_CARDS[id].main.action??(id==='pet-photos'?'去帮忙布置':id==='bakery-bulk'?'接下这条配送线':id==='resale'?'确认出资':id==='sound'?'确认出资':'确认参与'),settle,true,shortfall>0||unavailable||resourceBlocked]];
 actions.push([REVIEWED_OPPORTUNITIES[id]?.pair||SMALL_OPPORTUNITY_CARDS[id].main.approved?'放弃机会':'不参与，保留现金',()=>{
  if(!valid())return;
  const result=CareerLearningRules.atomic(state,()=>{offer.resolved='未选择';return {};},save);
  if(result.ok)finish();else openTownOpportunity(result.reason);
 },false]);
 const reopen=()=>{if(valid())openTownOpportunity();};
 const requestLoan=()=>{
  if(!valid())return;
  const amount=roundCash(rules.cost-state.cash);
  if(amount>0)openBankLoan(amount,{returnDirect:true,after:reopen});
  else reopen();
 };
 if(rules.periods||rules.pausable){
  if(fundingAvailable)actions.splice(1,0,['贷款',requestLoan,false]);
  const warning=unavailable?(rules.activeLimit?'经营名额已满，暂停仍占名额。':rules.limit?'已达本局签约上限。':'该项目只能投资一次。'):time&&rules.requiresTime?'自由时间还差 '+roundCash(rules.hours-currentCareerTime().free)+' 小时，无法开办。':
   time||energy?'时间或能量不足，参与后本月探索结束。':'';
  return showMapContract(id,actions,false,message||warning,smallOpportunityChance(project,rules));
 }
 const base=SMALL_OPPORTUNITY_CARDS[id].main;
 const card=rules.deferred?{...base,body:base.body+' 本月月底结算。'}:base;
 const preview=reviewedOpportunityCard(id,'main',card);
 if(preview.reviewed&&!rules.certain){
  preview.chance={actual:smallOpportunityChance(project,rules),base:rules.chance??project.chance,fixed:rules.fixedChance!=null};
 }
 if(rules.coffee){
  const gap=[time?'自由时间还差 '+roundCash(rules.hours-currentCareerTime().free)+' 小时':'',
   energy?'能量还差 '+(rules.energy-state.energy)+' 点':''].filter(Boolean).join(' · ');
  const note=unavailable?'这次出摊机会已用过。':gap||(fundingAvailable?'现金还差 '+priceText(shortfall):'集市只开放这一次出摊机会。');
  preview.values=[[note,[11,76.7,78,7.2],'coffee-note']];
 }
 if(rules.requiresTime&&time)preview.entryNotice='自由时间不足，还差 '+roundCash(rules.hours-currentCareerTime().free)+' 小时';
 const missing=[time&&'自由时间',energy&&'能量'].filter(Boolean).join('和');
 const notice=missing&&!rules.coffee&&!rules.requiresTime?missing+'不足，仍可参与。完成后，本月探索结束并进入结算。':'';
 const warning=message||(unavailable&&!rules.coffee?'已经持有该项目。':notice);
 smallOpportunityDisplay(deckTitle,preview,actions,warning);

 if(fundingAvailable&&$('eventTitle').textContent===preview.title){
  const funding=document.createElement('section');
  funding.className='town-purchase-funding';
  const gap=document.createElement('p');
  gap.textContent='现金不足，还差 '+priceText(shortfall);
  const loan=Object.assign(document.createElement('button'),{type:'button',textContent:'申请贷款'});
  loan.onclick=requestLoan;
  const data=$('eventData');
  if(rules.coffee||preview.reviewed?.inlineOffer){
   loan.textContent='贷款';
   const choices=data.querySelector(rules.coffee?'.coffee-option-row':'.dryer-option-row');
   if(choices){
    choices.insertBefore(loan,choices.lastElementChild);
    if(preview.reviewed?.inlineOffer){
     gap.className='dryer-funding-gap';
     choices.before(gap);
    }
    return;
   }
  }
  const fundingLayout={
   photo:{gap:[68,51.1,27,4.8],buttons:[[9.2,89.8,29.7,6.6],[40.4,89.8,19.2,6.6],[61.1,89.8,29.7,6.6]]},
   editing:{gap:[69,48.5,27,4.8],buttons:[[9.2,88.25,29.7,7.7],[40.4,88.25,19.2,7.7],[61.1,88.25,29.7,7.7]]},
   tutor:{gap:[62.4,58.5,27,4.8],buttons:[[7.2,89.05,30.8,7.1],[39.9,89.05,20.2,7.1],[62,89.05,30.8,7.1]]},
   repair:{gap:[61.8,57.25,27,4.8],buttons:[[6.5,82.9,32.5,9.1],[40.9,82.9,20.2,9.1],[62.6,82.9,31.2,9.1]]},
   "market-research":{gap:[63,62.6,27,4.8],buttons:[[8.1,89.85,30.6,7.7],[40.1,89.85,19.8,7.7],[61.3,89.85,30.6,7.7]]},
   resale:{gap:[78,66.1,17.5,5],buttons:[[8.8,88.6,29.5,7.8],[40.2,88.6,19.6,7.8],[61.7,88.6,29.5,7.8]]},
   design:{gap:[64,58.6,27,4.8],buttons:[[7.15,89.1,31.6,7.8],[40.1,89.1,19.8,7.8],[61.25,89.1,31.6,7.8]]},
   sound:{gap:[64.3,57,27,4.8],buttons:[[7.15,89.1,31.6,7.8],[40.1,89.1,19.8,7.8],[61.25,89.1,31.6,7.8]]},
   craft:{gap:[69.6,60.2,26,4.8],buttons:[[7.15,89.05,31.6,7.5],[40.1,89.05,19.8,7.5],[61.25,89.05,31.6,7.5]]}
  }[id];
  const fundingFrame=fundingLayout?data.querySelector('.reviewed-opportunity'):null;
  if(fundingFrame){
   const [participate,decline]=fundingFrame.querySelectorAll('button.reviewed-opportunity-action');
   if(participate&&decline){
    fundingFrame.classList.add('illustrated-funding-card',id+'-funding-card');
    loan.textContent='贷款';
    const notice=reviewedValue(fundingFrame,'还差 '+priceText(shortfall).replace(/\.00$/,''),fundingLayout.gap);
    notice.id='illustrated-funding-shortfall';
    if(id==='resale'){
     reviewedValue(fundingFrame,priceText(rules.cost).replace(/\.00$/,''),[66,66.1,12,5]).classList.add('resale-funding-cost');
    }
    participate.setAttribute('aria-describedby',notice.id);
    const buttons=[participate,loan,decline];
    if(id==='market-research'){
     participate.setAttribute('aria-label',participate.textContent);
     decline.setAttribute('aria-label',decline.textContent);
    }
    buttons.forEach((button,index)=>{
     button.classList.add('illustrated-funding-action');
     placeReviewedAction(fundingFrame,button,fundingLayout.buttons[index]);
    });
    return;
   }
  }
  funding.append(loan);
  funding.prepend(gap);
  data.append(funding);
 }
}
function smallOpportunityCredit(s,settlement,id,amount,{passive=false}={}){
 townProjectCredit(s,id,amount,s.month,SMALL_OPPORTUNITY_CARDS[id].main.title);
 if(passive)settlement.dreamMapIncome=(settlement.dreamMapIncome||0)+amount;
 settlement.netCF=roundCash(settlement.netCF+amount);
}
// Unversioned contracts keep the terms in effect when they were signed.
function contractRules(contract){
 const rules=SMALL_OPPORTUNITY_RULES[contract.id];
 if(!rules?.pausable)return rules;
 if(contract.workHours!=null){
  const {workHours,workEnergy,workStress,salesFee,venueRent}=contract;
  return {...rules,workHours,workEnergy,workStress,salesFee,venueRent};
 }
 // Pre-management contracts keep their original workload and commission rate.
 if(contract.id==='bakery-bulk')return {...rules,workHours:16,workEnergy:8,workStress:8};
 if(contract.id==='swap-market')return {...rules,salesFee:.05};
 return rules;
}
function workCostText(rules){
 return [rules.workHours+' 小时',(rules.workEnergy||0)+' 能量',
  rules.workStress?'压力 +'+rules.workStress:''].filter(Boolean).join(' · ');
}
function workIncomeText(rules,monthly){
 return rules.salesFee?'成交额 '+Math.round(rules.salesFee*100)+'% − '+priceText(rules.venueRent):priceText(monthly);
}
function workPayment(contract,rules){
 return rules.salesFee?roundCash(roundCash(contract.sales*rules.salesFee)-rules.venueRent):contractMonthly(contract);
}
function contractMonthly(contract){
 if(contract.monthly!=null)return contract.monthly;
 if(contract.id==='breakfast-pickup')return 35;
 if(contract.id==='photo')return 50;
 if(contract.id==='dog-walk')return 40; // Legacy contracts did not store monthly income.
 if(contract.id==='market-tents')return 1000;
 if(contract.id==='apartment-coffee')return 55;
 return SMALL_OPPORTUNITY_RULES[contract.id].monthly;
}
function equipmentTerms(contract,month){
 const monthly=contractMonthly(contract),recovery=contract.recovery??0;
 const paid=Math.min(contract.periods??Infinity,Math.max(0,month-contract.start));
 const remaining=(contract.periods??Infinity)-paid;
 const balance=recovery?remaining*recovery:0;
 return {monthly,recovery,passive:monthly-recovery,paid,remaining,balance,
  transfer:contract.id==='dog-walk'?0:roundCash(balance*.8),active:!contract.cancelled&&month>=contract.start&&remaining>0};
}
function settleSmallOpportunities(s,settlement){
 for(const contract of s.smallOpportunityContracts||[]){
  const rules=contractRules(contract);
  // A decision made after this month's work cannot erase earned pay.
  const earned=rules?.pausable&&contract.fulfilled===s.month;
  if(rules&&(!contract.cancelled||earned)&&contract.start<=s.month&&(!rules.workHours||contract.fulfilled===s.month)){
   if(rules?.periods){
    const terms=equipmentTerms(contract,s.month);
    if(!terms.active)continue;
    const name=SMALL_OPPORTUNITY_CARDS[contract.id].main.title;
    townProjectCredit(s,contract.id,terms.passive,s.month,name+' · 被动收益');
    if(terms.recovery)townProjectCredit(s,contract.id,terms.recovery,s.month,name+' · 收回投入');
    settlement.dreamMapIncome=(settlement.dreamMapIncome||0)+terms.passive;
    settlement.netCF=roundCash(settlement.netCF+terms.monthly);
    if(terms.remaining===1)contract.cancelled=true;
   }else if(rules.salesFee){
    const fees=roundCash(contract.sales*rules.salesFee);
    const net=roundCash(fees-rules.venueRent);
    smallOpportunityCredit(s,settlement,contract.id,net);
    (settlement.smallOpportunityNotices??=[]).push({id:contract.id,stage:'settlement',month:s.month,sales:contract.sales,fees,net,salesFee:rules.salesFee});
   }else smallOpportunityCredit(s,settlement,contract.id,contractMonthly(contract),{passive:!rules.workHours});
  }
 }
 const payments=s.smallOpportunityDeferred||[];
 for(const item of payments.filter(payment=>payment.month===s.month)){
  smallOpportunityCredit(s,settlement,item.id,item.income);
  (settlement.smallOpportunityNotices??=[]).push({id:item.id,stage:item.success?'success':'failure',month:item.month});
 }
 if(payments.length)s.smallOpportunityDeferred=payments.filter(payment=>payment.month!==s.month);
}
function prepareSmallOpportunityMonth(s,settlement){
 for(const contract of s.smallOpportunityContracts||[]){
  const rules=contractRules(contract);
  if(!rules?.workHours||contract.cancelled||contract.paused||contract.start>s.month||contract.checked===s.month)continue;
  contract.checked=s.month;
  if(contract.misses>=3&&!rules.pausable)contract.cancelled=true;
  else if(!smallOpportunityPauseReason(s,rules)){
   smallOpportunityEffects(s,{hours:rules.workHours,energy:rules.workEnergy,stress:rules.workStress});
   const previousMisses=contract.misses||0;
   contract.misses=0;
   contract.fulfilled=s.month;
   // Monthly turnover is simulated once and persisted before settlement or reload.
   if(rules.salesFee)contract.sales=1000+100*Math.floor(Math.random()*21);
   if(previousMisses>0){
    const expectedIncome=workPayment(contract,rules);
    (settlement.smallOpportunityNotices??=[]).push({id:contract.id,stage:'resume',month:s.month,previousMisses,expectedIncome,effort:workCostText(rules)});
   }
   continue;
  }else{
   contract.misses=(contract.misses||0)+1;
   if(contract.misses>=3){
    if(rules.pausable)contract.paused=true;
    else if(rules.closeAfterMisses||contract.id==='apartment-coffee')contract.cancelled=true;
   }
  }
  (settlement.smallOpportunityNotices??=[]).push({id:contract.id,month:s.month,pausable:rules.pausable,paused:contract.paused,misses:contract.misses,cancelled:!!contract.cancelled,reason:smallOpportunityPauseReason(s,rules)});
 }
}
function smallOpportunityPauseReason(s,rules){
 const reasons=[];
 if(currentCareerTime().free<rules.workHours)reasons.push('自由时间不足');
 if(s.energy<(rules.workEnergy||0))reasons.push('能量不足');
 if(rules.stressLimit!=null&&s.stress>=rules.stressLimit)reasons.push('压力过高');
 return reasons.join('、');
}
function reviewedSettlementCard(notice){
 if(notice.stage==='settlement'){
  const rules=SMALL_OPPORTUNITY_RULES[notice.id];
  return {
   title:'本月集市结算',
   body:'按成交额的 '+Math.round((notice.salesFee??.05)*100)+'% 收取服务费，扣除场租后计入本月净额。',
   rows:[['本场成交额',priceText(notice.sales)],['成交服务费',priceText(notice.fees)],
    ['本场场租',priceText(rules.venueRent)],['本场净额',priceText(notice.net)]],
   settlementMonth:'第'+(Math.floor(notice.month/12)+1)+'年 · 第'+(notice.month%12+1)+'月',
   settlementLoss:notice.net<0
  };
 }
 if(notice.stage)return SMALL_OPPORTUNITY_CARDS[notice.id][notice.stage];
 const title=SMALL_OPPORTUNITY_CARDS[notice.id].main.title;
 if(notice.cancelled)return {title:title+' · 合作已结束'};
 const count=notice.misses+' 个月';
 if(notice.id==='swap-market'){
  return {
   title:title+' · 本月暂停',
   body:'本月自由时间不足 3 小时，集市停办。本月无收入，也不收场租。',
   settlementMonth:'第'+(Math.floor(notice.month/12)+1)+'年 · 第'+(notice.month%12+1)+'月',
   rows:[['连续停办月数',count],['本月收入','$0'],['本月场租','$0']]
  };
 }
 const reason=(notice.reason||'履约条件不足').replace('自由时间不足','时间不足').replace('压力过高','压力高');
 const values={
  photo:[[reason,[43,68.1,51,4],'reason'],[count,[43,73.55,51,4]]],
  editing:[[reason,[44,68.45,49,4],'reason'],[count,[44,74,49,4]]],
  'bakery-bulk':[[reason,[44,67.15,50,4],'reason'],[count,[44,73.2,50,4]]]
 };
 return {title:title+' · 本月暂停',values:values[notice.id],rows:[['原因',notice.reason||'履约条件不足'],['连续暂停',count]]};
}
function smallOpportunityResumeCard(notice){
 const rules=SMALL_OPPORTUNITY_RULES[notice.id];
 const name=SMALL_OPPORTUNITY_CARDS[notice.id].main.title;
 const title=name+' · 本月恢复履约';
 const count=notice.previousMisses+' → 0 个月';
 const effort=notice.effort||[rules.workHours+' 小时',rules.workEnergy?rules.workEnergy+' 能量':'',
  rules.workStress?'压力 +'+rules.workStress:''].filter(Boolean).join(' · ');
 const expected=priceText(notice.expectedIncome);
 return {title,reviewed:{
  art:'resume/'+notice.id+'.webp',floating:true,buttons:[[28,87,44,10]]
 },values:[
  [effort,[42,68.15,52,4.2],'resume-field'],
  [count,[42,73.65,52,4.3],'resume-field'],
  [expected,[42,79.15,52,4.3],'resume-field']
 ]};
}

function showSmallOpportunityNotices(settlement,after){
 const notices=settlement.smallOpportunityNotices||[];
 function next(index){
  const notice=notices[index];
  if(!notice){after();return;}
  if(notice.pausable){
   const advance=()=>next(index+1);
   const name=SMALL_OPPORTUNITY_CARDS[notice.id].main.title;
   showEvent('机会结算',name+(notice.paused?'已暂停经营':'本月未营业'),
    notice.reason+'。'+(notice.paused?'连续 3 个月未履约，可在地图资产恢复经营。':'本月无收入，连续 3 个月未履约后自动暂停。'),
    [['连续缺工',notice.misses+' 个月'],['本月用时','0 小时']],[['继续',advance,true]]);
   window.modalReturn=advance;
   window.modalReturnDirect=true;
   return;
  }
  if(notice.stage==='resume'){
   showNotice(smallOpportunityResumeCard(notice),notice,index);
   return;
  }
  if(notice.stage==='chamber-maturity'){
   showNotice(chamberMaturityCard(notice),notice,index);
   return;
  }
  if(notice.stage==='orchard-settlement'){
   showNotice(orchardSettlementCard(notice),notice,index);
   return;
  }
  if(notice.stage==='market-maturity'){
   showNotice(townMarketMaturityCard(notice),notice,index);
   return;
  }
  const cards=SMALL_OPPORTUNITY_CARDS[notice.id];
  if(!cards){next(index+1);return;}
  const stage=notice.stage??(notice.cancelled?'closed':'pause');
  if(REVIEWED_OPPORTUNITIES[notice.id]?.stages.split(' ').includes(stage)){
   const card=reviewedOpportunityCard(notice.id,stage,reviewedSettlementCard(notice));
   showNotice(card,notice,index);
   return;
  }
  const art=notice.id==='bakery-bulk'?'bakery-bulk':'photo';
  const card=notice.stage?cards[notice.stage]:{
   title:notice.cancelled?'订单已取消':notice.misses===3?'本月最后一次宽限':'本月履约暂缓',
   body:notice.cancelled?(SMALL_OPPORTUNITY_RULES[notice.id].closeAfterMisses?'连续停业满三个月，项目已关闭。':'你连续三个月没能履约，合作于本月月初取消。'):
    '月初条件不足，已通知合作方。本月不扣资源，也没有收入。'+
    (notice.misses===3?'订单会在下月月初取消。':'连续三个月未履约会取消订单，中途正常履约一次就清零。'),
   rows:[['项目',cards.main.title,'cash'],['连续未履约',notice.misses+' 个月','hours'],['本月收入',priceText(0),'cash']],
   art:art+(notice.cancelled?'-cancelled.webp':'-pause.webp')
  };
  showNotice(card,notice,index);
 }
 function showNotice(card,notice,index){
  const advance=()=>next(index+1);
  smallOpportunityDisplay('机会结算',card,[['继续',advance,true]]);
  if($('eventTitle').textContent!==card.title)return;
  window.modalReturn=advance;
  window.modalReturnDirect=true;
  if(Number.isInteger(notice.month)){
   $('eventMonth').textContent='第 '+(Math.floor(notice.month/12)+1)+' 年 · 第 '+(notice.month%12+1)+' 月';
  }
 }
 next(0);
}
function smallOpportunityForecast(s,{passiveOnly=false}={}){
 return (s.smallOpportunityContracts||[]).flatMap(contract=>{
  const rules=contractRules(contract);
  if(rules?.periods){
   const terms=equipmentTerms(contract,s.month);
   return terms.active?[{id:contract.id,amount:passiveOnly?terms.passive:terms.monthly,
    title:SMALL_OPPORTUNITY_CARDS[contract.id].main.title}]:[];
  }
  const earned=rules?.pausable&&contract.fulfilled===s.month;
  return rules&&(!contract.cancelled||earned)&&contract.start<=s.month&&(!rules.workHours||(!passiveOnly&&contract.fulfilled===s.month))?
   [{id:contract.id,amount:workPayment(contract,rules),title:SMALL_OPPORTUNITY_CARDS[contract.id].main.title}]:[];
 });
}

function reviewedOpportunityCard(id,stage,card){
 const layout=REVIEWED_OPPORTUNITIES[id];
 if(!layout?.stages.split(' ').includes(stage))return card;
 const parcelOffer=id==='parcel-pickup'&&(stage==='main'||stage==='success');
 const swapOffer=id==='swap-market'&&(stage==='main'||stage==='success');
 const swapSettlement=id==='swap-market'&&stage==='settlement';
 const swapPause=id==='swap-market'&&stage==='pause';
 const inlineReceipt=swapPause||swapSettlement||(stage==='success'&&(id==='dog-walk'||parcelOffer||swapOffer));
 const resultButton=stage==='success'||(stage==='failure'&&!layout.resultArt)?layout.resultButton:null;
 return {...card,reviewed:{
  art:'reviewed/'+(swapPause?'swap-market-pause-painted.webp':swapSettlement?'swap-market-settlement-painted.webp':(stage==='main'?layout.mainArt:stage==='success'?layout.resultArt:null)??id+'-'+stage+'.webp'),
  receiptClose:stage==='success'&&layout.resultArt&&!inlineReceipt?(layout.receiptClose??[86.5,2.6,10,7.4]):null,
  inlineOffer:inlineReceipt||(stage==='main'&&(id==='dryer-partnership'||layout.inlineOffer)),
  freezerOffer:stage==='main'&&layout.freezerOffer,
  breakfastOffer:stage==='main'&&layout.breakfastOffer,
  dogWalkOffer:id==='dog-walk'&&(inlineReceipt||(stage==='main'&&layout.dogWalkOffer)),
  parcelOffer,
  swapOffer,
  swapSettlement,
  swapPause,
  inlineReceipt,
  floating:inlineReceipt||stage==='pause'||stage==='closed'||id==='weekend-coffee'||(stage==='main'&&(!!layout.mainArt||!!layout.floating))||!!resultButton,
  chanceCell:stage==='main'?(id==='weekend-coffee'?[58.7,63.05,34.1,3.9]:layout.chanceCell):null,
  coffeeChance:id==='weekend-coffee',
  buttons:stage==='main'?(layout.pair??[layout.single]):[resultButton??[8,87,84,11]]
 }};
}
function reviewedFrame(art,description){
 const frame=document.createElement('div');
 frame.className='reviewed-opportunity';
 const picture=document.createElement('img');
 picture.src=SMALL_ART+art;
 picture.alt=description;
 picture.addEventListener('error',()=>frame.classList.add('reviewed-image-unavailable'),{once:true});
 frame.append(picture);
 return frame;
}
function positionReviewedControl(element,[left,top,width,height]){
 Object.assign(element.style,{left:left+'%',top:top+'%',width:width+'%',height:height+'%'});
}
function placeReviewedAction(frame,button,position){
 if(!button||!position)return;
 button.classList.add('reviewed-opportunity-action');
 positionReviewedControl(button,position);
 frame.append(button);
}
function reviewedValue(frame,text,position){
 const value=document.createElement('span');
 value.className='reviewed-opportunity-value';
 value.textContent=text;
 positionReviewedControl(value,position);
 frame.append(value);
 return value;
}
function showReviewedOpportunity(card,message){
 const data=$('eventData');
 const buttons=[...$('actions').querySelectorAll('button')];
 const description=[card.title,...(card.reviewed.receiptClose?[card.body,...card.rows.map(([label,value])=>label+' '+value),card.operatingNote]:[]),...(card.values??[]).map(([value])=>value)].filter(Boolean).join('。');
 const frame=reviewedFrame(card.reviewed.art,description);
 if(card.reviewed.floating)frame.classList.add('reviewed-floating-card');
 if(card.reviewed.coffeeChance)frame.classList.add('reviewed-coffee-card');
 const positions=card.reviewed.buttons;
 if(card.reviewed.receiptClose||card.reviewed.inlineOffer){
  frame.classList.add('town-market-floating','dryer-reviewed-card');
  if(card.reviewed.dogWalkOffer)frame.classList.add('dog-walk-opportunity-offer');
  if(card.reviewed.breakfastOffer)frame.classList.add('breakfast-opportunity-offer');
  if(card.reviewed.swapPause)frame.classList.add('swap-pause-card');
  if(card.reviewed.swapSettlement)frame.classList.add('swap-settlement-card');
  if(card.reviewed.swapOffer)frame.classList.add('swap-opportunity-offer');
  if(card.reviewed.parcelOffer)frame.classList.add('parcel-opportunity-offer');
  if(card.reviewed.freezerOffer)frame.classList.add('freezer-opportunity-offer');
  if(card.reviewed.inlineOffer&&(card.operatingNote||card.reviewed.inlineReceipt||card.reviewed.dogWalkOffer||card.reviewed.parcelOffer))frame.classList.add('apartment-coffee-offer');
  const close=Object.assign(document.createElement('button'),{type:'button',textContent:'关闭'});
  close.onclick=()=>$('eventClose').click();
  if(card.reviewed.receiptClose){
   placeReviewedAction(frame,close,card.reviewed.receiptClose);
  }else{
   close.className='dryer-close';
   close.textContent='×';
   close.setAttribute('aria-label','关闭');
   frame.append(close);
   const copy=document.createElement('p');
   copy.className='dryer-offer-copy';
   copy.textContent=card.body;
   frame.append(copy);
   const table=document.createElement('table');
   table.className='dryer-offer-table';
   const body=table.createTBody();
   for(const [label,value] of card.rows){
    const row=body.insertRow();
    const heading=document.createElement('th');
    heading.scope='row';
    heading.textContent=label;
    row.append(heading);
    row.insertCell().textContent=value;
   }
   if(card.settlementLoss)table.rows[table.rows.length-1].cells[1].classList.add('settlement-loss');
   frame.append(table);
   if(card.operatingNote){
    const note=document.createElement('p');
    note.className='apartment-coffee-note';
    note.textContent=card.operatingNote;
    frame.append(note);
   }
   const choices=document.createElement('div');
   choices.className='dryer-option-row';
   if(card.entryNotice){
    const notice=document.createElement('p');
    notice.className='dryer-funding-gap';
    notice.setAttribute('role','status');
    notice.textContent=card.entryNotice;
    frame.append(notice);
   }
   if(card.reviewed.inlineReceipt){
    frame.classList.add('dog-walk-receipt');
    const badge=document.createElement('span');
    badge.className='dog-walk-receipt-badge';
    badge.textContent=card.settlementMonth??'开办回执';
    frame.append(badge);
   }
   choices.append(...buttons);
   frame.append(choices);
  }
 }
 if(card.reviewed.coffeeChance&&positions.length===2){
  const row=document.createElement('div');
  row.className='coffee-option-row';
  row.append(buttons[0],buttons.at(-1));
  frame.append(row);
 }else if(!card.reviewed.inlineOffer){
  placeReviewedAction(frame,buttons[0],positions[0]);
  if(positions.length>1)placeReviewedAction(frame,buttons.at(-1),positions[1]);
 }
 data.replaceChildren(frame);
 if(card.coffeeTable){
  const table=document.createElement('table');
  table.className='reviewed-coffee-result-table';
  table.setAttribute('aria-label','周末咖啡摊结算');
  positionReviewedControl(table,card.coffeeTable.position);
  const body=table.createTBody();
  for(const [label,value] of card.coffeeTable.rows){
   const row=body.insertRow();
   const heading=document.createElement('th');
   heading.scope='row';
   heading.textContent=label;
   row.append(heading);
   row.insertCell().textContent=value;
  }
  frame.append(table);
 }
 for(const [value,position,kind] of card.values??[]){
  const field=reviewedValue(frame,value,position);
  if(kind==='resume-field')field.classList.add('reviewed-resume-field');
  if(kind==='coffee-note')field.classList.add('reviewed-'+kind);
  if(kind==='reason')field.classList.add('reviewed-opportunity-reason');
 }
 if(card.chance){
  const {actual,base,fixed}=card.chance;
  const format=chance=>new Intl.NumberFormat('zh-CN',{style:'percent',maximumFractionDigits:1}).format(chance);
  const chanceLine=document.createElement('p');
  chanceLine.className='reviewed-opportunity-chance';
  chanceLine.textContent=fixed?'本次成功率 '+format(actual)+'（固定）':
   '本次成功率 '+format(actual)+' · 基础 '+format(base);
  if(card.reviewed.coffeeChance&&card.reviewed.chanceCell){
   const label=reviewedValue(frame,'客流好概率',[10.55,card.reviewed.chanceCell[1],36,card.reviewed.chanceCell[3]]);
   label.classList.add('reviewed-coffee-chance','reviewed-coffee-chance-label');
   const field=reviewedValue(frame,format(actual),card.reviewed.chanceCell);
   field.setAttribute('aria-label','本次客流好概率 '+format(actual));
   field.classList.add('reviewed-coffee-chance');
  }else if(card.reviewed.chanceCell){
   const field=reviewedValue(frame,format(actual),card.reviewed.chanceCell);
   field.classList.add('reviewed-actual-chance');
   field.setAttribute('aria-label','本次成功率 '+format(actual));
  }else data.prepend(chanceLine);
 }
 for(const [label,value] of card.rows?.filter(([,value])=>String(value).endsWith(' XP'))??[]){
  const line=document.createElement('p');
  line.textContent=label+' '+value;
  data.append(line);
 }
 if(message){
  const notice=document.createElement('p');
  notice.setAttribute('role','status');
  notice.textContent=message;
  data.append(notice);
 }
 data.style.display='block';
}
