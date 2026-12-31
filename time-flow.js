// Schedule follow-up integration. Recovery engine must provide isRecoveryMonth(s).
function timeReturnPending(){return !!state?.forcedTimeReturn&&state.forcedTimeReturn.month===state.month}
const timeBudgetBefore=currentCareerTime;
currentCareerTime=function(){const t=timeBudgetBefore();if(!state)return t;
 const recovery=typeof isRecoveryMonth==='function'&&isRecoveryMonth(state);
 if(state.health<30&&!recovery)return {...t,free:0,recoveryPending:true};
 if(!state.eventTimeLedger&&!recovery)return t;
 const a=allocateEventTimeDebt(state,{month:state.month,baseHours:t.baseFree,recovery:!!recovery});
 return {...t,free:recovery?0:Math.max(0,t.free-a.applied),timeDebtApplied:a.applied};};

const timeBeforeOpportunity=currentCareerTime;
currentCareerTime=function(){
 const time=timeBeforeOpportunity(),used=state?.opportunityTime;
 return used&&used.month===state.month?{...time,free:Math.max(0,time.free-used.hours)}:time;
};

function explorationReturnReasons(){const reasons=[];
 if(state.energy<20)reasons.push('能量低于20');
 if(state.stress>=80)reasons.push('压力达到80或以上');
 if(state.happiness<20)reasons.push('幸福度低于20');
 if(currentCareerTime().free<=0)reasons.push('本月自由时间已用完');
 return reasons;
}
function explorationStarted(){return townEnabled()&&state.town?.explorationMonth===state.month}
function unfinishedCareerGroup(){const r=shiftRecord();if(r?.status==='followup'&&!r.follow?.settled)return true;
 const move=state.town?.movement,active=move?.opened&&typeof isTownCareerLanding==='function'&&isTownCareerLanding(move);
 const b=typeof coffeeRecord==='function'?coffeeRecord():null;return !!active&&(r?.status==='pending'||b?.status==='pending');}
function markExplorationReturn(){if(!explorationStarted()||unfinishedCareerGroup())return false;
 const reasons=explorationReturnReasons();if(!reasons.length)return timeReturnPending();
 const prior=timeReturnPending()?state.forcedTimeReturn:null;
 state.forcedTimeReturn={month:state.month,id:prior?.id||'state-threshold',debt:prior?.debt||0,reasons:[...new Set([...(prior?.reasons||[]),...reasons])]};save();return true;
}
function openForcedTimeReturn(){if(!timeReturnPending())return false;
 const r=shiftRecord();if(r?.follow&&!r.follow.settled){openShiftFollow();return true;}
 // A saved, resolved assignment already has its history entry. Resume here
 // after an interrupted save without reapplying the choice or rolling again.
 const move=state.town?.movement,assignment=move?.relationshipLifeCard;
 if(move?.resolved&&assignment?.status==='resolved'&&assignment.month===state.month&&
    assignment.receipt?.revisionDebt&&assignment.kind==='teacher-03-revise-assignment'){
  townVisible=false;
  state.roomLocation='home';
  state.town.movement={id:move.id,to:state.town.position,die:0,type:'payday',month:state.month,
   settlementOnly:true,resolved:false,payExpected:state.month+1,returnReason:'forced-time'};
  clearModals();pending=false;
  state.turn={month:state.month,index:9,startCash:state.turn?.month===state.month?state.turn.startCash:state.cash};
  settleMonth();
  return true;
 }
 // Some older saves and map events only recorded the excess in the time ledger.
 const recordedDebt=Object.values(state.eventTimeLedger?.events||{})
  .filter(entry=>entry.month===state.month)
  .reduce((total,entry)=>total+(entry.remaining||0),0);
 const debt=Math.max(state.forcedTimeReturn.debt||0,recordedDebt);
 const reasons=state.forcedTimeReturn.reasons||['强制事件耗尽自由时间'];
 townVisible=false;save();showEvent('本月探索结束','返回房屋结算','当前事件已完成，本月探索结束。',[],[['返回房屋，结算本月',()=>{
 if(!timeReturnPending())return;
 const t=townState();if(!t.movement)t.movement={id:++t.rolls,to:t.position,die:0,month:state.month,resolved:false};
 // The landing already has a history entry. Settle the month without
 // reopening that event or consuming another roll.
 if(t.movement.landingRecorded){
  t.movement={id:t.movement.id,to:t.position,die:0,type:'payday',month:state.month,settlementOnly:true};
 }
 t.movement.resolved=false;t.movement.payExpected=state.month+1;t.movement.returnReason='forced-time';
 clearModals();pending=false;state.turn={month:state.month,index:9,startCash:state.turn?.month===state.month?state.turn.startCash:state.cash};save();settleMonth();
 },true]]);
 if($('eventTitle').textContent==='返回房屋结算')renderForcedReturn(reasons,debt);
 $('eventClose').hidden=true;return true;
}

function renderForcedReturn(reasons,debt){
 const illustrations={
  '能量低于20':'energy','压力达到80或以上':'stress','幸福度低于20':'happiness',
  '本月自由时间已用完':'time','健康过低，治疗已安排':'health'
 };
 const artwork=reasons.length>1?'multiple':illustrations[reasons[0]]||'event';
 const data=$('eventData');
 data.innerHTML=`<section class="forced-return-content">
  <img src="assets/forced-return/${artwork==='time'?'time-payday':artwork}.webp" width="450" height="280" alt="">
  <dl>
   <div><dt>返回原因</dt><dd>${reasons.map(reason=>'<span>'+batchEscape(reason)+'</span>').join('')}</dd></div>
   <div><dt>待扣自由时间</dt><dd>${batchEscape(String(debt))}h</dd></div>
  </dl>
 </section>`;
 data.style.display='block';
}
const timeFinishBefore=finish;finish=function(){markExplorationReturn();if(timeReturnPending()){clearModals();pending=false;openForcedTimeReturn();return;}return timeFinishBefore();};
const timeRollBefore=rollTown;rollTown=function(){if(document.querySelector('.event-active'))return;if(markExplorationReturn()||timeReturnPending())return openForcedTimeReturn();const reasons=explorationReturnReasons();if(reasons.length){showEvent('暂时不能出门','先在房屋调整状态',reasons.join('；')+'。本次没有推进月份。',[],[['返回房屋',townHome,true]]);return;}const before=state.town?.rolls||0;const result=timeRollBefore();if((state.town?.rolls||0)>before){state.town.explorationMonth=state.month;save();}return result;};
const timeResumeBefore=resumeTownMove;resumeTownMove=function(){if(timeReturnPending())return openForcedTimeReturn();return timeResumeBefore();};
const timeOpenBefore=openGame;openGame=function(){const result=timeOpenBefore();if(timeReturnPending())openForcedTimeReturn();return result;};

const timeShowTownBefore=showTown;showTown=function(){if(markExplorationReturn()||timeReturnPending())return openForcedTimeReturn();return timeShowTownBefore();};
