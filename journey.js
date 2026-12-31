// Two-stage single-player progression. Every financial value stays in the canonical state.
const FAST_CASHFLOW_TARGET = 50000;
const FAST_PARKING_CARD_TITLE = '接手街区停车场经营权';
Object.assign(LIFE_GOALS,DreamGoals.goals);
const dreamSelect=$('lifeGoal');
dreamSelect.replaceChildren(...Object.entries(DreamGoals.goals).map(([id,goal])=>
  new Option(goal.name+' · '+money(goal.target).replace(/\.00$/,''),id)));
dreamSelect.onchange();
const FAST_PROJECTS = [
  {id:'fast-apartments',name:'小型公寓组合',cost:400000,rent:6200,operating:3000,cf:3200,chance:1,salvage:1,kind:'rental',desc:'整组现金买入；净租金已扣空置、税费、保险和维护准备金。'},
  {id:'fast-shops',name:'连锁咖啡项目',cost:600000,revenue:18000,operating:13000,cf:5000,chance:.85,salvage:.5,kind:'business',desc:'收购并整合门店。落地失败时保留一半投入的可出售残值，不产生经营收入。'},
  {id:'fast-logistics',name:'仓储物业组合',cost:1200000,rent:19000,operating:9500,cf:9500,chance:1,salvage:1,kind:'rental',desc:'现金购买仓储物业，净租金已扣运营与预期空置。房产市值随游戏经济变化。'},
  {id:'fast-digital',name:'数字服务企业',cost:900000,revenue:27000,operating:18500,cf:8500,chance:.9,salvage:.4,kind:'business',desc:'收购客户合同及服务团队。整合失败时资产仅保留40%残值，不产生收入。'},
  {id:'fast-clinic',name:'诊所运营股权',cost:1500000,revenue:40000,operating:27500,cf:12500,chance:.9,salvage:.6,kind:'business',desc:'持有运营企业股权，净分配已扣人员和运营预算；失败仅保留60%残值。'},
  {id:'fast-commercial',name:'商业中心组合',cost:2500000,rent:40000,operating:20000,cf:20000,chance:1,salvage:1,kind:'rental',desc:'整组商业物业现金收购。显示的是扣除运营后的游戏净租金，不承诺现实收益。'},
  {"id":"fast-parking", "name":"街区停车场长租", "cost":120000, "revenue":1400, "operating":550, "cf":850, "chance":1, "salvage":1, "kind":"business", "delayMonths":0, "desc":"物业负责代收车位租金、巡查和维护。"},
  {"id":"fast-double-shops", "name":"临街双铺出租", "cost":180000, "revenue":2000, "operating":750, "cf":1250, "chance":1, "salvage":1, "kind":"business", "delayMonths":0, "desc":"买下两间沿街铺面，现有租约继续生效。物业代收租金并安排维护。"},
  {"id":"fast-storage", "name":"小型仓储出租", "cost":260000, "revenue":2800, "operating":1000, "cf":1800, "chance":1, "salvage":1, "kind":"business", "delayMonths":0, "desc":"买下仓储院，管理公司代收租金、巡查并维修。"},
  {"id":"fast-clinic-rental", "name":"社区诊所铺面出租", "cost":340000, "revenue":3300, "operating":1000, "cf":2300, "chance":1, "salvage":1, "kind":"business", "delayMonths":0, "desc":"买下家庭诊所的铺面，原租约继续生效。诊所自行承担设备和运营费用。"},
  {"id":"fast-solar", "name":"屋顶光伏电站", "cost":420000, "revenue":3800, "operating":900, "cf":2900, "chance":1, "salvage":1, "kind":"business", "delayMonths":0, "desc":"承接物流园现有的售电合同，维护公司负责巡检和维修。"},
  {"id":"fast-laundry", "name":"买铺改装自助洗衣房", "cost":220000, "revenue":5600, "operating":3900, "cf":1700, "chance":1, "salvage":1, "kind":"business", "delayMonths":1, "desc":"买铺花费 $150,000，改装与设备花费 $70,000。本月改装，下月开业。"},
  {"id":"fast-kitchen", "name":"合伙增设中央厨房", "cost":300000, "revenue":32000, "operating":26000, "cf":3000, "chance":1, "salvage":1, "kind":"business", "delayMonths":1, "desc":"餐饮公司负责采购、供餐与配送。本月筹建，下月供餐，你分取 50% 的可分配利润。"},
  {"id":"fast-charging", "name":"出资建设园区充电站", "cost":180000, "revenue":8000, "operating":5000, "cf":1800, "chance":1, "salvage":1, "kind":"business", "delayMonths":1, "desc":"物业提供 12 个车位。本月安装，下月启用，你分取 60% 的可分配利润。"},
  {"id":"fast-cold-chain", "name":"采购冷链车队出租", "cost":280000, "revenue":5600, "operating":2000, "cf":3600, "chance":1, "salvage":1, "kind":"business", "delayMonths":1, "desc":"本月订购四辆冷藏车，下月交付，按两年租约计租。", "incomeMonths":24},
  {"id":"fast-cooling", "name":"出资扩建园区供冷站", "cost":480000, "revenue":4200, "operating":600, "cf":3600, "chance":1, "salvage":1, "kind":"business", "delayMonths":2, "desc":"本月安装，下月调试，再下月投运。运营商按月支付设备使用费。"},
  {"id":"fast-rehab", "name":"合伙增建社区康复中心", "cost":360000, "revenue":42000, "operating":32000, "cf":4000, "chance":1, "salvage":1, "kind":"business", "delayMonths":2, "desc":"本月装修，下月验收，再下月营业。你分取 40% 的可分配利润。"},
  {"id":"fast-equipment-financing", "name":"园区设备融资", "cost":320000, "revenue":2400, "operating":0, "cf":2400, "chance":1, "salvage":1, "kind":"business", "delayMonths":0, "desc":"认购包装厂的设备贷款份额。本月底起每月收息，共 24 期，到期归还本金，到期前无法退出。", "incomeMonths":24, "returnsPrincipal":true},
  {id:'fast-breakfast',name:'社区早餐档口',cost:80000,revenue:4800,operating:4200,cf:600,chance:1,salvage:1,kind:'business',delayMonths:0,desc:'摊主准备退休，愿意转让早餐档口和现有设备。接手后由店员继续经营，扣除食材、人工和摊位费后，每月结算净收入。'},
  {id:'fast-campus-print',name:'校园快印设备出租',cost:95000,revenue:1050,operating:350,cf:700,chance:1,salvage:1,kind:'business',delayMonths:1,desc:'校门口的快印店订单增加，需要添置两台数码印刷机。你买下设备租给店主，由店主负责操作和耗材，你承担设备维护费。'},
  {id:'fast-water-station',name:'社区自助净水站',cost:65000,revenue:1400,operating:900,cf:500,chance:1,salvage:1,kind:'business',delayMonths:0,desc:'社区的自助净水站已有固定客源，原经营者准备转让设备和经营权。接手后由维护商定期换滤芯、检修，居民照常付费取水。'},
  {id:'fast-car-wash',name:'社区自助洗车位',cost:110000,revenue:2800,operating:1950,cf:850,chance:1,salvage:1,kind:'business',delayMonths:1,desc:'社区停车场空出两个车位，物业同意改成自助洗车位。你出资安装设备，由物业负责收费和巡检。设备下月启用。'},
  {id:'fast-weekend-market',name:'周末市集摊位设备出租',cost:75000,revenue:900,operating:320,cf:580,chance:1,salvage:1,kind:'business',delayMonths:1,desc:'市集主办方想为二十个摊位配齐遮阳棚、折叠桌和照明。你买下整批设备租给主办方，由对方负责布置、回收和保管。'},
  {id:'fast-parcel-lockers',name:'社区包裹柜出租',cost:85000,revenue:1100,operating:450,cf:650,chance:1,salvage:1,kind:'business',delayMonths:1,desc:'快递公司想在三个小区增设自助包裹柜。你购买三组柜机并租给快递公司，由对方负责投递和客服，你承担设备维护费用。新柜下月启用。'},
  {id:'fast-pet-wash',name:'社区自助宠物洗护站',cost:90000,revenue:2400,operating:1720,cf:680,chance:1,salvage:1,kind:'business',delayMonths:1,desc:'社区宠物用品店想添置两套自助洗护设备。你出资购买并安装，由店主负责收费、补充耗材和清洁。设备下月启用。'}
];
const FAST_APPROVED_QUOTE_ART={'fast-parking':'parking','fast-double-shops':'double-shops','fast-charging':'charging','fast-laundry':'laundry','fast-storage':'storage','fast-clinic-rental':'clinic','fast-solar':'solar','fast-kitchen':'kitchen','fast-cold-chain':'cold-chain','fast-cooling':'cooling','fast-rehab':'rehab','fast-equipment-financing':'equipment-financing','fast-apartments':'apartments','fast-shops':'shops','fast-logistics':'logistics','fast-digital':'digital','fast-clinic':'clinic-equity','fast-commercial':'commercial','fast-breakfast':'breakfast','fast-campus-print':'campus-print','fast-water-station':'water-station','fast-car-wash':'car-wash','fast-weekend-market':'weekend-market','fast-parcel-lockers':'parcel-lockers','fast-pet-wash':'pet-wash'};
// Sale cells are aligned to the rows on each approved illustration.
const FAST_SALE_ROWS={
  parking:[62.7,67.1,71.6,76.2,81], 'double-shops':[62.1,66.2,70.4,74.7,79.2],
  storage:[61.9,66.1,70.3,74.7,79.2], 'clinic-rental':[61.4,66,70.4,75,79.6],
  solar:[62.5,66.8,71.1,75.5,80.2], laundry:[63.6,67.8,72.1,76.5,81.1],
  kitchen:[61.5,65.9,70.3,74.8,79.7], charging:[61.6,65.9,70.2,74.6,79.1],
  'cold-chain':[65.4,69.4,73.4,77.4,81.5], cooling:[65.7,69.8,73.9,78,82.3],
  rehab:[66.8,70.7,74.5,78.3,82.1]
};
const FAST_RECEIPT_ROWS={
  cooling:[['首笔收益月份',71.7]], rehab:[['首笔收益月份',73.7]],
  'equipment-financing':[['首笔收益月份',72.7],['到期月份',77.6],['剩余期数',82.5]]
};
function fastProjectSaleQuote(asset, owner=state){
  if(asset.fastIncomeFrom==null||asset.fastReturnsPrincipal)return null;
  // A deterministic monthly buyer quote survives save/reload and matches final proceeds.
  let hash=2166136261;
  for(const char of [owner.offerSeed??0,asset.id,owner.month].join(':')){
    hash=Math.imul(hash^char.charCodeAt(0),16777619);
  }
  const ratio=.85+((hash>>>0)%21)/100;
  return roundCash((asset.value??asset.cost)*ratio);
}
function showFastProjectArt(project, stage, values={}){
  if(project.delayMonths==null||project.id==='fast-pet-wash')return;
  const id=project.id.slice(5), data=$('eventData'), actions=$('actions');
  const frame=document.createElement('section');
  frame.className='fast-project-art';
  frame.setAttribute('aria-label',project.name);
  const art=document.createElement('img');
  art.src='./assets/fast-track/'+id+'-'+stage+'.webp';
  art.alt=project.name;
  frame.append(art);

  function cell(label,top,replace=false,full=false){
    const element=document.createElement('span');
    element.className='fast-project-cell'+(replace?' replace':'')+(full?' full':'');
    element.style.top=top+'%';
    element.textContent=values[label]??'';
    if(values[label]!=null)element.setAttribute('aria-label',label+' '+values[label]);
    else element.setAttribute('aria-hidden','true');
    frame.append(element);
  }
  if(stage==='sale'&&FAST_SALE_ROWS[id]){
    const [quote,net,gain,income,gap]=FAST_SALE_ROWS[id];
    cell('本次报价',quote);cell('预计到账',net);cell('预计盈亏',gain);
    const isChange=['laundry','kitchen','charging','rehab'].includes(id);
    cell(isChange?'转让或出售后的现金流变化':'每月减少的项目净收入',income,true);
    cell('每月收入缺口',gap,values['每月收入缺口']==null,values['每月收入缺口']==null);
  }
  if(stage==='receipt')for(const [label,top] of FAST_RECEIPT_ROWS[id]||[])cell(label,top);

  const buttons=[...actions.querySelectorAll('button')];
  const controls=document.createElement('div');
  controls.className='fast-project-controls';
  controls.dataset.stage=stage;
  controls.dataset.project=id;
  for(const button of buttons){
    button.classList.add('fast-project-button');
    controls.append(button);
  }
  frame.append(controls);
  if(stage==='sale'&&!FAST_SALE_ROWS[id]){
    data.prepend(frame);
  }else{
    data.replaceChildren(frame);
    if(stage==='sale'&&values['出售后预计收入覆盖']==='低于必要支出'){
      const warning=document.createElement('p');
      warning.className='fast-project-details wl-panel';
      warning.textContent='出售后预计月净收入 '+values['出售后预计月净收入']+'，低于必要支出。';
      data.append(warning);
    }
  }
  data.style.display='block';
}
function fastProjectMonthLabel(month){
  return '第 '+(Math.floor(month/12)+1)+' 年 · 第 '+(month%12+1)+' 月';
}
function fastProjectMonthlyIncome(asset, month){
  if(asset.fastIncomeFrom==null)return asset.cf||0;
  if(month<asset.fastIncomeFrom||month>=asset.fastIncomeUntil)return 0;
  return asset.fastMonthlyIncome;
}
function settleFastProjectMaturities(owner, settlement){
  owner.assets=owner.assets.filter(asset=>{
    if(!asset.fastReturnsPrincipal||owner.month+1<asset.fastIncomeUntil)return true;
    owner.cash=roundCash(owner.cash+asset.cost);
    (owner.financeLedger??=[]).push({kind:'fastProjectPrincipal',month:owner.month,amount:asset.cost,assetId:asset.id});
    (settlement.fastProjectMaturities??=[]).push({name:asset.name,principal:asset.cost,interest:asset.fastMonthlyIncome});
    return false;
  });
}
function journeyState(){
  if(!state)return null;
  state.gameProgress??={version:1,phase:'rat',entryMonth:null,entryPassive:0,entryExpenses:0,win:null};
  return state.gameProgress;
}
function journeyMapPassiveIncome(owner=state){
  const market=typeof townMarketMonthlyIncome==='function'?townMarketMonthlyIncome(owner,{forecast:true,passiveOnly:true}):0;
  const projects=typeof townProjectPassiveIncome==='function'?townProjectPassiveIncome(owner):0;
  return roundCash(market+projects);
}
function journeyPassiveIncome(){
  return roundCash(state.passive+journeyMapPassiveIncome());
}
const nextIncomeNote='按现有持仓及已知启用和到期时间估算。价格、分红和实际入账可能变化。';
function nextMonthPassiveIncome(){
  const month=state.month+1;
  const assetChange=state.assets.reduce((sum,asset)=>{
    if(asset.fastIncomeFrom!=null)return sum+fastProjectMonthlyIncome(asset,month)-(asset.cf||0);
    if(asset.kind==='bond'&&asset.maturesAt<=month)return sum-bondCouponCash(asset);
    return sum;
  },0);
  return roundCash(state.passive+assetChange+journeyMapPassiveIncome({...state,month}));
}
function confirmFastTrack(back){
  const eligible=freedomEligible();
  showEvent('人生阶段','进入快车道',nextIncomeNote,[
    ['本月预计被动收入',money(journeyPassiveIncome())],
    ['下月预计被动收入',money(nextMonthPassiveIncome())],
    ['每月必要支出',money(state.expenses)]
  ],[['确认进入快车道',enterFastTrack,true,!eligible],['返回',back,false]]);
  window.modalReturn=back;
}
function freedomEligible(){
  syncFinance();
  return !!state.housing&&state.housing!=='unselected'&&state.expenses>0&&journeyPassiveIncome()>state.expenses;
}
function fastCashFlow(){
  return roundCash(state.assets.reduce((sum,a)=>sum+(a.fastTrack?Number(a.cf)||0:0),0));
}
function enterFastTrack(){
  const j=journeyState();
  if(j.phase!=='rat'||!freedomEligible())return;
  const dream=DreamGoals.selected(state);
  const snapshot=dream?JSON.stringify(state):null;
  j.phase='fast';j.entryMonth=state.month;
  j.entryPassive=journeyPassiveIncome();
  j.entryExpenses=state.expenses;
  j.entryNetWorth=calcMetrics().nw;
  (state.timeline??=[]).push('第'+(state.month+1)+'个月：进入财务自由快车道');
  state.achievements=[...new Set([...(state.achievements||[]),'进入财务自由快车道'])];
  if(dream){
    if(!persistDreamChange(snapshot,()=>openDreamFund(finish,'本次操作未保存，请重试。')))return;
    render();
  }else{save();render();}
  const title='欢迎进入第二阶段';
  const description='现有现金、资产和负债原值保留。你可以继续工作、生活，并选择更大的投资项目。';
  const rows=[['进入时被动收入',money(j.entryPassive)+'/月'],['进入时必要支出',money(j.entryExpenses)+'/月'],['本次收支','$0.00']];
  showEvent('阶段升级',title,description,rows,[['进入快车道地图',openFastProjects,true],['继续本月安排',finish,false]]);
  if($('eventTitle').textContent!==title)return;
  const data=$('eventData'), date=$('eventMonth').textContent.trim();
  const [enter,stay]=$('actions').querySelectorAll('button');
  const frame=reviewedFrame('reviewed/fast-track-welcome.webp','阶段升级。'+title+'。'+description);
  frame.classList.add('fast-track-welcome','reviewed-floating-card');
  const picture=frame.querySelector('img');
  const display=()=>{
    if(!$('actions').contains(enter)||$('eventTitle').textContent!==title)return;
    const close=Object.assign(document.createElement('button'),{type:'button',textContent:'关闭'});
    close.onclick=()=>$('eventClose').click();
    placeReviewedAction(frame,enter,[6.5,74,87,9.3]);
    placeReviewedAction(frame,stay,[6.5,84.7,87,9]);
    placeReviewedAction(frame,close,[83,4.3,9.8,6.5]);
    reviewedValue(frame,date,[49,3.1,31,5]);
    rows.forEach(([label,value],index)=>{
      const field=reviewedValue(frame,value,[41,50.3+index*6.7,50,5]);
      field.classList.add('fast-track-amount');
      field.setAttribute('aria-label',label+' '+value);
    });
    data.replaceChildren(frame);
    data.style.display='block';
  };
  if(picture.complete&&picture.naturalWidth)display();
  else picture.addEventListener('load',display,{once:true});
}

function openJourney(){
  const j=journeyState();
  if(j.win){showVictory();return}
  if(DreamGoals.selected(state))return openDreamFund();
  syncFinance();
  if(j.phase==='rat'){
    const eligible=freedomEligible();
    showEvent('人生阶段','第一阶段：积累资产','通过资产建立被动收入。被动收入必须严格大于必要月支出，且已确定住房，才能确认进入第二阶段。地图资产按预计月净收入计入，浮动收入按平均值估算。工资、需要本人持续投入时间的经营收入、借款到账、投资浮盈和一次性回款不计入。',[['被动收入',priceText(journeyPassiveIncome())+'/月'],['其中地图资产净收入',priceText(journeyMapPassiveIncome())+'/月'],['必要生活/保费/月供',priceText(state.expenses)+'/月'],['离严格超过还差',priceText(Math.max(0,roundCash(state.expenses-journeyPassiveIncome()+.01)))+'/月'],['下月预计被动收入',money(nextMonthPassiveIncome())+'/月'],['下一阶段','财务自由 · 快车道']],[['确认进入财务自由',enterFastTrack,true,!eligible],['返回继续积累',finish,false]]);
    if($('eventTitle').textContent==='第一阶段：积累资产'){
      const art=document.createElement('img');
      art.className='journey-stage-art';
      art.src='./assets/finance/asset-growth-crayon.webp';
      art.alt='';
      const description=$('eventDesc');
      const copy=document.createElement('p');
      copy.className='journey-stage-copy';
      copy.textContent=description.textContent;
      description.textContent='';
      $('eventData').prepend(art,copy);
    }
    return;
  }
  const gs=goalStats(),cf=fastCashFlow(),covered=freedomEligible();
  showEvent('人生阶段','第二阶段：财务自由','保留月度生活流程。满足任一路线即可通关：实现开局人生目标，或快车道项目当前新增净收入达到 $50,000.00/月；通关时被动收入仍需覆盖必要支出。',[['快车道新增净收入',money(cf)+' / $50,000.00 每月'],['开局人生目标',gs.g.name],['进入时被动收入',money(j.entryPassive)+'/月'],['当前收支安全',covered?'被动收入覆盖支出':'出现缺口，优先恢复现金流']],[['进入快车道地图',openFastProjects,true],['查看并实现人生梦想',openDreamFulfilment,false],['继续生活',finish,false]]);
}
function dreamQuote(){
  const gs=goalStats(),type=gs.g.type;
  const isExperience=type==='travel',isDonation=gs.g.project==='foundation';
  const cashCost=type==='project'||isExperience?roundCash(gs.target):0;
  const assetCreated=type==='project'&&!isDonation?cashCost:0;
  return{gs,cashCost,assetCreated,isExperience,isDonation,can:journeyState().phase==='fast'&&freedomEligible()&&gs.ready&&state.cash>=cashCost};
}
function openDreamFulfilment(){
  const j=journeyState();
  if(j.win){showVictory();return}
  const q=dreamQuote(),gs=q.gs;
  const explanation=q.assetCreated?'确认后现金投入目标项目，增加同额梦想用途资产；该资产暂不产生经营收入。':q.cashCost?'确认后实际支付旅行或公益预算，该费用不增加个人资产。':'这是财务资产目标。满足原目标即可确认，不会将退休或投资本金作为费用扣掉。';
  showEvent('人生梦想',gs.g.name,explanation+' 通关还需已进入第二阶段，并保持被动收入覆盖支出。',[['原目标要求',money(gs.target)+' · '+gs.label],['当前目标进度',money(gs.current)+' · '+gs.pct.toFixed(1)+'%'],['本次现金支出',priceText(q.cashCost)],['本次新增资产',priceText(q.assetCreated)],['可用现金',priceText(state.cash)],['下月预计被动收入',money(nextMonthPassiveIncome())],['年龄计划',gs.g.age+'岁；超期仍可继续完成']],[['确认实现梦想',fulfilDream,true,!q.can],['返回',finish,false]]);
}
function fulfilDream(){
  const j=journeyState();if(j.win)return;
  const q=dreamQuote();if(!q.can)return;
  const goalId=state.lifeGoal;
  if(!spendConfirmed('dreamFulfilment',q.cashCost,{goal:goalId}))return;
  if(q.assetCreated)state.assets.push({id:assetId(),name:'梦想：'+q.gs.g.name,kind:'dream',cost:q.cashCost,value:q.assetCreated,cf:0,dreamGoal:goalId});
  state.dreamFulfilment={goal:goalId,month:state.month,spent:q.cashCost,assetCreated:q.assetCreated,beforeProgress:q.gs.current,target:q.gs.target};
  if(q.gs.g.type==='project'){state.dreamProject??={stage:0,invested:0};state.dreamProject.stage=6;state.dreamProject.invested=(state.dreamProject.invested||0)+q.cashCost;state.dreamProject.completedMonth=state.month;}
  state.goalCompleted=true;state.goalCelebrated=true;
  winJourney('dream',q.gs.g.name);
}
function cashFlowWinReady(){return !DreamGoals.selected(state)&&journeyState().phase==='fast'&&!journeyState().win&&fastCashFlow()>=FAST_CASHFLOW_TARGET&&freedomEligible()}
function winJourney(reason,title){
  if(!recordJourneyWin(reason,title))return;
  save();render();showVictory();
}
function recordJourneyWin(reason,title){
  const j=journeyState();if(j.win)return false;
  syncFinance();
  j.win={reason,title,month:state.month,age:state.age,fastCashFlow:fastCashFlow(),passive:journeyPassiveIncome(),expenses:state.expenses,netWorth:calcMetrics().nw};
  (state.timeline??=[]).push('第'+(state.month+1)+'个月：通关 · '+title);
  state.achievements=[...new Set([...(state.achievements||[]),'财富人生通关：'+title])];
  return true;
}
function showVictory(back=finish){
  const win=journeyState().win;if(!win)return;
  showEvent('已通关','财富人生：目标达成',win.reason==='dreamSavings'?'通关时已备齐梦想资金，并达到财富自由。你可以继续生活。':win.reason==='dream'?'你进入财务自由后，实现了开局选择的人生目标。存档保留，你可以继续生活。':'你的快车道项目当前新增净收入达到 $50,000.00/月，并仍能覆盖必要支出。存档保留，你可以继续生活。',[['通关路线',win.title],['通关年龄',win.age+'岁'],...(win.reason==='dreamSavings'?[['梦想资金',money(win.savings)],['过去12个月资产净收入',money(win.netIncome)],['过去12个月必要支出',money(win.necessaryExpenses)]]:[['当时被动收入',money(win.passive)+'/月'],['当时快车道新增',money(win.fastCashFlow)+'/月']])],[['继续生活',back,true],['保存并返回存档',()=>{save();home()},false]]);
}

function persistDreamChange(snapshot,onError){
  try{
    if(save()!==false)return true;
  }catch(error){console.error('Dream progress save failed',error);}
  const restored=JSON.parse(snapshot);
  for(const key of Object.keys(state))delete state[key];
  Object.assign(state,restored);
  if(onError)onError();
  return false;
}
function openDreamFund(back=finish,notice=''){
  const dream=DreamGoals.selected(state);
  if(!dream)return openJourney();
  syncFinance();
  const j=journeyState(),fast=j.phase==='fast';
  const income=journeyPassiveIncome(),expenses=state.expenses;
  const owner=state,activeSlot=slot,month=state.month,move=state.town?.movement;
  const atDream=fast&&townPending()&&(townMoveType(move)==='fastDream'||(move.dreamCrossed&&!move.dreamHandled));
  const shortage=Math.max(0,roundCash(dream.target-state.cash));
  const eligible=freedomEligible();
  const flowGap=roundCash(Math.max(0,expenses-income+0.01));
  const history=DreamGoals.freedom(state);
  const actual=DreamGoals.accumulation(history);
  const actions=[];
  if(j.win)actions.push(['查看通关记录',()=>showVictory(()=>openDreamFund(back)),true]);
  else if(atDream)actions.push(['支付 '+money(dream.target)+'，实现梦想',()=>{
    if(state!==owner||slot!==activeSlot||state.month!==month||state.town?.movement!==move||
       !townPending()||!(townMoveType(move)==='fastDream'||(move.dreamCrossed&&!move.dreamHandled))||journeyState().phase!=='fast'||journeyState().win)return;
    if(!freedomEligible())return openDreamFund(back);
    const snapshot=JSON.stringify(state);
    if(!spendConfirmed('dreamFulfilment',dream.target,{goal:state.lifeGoal}))return openDreamFund(back);
    state.dreamFulfilment={goal:state.lifeGoal,month,spent:dream.target,target:dream.target};
    state.goalCompleted=true;
    state.goalCelebrated=true;
    recordJourneyWin('dream',dream.name);
    if(!persistDreamChange(snapshot,()=>openDreamFund(back,'本次操作未保存，请重试。')))return;
    render();
    showVictory(back);
  },true,shortage>0||!eligible]);
  else if(fast)actions.push(['前往快车道地图',openFastProjects,true,townPending()]);
  else if(!townPending())actions.push(['进入快车道',()=>confirmFastTrack(()=>openDreamFund(back)),true,!eligible]);
  actions.push([atDream?'继续走格':back===finish?'返回':'返回财务',back,false]);
  showEvent('梦想金','梦想金',notice,[],actions);
  if($('eventTitle').textContent!=='梦想金')return;
  const banner=state.lifeGoal.slice('dream'.length).toLowerCase();
  const art='<img class="dream-finance-banner" src="assets/finance/dream-'+banner+'-banner.webp" alt="">';
  const stage=j.win?'已通关':fast?'快车道':'慢车道';
  const status=j.win?'查看通关记录':atDream?'已到达梦想格':fast?'前往梦想格':'快车道实现梦想';
  const blockers=[];
  if(shortage>0)blockers.push('梦想费用还差 '+money(shortage));
  if(!eligible)blockers.push(flowGap>0?'预计每月被动收入还差 '+money(flowGap)+' 才能超过必要支出':'请先确定住房并核对必要支出');
  const details=j.win?j.win.title:atDream?(blockers.join('。')||'可以支付费用实现梦想'):'到达梦想格并支付费用，届时被动收入仍须超过必要支出。';
  const coverage=expenses>0?Math.min(100,Math.max(0,100*income/expenses)):0;
  $('eventTitle').closest('.card').classList.add('dream-fund');
  const data=$('eventData');
  data.innerHTML='<section class="dream-fund-hero"><h3>'+batchEscape(dream.name)+'</h3>'+art+
    '<p>实现费用 <strong>'+money(dream.target)+'</strong></p></section>'+
    '<section class="dream-fund-stage"><h3>当前阶段 · '+stage+'</h3>'+
    (fast?'<dl><div><dt>可用现金</dt><dd>'+money(state.cash)+'</dd></div><div><dt>资金缺口</dt><dd>'+money(shortage)+'</dd></div></dl>':'')+
    '<progress max="100" value="'+coverage+'" aria-label="本月预计被动收入覆盖支出的比例"></progress>'+
    '<dl><div><dt>本月预计被动收入</dt><dd>'+money(income)+'</dd></div><div><dt>每月必要支出</dt><dd>'+money(expenses)+'</dd></div></dl>'+
    '<dl><div><dt>本月预计缺口</dt><dd>'+money(Math.max(0,roundCash(expenses-income)))+'</dd></div>'+
    '<div><dt>过去月结平均缺口</dt><dd>'+(history.months?money(actual.gap):'暂无记录')+'</dd></div></dl>'+
    (history.months?'<p>根据最近 '+history.months+' 个有记录的月结计算。</p>':'')+
    (atDream?'<dl><div><dt>下月预计被动收入</dt><dd>'+money(nextMonthPassiveIncome())+'</dd></div></dl><p>'+nextIncomeNote+'</p>':'')+
    (fast?'':'<p>无需本人持续投入时间的资产净收入超过支出后，可进入快车道。</p>')+'</section>'+
    '<section class="dream-fund-status"><strong>'+status+'</strong><p>'+batchEscape(details)+'</p></section>';
  data.style.display='block';
  if(back!==finish){window.modalReturn=back;window.modalReturnDirect=true;}
}
function accumulationRows(f){
  const a=DreamGoals.accumulation(f);
  const rows=[];
  if(f.months)rows.push(['平均每月已覆盖',money(a.covered)],['平均每月还差',money(a.gap)]);
  rows.push(['生活储备',a.reserveMonths.toFixed(1)+' / 6 个月']);
  return rows;
}
function canAllocateSlowLane(){
  return !!DreamGoals.selected(state)&&journeyState().phase==='rat'&&!state.gameOver?.final&&!state.requiredIncident;
}
// Button rectangles in the approved 1024 × 1536 artwork.
const paydayPlanAreas = {
  us500:[74,568,442,56], ustotal:[528,568,427,56], international:[74,630,881,57],
  world:[74,694,440,56], smallcap:[528,694,427,56], emerging:[74,757,440,55],
  nova:[74,893,435,53], harbor:[524,893,431,53], blue:[74,952,435,54],
  orbit:[524,952,431,54], care:[74,1010,435,53], blend:[74,1145,437,53],
  treasuryfund:[524,1145,431,53], income:[74,1204,881,51], gold:[74,1333,881,51]
};

function usePaydayArt(data, title, scene, prepare){
  if($('eventTitle').textContent!==title)return;
  const marker=document.createElement('span');
  marker.hidden=true;
  data.append(marker);
  const image=new Image();
  image.onload=()=>{
    if(!marker.isConnected||!data.contains(marker))return;
    prepare?.();
    marker.className='payday-'+scene+'-art';
  };
  image.src='assets/town/payday/'+scene+'.webp';
}

function openSlowLaneAllocation(receipt,back=finish,notice=''){
  if(!canAllocateSlowLane())return back();
  syncFinance();
  const f=DreamGoals.freedom(state);
  const key=receipt?.month===state.month?receipt:null;
  const owner=state,expectedSlot=slot,expectedMonth=state.month;
  const valid=()=>state===owner&&slot===expectedSlot&&state.month===expectedMonth&&canAllocateSlowLane();
  const plans=V26_INSTRUMENTS.filter(supportsAutoInvest);
  function reopen(message=''){openSlowLaneAllocation(receipt,back,message);}
  function choosePlan(){
    if(!valid())return;
    const title='管理每月定投';
    const reviewedPlans=Object.keys(paydayPlanAreas).map(id=>plans.find(item=>item.id===id));
    const useReviewedList=plans.length===reviewedPlans.length&&reviewedPlans.every(Boolean);
    const displayedPlans=useReviewedList?reviewedPlans:plans;
    showEvent('发薪后分配',title,'选择产品查看原有计划。设置从后续月结起生效。',[],
      [...displayedPlans.map(item=>[item.name,()=>{if(valid())openInvestSettings(item.id,reopen)},false]),['返回资金分配',reopen,true]]);
    if(useReviewedList)usePaydayArt($('eventData'),title,'auto-invest',()=>{
      const buttons=$('actions').children;
      reviewedPlans.forEach((item,index)=>{
        const [x,y,width,height]=paydayPlanAreas[item.id];
        buttons[index].style.setProperty('--payday-area',[
          y/15.36+'%',(1024-x-width)/10.24+'%',(1536-y-height)/15.36+'%',x/10.24+'%'
        ].join(' '));
      });
    });
    window.modalReturn=reopen;window.modalReturnDirect=true;
  }
  let reserveButton;
  function reserve(){
    if(!valid())return;
    const input=$('slowReserveAmount');
    if(!input?.reportValidity()){
      if(reserveButton)reserveButton.disabled=state.cash<=0;
      return;
    }
    const amount=input.valueAsNumber;
    if(!Number.isFinite(amount)||amount<=0||roundCash(amount)!==amount||amount>state.cash)return reopen('请输入有效转账金额。');
    const snapshot=JSON.stringify(state);
    if(!spendConfirmed('emergencyTransfer',amount))return reopen('可用现金不足。');
    state.emergencyFund=roundCash((state.emergencyFund||0)+amount);
    if(!persistDreamChange(snapshot,()=>reopen('本次转账未保存，请重试。')))return;
    render();reopen('已转入应急金。');
  }
  const rows=[['可用现金',money(state.cash)],['应急金账户',money(state.emergencyFund||0)],...accumulationRows(f),
    ['现有每月定投',money(activeAutoInvestPlans().reduce((sum,[,plan])=>sum+plan.amount,0))]];
  if(key){
    rows.unshift(['刚结算的资产净收入',money(key.dreamFinance?.income||0)]);
    if(key.accumulationMilestones?.length)rows.push(['本月新成就',key.accumulationMilestones.join(' · ')]);
  }
  const title='这个月的钱，怎么安排？';
  showEvent('发薪后分配',title,'可以保留现金、补应急金或管理定投。现金转入应急金只是换账户。'+(notice?' '+notice:''),rows,[
    ['保留现金，继续',back,true],
    ['转入应急金',reserve,false,state.cash<=0],
    ['管理定投',choosePlan,false]
  ]);
  reserveButton=$('actions').children[1];
  const label=document.createElement('label'),input=document.createElement('input');
  label.textContent='应急金转入金额';label.style.gridColumn='1/-1';
  input.id='slowReserveAmount';input.type='number';input.inputMode='decimal';input.min='0.01';
  input.max=state.cash;input.step='0.01';input.required=true;
  label.append(input);
  const data=$('eventData');
  data.append(label);
  usePaydayArt(data,title,'allocation',()=>{
    const summary=document.createElement('div');
    summary.className='payday-allocation-summary';
    summary.append(...data.querySelectorAll(':scope > .stat'));
    data.prepend(summary);
    label.className='payday-reserve-input';
    label.firstChild.replaceWith(Object.assign(document.createElement('span'),{textContent:'应急金转入金额'}));
    if(notice){
      const status=document.createElement('p');
      status.className='payday-allocation-status';
      status.setAttribute('role','status');
      status.textContent=notice;
      data.append(status);
    }
  });
  window.modalReturn=back;window.modalReturnDirect=true;
}
function renderDreamFund(){
  const j=journeyState(),dream=DreamGoals.selected(state);
  const income=journeyPassiveIncome(),expenses=state.expenses;
  const ratio=expenses>0?Math.max(0,Math.min(100,100*income/expenses)):0;
  const stage=j.win?'已通关':j.phase==='fast'?'快车道':income>expenses?'可进入快车道':'慢车道';
  const cost='实现费用 '+money(dream.target);
  const flow='被动收入 '+money(income)+' / 支出 '+money(expenses)+'/月';
  journeyCard.innerHTML='<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="24" fill="none" stroke="#82945b" stroke-width="5"/><circle cx="32" cy="32" r="8" fill="#315139"/></svg><span><strong>'+stage+'</strong><small>'+flow+
    '</small><i><b style="width:'+ratio+'%"></b></i><strong>'+batchEscape(dream.name)+'</strong><small>'+cost+'</small></span><span aria-hidden="true">›</span>';
  $('goalDeadline').textContent='实现费用';
  $('goal').textContent=stage+' · '+dream.name;
  $('dreamCard').style.display='block';
  $('dreamStage').textContent=stage;
  $('dreamCapital').textContent=cost;
  $('dreamDesc').textContent=dream.desc+' 进入快车道后，到达梦想格并支付费用。';
  $('dreamBtn').textContent=j.win?'查看通关记录':'查看梦想金';
}

const everydayOffers=monthlyOffers;
monthlyOffers=function(){
  if(journeyState().phase!=='fast')return everydayOffers();
  const old=state.monthlyOpportunities;
  // Entering phase two never grants a second purchase after a resolved monthly choice.
  if(old?.month===state.month&&(old.resolved||old.pool==='fast'))return old;
  state.offerSeed??=Math.floor(Math.random()*1000000);
  let seed=(state.offerSeed+state.month*7919+104729)>>>0;
  const rand=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296};
  const pool=[...FAST_PROJECTS];for(let i=pool.length-1;i>0;i--){const k=Math.floor(rand()*(i+1));[pool[i],pool[k]]=[pool[k],pool[i]]}
  state.monthlyOpportunities={month:state.month,pool:'fast',ids:pool.slice(0,3).map(p=>p.id),resolved:null};save();return state.monthlyOpportunities;
};
const everydayOpportunityMarkup=opportunityMarkup;
opportunityMarkup=function(){
  const offers=monthlyOffers();if(offers.pool!=='fast')return everydayOpportunityMarkup();
  if(offers.resolved)return '<div class="wl-panel"><h3>本月已处理：'+offers.resolved+'</h3><p>每月最多选择一个机会。下个月会有新的三项机会。</p><button data-v26="opportunityContinue" class="primary">继续月度确认 →</button></div>';
  return '<div class="wl-panel"><h3>快车道 · 大型项目</h3><p>现金收购，收入已扣项目运营预算。自筹贷款的月供仍在个人必要支出中另计。每月三选一或不选。</p></div><div class="wl-mini-grid">'+offers.ids.map(id=>{
    const p=FAST_PROJECTS.find(p=>p.id===id),shortfall=roundCash(p.cost-state.cash);
    return '<button class="wl-choice-card" data-v26="opportunity" data-key="'+id+'" aria-label="确认快车道 '+p.name+'" '+(state.cash<p.cost?'disabled':'')+'><strong>'+p.name+'</strong><b>'+money(p.cost)+'</b><small>'+p.desc+'</small><small>'+(p.rent?'月租金 ':'月营业收入 ')+money(p.rent||p.revenue)+'<br>运营预算 '+money(p.operating)+'/月<br>成功后净收入 '+money(p.cf)+'/月<br>落地成功率 '+Math.round(p.chance*100)+'%'+(p.chance<1?'<br>失败残值 '+money(p.cost*p.salvage):'')+'</small><span>'+(shortfall>0?'现金不足，还差 '+money(shortfall):'确认投资 →')+'</span></button>';
  }).join('')+'</div><button data-v26="opportunitySkip" class="wl-secondary">本月不投资，保留现金 →</button>';
};
const everydayTakeOpportunity=takeOpportunity;
function buyFastProject(id,back,mapOffers){
  const offers=mapOffers||monthlyOffers();if(offers.pool!=='fast'){everydayTakeOpportunity(id);return}
  const p=FAST_PROJECTS.find(p=>p.id===id);if(!p||offers.resolved||!offers.ids.includes(id))return;
  const snapshot=JSON.stringify(state);
  if(!spendConfirmed('fastInvestment',p.cost,{project:id}))return;
  const success=Math.random()<p.chance;
  const value=success?p.cost:roundCash(p.cost*p.salvage),cf=success?p.cf:0;
  const a={id:assetId(),name:p.name,kind:success?p.kind:'business',cost:p.cost,value,cf,fastTrack:true,fastProject:id,acquiredMonth:state.month};
  if(success&&p.delayMonths!=null){
    a.fastIncomeFrom=state.month+p.delayMonths;
    a.fastMonthlyIncome=p.cf;
    if(p.incomeMonths)a.fastIncomeUntil=a.fastIncomeFrom+p.incomeMonths;
    if(p.returnsPrincipal)a.fastReturnsPrincipal=true;
    a.cf=fastProjectMonthlyIncome(a,state.month);
  }
  if(a.kind==='rental')Object.assign(a,{purchasePrice:p.cost,mortgage:0,apr:.065,monthsLeft:0,payment:0,rent:p.rent,operating:p.operating});
  state.assets.push(a);
  if(mapOffers){
    journeyState().projectBoughtMonth=state.month;
    offers.receipt={project:id,price:p.cost,income:a.cf,starts:a.fastIncomeFrom,ends:a.fastIncomeUntil,periods:p.incomeMonths,success};
  }
  offers.resolved=p.name;offers.success=success;syncFinance();if(!persistDreamChange(snapshot,()=>{if(back)openFastBoardProjects('本次投资未保存，请重试。');else openFastProjects();}))return;render();
  const rows=[['投入',money(p.cost)],['资产当前价值',money(value)],['新增净收入',money(cf)+'/月']];
  if(back){showFastPurchaseReceipt(p,mapOffers?.receipt,back,rows);return;}
  if(success)showOpportunityCompletion(p,rows);
  else showEvent('快车道结果','项目整合未成功','现金已投入，资产按可出售残值入账；没有新增经营收入。',rows,[['继续',()=>completeMonthlyStep(8),true]]);
}
function showFastPurchaseReceipt(project,receipt,back=finish,legacyRows=[]){
  const details=!receipt||project.delayMonths==null?legacyRows:[
    ['已支付',money(receipt.price)],['本月净收入',money(receipt.income)],
    ['首笔收益月份',fastProjectMonthLabel(receipt.starts)],
    ...(receipt.periods?[['剩余期数',receipt.periods+' 期'],['到期月份',fastProjectMonthLabel(receipt.ends-1)]]:[])
  ];
  const parking=project.id==='fast-parking', doubleShops=project.id==='fast-double-shops';
  const charging=project.id==='fast-charging', laundry=project.id==='fast-laundry', storage=project.id==='fast-storage';
  const clinic=project.id==='fast-clinic-rental', solar=project.id==='fast-solar', kitchen=project.id==='fast-kitchen';
  const coldChain=project.id==='fast-cold-chain', cooling=project.id==='fast-cooling', rehab=project.id==='fast-rehab';
  const equipmentFinancing=project.id==='fast-equipment-financing', apartments=project.id==='fast-apartments', shops=project.id==='fast-shops';
  const logistics=project.id==='fast-logistics', digital=project.id==='fast-digital';
  const clinicEquity=project.id==='fast-clinic', commercial=project.id==='fast-commercial', breakfast=project.id==='fast-breakfast';
  const campusPrint=project.id==='fast-campus-print', waterStation=project.id==='fast-water-station';
  const carWash=project.id==='fast-car-wash', weekendMarket=project.id==='fast-weekend-market';
  const parcelLockers=project.id==='fast-parcel-lockers', petWash=project.id==='fast-pet-wash';
  const title=project.returnsPrincipal?'认购回执':parking?FAST_PARKING_CARD_TITLE:project.name;
  showEvent('快车道结果',title,receipt?.success===false?'项目整合未成功':'项目已确认',details,[[parking||doubleShops||charging||laundry||storage||clinic||solar||kitchen||coldChain||cooling||rehab||equipmentFinancing||apartments||shops||logistics||digital||clinicEquity||commercial||breakfast||campusPrint||waterStation||carWash||weekendMarket||parcelLockers||petWash?'继续':'继续走格',back,true]]);
  if(parking&&receipt?.success===true&&receipt.price===120000&&receipt.income===850&&receipt.starts===state.month){
    showApprovedPropertyReceipt(title,'parking-receipt-approved.webp?v=20261217-parking-matched-receipt1',receipt,[88.5,2.2,8.5,5.4],[27,84,46,10]);
  }else if(doubleShops&&receipt?.success===true&&receipt.price===180000&&receipt.income===1250&&receipt.starts===state.month){
    showApprovedPropertyReceipt(title,'double-shops-receipt-approved.webp',receipt,[87,2.7,10,6],[26.5,87.3,47,9.3]);
  }else if(charging&&receipt?.success===true&&receipt.price===180000&&receipt.income===0&&receipt.starts===state.month+1&&project.cf===1800){
    const summary='出资回执。已支付 $180,000，本月分账 $0，下月启用并在下月底首次分账，每月 $1,800。';
    showApprovedPropertyReceipt(title,'charging-receipt-approved.webp',receipt,[87.5,2.8,9.5,6],[20,86,60,10],summary);
  }else if(laundry&&receipt?.success===true&&receipt.price===220000&&receipt.income===0&&receipt.starts===state.month+1&&project.cf===1700){
    const summary='买入回执。已支付 $220,000，本月收入 $0，下月开业、下月底首次结算，每月净收入 $1,700。';
    showApprovedPropertyReceipt(title,'laundry-receipt-approved.webp',receipt,[87,3,9.5,6],[24,86,52,10],summary);
  }else if(storage&&receipt?.success===true&&receipt.price===260000&&receipt.income===1800&&receipt.starts===state.month){
    showApprovedPropertyReceipt(title,'storage-receipt-approved.webp',receipt,[88,3,8.5,6.5],[21.5,87,56.5,9.5]);
  }else if(clinic&&receipt?.success===true&&receipt.price===340000&&receipt.income===2300&&receipt.starts===state.month){
    showApprovedPropertyReceipt(title,'clinic-receipt-approved.webp',receipt,[87.7,3,8.5,6.5],[20.6,85.5,58.3,9.7]);
  }else if(solar&&receipt?.success===true&&receipt.price===420000&&receipt.income===2900&&receipt.starts===state.month){
    const summary='买入回执。已支付 $420,000，每月净收入 $2,900，首笔售电收益本月底结算。';
    showApprovedPropertyReceipt(title,'solar-receipt-approved.webp',receipt,[87.7,3,8.5,6.5],[20.4,85.4,58.7,10],summary);
  }else if(kitchen&&receipt?.success===true&&receipt.price===300000&&receipt.income===0&&receipt.starts===state.month+1&&project.cf===3000){
    const summary='出资回执。已支付 $300,000，本月分账 $0，下月开始供餐，下月底首次分账，下月起每月分账 $3,000。';
    showApprovedPropertyReceipt(title,'kitchen-receipt-approved.webp',receipt,[87.7,3,8.5,6.5],[20.4,85.5,59,10],summary);
  }else if(coldChain&&receipt?.success===true&&receipt.price===280000&&receipt.income===0&&receipt.starts===state.month+1&&receipt.periods===24&&project.cf===3600){
    const summary='订车回执。已支付 $280,000，本月收入 $0。四辆冷藏车下月交付后开始计租，租期两年，每月净收入 $3,600，首笔净租金在下月底结算。';
    showApprovedPropertyReceipt(title,'cold-chain-receipt-approved.webp',receipt,[87.7,3,8.5,6.5],[20.4,85.5,59,10],summary);
  }else if(cooling&&receipt?.success===true&&receipt.price===480000&&receipt.income===0&&receipt.starts===state.month+2&&project.cf===3600){
    const month=fastProjectMonthLabel(receipt.starts);
    const summary='出资回执。已支付 $480,000，当前安装中，预计 '+month+' 投运。安装与调试期收入 $0，投运后每月净收入 $3,600，首笔在投运当月底结算。';
    const date=Object.assign(document.createElement('span'),{className:'fast-cooling-receipt-month',textContent:month});
    date.setAttribute('aria-hidden','true');
    showApprovedPropertyReceipt(title,'cooling-receipt-approved.webp',receipt,[87.7,2.7,8.6,5.8],[18.8,85.5,61.5,9.5],summary,date);
  }else if(rehab&&receipt?.success===true&&receipt.price===360000&&receipt.income===0&&receipt.starts===state.month+2&&project.cf===4000){
    const month=fastProjectMonthLabel(receipt.starts);
    const summary='出资回执。已支付 $360,000，当前装修中，预计 '+month+' 开业。筹备期分账 $0，开业后每月分账 $4,000，首笔在开业当月底结算。';
    const date=Object.assign(document.createElement('span'),{className:'fast-rehab-receipt-month',textContent:month});
    date.setAttribute('aria-hidden','true');
    showApprovedPropertyReceipt(title,'rehab-receipt-approved.webp',receipt,[88,2.7,8.6,5.8],[18.6,86,62,9.2],summary,date);
  }else if(equipmentFinancing&&receipt?.success===true&&receipt.price===320000&&receipt.income===2400&&receipt.starts===state.month&&receipt.periods===24&&receipt.ends===receipt.starts+24){
    const dates=document.createDocumentFragment();
    const firstMonth=fastProjectMonthLabel(receipt.starts);
    const lastMonth=fastProjectMonthLabel(receipt.ends-1);
    for(const [position,month] of [['first',firstMonth],['last',lastMonth]]){
      const date=Object.assign(document.createElement('span'),{className:'fast-equipment-financing-month '+position,textContent:month});
      date.setAttribute('aria-hidden','true');
      dates.append(date);
    }
    const summary='园区设备融资。已支付 $320,000，首笔利息 $2,400，首次付息 '+firstMonth+'，到期 '+lastMonth+'，剩余 24 期。到期前不可提前退出，到期返还本金及最后一期利息。';
    showApprovedPropertyReceipt(title,'equipment-financing-receipt-approved.webp',receipt,[88,2.7,8.6,5.8],[18.1,86,62.5,9.4],summary,dates);
  }else if(apartments&&receipt?.success===true&&receipt.price===400000&&receipt.income===3200){
    const summary='买入回执。已支付 $400,000，资产当前价值 $400,000，新增月净收入 $3,200。';
    showApprovedPropertyReceipt(title,'apartments-receipt-approved.webp',receipt,[88,2.7,8.6,5.8],[18.1,86,62.5,9.4],summary);
  }else if(petWash&&receipt?.success===true&&receipt.price===90000&&receipt.income===0&&receipt.starts===state.month+1&&project.cf===680){
    const summary='买入回执。已支付 $90,000，本月净收入 $0，下月启用、下月底首次结算，每月净收入 $680。';
    showApprovedPropertyReceipt(title,'pet-wash-receipt-approved.webp',receipt,[88,2.7,8.6,5.8],[18,86.3,63,9],summary);
  }else if(parcelLockers&&receipt?.success===true&&receipt.price===85000&&receipt.income===0&&receipt.starts===state.month+1&&project.cf===650){
    const summary='买入回执。已支付 $85,000，本月净租金 $0，下月启用、下月底首次结算，每月净租金 $650。';
    showApprovedPropertyReceipt(title,'parcel-lockers-receipt-approved.webp',receipt,[88,2.7,8.6,5.8],[18,86.3,63,9],summary);
  }else if(weekendMarket&&receipt?.success===true&&receipt.price===75000&&receipt.income===0&&receipt.starts===state.month+1&&project.cf===580){
    const summary='买入回执。已支付 $75,000，本月净租金 $0，下月底首次结算，每月净租金 $580。';
    showApprovedPropertyReceipt(title,'weekend-market-receipt-approved.webp',receipt,[88,2.7,8.6,5.8],[18,86.3,63,9],summary);
  }else if(carWash&&receipt?.success===true&&receipt.price===110000&&receipt.income===0&&receipt.starts===state.month+1&&project.cf===850){
    const summary='买入回执。已支付 $110,000，本月净收入 $0，下月启用、下月底首次结算，每月净收入 $850。';
    showApprovedPropertyReceipt(title,'car-wash-receipt-approved.webp',receipt,[88,2.7,8.6,5.8],[18,86.3,63,9],summary);
  }else if(waterStation&&receipt?.success===true&&receipt.price===65000&&receipt.income===500&&receipt.starts===state.month){
    const summary='买入回执。已支付 $65,000，每月净收入 $500，首笔净收入本月底结算。';
    showApprovedPropertyReceipt(title,'water-station-receipt-approved.webp',receipt,[88,2.7,8.6,5.8],[18,86,63,9.4],summary);
  }else if(campusPrint&&receipt?.success===true&&receipt.price===95000&&receipt.income===0&&receipt.starts===state.month+1&&project.cf===700){
    const summary='买入回执。已支付 $95,000，本月净租金 $0，下月启用、下月底首次结算，每月净租金 $700。';
    showApprovedPropertyReceipt(title,'campus-print-receipt-approved.webp',receipt,[88,2.7,8.6,5.8],[18,86.3,63,9],summary);
  }else if(breakfast&&receipt?.success===true&&receipt.price===80000&&receipt.income===600&&receipt.starts===state.month){
    const summary='买入回执。已支付 $80,000，每月净收入 $600，首笔净收入本月底结算。';
    showApprovedPropertyReceipt(title,'breakfast-receipt-approved.webp',receipt,[88,2.7,8.6,5.8],[18,86,63,9.4],summary);
  }else if(commercial&&receipt?.success===true&&receipt.price===2500000&&receipt.income===20000){
    const summary='买入回执。已支付 $2,500,000，资产当前价值 $2,500,000，新增月净收入 $20,000。';
    showApprovedPropertyReceipt(title,'commercial-receipt-approved.webp',receipt,[88,2.7,8.6,5.8],[18,86,63,9.4],summary);
  }else if(logistics&&receipt?.success===true&&receipt.price===1200000&&receipt.income===9500){
    const summary='买入回执。已支付 $1,200,000，资产当前价值 $1,200,000，新增月净收入 $9,500。';
    showApprovedPropertyReceipt(title,'logistics-receipt-approved.webp',receipt,[88,2.7,8.6,5.8],[18.1,86,63,9.4],summary);
  }else if(digital&&receipt?.price===900000&&receipt.success===true&&receipt.income===8500){
    const summary='整合成功。已支付 $900,000，资产当前价值 $900,000，新增月净收入 $8,500。';
    showApprovedPropertyReceipt(title,'digital-success-approved.webp',receipt,[88,2.7,8.6,5.8],[17.7,84.5,64.5,9.6],summary);
  }else if(digital&&receipt?.price===900000&&receipt.success===false&&receipt.income===0&&project.salvage===.4){
    const summary='整合失败。已支付 $900,000，可出售残值 $360,000，新增月净收入 $0。';
    showApprovedPropertyReceipt(title,'digital-failure-approved.webp',receipt,[88,2.7,8.6,5.8],[17.7,85.5,65,10],summary);
  }else if(clinicEquity&&receipt?.price===1500000&&receipt.success===true&&receipt.income===12500){
    const summary='整合成功。已支付 $1,500,000，资产当前价值 $1,500,000，新增月净收入 $12,500。';
    showApprovedPropertyReceipt(title,'clinic-equity-success-approved.webp',receipt,[88,2.7,8.6,5.8],[17.7,84.5,64.5,9.7],summary);
  }else if(clinicEquity&&receipt?.price===1500000&&receipt.success===false&&receipt.income===0&&project.salvage===.6){
    const summary='整合失败。已支付 $1,500,000，可出售残值 $900,000，新增月净收入 $0。';
    showApprovedPropertyReceipt(title,'clinic-equity-failure-approved.webp',receipt,[88,2.7,8.6,5.8],[17.7,85.5,65,10],summary);
  }else if(shops&&receipt?.price===600000){
    if(receipt.success===true&&receipt.income===5000){
      const summary='整合成功。已支付 $600,000，资产当前价值 $600,000，新增月净收入 $5,000。';
      showApprovedPropertyReceipt(title,'shops-success-approved.webp',receipt,[88,2.7,8.6,5.8],[18.1,86.4,62.5,9.2],summary);
    }else if(receipt.success===false&&receipt.income===0&&project.salvage===.5){
      const summary='整合失败。已支付 $600,000，可出售残值 $300,000，新增月净收入 $0。';
      showApprovedPropertyReceipt(title,'shops-failure-approved.webp',receipt,[88,2.7,8.6,5.8],[18.1,86.1,62.5,9.3],summary);
    }
  }else{
    showFastProjectArt(project,'receipt',Object.fromEntries(details));
  }
}
function showApprovedPropertyReceipt(title,art,receipt,closePosition,nextPosition,summary,detail){

  if($('eventTitle').textContent!==title)return;
  const data=$('eventData'),actions=$('actions'),next=actions.querySelector('button');
  const frame=reviewedFrame('../fast-track/'+art,
    title+'。'+(summary||('买入回执。已支付 '+money(receipt.price)+'，每月净收入 '+money(receipt.income)+'，首笔净租金本月底结算。')));
  frame.classList.add('reviewed-floating-card','fast-parking-receipt');
  const picture=frame.querySelector('img');
  const display=()=>{
    if(!actions.contains(next)||$('eventTitle').textContent!==title)return;
    const close=Object.assign(document.createElement('button'),{type:'button',textContent:'关闭'});
    close.onclick=()=>$('eventClose').click();
    placeReviewedAction(frame,close,closePosition);
    placeReviewedAction(frame,next,nextPosition);
    if(detail)frame.append(detail);
    data.replaceChildren(frame);
    data.style.display='block';
  };
  if(picture.complete&&picture.naturalWidth)display();
  else picture.addEventListener('load',display,{once:true});
}
takeOpportunity=buyFastProject;
function openFastProjects(){
  if(journeyState().phase!=='fast'){openJourney();return}
  if(openFastMaturity(openFastProjects))return;
  if(DreamGoals.selected(state)&&typeof switchFastBoard==='function'&&!townPending())return switchFastBoard(true);
  showEvent('快车道','本月大型机会','阶段切换沿用本月最多一个机会的限制。',[],[['返回',finish,false]]);
  $('eventData').innerHTML=opportunityMarkup();$('eventData').style.display='block';
}
function fastIncomeCoverage(income=journeyPassiveIncome(),afterSale=false){
  if(!afterSale&&journeyState().projectSoldMonth==null)return true;
  const goal=DreamGoals.freedom(state);
  return income>=Math.max(state.expenses,goal.homeExpenses);
}
function openFastBoardProjects(notice=''){
  const owner=state,month=state.month,activeSlot=slot,move=state.town?.movement,j=journeyState();
  if(!move||move.resolved||townMoveType(move)!=='fastProjects')return openFastProjects();
  if(move.fastOffer?.resolved&&!move.fastOffer.receipt){
    const project=FAST_PROJECTS.find(p=>p.id===move.fastOffer.ids[0]);
    const asset=state.assets.findLast(a=>a.fastProject===project?.id&&a.acquiredMonth===move.month);
    if(project&&asset)return showFastPurchaseReceipt(project,{
      price:asset.cost,income:asset.cf,starts:asset.fastIncomeFrom,ends:asset.fastIncomeUntil,
      periods:project.incomeMonths,success:move.fastOffer.success
    });
  }
  if(move.fastOffer?.receipt){
    const receipt=move.fastOffer.receipt, project=FAST_PROJECTS.find(p=>p.id===receipt.project);
    if(project)return showFastPurchaseReceipt(project,receipt);
  }
  if(j.projectBoughtMonth===month||(state.monthlyOpportunities?.month===month&&state.monthlyOpportunities.resolved)){
    return showEvent('项目交易所','本月项目机会已处理','下个月更新报价。',[],[['继续走格',finish,true]]);
  }
  if(!move.fastOffer){
    const index=Math.floor(Math.random()*FAST_PROJECTS.length);
    const p=FAST_PROJECTS[index];
    move.fastOffer={pool:'fast',ids:[p.id],resolved:null};
    if(save()===false){delete move.fastOffer;return showEvent('项目交易所','报价未保存','请重试。',[],[['重试',()=>openFastBoardProjects(),true]]);}
  }
  const offers=move.fastOffer,p=FAST_PROJECTS.find(project=>project.id===offers.ids[0]);
  if(offers.resolved||!p)return showEvent('项目交易所','本次报价已处理','',[],[['继续走格',finish,true]]);
  const valid=()=>state===owner&&slot===activeSlot&&state.month===month&&state.town?.movement===move&&!move.resolved&&!offers.resolved;
  const rows=[['投入',money(p.cost)],['月净收入',money(p.cf)]];
  if(p.delayMonths==null)rows.push(['整合成功率',Math.round(p.chance*100)+'%']);
  else rows.push(['首次结算月份',fastProjectMonthLabel(month+p.delayMonths)]);
  const action=p.returnsPrincipal?'认购':p.id==='fast-cold-chain'?'订车':['fast-kitchen','fast-charging','fast-cooling','fast-rehab'].includes(p.id)?'出资':'买入';
  const shortfall=roundCash(p.cost-state.cash);
  const actions=[['确认'+action,()=>{if(valid())buyFastProject(p.id,finish,offers)},true,shortfall>0]];
  const approvedArt=FAST_APPROVED_QUOTE_ART[p.id];
  if(approvedArt&&shortfall>0){
    actions.push(['申请贷款',()=>{
      if(!valid())return;
      const amount=roundCash(p.cost-state.cash);
      const reopen=()=>{if(valid())openFastBoardProjects();};
      if(amount>0)openBankLoan(amount,{returnDirect:true,after:reopen});
      else reopen();
    },false]);
  }
  actions.push(['暂不'+action,finish,false]);
  const parking=p.id==='fast-parking';
  const title=parking?FAST_PARKING_CARD_TITLE:p.name;
  const description={
    charging:'园区想增设充电站，物业提供12个车位，邀请你出资购买并安装充电桩。本月安装，下月启用。运营商负责收费和维护，你分取60%的可分配利润。',
    parking:'附近住户长期按月租用固定车位。原经营者准备退休，想把停车场的经营权连同现有租约一起转让。接手后，住户照常租用车位，物业继续代收租金、巡查和维护。首笔净租金在买入当月底结算。',
    'double-shops':'房东准备搬去外地，打算把两间沿街铺面一起出售。一间租给早餐店，另一间租给洗衣店。买下后，两家店按原租约继续营业，物业代收租金、安排维护。首笔净租金在买入当月底结算。',
    laundry:'附近公寓住户多，共用洗衣机常要排队。正好有一间临街空铺出售，你可以把它改成扫码自助洗衣房。本月买铺、改装和安装设备，下月开业，下月底首次结算。',
    commercial:'业主打包出售一组商业物业，包括沿街商铺和楼上办公空间。买下后继续对外出租，租金扣除物业运营费用后计入每月净收入。',
    'clinic-equity':'你将买入一家社区诊所的运营股权。整合成功后，你可获得扣除人员和运营开支后的分配；若失败，仅保留投入的60%作为可出售残值，不再产生收入。',
    logistics:'你可以用现金整组买入仓储物业，继续对外出租。每月净租金已扣除运营费用和预期空置，物业市值随游戏经济变化。',
    shops:'你出资收购现有咖啡门店，整合采购、人员和运营。整合成功后，门店继续营业；若整合失败，只保留一半投入的可出售残值，不产生经营收入。',
    apartments:'你可以用现金整组买入这些小公寓，继续对外出租。每月净租金已扣除空置预留、税费、保险和维护准备金。',
    'equipment-financing':'园区包装厂想添置生产设备，向银行申请了设备贷款。你通过银行认购其中一部分，从本月底起每月收息，共24期。到期返还本金和最后一期利息，合计到账 $322,400。到期前无法提前退出。',
    rehab:'社区康复中心的预约已满，想增设康复训练室。你出资改造场地、添置设备，康复机构负责手续、人员和运营。本月装修，下月验收，再下月营业，营业当月底首次分账。',
    cooling:'园区新建两栋办公楼，现有供冷站需要扩容。你出资购买并安装制冷设备，运营商负责调试和日常运维，投运后按月支付设备使用费。本月安装，下月调试，再下月投运，投运当月底首次结算。',
    'cold-chain':'生鲜配送公司需要四辆冷藏车。你本月向厂家订车，下月交付后租给配送公司，租期两年。对方负责司机和油费，你承担保险和保养。首笔净租金在下月底结算。',
    kitchen:'餐饮公司接到新的园区团餐订单，邀请你出资改装厨房、添置设备。餐饮公司负责采购、供餐与配送。本月筹建，下月开始供餐并在下月底首次分账。',
    solar:'物流园的屋顶电站已并网，原业主准备转让。接手后，园区继续按原合同购电，维护公司负责巡检和维修。首笔净收入在买入当月底结算。',
    clinic:'社区里的家庭诊所租约还有四年。房东想出售铺面，诊所会按原租约继续营业。买下后，物业代收租金，房东负责建筑维护，诊所自付设备和运营费用。首笔净租金在买入当月底结算。',
    storage:'仓储院的业主准备退休，想把这处院子出售。附近几家小商户已租用库房存放货物。买下后，原有租约继续生效，管理公司代收租金、巡查并维修。首笔净租金在买入当月底结算。'
  }[approvedArt]||p.desc;
  showEvent('项目交易所',title,notice||description,rows,actions);
  if($('eventTitle').textContent!==title)return;
  const data=$('eventData');
  if(!approvedArt)showFastProjectArt(p,'quote');
  const gap=document.createElement('p');
  gap.className='fast-project-details wl-panel';
  gap.setAttribute('role','status');
  if(shortfall>0){
    gap.textContent='现金不足，还差 '+money(shortfall);
    data.append(gap);
  }
  if(approvedArt)showApprovedPropertyQuote(title,description,notice,gap,approvedArt);
}
function showApprovedPropertyQuote(title,description,notice,gap,art){
  const data=$('eventData'),actions=$('actions'),buttons=[...actions.querySelectorAll('button')];
  const artwork=['clinic','solar','kitchen','cold-chain','cooling','rehab','equipment-financing','apartments','shops','logistics','digital','clinic-equity','commercial','breakfast','campus-print','water-station','car-wash','weekend-market','parcel-lockers','pet-wash'].includes(art)&&gap.textContent?art+'-loan':art+'-quote';
  const frame=reviewedFrame('../fast-track/'+artwork+'-approved.webp',title+'。'+description);
  frame.classList.add('reviewed-floating-card','fast-parking-quote');
  if(art!=='parking')frame.classList.add('fast-'+art+'-quote');
  const picture=frame.querySelector('img');
  const display=()=>{
    if(!actions.contains(buttons[0])||$('eventTitle').textContent!==title)return;
    const close=Object.assign(document.createElement('button'),{type:'button',textContent:'关闭'});
    close.onclick=()=>$('eventClose').click();
    placeReviewedAction(frame,close,{'double-shops':[87,2.7,10,6],charging:[88,2.9,8,5.4],laundry:[87.5,2,9,6],storage:[87,2.7,10,6],clinic:[88,2.7,8,5.5],solar:[88,2.7,8,5.5],kitchen:[88,2.7,8,5.5],'cold-chain':[88,2.7,8,5.5],cooling:[88,2.7,8,5.5],rehab:[88,2.7,8,5.5],'equipment-financing':[88,2.7,8,5.5],apartments:[88,2.7,8,5.5],shops:[88,2.7,8,5.5],logistics:[88,2.7,8,5.5]}[art]||[89,2.3,8,5.2]);
    const controls=document.createElement('div');
    controls.className='fast-parking-actions';
    controls.append(...buttons);
    if(gap.textContent)frame.append(gap);
    frame.append(controls);
    data.replaceChildren(frame);
    if(notice){
      const message=document.createElement('p');
      message.textContent=notice;
      data.append(message);
    }
    data.style.display='block';
  };
  if(picture.complete&&picture.naturalWidth)display();
  else picture.addEventListener('load',display,{once:true});
}

function openFastMaturity(back){
  const item=state.lastSettlement?.fastProjectMaturities?.find(entry=>!entry.seen);
  if(!item)return false;
  const done=()=>{
    item.seen=true;
    if(save()===false){delete item.seen;return openFastMaturity(back);}
    clearModals();back();
  };
  showEvent('快车道','到期结算',item.name,[['返还本金',money(item.principal)],['最后一期利息',money(item.interest)],['本次合计到账',money(item.principal+item.interest)]],[['继续走格',done,true]]);
  showFastProjectArt(FAST_PROJECTS.find(p=>p.returnsPrincipal),'sale');
  window.modalReturn=done;
  window.modalReturnDirect=true;
  return true;
}
function openFastAssetManagement(){
  syncFinance();
  const listed=state.assets.filter(a=>a.fastTrack),j=journeyState(),owner=state,month=state.month,activeSlot=slot;
  const sold=j.projectSoldMonth===month;
  const valid=()=>state===owner&&slot===activeSlot&&state.month===month&&j.projectSoldMonth!==month;
  function preview(a){
    if(!valid()||!state.assets.includes(a))return;
    const after=roundCash(journeyPassiveIncome()-(a.cf||0));
    const quote=fastProjectSaleQuote(a)??a.value??a.cost;
    const shortfall=roundCash(Math.max(0,Math.max(state.expenses,DreamGoals.freedom(state).homeExpenses)-after));
    const rows=[
      ['原买入成本',money(a.cost)],['本次报价',money(quote)],['预计盈亏',money(quote-a.cost)],
      ...(shortfall?[['每月收入缺口',money(shortfall)]]:[]),
      ['每月减少的项目净收入',money(a.cf||0)],['出售后预计月净收入',money(after)],
      ['出售后预计收入覆盖',fastIncomeCoverage(after,true)?'仍覆盖必要支出':'低于必要支出']
    ];
    sellAsset(state.assets.indexOf(a),finish,rows);
    if($('eventType').textContent!=='出售预览'||$('eventTitle').textContent!==a.name)return;
    const data=$('eventData');
    const [confirm,cancel]=$('actions').children;
    const frame=fastAssetCard('sale','出售预览');
    const name=Object.assign(document.createElement('h3'),{className:'fast-asset-project-name',textContent:a.name});
    const art=fastAssetProjectArt(a);
    if(a.fastProject==='fast-pet-wash')art.classList.add('fast-asset-pet-sale-art');
    frame.append(name,art);
    const details=document.createElement('div');
    details.className='fast-asset-details';
    const rendered=[...data.querySelectorAll('.stat')].map(row=>[
      row.querySelector('.label').textContent,row.querySelector('.value').textContent
    ]);
    const amount=rendered.find(([label])=>label==='预计到账'||label==='需补足现金');
    const table=rendered.filter(([label,value])=>label!=='出售后预计收入覆盖'&&
      (!amount||label!==amount[0])&&!(label==='本次报价'&&amount?.[0]==='预计到账'&&value===amount[1]));
    if(amount)details.append(fastAssetRows([amount],'fast-asset-proceeds'));
    details.append(fastAssetRows(table));
    const coverage=rows.at(-1)[1];
    const status=Object.assign(document.createElement('p'),{className:'fast-asset-coverage',textContent:'出售后'+coverage});
    if(shortfall>0)status.classList.add('fast-asset-shortfall');
    details.append(status);
    frame.append(details,fastAssetFooter(confirm,cancel));
    data.replaceChildren(frame);
  }
  const rows=[['快车道持有项目',listed.length+' 个'],['项目每月净收入',money(fastCashFlow())],['本月出售额度',sold?'已使用':'剩余 1 次']];
  const actions=listed.map(a=>['出售 '+a.name,()=>preview(a),false,sold||a.fastReturnsPrincipal||a.fastIncomeFrom>month]);
  actions.push(['继续',finish,true]);
  const title='持有项目与退出';
  showEvent('资产管理处',title,'出售前可以查看实收金额和收入变化。',rows,actions);
  if($('eventTitle').textContent!==title)return;
  const [...buttons]=$('actions').children;
  const next=buttons.pop();
  const frame=fastAssetCard(listed.length===1?'single':'multiple',title);
  frame.append(fastAssetRows(rows));
  const heading=Object.assign(document.createElement('h3'),{className:'fast-asset-list-title',textContent:'已持有项目'});
  const list=document.createElement('ul');
  list.className='fast-asset-list';
  list.setAttribute('aria-label','已持有项目');
  if(!listed.length){
    list.append(Object.assign(document.createElement('li'),{className:'fast-asset-empty',textContent:'暂无快车道项目'}));
  }
  listed.forEach((asset,index)=>{
    const row=document.createElement('li');
    const name=Object.assign(document.createElement('strong'),{textContent:asset.name});
    const amount=Object.assign(document.createElement('span'),{textContent:money(fastProjectSaleQuote(asset)??asset.value??asset.cost)});
    const button=buttons[index];
    button.setAttribute('aria-label',button.textContent);
    button.textContent='出售';
    row.append(fastAssetProjectArt(asset),name,amount,button);
    list.append(row);
  });
  frame.append(heading,list,fastAssetFooter(next));
  $('eventData').replaceChildren(frame);
}
function fastAssetCard(face,title){
  const frame=document.createElement('section');
  frame.className='fast-asset-card fast-asset-'+face;
  frame.setAttribute('aria-label',title);
  const header=document.createElement('div');
  header.className='fast-asset-header';
  const picture=Object.assign(document.createElement('img'),{src:'./assets/fast-track/asset-management-'+face+'.webp',alt:title});
  const close=Object.assign(document.createElement('button'),{type:'button',className:'fast-asset-close',textContent:'关闭'});
  close.onclick=()=>$('eventClose').click();
  header.append(picture,close);
  frame.append(header);
  return frame;
}
function fastAssetRows(rows,className=''){
  const table=document.createElement('dl');
  table.className='fast-asset-values'+(className?' '+className:'');
  for(const [label,value] of rows){
    const row=document.createElement('div');
    row.append(Object.assign(document.createElement('dt'),{textContent:label}),
      Object.assign(document.createElement('dd'),{textContent:value}));
    table.append(row);
  }
  return table;
}
function fastAssetProjectArt(asset){
  const art=document.createElement('span');
  art.className='fast-asset-project-art';
  art.setAttribute('aria-hidden','true');
  const slug=FAST_APPROVED_QUOTE_ART[asset.fastProject];
  if(slug)art.style.backgroundImage='url("./assets/fast-track/'+slug+'-quote-approved.webp")';
  return art;
}
function fastAssetFooter(...buttons){
  const footer=document.createElement('div');
  footer.className='fast-asset-footer';
  footer.append(...buttons);
  return footer;
}
const journeyCard=document.createElement('button');journeyCard.id='wlJourney';journeyCard.type='button';journeyCard.setAttribute('aria-label','查看人生阶段');$('wlHeader').appendChild(journeyCard);journeyCard.onclick=openJourney;
function renderJourney(){
  if(!state)return;
  if(DreamGoals.selected(state))return renderDreamFund();
  const j=journeyState(),fast=j.phase==='fast',eligible=freedomEligible(),ratio=Math.max(0,Math.min(1,journeyPassiveIncome()/Math.max(1,state.expenses))),cf=fastCashFlow();
  journeyCard.innerHTML='<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27" fill="none" stroke="'+(fast?'#d5aa30':'#becbc6')+'" stroke-width="6"/><circle cx="32" cy="32" r="15" fill="none" stroke="'+(fast?'#a4b7af':'#3a9b8c')+'" stroke-width="6"/><circle cx="32" cy="'+(fast?'5':'17')+'" r="5" fill="#253d43"/></svg><span><strong>'+(j.win?'已通关 · 继续人生':fast?'阶段2 · 财务自由':'阶段1 · 积累资产')+'</strong><small>'+(fast?'快车道新增 '+money(cf)+' / $50,000.00 每月':'被动收入 '+money(journeyPassiveIncome())+' / 支出 '+money(state.expenses)+'/月')+'</small><i><b style="width:'+Math.round((fast?Math.max(0,Math.min(1,cf/FAST_CASHFLOW_TARGET)):ratio)*100)+'%"></b></i><small>'+(j.win?'点击查看通关记录':fast?(eligible?'实现梦想或达到新增收入目标':'现金流出现缺口，优先恢复覆盖'):eligible?'已符合条件，点击进入第二阶段':'点击查看双阶段规则')+'</small></span><span aria-hidden="true">›</span>';
  if(state.dreamFulfilment?.goal===state.lifeGoal){$('lifeGoalBar').style.width='100%';$('lifeGoalProgress').textContent='梦想已实现；当前财务数值仍按实际资产显示。'}
}
const renderJourneyBase=render;render=function(){renderJourneyBase();if(state)renderJourney()};
const finishJourneyBase=finish;finish=function(){finishJourneyBase();if(state&&!document.querySelector('.event-active')&&cashFlowWinReady())winJourney('cashflow','快车道新增 $50,000.00/月')};
const oldDreamButton=$('dreamBtn').onclick;$('dreamBtn').onclick=()=>{if(DreamGoals.selected(state))return openDreamFund();if(journeyState().phase==='fast')openDreamFulfilment();else oldDreamButton()};
renderJourney();

const unfinishedDreamStory=maybeDreamStory;maybeDreamStory=function(){if(state.dreamFulfilment?.goal===state.lifeGoal)return false;return unfinishedDreamStory()};
