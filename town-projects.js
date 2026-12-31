const TOWN_PROJECTS={
 orchard:{name:'果园采收分成',cost:4800,description:'果园缺一笔采收周转金。你出资，果农负责采摘和销售，采收季结束后结算。',hours:2,duration:3,chance:.7,payout:6100,fallback:3600},
 advertising:{name:'集市广告位经营权',cost:3600,description:'集市开放一年的广告位经营权。商家已签约，集市方负责更换和维护。',duration:12,monthly:345,recovery:300},
 postoffice:{name:'旧邮局改造',cost:21000,description:'旧邮局搬走了。你可以买下旧址，改成适合出租的小工作室。',duration:2,sale:24000,monthly:260},
 chamber:{name:'商会建设债券',cost:6000,description:'镇商会要给集市修一条遮雨走廊，邀请镇民认购建设债券。',duration:12,monthly:50},
 charging:{name:'社区充电站联营',cost:10500,description:'运营商想在镇口加装充电桩。你出资，运营商负责收费和维护。',monthly:490,fallback:-90,chance:.7},
 truck:{name:'旧货车整修转售',cost:5200,description:'镇上的送货车退役了。可直接卖，或花 4 小时整修后卖。出租后每月收租，不能再出售。',sale:5500,repair:1200,repairHours:4,chance:.8,payout:7600,monthly:180},
 vending:{name:'社区自助售货机',cost:7800,description:'体育馆开放售货机点位。你可以买下设备，自行补货或委托运营。',monthly:220,selfMonthly:340,hours:3,energy:4},
 auction:{name:'图书馆旧家具竞拍',cost:3200,description:'图书馆换了新书架。二手商愿整批收购，扣完运费后到账 $4,900。只有中标才扣款。',payout:4900,bids:[[3200,.4],[3800,.7],[4400,.95]]}
};
const TOWN_PROJECT_CARDS=Object.entries(TOWN_PROJECTS).map(([id,project])=>({id,cost:project.cost}));
function townProjects(s=state){return s.townProjects??=[];}
function townProjectCredit(s,id,amount,month=s.month,title){
 if(!amount)return;
 s.cash=roundCash(s.cash+amount);
 (s.financeLedger??=[]).push({kind:amount<0?'opportunity':'opportunityIncome',month,amount:Math.abs(amount),offer:id,...(title?{title}:{})});
}
function townProjectTime(hours,energy=0){
 const used=state.opportunityTime;
 state.opportunityTime={month:state.month,hours:(used?.month===state.month?used.hours:0)+hours};
 state.energy-=energy;
}
function chargingExpected(item){
 const p=TOWN_PROJECTS.charging;
 return roundCash((item.monthly??310)*p.chance+p.fallback*(1-p.chance));
}
function townProjectPassiveIncome(s=state){
 return (s.townProjects||[]).reduce((total,item)=>{
  const project=TOWN_PROJECTS[item.id];
  if(!project||item.status!=='active'||item.lastPaidMonth>=s.month||(item.due&&item.due<=s.month))return total;
  if(item.id==='charging')return total+chargingExpected(item);
  return total+townProjectContractMonthly(item,project)-(item.recovery||0);
 },0);
}
function townProjectContractMonthly(item,project){
 return item.monthly??(item.id==='chamber'?40:item.id==='advertising'?370:project.monthly||0);
}
function townProjectMonth(item,s,month,forecast=false){
 const project=TOWN_PROJECTS[item.id],closedMonth=month-1;
 if(!project||item.lastPaidMonth>=closedMonth||item.status==='closed')return null;
 let status=item.status,amount=0;
 if(status==='waiting'&&month>=item.due){
  if(item.id==='postoffice')status='ready';
  if(item.id==='orchard'){amount=item.payout;status='closed';}
 }else if(status==='active'){
  amount=townProjectContractMonthly(item,project);
  if(item.id==='charging'){
   const roll=(Math.imul((s.offerSeed||1)+closedMonth*7919+item.moveId,2654435761)>>>0)%100;
   amount=forecast?chargingExpected(item):
    roll<project.chance*100?(item.monthly??310):project.fallback;
  }
  if(item.id==='vending'&&item.restockMonth===closedMonth)amount=project.selfMonthly;
  if(item.due&&month>=item.due){
   if(item.id==='chamber')amount+=project.cost;
   status='closed';
  }
 }
 return {status,amount,title:project.name+(item.id==='chamber'&&status==='closed'?' · 本金及末期利息':'')};
}
function townMonthForecast(s=state){
 const market=townMarketMonthlyIncome(s,{forecast:true});
 const projects=townProjects(s).reduce((total,item)=>total+(townProjectMonth(item,s,s.month+1,true)?.amount||0),0);
 return roundCash(market+projects);
}
function settleTownProjects(s,settlement){
 for(const item of townProjects(s)){
  const flow=townProjectMonth(item,s,settlement.month);
  if(!flow)continue;
  const recovery=item.recovery||0;
  const principal=item.id==='chamber'&&flow.status==='closed'?TOWN_PROJECTS.chamber.cost:0;
  if(item.status==='active'){
   const personalRestocking=item.id==='vending'&&item.restockMonth===s.month;
   const passiveAmount=personalRestocking?townProjectContractMonthly(item,TOWN_PROJECTS[item.id]):flow.amount-principal-recovery;
   settlement.dreamMapIncome=(settlement.dreamMapIncome||0)+passiveAmount;
  }
  if(item.id==='charging'&&item.status==='active'){
   item.recentReceipts=[...(item.recentReceipts||[]),flow.amount].slice(-12);
  }
  item.status=flow.status;
  item.lastPaidMonth=settlement.month-1;
  const name=TOWN_PROJECTS[item.id].name;
  townProjectCredit(s,item.id,flow.amount-recovery-principal,item.lastPaidMonth,
   recovery?name+' · 被动收益':principal?name+' · 末期利息':flow.title);
  if(recovery||principal)townProjectCredit(s,item.id,recovery||principal,item.lastPaidMonth,
   name+(principal?' · 到期返本':' · 收回投入'));
  if(item.id==='chamber'&&flow.status==='closed'){
   (settlement.smallOpportunityNotices??=[]).push({
    id:item.id,stage:'chamber-maturity',month:item.lastPaidMonth,payout:flow.amount
   });
  }
  if(item.id==='orchard'&&flow.status==='closed'){
   (settlement.smallOpportunityNotices??=[]).push({
    id:item.id,stage:'orchard-settlement',month:item.lastPaidMonth,payout:flow.amount
   });
  }
  settlement.netCF=roundCash(settlement.netCF+flow.amount);
 }
}
function chamberMaturityCard(notice){
 const principal=TOWN_PROJECTS.chamber.cost;
 const date='第'+(Math.floor(notice.month/12)+1)+'年 · 第'+(notice.month%12+1)+'月';
 return {title:'商会建设债券到期',values:[
  [date,[27,13.8,46,3.6]],
  [priceText(principal),[52,62.9,36.1,4.2]],
  [priceText(roundCash(notice.payout-principal)),[52,69.4,36.1,4.2]],
  ['+'+priceText(notice.payout),[52,75.8,36.1,4.2]]
 ],reviewed:{art:'reviewed/chamber-maturity.webp',floating:true,buttons:[[30,84.6,39,7.5]]}};
}
function orchardSettlementCard(notice){
 const cost=TOWN_PROJECTS.orchard.cost;
 const profit=roundCash(notice.payout-cost);
 const good=profit>=0;
 const title=good?'丰收结算':'歉收结算';
 const date='第'+(Math.floor(notice.month/12)+1)+'年 · 第'+(notice.month%12+1)+'月';
 const values=[
  [date,[32,14.4,36,3.8]],
  [priceText(cost),[64,65.4,28.4,4.5]],
  [priceText(notice.payout),[64,71.6,28.4,4.5]],
  [priceText(Math.abs(profit)),[64,77.85,28.4,4.5]]
 ];
 return {title,values,reviewed:{
  art:'reviewed/orchard-settlement-'+(good?'good':'poor')+'.webp',
  floating:true,buttons:[[21.5,86,56,10]]
 }};
}
const TOWN_BIG_CARD_LAYOUTS={
 'school-flat':{date:[32.5,7.8,35,4.2],buttons:[[9.7,84,39.6,10.8],[50.7,84,39,10.8]]},
 'station-shop':{date:[32.5,7.5,35,4.2],buttons:[[9.5,83.6,39.5,10.8],[50.5,83.6,39.5,10.8]]},
 'river-home':{date:[32.5,7.5,35,4.2],buttons:[[9.5,84,39.5,10.6],[50.5,84,39.5,10.6]]},
 auction:{date:[32.9,7.8,34.3,4.4],buttons:[[3.3,57.2,93.5,8],[3.3,66.1,93.5,8],[3.3,75,93.5,8],[15.8,86.4,68,9.4]]},
 truck:{date:[34.3,14.5,31.4,7.55],buttons:[[9,69.6,40.8,20.6],[51,69.6,40.8,20.6]]}
};
function applyTownBigCard(id,title,details,description){
 const layout=TOWN_BIG_CARD_LAYOUTS[id];
 const data=$('eventData'),actions=$('actions');
 const frame=reviewedFrame('big-'+id+'.webp',title);
 frame.classList.add('town-big-reviewed');
 const picture=frame.querySelector('img');
 let dateFrame=frame, actionFrame=frame;
 if(id==='truck'){
  frame.classList.add('reviewed-floating-card','truck-offer-floating');
  dateFrame=document.createElement('div');
  dateFrame.className='truck-offer-top';
  actionFrame=document.createElement('div');
  actionFrame.className='truck-offer-bottom';
  const lowerPicture=picture.cloneNode();
  lowerPicture.alt='';
  dateFrame.append(picture);
  actionFrame.append(lowerPicture);
  const note=document.createElement('p');
  note.className='truck-offer-note';
  note.textContent=description;
  frame.append(dateFrame,note,actionFrame);
 }
 const date=$('eventMonth')?.textContent.trim();
 if(state.month!==0&&date){
  const stamp=reviewedValue(dateFrame,date,layout.date);
  stamp.classList.add('town-big-date');
  stamp.setAttribute('aria-hidden','true');
 }
 const buttons=[...actions.querySelectorAll('button')];
 const inCard=id==='truck'?[buttons[0],buttons.at(-1)]:buttons;
 inCard.forEach((button,index)=>{
  placeReviewedAction(actionFrame,button,layout.buttons[index]);
  if(id==='auction'&&index<3){
   const result=details.querySelectorAll('dd')[index].textContent;
   button.setAttribute('aria-label',button.textContent+' · '+result);
   if(button.textContent.startsWith('申请贷款')){
    button.classList.add('town-big-loan-bid');
    const terms=document.createElement('small');
    terms.textContent=result;
    button.append(terms);
   }
  }
 });
 details.classList.add('town-big-details');
 frame.append(details);
 data.replaceChildren(frame);
 if(id==='truck')$('eventDesc').textContent='';
 if(description&&id!=='truck'){
  const note=document.createElement('p');
  note.className='town-big-note';
  note.textContent=description;
  data.append(note);
 }
}
function showReviewedPostOfficeOffer(title,description,rows){
 const data=$('eventData'),original=data.firstElementChild;
 const buttons=[...$('actions').querySelectorAll('button')];
 const needsLoan=buttons.length===3;
 const frame=reviewedFrame('reviewed/postoffice-offer'+(needsLoan?'-loan':'')+'.webp',
  [title,description,...rows.map(([label,value])=>label+' '+value)].join('。'));
 frame.classList.add('reviewed-floating-card','town-market-floating','school-flat-quote','postoffice-offer');
 if(!needsLoan)frame.classList.add('postoffice-funded');
 const date=$('eventMonth').textContent.replace(/\s+/g,'').replace('·',' · ');
 reviewedValue(frame,date,[33,14,34,3.9]).classList.add('school-flat-quote-date');
 const close=Object.assign(document.createElement('button'),{type:'button',textContent:'关闭'});
 close.onclick=()=>$('eventClose').click();
 placeReviewedAction(frame,close,[87,3.8,6.4,5.5]);
 const positions=needsLoan?[[7,80.5,30,11],[38,80.5,29.5,11],[68.5,80.5,24.5,11]]:
  [[7.2,80.5,41,11],[51.7,80.5,41,11]];
 frame.querySelector('img').addEventListener('load',()=>{
  if(data.firstElementChild!==original||!$('actions').contains(buttons[0]))return;
  buttons.forEach((button,index)=>placeReviewedAction(frame,button,positions[index]));
  if($('eventDesc').firstChild?.nodeValue===description)$('eventDesc').firstChild.remove();
  data.replaceChildren(frame);
 },{once:true});
}
// Keep prices, time and income in live text on both the offer and receipt.
function showContractRows(id,title,art,rows,note,actions,receipt=false){
 const category=SMALL_OPPORTUNITY_RULES[id]?.cost<=TOWN_SMALL_DEAL_LIMIT?'小机会':'大机会';
 showEvent(category,title,'',[],actions);
 const data=$('eventData');
 const floatingOffer=id!=='market-tents'&&!receipt;
 const summary='<p>'+batchEscape(note)+'</p>';
 const heading=floatingOffer?'<header class="contract-heading"><small>'+category+' · '+batchEscape($('eventMonth').textContent)+'</small><h2>'+batchEscape(title)+'</h2></header>':'';
 data.innerHTML='<section class="map-contract '+id+(floatingOffer?' contract-floating-offer':'')+'">'+heading+
  '<div class="contract-scene" aria-hidden="true" style="background-image:url(assets/small-opportunities/reviewed/'+art+'.webp)"></div>'+
  (floatingOffer?summary:'')+'<dl>'+
  rows.map(([label,value])=>'<div><dt>'+label+'</dt><dd>'+batchEscape(value)+'</dd></div>').join('')+
  '</dl>'+(floatingOffer?'':summary)+'</section>';
 if(floatingOffer){
  const controls=document.createElement('div');
  controls.className='contract-controls';
  controls.append(...$('actions').children);
  data.firstElementChild.append(controls);
 }
 data.style.display='block';
}
function showMapContract(id,actions,receipt=false,notice='',chance){
 const small=SMALL_OPPORTUNITY_RULES[id];
 const p=small||TOWN_PROJECTS[id];
 const title=small?SMALL_OPPORTUNITY_CARDS[id].main.title:p.name;
 const art={'breakfast-pickup':'breakfast-pickup-paired','bakery-bulk':'bakery-bulk-main',
  photo:'photo-paired',editing:'editing-paired','swap-market':'swap-market-main',craft:'craft-paired',resale:'resale-paired','dog-walk':'dog-walk-delegated-cash','parcel-pickup':'parcel-pickup-paired',
  'ice-cream-freezer':'ice-cream-freezer-paired','market-tents':'market-tents-offer-reviewed','dryer-partnership':'dryer-partnership-offer',
  'apartment-coffee':'apartment-coffee-cash-offer',chamber:'chamber-ready-approved',
  advertising:'advertising-offer',charging:'charging-ready'}[id];
 const rows=[[receipt?'已支付':'投入',priceText(p.cost)+(p.hours?' · '+p.hours+' 小时':'')]];
 let note;
 if(p.pausable){
  rows[0][1]=priceText(p.cost);
  rows.push(['次月起每月',workCostText(p)],['营业月净额',workIncomeText(p,p.monthly)],
   ['计入被动收入',priceText(0)]);
  if(p.hours)rows.push(['开办消耗',p.hours+' 小时 · '+p.energy+' 能量']);
  if(!receipt&&p.buyback)rows.push(['签约率',(chance*100).toFixed(1)+'%'],['失败退回',priceText(p.buyback)+' · 净损失 '+priceText(p.cost-p.buyback)]);
  const conditions=p.salesFee?'每场成交额 $1,000～3,000，净额 −$10～$170。':
   p.stressLimit?'月初压力达到 '+p.stressLimit+' 时停工。':'';
  const limit=p.activeLimit?'同时最多 '+p.activeLimit+' 份，暂停占名额。':p.once?'每局一次。':'';
  note=conditions+limit+'连续 3 个月未履约自动暂停。地图资产可暂停、恢复或结束，结束不返本。';
 }else if(id==='charging'){
  rows.push(['高用量月（70%）','+'+priceText(p.monthly)],['低用量月（30%）','−'+priceText(-p.fallback)],
   ['预计每月被动',priceText(chargingExpected(p))],['每月投入','0 小时']);
  note='本月起按用量结算，低用量时需要支付运营费。长期联营，无回购。';

 }else{
  const periods=p.periods||p.duration,bond=id==='chamber';
  rows.push(['收款期限',(small&&!p.immediate?'次月':'本月')+'起，共 '+periods+' 期'],
   ['每月到账',priceText(p.monthly)],['计入被动收入',priceText(p.monthly-(p.recovery||0))+' / 月'],
   bond?['到期返本',priceText(p.cost)]:['每月收回投入',priceText(p.recovery)],
   ['全期净收益',priceText(p.monthly*periods-(bond?0:p.cost))]);
  if(id==='craft'){
   const count=signedContracts(id).length;
   rows[0][1]=priceText(p.cost);
   rows.push(['试机消耗',p.hours+' 小时 · '+p.energy+' 点能量']);
   note=(receipt?'第 '+count+' 台已签约。':'签约率 '+(chance*100).toFixed(1)+'%。未签约回购 '+priceText(p.buyback)+'，损失 '+priceText(p.cost-p.buyback)+'。已签 '+count+'/'+p.limit+' 台。')+
    '店主维护，无需月工时。未收回成本八折转让，不恢复名额。到期不另返本。';
  }else if(id==='resale')note='社区负责运营，无需工时。可按未收回成本八折转让，到期不另返本，每局一次。';
  else if(id==='dog-walk')note='宠物店店员代为遛狗，已扣工资。无需工时，不能提前退出，到期不另返本，仅限一次。';
  else if(id==='parcel-pickup'||id==='ice-cream-freezer'){
   note=(id==='parcel-pickup'?'店员代收快递。':'店主负责补货。')+'每月无需工时，可按未收回成本的八折转让，到期不另返本，仅限一次。';
  }else note=small?(id==='market-tents'?'社区负责搭拆和保管。':'店主负责经营维护，不占用时间。')+'可按未收回成本的八折转让，仅限一次投资。':
   bond?'固定年利率 10%，持有期间不能提前赎回。':'商家负责维护。合同不能提前退出，到期不另返本。';
 }
 if(!receipt&&state.cash<p.cost)rows.push(['还差',priceText(roundCash(p.cost-state.cash))]);
 showContractRows(id,title+(receipt&&id!=='craft'?' · 已签约':''),art,rows,note+notice,actions,receipt);
}
function showTruckTerms(item,actions){
 const p=TOWN_PROJECTS.truck,hours=item.repairHours||0;
 const rows=[['已支付',priceText(p.cost)],['直接卖到账',priceText(p.sale)],
  ['整修另付',priceText(p.repair)+' · '+hours+' 小时'],['验收通过（80%）',priceText(p.payout)],
  ['未通过仍可卖',priceText(p.sale)],['出租每月被动',priceText(p.monthly)]];
 const needed=p.repair;
 if(state.cash<needed)rows.push(['整修还差',priceText(roundCash(needed-state.cash))]);
 if(hours>currentCareerTime().free)rows.push(['整修时间还差',(hours-currentCareerTime().free)+' 小时']);
 showContractRows('truck','旧货车怎么处置','truck-decision-approved',rows,
  '整修无论成败都扣费。出租从本月收租，出租后不能再出售。',actions);
}
function showTownProject(id,title,description,rows,actions,firstOffer=false){
 showEvent('大机会',title,description,[],actions);
 const art=id==='orchard'?'assets/confirmed-20261128/orchard.webp':firstOffer?
  'assets/confirmed-20261128/town-project-'+id+'.webp':confirmedFinanceArt.url('town-project-'+id+'-decision');
 $('eventData').innerHTML='<div class="town-opportunity town-market-card"><img class="town-opportunity-art" src="'+art+'" alt=""><dl>'+
  rows.map(([label,value])=>'<div><dt>'+batchEscape(label)+'</dt><dd>'+batchEscape(value)+'</dd></div>').join('')+'</dl></div>';
 $('eventData').style.display='block';
 if(firstOffer&&id==='auction')return showReviewedAuctionOffer(title,description,rows,actions);
 if(firstOffer&&id==='truck'&&actions.length===3){
  const gap=priceText(roundCash(TOWN_PROJECTS.truck.cost-state.cash)).replace(/\.00$/,'');
  const details=[title,description,...rows.map(row=>row.join(' ')),'还差 '+gap].join('。');
  return showReviewedTownProjectPage('truck-loan',details,[25,6.85,50,3],
   [[5.5,77.6,31.5,8],[37.5,77.6,28.5,8],[66.5,77.6,28,8]],button=>{
    if(button.textContent==='申请贷款')button.textContent='贷款';
   },[['还差 '+gap,[28,70.45,44,4.9]]]);
 }
 if(firstOffer&&TOWN_BIG_CARD_LAYOUTS[id])applyTownBigCard(id,title,$('eventData').querySelector('dl'),description);
 if(firstOffer&&id==='vending'){
  const short=actions.length===3;
  showReviewedTownProjectPage('vending-'+(short?'short':'ready'),[title,description,...rows.map(row=>row.join(' '))].join('。'),11.25,
   short?[[10,83.25,24,6.9],[35.7,83.25,29.1,6.9],[66.8,83.25,23.5,6.9]]:
    [[14.6,83.25,34,6.9],[52.4,83.25,33.5,6.9]]);
  return;
 }
 if(firstOffer&&id==='postoffice')return showReviewedPostOfficeOffer(title,description,rows);
 if(firstOffer&&id==='orchard'&&actions.length===3){
  const gap=priceText(roundCash(TOWN_PROJECTS[id].cost-state.cash)).replace(/\.00$/,'');
  const details=[title,description,...rows.map(row=>row.join(' ')),'还差 '+gap].join('。');
  return showReviewedTownProjectPage(id+'-loan',details,[33,10.55,34,3.5],
   [[4,87,34,9],[39,87,27,9],[67,87,29,9]],(button,index)=>{
    if(index===1)button.textContent='贷款';
    if(index===0){
     const close=Object.assign(document.createElement('button'),{type:'button',textContent:'关闭'});
     close.onclick=()=>$('eventClose').click();
     placeReviewedAction(button.parentElement,close,[89,2.4,7,5]);
    }
   },[['还差 '+gap,[25,80.4,50,5]]]);
 }
 if(id==='orchard'&&firstOffer&&actions.length===2){
  const data=$('eventData');
  const original=data.firstElementChild;
  const buttons=[...$('actions').querySelectorAll('button')];
  const frame=reviewedFrame('reviewed/'+id+'-offer.webp',title+'。'+description);
  frame.classList.add('reviewed-floating-card','town-market-floating','school-flat-quote');
  const date=$('eventMonth').textContent.replace(/\s+/g,'').replace('·',' · ');
  reviewedValue(frame,date,[35,13.4,30,3.5]).classList.add('school-flat-quote-date');
  const rowTops=[49.5,55.1,60.4,65.8,71.2,77];
  for(const [index,[label,value]] of rows.entries()){
   const field=reviewedValue(frame,value,[64,rowTops[index],25.3,4.4]);
   field.setAttribute('aria-label',label+' '+value);
  }
  const close=Object.assign(document.createElement('button'),{type:'button',textContent:'关闭'});
  close.onclick=()=>$('eventClose').click();
  placeReviewedAction(frame,close,[89.7,4.2,5.2,4.5]);
  frame.querySelector('img').addEventListener('load',()=>{
   if(data.firstElementChild!==original||!$('actions').contains(buttons[0]))return;
   placeReviewedAction(frame,buttons[0],[6.1,85.5,43.3,10]);
   placeReviewedAction(frame,buttons[1],[51,85.5,43,10]);
   if($('eventDesc').firstChild?.nodeValue===description)$('eventDesc').firstChild.remove();
   data.replaceChildren(frame);
  },{once:true});
 }
}
function openTownProjectOffer(move,id){
 const p=TOWN_PROJECTS[id],offer=move.offers,owner=state,chosenSlot=slot;
 const active=()=>state===owner&&slot===chosenSlot&&townOpportunityMove()===move&&move.offers===offer&&!offer.resolved;
 const ready=(cost)=>active()&&state.cash>=cost;
 const timeShort=()=>id==='orchard'&&currentCareerTime().free<p.hours;
 function choose(cost,chance){
  const accepted=cost!==null;
  if(!active()||(accepted&&!ready(cost)))return;
  const endMonth=accepted&&timeShort();
  let note='已放弃';
  const result=CareerLearningRules.atomic(state,()=>{
   const win=id!=='auction'||townMarketRoll(move)%100<chance*100;
   if(accepted&&win){
    if(!spendConfirmed('opportunity',cost,{offer:id}))return false;
    if(id==='auction')townProjectCredit(state,id,p.payout);
    else{
     const status=['orchard','postoffice'].includes(id)?'waiting':['truck','vending'].includes(id)?'ready':'active';
     const item={id,moveId:move.id,status,started:state.month};
     if(p.duration)item.due=state.month+p.duration;
     if(id==='chamber'||id==='advertising'||id==='charging')item.monthly=p.monthly;
     if(id==='truck')item.repairHours=p.repairHours;
     if(p.recovery)item.recovery=p.recovery;
     if(id==='orchard'){
      townProjectTime(p.hours);
      item.payout=townMarketRoll(move)%100<p.chance*100?p.payout:p.fallback;
     }
     townProjects().push(item);
    }
   }
   note=!accepted?'已放弃':!win?'未中标':id==='auction'?'竞拍成交':'投资已记录';
   offer.resolved=note;
   move.resolved=true;
   move.completedMonth=state.month;
   townState().history.push({id:move.id,die:move.die,to:move.to,month:state.month,type:townMoveType(move),offerId:id,outcome:note});
   if(endMonth){
    const prior=state.forcedTimeReturn?.month===state.month?state.forcedTimeReturn:null;
    const reasons=[...new Set([...(prior?.reasons||[]),'本月自由时间已用完'])];
    state.forcedTimeReturn={month:state.month,id:prior?.id||'opportunity-'+id,debt:prior?.debt||0,reasons};
    move.landingRecorded=true;
   }
   return {};
  },save);
  if(!result.ok){openTownOpportunity(result.reason);$('eventDesc').textContent=result.reason;return;}
  if(!accepted)return finish();
  const project=townProjects().find(item=>item.moveId===move.id&&item.id===id);
  if(project?.status==='ready')return openTownProjectDecision(project);
  const text=id==='auction'?(note==='未中标'?'没有扣款。':'转卖净赚 '+priceText(p.payout-cost)+'。'):
   project?.status==='waiting'?'可在小镇「地图资产」查看进度。':'月末结算，可在小镇「地图资产」查看。';
  if(project&&['chamber','advertising','charging'].includes(id))return showMapContract(id,[['继续',finish,true]],true);
  showEvent('大机会',note,text,[],[['继续',finish,true]]);
  if(id==='auction'&&$('eventTitle').textContent===note){
   const won=note==='竞拍成交';
   const values=won?[
    [priceText(cost),[46,64.4,44,5.4]],
    [priceText(p.payout),[46,70.3,44,5.4]],
    [priceText(p.payout-cost),[46,76.4,44,5.4]]
   ]:[[priceText(cost),[46.8,67,37,6.1]]];
   showReviewedTownProjectPage('auction-'+(won?'win':'lose'),p.name+'。'+note+'。本次出价 '+priceText(cost)+'。'+text,
    6.15,[[32.8,85,34.1,9.6]],null,values);
  }

  const postoffice=id==='postoffice'&&project?.status==='waiting'&&cost===21000&&project.due-project.started===2;
  if(id==='orchard'||postoffice){
   const data=$('eventData');
   const button=$('actions').querySelector('button');
   const summary=postoffice?'本次投入 '+priceText(cost)+'，预计完工 2 个月后。':
    '';
   const frame=reviewedFrame('reviewed/'+id+'-invested.webp',note+'。'+p.name+'。'+summary+text);
   frame.classList.add('reviewed-floating-card','town-market-floating','school-flat-quote');
   const date=$('eventMonth').textContent.replace(/\s+/g,'').replace('·',' · ');
   reviewedValue(frame,date,postoffice?[31.5,15.3,37,4.1]:[32,16.4,36,3.55]).classList.add('school-flat-quote-date');
   const receiptRows=id!=='orchard'?[]:[
    ['本次投入',priceText(cost)],
    ['自由时间','−'+p.hours+' 小时'],
    ['结算时间',(project.due-project.started)+' 个月后']
   ];
   for(const [index,[label,value]] of receiptRows.entries()){
    const field=reviewedValue(frame,value,[63,60.8+index*5.95,26.4,4.4]);
    field.setAttribute('aria-label',label+' '+value);
   }
   const close=Object.assign(document.createElement('button'),{type:'button',textContent:'关闭'});
   close.onclick=()=>$('eventClose').click();
   placeReviewedAction(frame,close,postoffice?[88,4,7,5]:[87.8,4,5.2,4.5]);
   frame.querySelector('img').addEventListener('load',()=>{
    if(!$('actions').contains(button))return;
    placeReviewedAction(frame,button,postoffice?[23.5,83.5,52,11.5]:[24,86,52,9.7]);
    $('eventDesc').textContent='';
    data.replaceChildren(frame);
    data.style.display='block';
   },{once:true});
  }
 }
 function fund(cost){
  if(!active())return;
  const shortfall=roundCash(cost-state.cash);
  if(shortfall>0)openBankLoan(shortfall,{returnDirect:true,after:()=>{if(active())openTownOpportunity();}});
 }
 const rows=[['本次投入',priceText(p.cost)]];
 const money=(label,value)=>rows.push([label,priceText(value)]);
 const actions=[];
 switch(id){
  case 'orchard':
   rows.push(['自由时间','−2 小时'],['基础丰收率','70%'],['结算时间','3 个月后']);
   money('丰收到账',p.payout);money('歉收到账',p.fallback);break;
  case 'postoffice':
   rows.push(['预计完工','2 个月后']);money('转卖到账',p.sale);money('出租月净租金',p.monthly);break;
  case 'truck':
   money('直接卖到账',p.sale);money('整修追加费',p.repair);rows.push(['整修验收通过率','80%']);
   money('通过后到账',p.payout);money('未通过到账',p.sale);money('出租月净租金',p.monthly);break;
  case 'vending':
   money('委托运营月净收入',p.monthly);money('自行补货月净收入',p.selfMonthly);
   rows.push(['自行补货每月消耗','3 小时 · 4 点能量']);break;
  case 'auction':
   rows.length=0;
   for(const [bid,probability] of p.bids){
    rows.push([priceText(bid),Math.round(probability*100)+'% 中标 · 净赚 '+priceText(p.payout-bid)]);
    actions.push(ready(bid)
     ?['出价 '+priceText(bid),()=>choose(bid,probability),false]
     :['申请贷款 · 出价 '+priceText(bid),()=>fund(bid),false]);
   }
   break;
 }
 if(id!=='auction'){
  actions.push([({truck:'买下检车',chamber:'认购',vending:'买'})[id]||'确认参与',()=>choose(p.cost,1),true,!ready(p.cost)]);
  if(state.cash<p.cost)actions.push(['申请贷款',()=>fund(p.cost),false]);
 }
 actions.push([({chamber:'不认购',vending:'不买'})[id]||'放弃',()=>choose(null),false]);
 if(['advertising','chamber','charging'].includes(id))return showMapContract(id,actions);
 showTownProject(id,p.name,p.description,rows,actions,true);
 if(timeShort()){
  const notice=document.createElement('p');
  notice.setAttribute('role','status');
  notice.textContent='自由时间不足，仍可参与。完成后，本月探索结束并进入结算。';
  $('eventDesc').append(notice);
 }
}
const TRUCK_REVIEWED_PAGES={
 decision:{date:5.35,buttons:[[14,86.45,23,8.6],[37.8,86.45,24.2,8.6],[62.7,86.45,23.5,8.6]]},
 sell:{date:6.65,buttons:[[29,83.4,41,11.5]]},
 'repair-pass':{date:5.35,buttons:[[28.5,83.2,43,11.1]]},
 'repair-fail':{date:5.65,buttons:[[29.5,85.1,40.3,10.5]]},
 rent:{date:6.95,buttons:[[29.4,84.8,41,10.1]]}
};
function showReviewedTruckPage(page,description){
 const layout=TRUCK_REVIEWED_PAGES[page];
 showReviewedTownProjectPage('truck-'+page,description,layout.date,layout.buttons);
}
function showReviewedAuctionOffer(title,description,rows,actions){
 const short=actions.some(([label])=>label.startsWith('申请贷款'));
 const positions=short?[[7.4,58.3,77.6,5.9],[7.4,65.2,77.6,8.2],[7.4,74.5,77.6,8.5],[26.3,87.1,39.7,7]]:
  [[15,58.5,77.6,6.5],[15,67,77.6,6.4],[15,75.1,77.6,6.6],[34.1,87.1,39.7,7]];
 const terms=rows.map((row,index)=>{
  const [cost,probability]=TOWN_PROJECTS.auction.bids[index];
  const profit=priceText(TOWN_PROJECTS.auction.payout-cost).replace(/\.00$/,'');
  return '中标 '+Math.round(probability*100)+'% · 净赚 '+profit;
 });
 showReviewedTownProjectPage('auction-'+(short?'short':'ready'),title+'。'+description,10.9,positions,(button,index)=>{
  if(index>=terms.length)return;
  const loan=button.textContent.startsWith('申请贷款');
  button.classList.add('auction-reviewed-bid');
  button.classList.toggle('auction-reviewed-loan',loan);
  button.textContent=button.textContent.replace(/\.00$/,'');
  const detail=document.createElement('span');
  detail.textContent=terms[index];
  button.append(detail);
 });
}
function showReviewedTownProjectPage(page,description,dateCenter,positions,decorateButton,values=[]){
 const data=$('eventData'),actions=$('actions');
 const buttons=[...new Set([...data.querySelectorAll('.reviewed-opportunity-action'),...actions.querySelectorAll('button')])];
 const oldFrame=data.querySelector('.reviewed-opportunity');
 const art=page==='market-tents-offer'?'market-tents-offer-reviewed.webp':page+'-approved.webp';
 const frame=reviewedFrame('reviewed/'+art,description);
 frame.classList.add('reviewed-floating-card','town-market-floating','town-project-reviewed-page');
 if(page.startsWith('vending-'))frame.classList.add('vending-reviewed-page',page);
 else if(page.startsWith('auction-'))frame.classList.add('auction-reviewed-page',page);
 else if(page==='postoffice-sell'||page==='postoffice-rent'||page==='truck-loan'||page==='orchard-loan'||page==='advertising-loan'||page.startsWith('chamber-')||page.startsWith('subscription-takeover-')||page.startsWith('laundryshare-')||page.startsWith('parking-')||page.startsWith('website-')||page.startsWith('community-solar-'))frame.classList.add('subscription-reviewed-page',page);
 else if(page.startsWith('laundry-')||page.startsWith('station-lockers-')||page.startsWith('solar-')||page.startsWith('book-clearance-'))frame.classList.add('laundry-reviewed-page',page);
 else frame.classList.add('truck-reviewed-page');
 if(dateCenter!==null){
  const date=$('eventMonth').textContent.replace(/\s+/g,'').replace('·',' · ');
  const dateLeft=page==='auction-ready'?32:page==='auction-short'?25:28;
  const datePosition=Array.isArray(dateCenter)?dateCenter:[dateLeft,dateCenter-2,44,4.4];
  reviewedValue(frame,date,datePosition).classList.add('town-project-reviewed-date');
 }
 for(const [value,position] of values){
  reviewedValue(frame,value,position).classList.add('auction-reviewed-result-value');
 }
 const picture=frame.querySelector('img');
 function mount(){
  if(!buttons.length||!(actions.contains(buttons[0])||(oldFrame?.isConnected&&oldFrame.contains(buttons[0]))))return;
  buttons.forEach((button,index)=>{
   placeReviewedAction(frame,button,positions[index]);
   decorateButton?.(button,index);
  });
  if(page==='orchard-loan'){
   if($('eventDesc').firstChild?.nodeType===Node.TEXT_NODE)$('eventDesc').firstChild.remove();
  }else if(!page.startsWith('market-tents-')&&page!=='laundry-loan'&&page!=='laundry-ready'&&page!=='station-lockers-ready'&&page!=='station-lockers-loan'&&page!=='book-clearance-ready'&&page!=='book-clearance-loan')$('eventDesc').textContent='';
  data.replaceChildren(frame);
  data.style.display='block';
 }
 if(picture.complete&&picture.naturalWidth)mount();
 else picture.addEventListener('load',mount,{once:true});
}
function openTownProjectDecision(item){
 const p=TOWN_PROJECTS[item.id],owner=state,chosenSlot=slot,status=item.status,month=state.month;
 const repairHours=item.repairHours||0;
 const canRepair=()=>state.cash>=p.repair&&currentCareerTime().free>=repairHours;
 function choose(option){
  if(state!==owner||slot!==chosenSlot||state.month!==month||!townProjects().includes(item)||item.status!==status)return;
  if(item.id==='truck'&&item.status!=='ready')return;
  if(option==='repair'&&!canRepair())return;
  if(option==='restock'&&(item.restockMonth===month||state.energy<p.energy||currentCareerTime().free<p.hours))return;
  let description='';
  let scene;
  const result=CareerLearningRules.atomic(state,()=>{
   if(option==='repair'||option==='sell'){
    if(option==='repair'&&!spendConfirmed('opportunity',p.repair,{offer:item.id}))return false;
    if(option==='repair'&&repairHours)townProjectTime(repairHours);
    const repaired=option==='repair'&&townMarketRoll({id:item.moveId})%100<p.chance*100;
    if(repaired)scene='town-project-truck-repair-success';
    const price=repaired?p.payout:p.sale;
    const net=price-p.cost-(option==='repair'?p.repair:0);
    townProjectCredit(state,item.id,price);
    item.status='closed';
    description='到账 '+priceText(price)+'，'+(net<0?'净亏 ':'净赚 ')+priceText(Math.abs(net))+'。';
   }else{
    item.status='active';
    delete item.due;
    if(option==='restock'){
     townProjectTime(p.hours,p.energy);
     scene='town-project-vending-restocked';
     item.restockMonth=month;
     description='已补货，本月净收入 '+priceText(p.selfMonthly)+'。';
    }else{
     if(item.id==='postoffice')scene='town-project-postoffice-rent';
     description='从本月底开始结算，月净收入 '+priceText(p.monthly)+'。';
    }
   }
   return {};
  },save);
  showEvent('大机会',p.name,result.ok?description:result.reason,[],[['继续',finish,true]]);
  if(result.ok&&$('eventTitle').textContent===p.name){
   confirmedFinanceArt.apply(scene);
   if(item.id==='postoffice'){
    const sold=option==='sell';
    const summary=sold?'已卖出。改造投入 '+priceText(p.cost)+'。'+description:
     '已出租。'+description+'可在地图资产查看。';
    showReviewedTownProjectPage('postoffice-'+option,p.name+'。'+summary,
     [27,12.35,46,3.7],[[18,84.2,64,9.3]]);
   }
   if(item.id==='vending'){
    const restock=option==='restock';
    const summary=restock?'自由时间 −'+p.hours+'小时，能量 −'+p.energy+'点。':'';
    showReviewedTownProjectPage('vending-'+(restock?'restock':'delegate'),p.name+'。'+summary+description,
     6.3,[[30.4,86.1,39.3,9]]);
   }
   if(item.id==='truck'){
    const page=option==='repair'?(scene?'repair-pass':'repair-fail'):option;
    showReviewedTruckPage(page,p.name+'。'+description);
   }
  }
 }
 const restocked=item.restockMonth===month;
 const canRestock=!restocked&&currentCareerTime().free>=p.hours&&state.energy>=p.energy;
 const actions=item.id==='vending'?
  [['委托运营',()=>choose('rent'),true,restocked],['本月自行补货',()=>choose('restock'),false,!canRestock]]:
  [['直接卖',()=>choose('sell'),true],['租出去',()=>choose('rent'),false]];
 if(item.id==='truck'){
  actions.splice(1,0,['整修后卖',()=>choose('repair'),false,!canRepair()]);
  return showTruckTerms(item,actions);
 }
 const rows=item.id==='vending'?[['委托运营月净收入',priceText(p.monthly)],['自行补货月净收入',priceText(p.selfMonthly)],['补货消耗','3 小时 · 4 点能量']]:
  [['直接转卖到账',priceText(p.sale)],['出租月净租金',priceText(p.monthly)]];
 showTownProject(item.id,p.name,
  item.id==='vending'?(restocked?'本月已经补货。':'当月有空可以自行补货，其余月份由运营商代管。'):'',rows,actions);
 if(item.id==='postoffice'&&$('eventTitle').textContent===p.name){
  const summary=rows.map(row=>row.join(' ')).join('。');
  showReviewedTownProjectPage('postoffice-decision',p.name+'。改造完工。'+summary,
   [29,12.3,42,4.3],[[6.5,83.4,42.5,9.9],[50.5,83.4,43,9.9]]);
 }
 if(item.id==='vending'&&restocked&&$('eventTitle').textContent===p.name){
  showReviewedTownProjectPage('vending-restocked',
   p.name+'。本月已补货。本月净收入 '+priceText(p.selfMonthly)+'，本月月末结算。',
   [26,13.2,46,3.5],[[7,82.2,41.5,9.7],[50,82.2,43,9.7]],(button,index)=>{
    if(index!==0)return;
    const close=Object.assign(document.createElement('button'),{type:'button',textContent:'关闭'});
    close.onclick=()=>$('eventClose').click();
    placeReviewedAction(button.parentElement,close,[85.5,3.5,10,8]);
   });
 }
 if(item.id==='vending'&&!restocked&&$('eventTitle').textContent===p.name){
  const summary=rows.map(row=>row.join(' ')).join('。');
  showReviewedTownProjectPage('vending-decision',p.name+'。当月有空可以自行补货，其余月份由运营商代管。'+summary,
   11.25,[[10.5,83.25,37.8,6.9],[51.4,83.25,39,6.9]]);
 }
}
