// V28 candidate: town navigation shares the existing state, ledger and settlement.
const TOWN_LEGACY_TYPES=['payday','opportunity','life','community','market','career','payday','growth','opportunity','life','career','opportunity','payday','community','market','growth','opportunity','life','payday','career','community','opportunity','market','growth'];
const TOWN_TYPES=['payday','opportunity','opportunity','lifeWork','opportunity','lifeWork','payday','opportunity','opportunity','lifeWork','opportunity','opportunity','payday','lifeWork','opportunity','lifeWork','opportunity','opportunity','payday','lifeWork','lifeWork','opportunity','opportunity','lifeWork'];
function townMoveType(move){return move.type || TOWN_LEGACY_TYPES[move.to];}
// Use the branch saved when rolling. Legacy saves used fixed career tiles.
function isTownCareerLanding(move){
 if(!move||move.resolved||move.month!==state.month||townMoveType(move)!=='career')return false;
 return move.tile==='lifeWork'?TOWN_TYPES[move.to]==='lifeWork':TOWN_LEGACY_TYPES[move.to]==='career';
}
const TOWN_ART='assets/career/town-stepping-stones/';
let townAnimating=false;
const TOWN_LABELS={payday:'发薪日',opportunity:'投资机会',market:'市场',life:'生活',growth:'学习成长',career:'职业',risk:'风险事件',community:'关系／社区'};
const TOWN_ICONS={payday:'＄',opportunity:'✦',market:'↗',life:'♥',growth:'书',career:'职',risk:'!',community:'友'};
let townVisible=false;
function townState(){return state.town??={version:1,position:0,rolls:0,movement:null,history:[]}}
function townPending(){return !!state?.town?.movement&&!state.town.movement.resolved}
function townEnabled(){return !!state?.townMode}
function townHousingBlocked(){
 syncFinance();
 const bill=livingBillQuote();
 if(bill.selected&&!bill.blocked&&bill.housing<=0)return false;
 window.openLifeOverview();
 return true;
}
function townStart(){if(townAnimating)return;if(window.leaveTownRoom)return window.leaveTownRoom();}
function showTown(){if(state.requiredIncident)return openRequiredIncident();if(state.roomLocation==='home'&&window.leaveTownRoom)return window.leaveTownRoom();if(townHousingBlocked())return;townVisible=true;$('game').classList.remove('v24-running');clearModals();render();if(townPending())resumeTownMove()}
function originalMonthlyPlay(){if(townPending())return;state.townMode=false;townVisible=false;save();document.body.classList.remove('town-map');clearModals();render();startV24Turn(false)}
// 24 equally spaced paving positions on the illustrated winding street; indices keep old saves valid.
const TOWN_ROAD_POINTS=[{"x":31.667,"y":52.616},{"x":31.944,"y":46.657},{"x":27.917,"y":40.988},{"x":26.806,"y":34.884},{"x":32.639,"y":30.959},{"x":40.0,"y":29.36},{"x":47.639,"y":28.052},{"x":55.278,"y":29.215},{"x":62.917,"y":31.25},{"x":70.0,"y":33.43},{"x":76.944,"y":36.628},{"x":77.222,"y":42.006},{"x":74.722,"y":47.529},{"x":78.056,"y":53.052},{"x":77.222,"y":58.43},{"x":74.444,"y":63.808},{"x":69.444,"y":67.878},{"x":64.306,"y":70.494},{"x":58.333,"y":71.512},{"x":51.389,"y":72.384},{"x":44.167,"y":71.076},{"x":38.056,"y":69.041},{"x":33.056,"y":64.39},{"x":29.167,"y":59.157}];
// Keep tile indices in walking order, from the stone by the southwest bridge.
const FAST_BOARD_TYPES=[
 'fastProjects','fastAssets','fastProjects','payday','fastProjects','fastDream',
 'payday','fastProjects','fastAssets','payday','fastProjects','fastDream',
 'fastProjects','payday','fastProjects','fastAssets','fastProjects','fastDream',
 'payday','fastProjects','payday','fastAssets','fastProjects','fastDream'
];
const FAST_BOARD_POINTS=[
 [88,350],[102,286],[74,271],[57,251],[63,228],[77,208],
 [102,193],[132,183],[163,177],[195,173],[226,174],[259,177],
 [290,185],[319,195],[339,214],[351,232],[341,253],[318,272],
 [291,283],[260,291],[229,297],[198,297],[166,297],[134,294]
];
const FAST_BOARD_LABELS={fastProjects:'项目',fastAssets:'资产',payday:'发薪',fastDream:'梦想'};
const onFastBoard=()=>state?.town?.board==='fast'&&state.gameProgress?.phase==='fast';
function townPoint(i){
 if(!onFastBoard())return TOWN_ROAD_POINTS[((i%24)+24)%24];
 const [x,y]=FAST_BOARD_POINTS[i];return {x:x/416*100,y:y/520*100};
}
function townPaydayDistance(){
 const types=onFastBoard()?FAST_BOARD_TYPES:TOWN_TYPES;
 for(let d=1;d<=types.length;d++)if(types[(townState().position+d)%types.length]==='payday')return d;
}
function switchFastBoard(fast){
 if(!state||townPending()||townAnimating||state.gameOver?.final)return;
 if(fast&&state.gameProgress?.phase!=='fast')return;
 if(state.requiredIncident)return openRequiredIncident();
 if(state.roomLocation==='home'){
  leaveTownRoom();
  if(!townVisible)return;
 }
 const t=townState(),previous={...t},oldMode=state.townMode,oldLocation=state.roomLocation;
 if(onFastBoard()!==fast){
  if(fast){t.smallTownPosition=t.position;t.position=t.fastPosition??0;t.board='fast';}
  else{t.fastPosition=t.position;t.position=t.smallTownPosition??0;delete t.board;}
 }
 state.townMode=true;state.roomLocation='town';
 if(save()===false){state.town=previous;state.townMode=oldMode;state.roomLocation=oldLocation;return;}
 townVisible=true;clearModals();render();
}
function townCalendar(){return '第'+(Math.floor(state.month/12)+1)+'年 · 第'+(state.month%12+1)+'月'}
function openTownLiving(){showEvent('基本生活费','本月必要生活成本','',[],[['返回家中',townHome,false]]);$('eventData').innerHTML=livingMarkup().replace('data-v26="livingFund"','data-town="livingFund"').replace('保险在保险步骤确认；贷款月供请在财富步骤的还款卡确认。','保险可回家安排；月供在储蓄投资与贷款中确认。');$('eventData').style.display='block'}
function townCareerNotice(move){
 if(!move.careerNotice&&state.pendingCareerNotice){move.careerNotice=structuredClone(state.pendingCareerNotice);state.pendingCareerNotice=null;save()}
 const n=move.careerNotice;if(!n||n.acknowledged)return false;
 const acknowledge=()=>{n.acknowledged=true;save();clearModals();resumeTownMove();};
 showEvent('职业成长','经验与技能带来晋升',n.job+' 晋升到成长等级 '+n.rank+'。这次加薪已由原有职业系统计入，不会在确认时再加一次。',[['当前税前月薪',priceText(n.salary)],['生效时间','下次发薪按当前工资结算']],[['确认，继续行程',acknowledge,true]]);
 $('eventClose').hidden=true;
 window.modalReturn=acknowledge;
 window.modalReturnDirect=true;
 return true;
}
function renderTown(){
 const game=$('game');document.body.classList.toggle('town-map',townEnabled()&&townVisible&&!game.classList.contains('hidden'));
 if(!townEnabled()||!townVisible)return;game.classList.remove('v24-running');const t=townState();let box=$('townView');if(!box){box=document.createElement('section');box.id='townView';game.append(box)}
 const pos=townPoint(t.position),last=t.movement;
 $('wlFreeTimeValue').textContent=currentCareerTime().free+'h';
 const locked=townPending()||townAnimating||state.gameOver?.final;
 const die=last?.die||1;
 const hospitalRole=window.HospitalCareers.roleFor(state.job);
 const restaurantRole=Object.values(RESTAURANT_CAREERS).find(role=>role.job===state.job);
 const agent=['房产经纪人助理','持牌房产经纪人','资深房产经纪人','经纪团队负责人','房地产经纪公司负责人'].includes(state.job);
 const pawnArt=agent?'real-estate.webp':restaurantRole?'restaurant-'+restaurantRole.art+'.webp'
  : hospitalRole?'hospital-'+hospitalRole+'.webp'
  : globalThis.SchoolCareer?.role(state.job) ? 'teacher.webp'
  : 'barista.webp';
 if(onFastBoard()){
  box.innerHTML=`<div class="town-map-scene town-stepping-board fast-track-board">
   <img class="fast-board-art" src="assets/finance/fast-track-board-no-pawn.webp" alt="手绘快车道地图，二十四格环绕花园">
   ${FAST_BOARD_TYPES.map((type,i)=>{const pos=townPoint(i);return `<span class="fast-board-tile ${type}" style="left:${pos.x}%;top:${pos.y}%" role="img" aria-label="第 ${i+1} 格 ${FAST_BOARD_LABELS[type]}"></span>`;}).join('')}
   <span class="town-pawn fast-track-pawn" data-town-pawn style="left:${pos.x}%;top:${pos.y}%" aria-label="当前位置第${t.position+1}格"><img src="${TOWN_ART}${pawnArt}" alt=""></span>
   <img class="town-flight-die" data-town-flight alt="" hidden>
   <button type="button" class="fast-board-roll" data-town="roll" aria-label="掷骰子" ${locked?'disabled':''}>掷骰子</button>
   <button type="button" class="fast-board-return" data-town="fast-return" aria-label="返回起步小镇" ${locked?'disabled':''}>返回起步小镇</button>
   <span class="fast-board-face"><img src="${TOWN_ART}crystal-die-${die}.webp" alt="骰子 ${die} 点"></span>
  </div>${townPending()&&!townAnimating?'<button type="button" data-town="resume">继续处理当前事件</button>':''}`;
  return;
 }
 box.innerHTML=`<div class="town-toolbar"><b><img class="town-approved-title" src="assets/confirmed-20261128/town-title.webp?v=20261208-town-title1" alt="起步小镇"></b><details class="town-return-details"><summary>回家条件</summary><p class="town-return-rules">自由时间用完、幸福或能量低于 20、压力达到 80 或以上。<span>现金不足时，部分付费选项不可用。</span></p></details></div>
 <div class="town-map-scene town-stepping-board"><img src="assets/confirmed-20261128/town-board-no-pawn.webp" alt="沿碎石路环绕喷泉的二十四块手绘汀步石">
 <span class="town-pawn" data-town-pawn style="left:${pos.x}%;top:${pos.y}%" aria-label="玩家当前位置第${t.position+1}格"><img src="${TOWN_ART}${pawnArt}" alt=""></span>
 <img class="town-flight-die" data-town-flight alt="" hidden>
 <button class="town-map-assets-corner" type="button" data-town="holdings" ${locked?'disabled':''}>地图资产</button></div>
 <div class="town-roll-controls${state.gameProgress?.phase==='fast'?' town-roll-controls-with-fast':''}"><button type="button" class="town-crystal-button" data-town="roll" aria-label="掷骰子" ${locked?'disabled':''}><img src="${TOWN_ART}crystal-die-${die}.webp" alt="">掷骰子</button><button type="button" class="town-return-button" data-town="home" aria-label="返回房屋" ${locked?'disabled':''}><img src="assets/finance/bill-house.webp" alt="">回家</button>
 ${state.gameProgress?.phase==='fast'?`<button type="button" class="town-fast-entry-button" data-town="fast-enter" aria-label="进入快车道" ${locked?'disabled':''}><img src="${TOWN_ART}fast-signpost.webp" alt="">快车道</button>`:''}</div>
 ${townPending()&&!townAnimating?'<button type="button" data-town="resume">继续处理当前事件</button>':''}`;

}
function canDrawTownCareer(){
 return !!state.job&&!isMonthOnLeave(state)&&!state.retired&&!state.unemployedMonths;
}
function rollTown(){
 if(!townEnabled()||townAnimating||townPending()||document.querySelector('.event-active')||state.gameOver?.final)return;
 if(state.requiredIncident)return openRequiredIncident();
 if(townHousingBlocked())return;
 if(state.crisis&&state.crisis.ackMonth!==state.month)return showRecovery();
 const t=townState(),die=townDie(),from=t.position,fast=onFastBoard();
 const length=fast?FAST_BOARD_TYPES.length:TOWN_TYPES.length;
 const path=Array.from({length:die},(_,i)=>(from+i+1)%length);
 const prior=t.movement,to=path.at(-1),tile=fast?FAST_BOARD_TYPES[to]:TOWN_TYPES[to];
 const type=tile==='lifeWork'?'life':tile;
 const move={id:++t.rolls,die,from,to,path,type,...(tile==='lifeWork'?{tile,fiveCategoryDraw:true}:{}),dreamCrossed:fast&&path.some(i=>FAST_BOARD_TYPES[i]==='fastDream'),month:state.month,payExpected:type==='payday'?state.month+1:null,payDone:false,resolved:false};
 t.position=to;t.movement=move;
 if(save()===false){t.rolls--;t.position=from;t.movement=prior;return;}
 townAnimating=true;
 document.querySelectorAll('#townView button').forEach(button=>{button.disabled=true;});
 animateTownMove(move).catch(()=>{}).finally(()=>{
  townAnimating=false;
  if(state?.town?.movement!==move||!townVisible)return;
  render();resumeTownMove();
 });
}
function townDie(){
 const value=new Uint8Array(1);
 do{crypto.getRandomValues(value);}while(value[0]>=252);
 return value[0]%6+1;
}
async function animateTownMove(move){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const pawn=document.querySelector('[data-town-pawn]'),die=document.querySelector('[data-town-flight]');
 if(!pawn||!die)return;
 const faces=Array.from({length:6},(_,index)=>TOWN_ART+'crystal-die-'+(index+1)+'.webp');
 const result=faces[move.die-1];
 await Promise.all(faces.map(src=>{
  const preview=new Image();
  preview.src=src;
  return preview.decode().catch(()=>{});
 }));
 const position=(left,top,turns,scale=1)=>({
  left:left+'%',top:top+'%',transform:'translate(-50%,-50%) rotate('+turns+'turn) scale('+scale+')'
 });
 let faceIndex=0;
 die.src=faces[faceIndex];
 die.hidden=false;
 const cycling=setInterval(()=>{
  faceIndex=(faceIndex+1)%faces.length;
  die.src=faces[faceIndex];
 },90);
 try{
  await die.animate([
   position(-5,56,0,.84),
   {...position(24,35,.86,.96),offset:.42},
   position(45.4,55,1.76)
  ],{duration:1020,easing:'ease-out',fill:'forwards'}).finished;
 }catch(error){
  die.hidden=true;
  throw error;
 }finally{
  clearInterval(cycling);
  die.src=result;
 }
 try{
  await die.animate([
   position(45.4,55,1.76),
   {...position(48,52.1,1.9),offset:.42},
   position(50,55,2)
  ],{duration:460,easing:'ease-in-out',fill:'forwards'}).finished;
  await die.animate([{opacity:1},{opacity:1,offset:.78},{opacity:0}],{duration:760,fill:'forwards'}).finished;
 }finally{
  die.hidden=true;
 }
 for(const tile of move.path){
  const pos=townPoint(tile);
  const left=(parseFloat(pawn.style.left)+pos.x)/2+'%',top=(parseFloat(pawn.style.top)+pos.y)/2+'%';
  await pawn.animate([{left:pawn.style.left,top:pawn.style.top,translate:'0 0'},
   {left,top,translate:'0 -7px'},
   {left:pos.x+'%',top:pos.y+'%',translate:'0 0'}],{duration:230,easing:'ease-in-out'}).finished;
  pawn.style.left=pos.x+'%';pawn.style.top=pos.y+'%';
 }
}
function resumeTownMove(){
 const t=townState(),move=t.movement;if(townAnimating||!move||move.resolved)return;
 // Older saves can retain an already-paid incident. Its payment card cannot reopen.
 if(state.requiredIncident?.status==='paid')state.requiredIncident=null;
 if(state.requiredIncident)return openRequiredIncident();
 if(state.gameOver?.final)return showGameOver();
 if(townHousingBlocked())return;
 if(state.crisis&&state.crisis.ackMonth!==state.month)return showRecovery();
 if(move.payExpected&&state.month<move.payExpected)return previewTownPayday();
 if(move.payExpected){move.payDone=true;if(townCareerNotice(move)||openFastMaturity(resumeTownMove))return;}
 if(move.dreamCrossed&&!move.dreamHandled&&townMoveType(move)!=='fastDream'&&DreamGoals.selected(state)&&!journeyState().win&&state.cash>=DreamGoals.selected(state).target){
  const continueMove=()=>{
   move.dreamHandled=true;
   if(save()===false){move.dreamHandled=false;return resumeTownMove();}
   clearModals();resumeTownMove();
  };
  openDreamFund(continueMove);
  window.modalReturn=continueMove;
  return;
 }
 if(townMoveType(move)==='payday'){resolveTownMove();return}
 if(townMoveType(move)==='opportunity'&&move.month<state.month){
  const dismiss=()=>{
   if(state.town?.movement!==move||move.resolved)return;
   const result=CareerLearningRules.atomic(state,()=>{
    move.resolved=true;move.completedMonth=state.month;
    if(move.offers&&!move.offers.resolved)move.offers.resolved='已过期';
    return {};
   },save);
   clearModals();
   if(result.ok)render();
   else resumeTownMove();
  };
  showEvent('小镇','这次机会已过期','这张机会卡来自之前的月份。结束这次事件后，即可继续探索小镇。',[],[['结束旧机会，返回小镇',dismiss,true]]);
  window.modalReturn=()=>{clearModals();render();};
  window.modalReturnDirect=true;
  return;
 }
 openTownLanding();
}
function previewTownPayday(){
 const move=townState().movement,m=calcMetrics(),mapForecast=townMonthForecast(),remaining=roundCash(m.remainingCF+mapForecast);
 const settle=(allocate=false)=>{
  if(state.town?.movement!==move||state.month>=move.payExpected)return resumeTownMove();
  if(allocate)move.allocateSlowLane=true;
  else delete move.allocateSlowLane;
  clearModals();pending=false;
  state.turn={month:state.month,index:9,startCash:state.turn?.month===state.month?state.turn.startCash:state.cash};
  save();settleMonth();
 };
 const actions=[['确认结算本月',settle,true],['查看/支付贷款月供',openLoanPayments,false]];
 if(canAllocateSlowLane())actions.splice(1,0,['结算并分配资金',()=>settle(true),false]);
 showEvent(move.returnReason==='home'?'回家结算':'发薪日','核对本月收支','地图浮动收益按平均值估算，以月底实际到账为准。',[['本月税前工资',priceText(m.grossSalary)],...(m.serverPay?.supplement?[['其中：最低工资补差',priceText(m.serverPay.supplement)]]:[]),...(m.serverPay?.overtime?[['其中：加班费',priceText(m.serverPay.overtime)]]:[]),...(m.serverPay?[['其中：'+serverPayLabel(m.serverPay),priceText(m.serverPay.amount)]]:[]),...(m.schoolSkillAllowance?[['其中：技能津贴',priceText(m.schoolSkillAllowance)]]:[]),...(m.schoolAnnualBonus?[['其中：年度绩效奖',priceText(m.schoolAnnualBonus)]]:[]),['基础持续收支结余',priceText(m.monthlyCF)],['地图资产预计本月净收付',priceText(mapForecast)],['尚待月末收付',priceText(remaining)],['预计结算后现金',priceText(state.cash+remaining)]],actions);
 $('eventClose').hidden=true;
 if(move.returnReason!=='home'&&$('eventTitle').textContent==='核对本月收支'){
  $('eventTitle').closest('.event').dataset.townPayday='';
  showTownPaydayArtwork();
 }
}
function showTownPaydayArtwork(){
 const data=$('eventData'),actionBox=$('actions');
 const rows=[...data.querySelectorAll(':scope > .stat')];
 const buttons=[...actionBox.children];
 const total=rows.pop();
 const anchor=rows[0];
 if(!anchor||!total||buttons.length<2)return;

 const art=new Image(1024,1536);
 art.src='assets/confirmed-20261209/town-payday.png';
 art.alt='';
 art.decode().then(()=>{
  if(!data.contains(anchor)||!data.closest('.event-active[data-town-payday]'))return;
  const frame=document.createElement('section');
  frame.className='town-payday-art';
  frame.setAttribute('aria-label','发薪日 · 核对本月收支');
  const date=document.createElement('span');
  date.className='town-payday-date';
  date.textContent=$('eventMonth').textContent;
  const note=document.createElement('p');
  note.className='town-payday-reader';
  note.textContent=$('eventDesc').textContent;
  const details=document.createElement('div');
  details.className='town-payday-details';
  details.tabIndex=0;
  details.setAttribute('role','region');
  details.setAttribute('aria-label','本月收支明细');
  details.append(...rows);
  total.classList.add('town-payday-total');
  total.querySelector('.label').classList.add('town-payday-reader');

  const settle=buttons.shift(),loans=buttons.pop(),allocation=buttons[0];
  settle.className='town-payday-action town-payday-settle';
  loans.className='town-payday-action town-payday-loans';
  if(allocation)allocation.className='town-payday-action town-payday-allocation';
  else frame.classList.add('town-payday-no-allocation');
  frame.append(art,date,note,details,total,settle);
  if(allocation)frame.append(allocation);
  frame.append(loans);
  if(allocation) data.replaceChildren(frame);
  else {
   const compact=document.createElement('div');
   compact.className='town-payday-compact';
   compact.append(frame);
   data.replaceChildren(compact);
  }
 },()=>{}); // The standard settlement preview remains usable if the card cannot load.
}
function resolveTownMove(){
 const t=townState(),m=t.movement;
 if(!m||m.resolved)return;
 m.resolved=true;
 m.completedMonth=state.month;
 if(!m.settlementOnly)t.history.push({id:m.id,die:m.die,to:m.to,month:state.month,type:townMoveType(m),offerId:m.offers?.ids?.[0]||null,outcome:m.offers?.resolved||null});
 save();render();
}
const offersBeforeTown=monthlyOffers;
const TOWN_SMALL_DEAL_LIMIT=3000;
function townOpportunityMove(){
 const move=state?.town?.movement;
 return townEnabled()&&move&&!move.resolved&&move.month===state.month&&townMoveType(move)==='opportunity'?move:null;
}
monthlyOffers=function(){
 const move=townOpportunityMove();
 return move?move.offers||{month:state.month,ids:[],resolved:null}:offersBeforeTown();
};
function drawTownOpportunity(move,deck){
 if(townOpportunityMove()!==move||move.offers)return;
 const fast=onFastBoard();
 const marketCards=TOWN_MARKET_CARDS.filter(card=>TOWN_MARKET_DEALS[card.id].unit||!townMarketHoldings().some(holding=>holding.deal===card.id));
 const pool=fast?FAST_PROJECTS:[...V26_OFFERS.map(smallOpportunityProject),...APPROVED_OPPORTUNITY_OFFERS,...marketCards,...TOWN_PROJECT_CARDS].filter(project=>
  !RETIRED_SMALL_OFFERS.has(project.id)&&smallOpportunityAvailable(project.id)&&
  !['volunteer','stall','microcompany'].includes(project.id)&&(deck==='small'?project.cost<=TOWN_SMALL_DEAL_LIMIT:project.cost>TOWN_SMALL_DEAL_LIMIT));
 const recent=new Set(townState().history.filter(x=>x.offerId).slice(-3).map(x=>x.offerId));
 const fresh=pool.filter(project=>!recent.has(project.id)),available=fresh.length?fresh:pool;
 const seed=townMarketRoll(move);
 const project=available[(seed>>>0)%available.length];
 move.offers={month:state.month,deck,pool:fast?'fast':Object.hasOwn(TOWN_MARKET_DEALS,project.id)?'map-market':Object.hasOwn(TOWN_PROJECTS,project.id)?'map-project':'regular',ids:[project.id],resolved:null};
 if(move.offers.pool==='map-market'&&TOWN_MARKET_DEALS[project.id].unit){
  const holding=townMarketHoldings().find(item=>item.deal===project.id&&item.quantity>0);
  if(holding)move.offers.buyerQuote={holdingId:holding.id,price:townSecurityPrice(project.id,move,'sell',holding)};
  else {
   const deal=TOWN_MARKET_DEALS[project.id];
   move.offers.unitPrice=townSecurityPrice(project.id,move,'buy');
   if(deal.legacyPrice)move.offers.referencePrice=deal.price;
  }
 }
 if(save()===false){
  const pending=townOpportunityMove();
  if(pending?.id===move.id)delete pending.offers;
  if(fast)showEvent('快车道','机会尚未保存','请重试。',[],[['重试',()=>openTownOpportunity(),true]]);
  else openTownOpportunity('保存未成功，请重试。');
  return;
 }
 openTownOpportunity();
}
function openTownOpportunity(message=''){
 const move=townOpportunityMove();
 if(!move)return;
 if(!move.offers){
  if(journeyState().phase==='fast')return drawTownOpportunity(move,'fast');
  const leaseHolding=townLeaseCandidate(move);
  if(leaseHolding&&!move.marketQuote)return openTownLeaseOffer(move,leaseHolding);
  const quote=townMarketQuote(move);
  const holding=quote&&townMarketHoldings().find(item=>item.id===quote.holdingId);
  if(holding&&!TOWN_MARKET_DEALS[holding.deal].unit)return openTownMarketTrade(move,holding.deal,quote);
  const actions=[
   ['小机会',()=>drawTownOpportunity(move,'small'),false],
   ['大机会',()=>drawTownOpportunity(move,'big'),false]
  ];
  if((townMarketHoldings().length||townBusinessAssets().length||(state.smallOpportunityContracts||[]).some(item=>!item.cancelled)||townProjects().some(item=>item.status!=='closed')))actions.push(['地图资产',()=>openTownMarketHoldings(()=>openTownOpportunity()),false]);
  actions.push(['放弃这次机会',finish,false]);
  showEvent('投资机会','选择投资机会','',[],actions);
  if($('eventTitle').textContent!=='选择投资机会')return;
  const data=$('eventData');
  data.innerHTML='<div class="town-opportunity town-opportunity-picker">'+
   '<img class="town-opportunity-art" src="./assets/finance/bill-desk.webp" alt="">'+
   '<p>选一叠抽一张，再决定是否参与。</p>'+
   (message?'<p class="town-opportunity-notice" role="status">'+batchEscape(message)+'</p>':'')+'</div>';
  data.style.display='block';
  const picker=data.firstElementChild;
  const hasAssets=actions.length===4;
  picker.dataset.assets=hasAssets?'shown':'hidden';
  const deckCards=[
   ['小机会','savings',priceText(0)+'–'+priceText(TOWN_SMALL_DEAL_LIMIT)],
   ['大机会','bank','超过 '+priceText(TOWN_SMALL_DEAL_LIMIT)]
  ];
  deckCards.forEach(([label,image,amount],index)=>{
   const button=$('actions').children[index];
   const icon=document.createElement('img'),title=document.createElement('strong'),cost=document.createElement('small');
   icon.src='./assets/finance/'+image+'.webp';icon.alt='';
   title.textContent=label;cost.textContent=amount;
   button.classList.add('town-deck-choice');
   button.setAttribute('aria-label',label);
   cost.id='town-deck-amount-'+index;
   button.setAttribute('aria-describedby',cost.id);
   button.replaceChildren(icon,title,cost);
  });
  $('actions').lastElementChild.classList.add('town-deck-skip');
  if(hasAssets)$('actions').children[2].classList.add('town-deck-assets');
  return;
 }
 if(move.offers.pool==='map-project'&&!move.offers.resolved)return openTownProjectOffer(move,move.offers.ids[0]);
 if(move.offers.pool==='map-market'&&!move.offers.resolved)return openTownMarketTrade(move,move.offers.ids[0],move.offers.buyerQuote);
 const offer=move.offers,fast=offer.pool==='fast';
 const project=(fast?FAST_PROJECTS:[...V26_OFFERS,...APPROVED_OPPORTUNITY_OFFERS]).find(option=>option.id===offer.ids[0]);
 if(offer.resolved||!project)return finish();
 if(!fast&&SMALL_OPPORTUNITY_RULES[project.id])return openSmallOpportunity(move,offer,project,message);
 const owner=state,chosenSlot=slot,valid=()=>state===owner&&slot===chosenSlot&&townOpportunityMove()===move&&move.offers===offer&&!offer.resolved;
 const shortfall=roundCash(project.cost-state.cash);
 const blocked=fast?'':opportunityBlock(project);
 const deckTitle=fast?'快车道':offer.deck==='small'?'小机会':offer.deck==='big'?'大机会':'投资机会';
 const actions=[['确认参与',()=>{if(valid())takeOpportunity(project.id);},true,shortfall>0||!!blocked]];
 if(shortfall>0)actions.push(['申请贷款',()=>{
  if(!valid())return;
  openBankLoan(shortfall,{returnDirect:true,after:()=>{if(valid())openTownOpportunity();}});
 },false]);
 actions.push(['不参与，保留现金',()=>{
  if(!valid())return;
  offer.resolved='未选择';save();finish();
 },false]);
 showEvent(deckTitle,'投资机会',message,[],actions);
 if($('eventTitle').textContent!=='投资机会')return;
 const rows=[
  ['成功率',Math.round((fast?project.chance:opportunityChance(project))*100)+'%'],
  project.cf?['成功后净收入',priceText(project.cf)+'/月']:['成功后收入',priceText(project.reward)],
  ['失败可能损失',priceText(project.chance<1?(fast?project.cost*(1-project.salvage):project.cost-(project.recovery||0)):0)]
 ];
 if(project.recovery)rows.push([project.fallbackLabel||'未成功时转卖回收',priceText(project.recovery)]);
 if(project.successEffects)rows.push(['成功后状态变化',effectText(project.successEffects)]);
 if(project.hours)rows.push(['自由时间','−'+project.hours+' 小时']);
 if(project.effects)rows.push(['状态变化',effectText(project.effects)]);
 const data=$('eventData');
 data.innerHTML='<div class="town-opportunity">'+
  '<img class="town-opportunity-art" src="'+(project.art||'./assets/finance/bill-desk.webp')+'" alt="">'+
  '<h3>'+batchEscape(project.name)+'</h3><p>'+batchEscape(project.desc)+'</p>'+
  '<div class="town-opportunity-cost">投入 <strong>'+priceText(project.cost)+'</strong></div>'+
  '<dl>'+rows.map(([label,value])=>'<div><dt>'+batchEscape(label)+'</dt><dd>'+batchEscape(value)+'</dd></div>').join('')+'</dl>'+
  (project.hours&&project.reward?'<p>成功净赚 '+priceText(project.reward-project.cost)+(project.recovery?(project.fallbackNote?'。'+project.fallbackNote:'。滞销时清仓回收。'):'。未成功无报酬，已用成本照扣。')+'</p>':'')+
  (blocked?'<p>'+batchEscape(blocked)+'</p>':'')+
  (shortfall>0?'<p>还差 '+priceText(shortfall)+'，可申请银行贷款。</p>':'')+'</div>';
 data.style.display='block';
 data.scrollTop=0;
 if(['subscription-takeover','laundryshare','parking','website','community-solar'].includes(project.id)){
  const subscription=project.id==='subscription-takeover';
  const website=project.id==='website';
  const solar=project.id==='community-solar';
  const loan=shortfall>0;
  const positions=loan?[[11,89.1,29,6],[41,89.1,23,6],[65,89.1,24,6]]:
   [[13,89.1,40,6],[54,89.1,33,6]];
  const values=[[rows[0][1],[74,solar?62.7:subscription||website?64.3:67.65,15,2.6]]];
  if(loan)values.push(['还差 '+priceText(shortfall).replace(/\.00$/,''),[32,website?81.35:subscription||solar?84.7:83.55,36,3.15]]);
  if(blocked)values.push([blocked,[28,loan?87.6:84.7,44,loan?1.45:3.15]]);
  const summary=[project.name,project.desc,'投入 '+priceText(project.cost),...rows.map(row=>row.join(' ')),blocked].filter(Boolean).join('。');
  showReviewedTownProjectPage(project.id+'-'+(loan?'loan':'ready'),summary,
   [28,website||solar?11.1:13.15,44,2.65],positions,button=>{
    if(button.textContent==='申请贷款')button.textContent='贷款';
   },values);
  return;
 }
 if(['laundry-equipment','station-lockers','book-clearance'].includes(project.id)){
  const books=project.id==='book-clearance';
  const station=project.id==='station-lockers';
  const loan=shortfall>0;
  const positions=books?(loan?[[15.5,86.1,23.3,7.6],[40.1,86.1,18.9,7.6],[60.2,86.1,23.4,7.6]]:
   [[16.6,86.1,30.5,7.6],[49.1,86.1,34.4,7.6]]):station?(loan?[[12,86.5,24.5,8],[38,86.5,20.5,8],[60,86.5,26.8,8]]:
   [[14.3,86.5,33,8],[49.3,86.5,38,8]]):loan?[[10.8,85.2,26.3,10.2],[37.6,85.2,25.1,10.2],[63,85.2,26.5,10.2]]:
   [[10.5,85.1,40,10.3],[51,85.1,39,10.3]];
  const summary=[project.name,project.desc,'投入 '+priceText(project.cost),...rows.map(row=>row.join(' '))].join('。');
  if(blocked)$('eventDesc').textContent=[message,blocked].filter(Boolean).join('。');
  showReviewedTownProjectPage((books?'book-clearance-':station?'station-lockers-':'laundry-')+(loan?'loan':'ready'),summary,
   books?[33,9.8,34,2.8]:station?[34,3.75,33,3.2]:[65,6.8,26.5,4.2],positions,button=>{
   if(button.textContent==='申请贷款')button.textContent='贷款';
  },[[rows[0][1],books?[75.8,58.7,10,3.1]:station?[60.5,60.05,15,3.4]:[53.5,59.1,18,3.8]]]);
 }

}
function openTownLanding(){
 const move=townState().movement,type=townMoveType(move);
 if(type==='career'&&window.ChefPrepMapCards?.open(move))return;
 if(type==='career'&&window.NurseMapCards?.open(move))return;
 if(type==='career'&&move.relationshipLifeCard?.directorSupport)return window.RelationshipLifePages.open();
 if(type==='career'&&state.job==='护士长'&&!move.opened&&isTownCareerLanding(move)&&
    canDrawTownCareer()&&window.RelationshipLifePages?.canOpen()){
  const cards=window.RelationshipLifeCards,opts={careerSupport:true,save};
  const director=state.people?.find(p=>p.id===state.relationshipHome?.currentManagerId);
  if(cards.eligible(state,director,cards.cards['manager-experience'],opts)){
   if(cards.saveCard(state,'manager-experience',director.id,move.id,opts))return window.RelationshipLifePages.open();
   return showEvent('职业事件','暂未保存','请重试。',[],[['重新打开',()=>{clearModals();resumeTownMove();},true]]);
  }
 }
 if(type==='community'&&!move.opened&&window.RelationshipLifePages?.canOpen()&&
    window.RelationshipLifeCards?.drawRegular(state,move.id,{save})&&window.RelationshipLifePages.open())return;
 move.opened=true;save();
 if(type==='fastProjects')return openFastBoardProjects();
 if(type==='fastAssets')return openFastAssetManagement();
 if(type==='fastDream')return openJourney();
 if(type==='opportunity')return openTownOpportunity();
 if(type==='market'&&!move.type){if(openBuyerOffer())return;resolveTownMove();return}
 if(type==='growth'){showEvent('学习成长','投资自己','',[],[['查看学历计划',openEducation,true],['练习兴趣技能',()=>$('hobbyBtn').click(),false],['本次不安排',finish,false]]);$('eventData').innerHTML=learningCareerCard();$('eventData').style.display='block';return}
 if(type==='career'){
  if(canDrawTownCareer()&&(window.SchoolMapCards?.open(move)||window.DoctorMapCards?.open(move)||workplaceEvent()))return;
  if(move.tile==='lifeWork'){
   move.type='life';
   move.opened=false;
   move.careerDrawExhausted=true;
   if(save()===false){
    move.type='career';
    move.opened=true;
    delete move.careerDrawExhausted;
    showEvent('职业事件','暂未保存','请重试。',[],[['重新打开',()=>{clearModals();resumeTownMove();},true]]);
    return;
   }
   return openTownLanding();
  }
  resolveTownMove();return;
 }
 if(type==='life'){if(typeof openMapLife==='function')return openMapLife(move);$('lifestyleBtn').click();return}
 if(type==='community'){$('networkBtn').click();return}
 if(type==='risk'){requireIncident(state.carOwned?'车辆必要维修':'家用电器损坏',state.carOwned?420:180);return}
 resolveTownMove();
}
function townHome(){
 showEvent('在家','安排自己的生活','',[],[['住房',openHousing,true],['本月基本生活费',openTownLiving,false],['工作',openWorkAdjustment,false],['学习与技能',()=>{showEvent('学习与技能','职业与学习','先预览，再确认。',[],[['学历学习',openEducation,true],['兴趣练习',()=>$('hobbyBtn').click(),false],['返回',finish,false]]);$('eventData').innerHTML=learningCareerCard();$('eventData').style.display='block'},false],['生活',()=>$('lifestyleBtn').click(),false],['休息',()=>openExtraRest(),false],['关系',()=>$('networkBtn').click(),false],['保险',()=>openInsurance(),false],['储蓄投资与贷款',()=>{townVisible=false;clearModals();$('qAssets').click()},false],['返回小镇',()=>{clearModals();render()},false]]);
}
function openTownInsurance(){showEvent('保险','本月保障安排','',[],[['返回',finish,true]]);$('eventData').innerHTML=insuranceMarkup();$('eventData').style.display='block'}
const townRenderBefore=render;render=function(){townRenderBefore();renderTown()};
const townHeaderBefore=refreshCardHeader;refreshCardHeader=function(){townHeaderBefore();if(townEnabled())$('qNext').innerHTML='<span>⌂</span><small>小镇</small>'};
const townFinishBefore=finish;finish=function(){townFinishBefore();if(!townEnabled()||!townVisible||document.querySelector('.event-active'))return;const move=state.town?.movement;if(!move||move.resolved||townHousingBlocked())return;if(move.payExpected&&state.month<move.payExpected)return previewTownPayday();if(!move.opened)resumeTownMove();else resolveTownMove()};
const townMonthlyEventBefore=monthlyEvent;monthlyEvent=function(){if(townEnabled()){finish();return}townMonthlyEventBefore()};
const townSettlementBefore=settleMonth;settleMonth=function(){if(townEnabled()){const move=state.town?.movement;if(!move||move.resolved||!move.payExpected||state.month>=move.payExpected)return}townSettlementBefore()};
const townOpenBefore=openGame;openGame=function(){townVisible=!!state.townMode;townOpenBefore();if(townEnabled()&&townPending()){if(state.roomLocation==='home'&&window.leaveTownRoom){townVisible=false;return window.leaveTownRoom();}if(townHousingBlocked())return;clearModals();resumeTownMove()}};
const townShowBefore=showEvent;showEvent=function(type,title,desc,data=[],actions=[]){if(type==='读档成功'&&townEnabled()&&townPending())return;if(type==='START'){type='小镇起点';desc=state.job?'初始现金 $10,000.00，'+(isCoffeeRole(state.job)?'已入职咖啡师。':'开局已入职。')+'先确认住房，再安排本月生活、工作与学习；工资月末到账，不提前发放。':'初始现金 $10,000.00。先确认住房，再安排本月工作与学习。';actions=[['进入起步小镇',townStart,true],['开始本月安排',()=>{state.townMode=false;townVisible=false;clearModals();startV24Turn(false)},false]]}townShowBefore(type,title,desc,data,actions);
 $('eventType').closest('.card').toggleAttribute('data-town-opportunity',
  townEnabled()&&townVisible&&['小机会','大机会','投资机会','地图专用','快车道'].includes(type));
};
for(const id of ['qOverview','qCareer','qLife','qAssets']){const previous=$(id).onclick;$(id).onclick=()=>{townVisible=false;document.body.classList.remove('town-map');previous?.()}}
$('qNext').onclick=$('hubNext').onclick=()=>townEnabled()?showTown():continueLife();
$('wlResume').onclick=()=>{$('wlCloseMenu').click();if(townEnabled())showTown();else continueLife()};
const townMenu=document.createElement('button');townMenu.textContent='进入起步小镇';townMenu.onclick=()=>{$('wlCloseMenu').click();townStart()};document.querySelector('.wl-menu-items').append(townMenu);
document.addEventListener('click',e=>{const button=e.target.closest('[data-town]');if(!button)return;const action=button.dataset.town;if(action==='roll')rollTown();if(action==='resume'&&!townHousingBlocked())resumeTownMove();if(action==='home')townHome();if(action==='livingFund')fundShortfall(roundCash(Math.max(0,livingTotal()-(paymentReceipt().living||0))),openTownLiving);if(action==='monthly')originalMonthlyPlay();if(action==='holdings')openTownMarketHoldings(()=>{clearModals();render()});if(action==='stage')$('wlJourney').click();if(action==='fast-enter')switchFastBoard(true);if(action==='fast-return')switchFastBoard(false)});

function openTownSecurities(){showEvent('证券市场','查看证券产品','',[],V26_INSTRUMENTS.map(i=>[i.name,()=>i.id==='gold'&&window.FinancePages?FinancePages.gold(openTownSecurities):openInstrument(i.id),false]).concat([['离开市场',finish,true]]))}



const townPaydayStyles=document.createElement('style');
townPaydayStyles.textContent=`
#townView .town-stepping-board.fast-track-board{aspect-ratio:1122/1402;background:#f9ebcd;border-radius:18px;container-type:inline-size}
#townView .fast-track-board>.fast-board-art{width:100%;height:100%;display:block}
#townView .fast-board-tile{position:absolute;transform:translate(-50%,-50%);width:6%;height:3.3%;border-radius:45%;background:url("assets/finance/fast-track-board-no-pawn.webp") no-repeat;background-size:1666.67% 3030.30%;pointer-events:none}
#townView .fast-board-tile.fastProjects{background-position:63.042% 33.494%}
#townView .fast-board-tile.fastAssets{background-position:70.970% 35.085%}
#townView .fast-board-tile.payday{background-position:38.492% 33.494%}
#townView .fast-board-tile.fastDream{background-position:54.603% 32.897%}
#townView .fast-track-board>.fast-board-face{position:absolute;left:13.5%;top:87%;width:13.8%;height:11.9%;display:grid;place-items:center;background:#fff3d5 url("assets/finance/paper.webp") center/cover;border-radius:22%;pointer-events:none}
#townView .fast-board-face img{width:100%;height:100%;object-fit:contain}
#townView .fast-track-board>button{position:absolute;top:88%;height:10%;border:0;border-radius:20px;background:transparent;color:transparent;text-shadow:none;min-height:44px;box-shadow:none}
#townView .fast-track-board>button:disabled{cursor:default;background:#fff7dd66}
#townView .fast-board-roll{left:29%;width:33%}
#townView .fast-track-board>.fast-board-return{left:63%;width:30%;padding:0;background:#fff0c8 url("assets/finance/paper.webp") center/cover;border:1px solid #957027;color:#30462a;font-size:clamp(10px,3.35cqw,17px);font-weight:750;white-space:nowrap}
#townView .fast-track-board>button:focus-visible{outline:3px solid #315139}
#townView .fast-track-board>.fast-track-pawn{width:5%}
#townView .town-asset-controls {display:flex;justify-content:center;padding:6px 0 12px;}
#townView .town-asset-controls button {min-height:44px;padding:5px 16px;border:1px solid #b8ae85;border-radius:999px;background:#fbf2d8;color:#284836;font-size:.86rem;}

#game > .event.event-active[data-town-payday] {
 width:min(460px,calc(100vw - 24px))!important;
 max-height:calc(100dvh - 24px);
 overflow:auto;
 box-sizing:border-box;
 padding:14px;
 background:#fff3d6 url("assets/finance/paper.webp") repeat!important;
 border:2px solid #566d3d!important;
 border-radius:26px 23px 27px 24px!important;
 box-shadow:inset 0 0 0 4px #fff6dd,inset 0 0 0 5px #c6a052,0 8px 22px #33352145!important;
 color:#284531;
}
[data-town-payday] #eventType {
 background:#e1e8ba;color:#315538;border-radius:999px;font:18px WealthHand,sans-serif;
}
[data-town-payday] #eventTitle {
 margin:8px 0;text-align:center;color:#25492c;font:clamp(25px,7vw,38px)/1.2 WealthHand,serif;
}
#game > .event.event-active[data-town-payday] #eventDesc {
 display:block!important;margin:0 0 9px;font-size:13px;line-height:1.45;
}
[data-town-payday] #eventDesc::before {
 content:"";display:block;width:100%;aspect-ratio:2;margin-bottom:7px;border-radius:15px;
 background:url("assets/confirmed-20261128/finance-settlement.webp") center/cover no-repeat;
}
[data-town-payday] #eventData {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
[data-town-payday] #eventData .stat {
 min-width:0;margin:0;padding:8px;background:#f9e9b8;border:1px solid #b19a57;border-radius:13px;
}
[data-town-payday] #eventData .stat:is(:first-child,:last-child) {background:#e8edc7;border-color:#8b9f67}
[data-town-payday] #eventData .label {font-size:clamp(11px,3.1vw,14px);color:#415435}
[data-town-payday] #eventData .value {font-size:clamp(16px,4.4vw,22px);color:#25492c;overflow-wrap:anywhere}
#game > .event.event-active[data-town-payday] #actions {margin-top:10px;gap:6px}
#game > .event.event-active[data-town-payday] #actions button {
 border:1.5px solid #66794a;border-radius:999px;min-height:41px;
 background:#fff6df;color:#264a2e;font:clamp(16px,4.6vw,22px)/1.2 WealthHand,sans-serif;
}
#game > .event.event-active[data-town-payday] #actions button.primary {
 background:#ffcf56 url("assets/finance/paper.webp") repeat;background-blend-mode:multiply;
 border-color:#997025;font-weight:bold;
}

#game > .event.event-active[data-town-payday]:has(.town-payday-art) {
 padding:0 !important;
 border:0 !important;
 background:transparent !important;
 box-shadow:none !important;
 scrollbar-width:thin;
 scrollbar-color:#ac7842 transparent;
}
#game > .event.event-active[data-town-payday]:has(.town-payday-art) > :not(#eventData) {display:none !important}
#game > .event[data-town-payday] > #eventData:has(.town-payday-art) {
 display:block;
 margin:0;
 padding:0;
 max-height:none;
 overflow:visible;
 background:transparent;
}
.town-payday-art {
 position:relative;
 container-type:inline-size;
 color:#3e5128;
}
.town-payday-art > img {display:block;width:100%;height:auto;border-radius:12px}
.town-payday-compact {border-radius:12px}
.town-payday-reader {
 position:absolute;
 width:1px;
 height:1px;
 overflow:hidden;
 clip-path:inset(50%);
}
.town-payday-date {
 position:absolute;
 inset:2.1% 10.9% auto 61%;
 height:3.9%;
 display:grid;
 place-items:center;
 font:700 3.7cqw/1.1 WealthHand,KaiTi,serif;
 white-space:nowrap;
}
.town-payday-details {
 position:absolute;
 inset:43.3% 6% 33.5%;
 padding:0 1.5cqw;
 overflow:auto;
 overscroll-behavior:contain;
 scrollbar-width:thin;
 scrollbar-color:#ac7842 transparent;
}
#game > .event[data-town-payday] #eventData .town-payday-art .stat {
 background:transparent;
 border:0;
 border-radius:0;
 padding:1.45cqw 0;
}
#game > .event[data-town-payday] #eventData .town-payday-art .town-payday-details .stat {
 display:grid;
 grid-template-columns:minmax(0,1fr) auto;
 align-items:baseline;
 gap:2cqw;
 border-bottom:1px solid #c99d6473;
}
#eventData .town-payday-details .label {
 font:600 3.55cqw/1.22 WealthHand,KaiTi,serif;
}
#eventData .town-payday-art .value {
 color:#3e5128;
 font:700 3.7cqw/1.2 system-ui,sans-serif;
 font-variant-numeric:tabular-nums;
}
#eventData .town-payday-art .town-payday-total {
 position:absolute;
 inset:68.55% 7% 25.5% 42%;
 display:grid;
 align-items:center;
 justify-items:end;
}
#eventData .town-payday-total .value {font-size:4.6cqw}
#eventData .town-payday-art .town-payday-action {
 position:absolute;
 /* The illustrated bounds define these three hit areas. */
 min-height:0 !important;
 margin:0;
 padding:0;
 border:0;
 border-radius:999px;
 background:transparent !important;
 box-shadow:none;
 color:transparent !important;
}
.town-payday-settle {inset:76.4% 6% 17.2%}
.town-payday-loans {inset:90.5% 6% 4.1%}
#eventData .town-payday-art .town-payday-allocation {
 inset:83.8% 6% 10.5%;
 display:grid;
 place-items:center;
 color:#3e5128 !important;
 font:700 4.75cqw/1.1 WealthHand,KaiTi,serif;
}
.town-payday-compact {
 aspect-ratio:1024 / 1432;
 overflow:hidden;
}
.town-payday-no-allocation > img {clip-path:inset(0 0 16.75% 0)}
.town-payday-no-allocation::before {
 content:"";
 position:absolute;
 inset:83.25% 0 6.75%;
 background:url("assets/confirmed-20261209/town-payday.png") center bottom / 100% auto no-repeat;
 pointer-events:none;
}
#eventData .town-payday-no-allocation .town-payday-loans {inset:83.75% 6% 10.85%}
#eventData .town-payday-art :is(button,[tabindex]):focus-visible {
 outline:2px solid #526134;
 outline-offset:-2px;
}
`;
document.head.append(townPaydayStyles);
