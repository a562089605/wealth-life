// Incremental adapter: existing Barista/Shift Lead selection and month-save transactions remain owners.
(function(){'use strict';const E=CareerEventRules,D=CareerEventData.cards,copy=x=>JSON.parse(JSON.stringify(x));
 const previousSave=save;save=function(){if(!state)return previousSave();try{const raw=localStorage.getItem(key(slot)),backup=key(slot)+'_before_career_events_20261116';if(raw&&localStorage.getItem(backup)===null)localStorage.setItem(backup,raw);const reviewBackup=key(slot)+'_before_career_review_20261117';if(raw&&localStorage.getItem(reviewBackup)===null)localStorage.setItem(reviewBackup,raw);return previousSave();}catch(e){return false;}};
 COFFEE_EVENTS.busy.desc=D['barista-busy'].story;COFFEE_EVENTS.departure.desc=D['barista-departure'].story;
 SHIFT_EVENTS.training.desc=D['shift-training'].story;SHIFT_EVENTS.acting.desc=D['shift-acting'].story;
 for(const [name,def]of Object.entries(SHIFT_EVENTS)){const d=D['shift-'+name];if(!d)continue;if(name!=='praise')def.choices=d.options.map(o=>({label:o.label,desc:o.description,effects:copy(o.effects),...(o.follow?{follow:o.follow}:{})}));else def.reward=copy(d.options[0].effects);}
 function context(){return {...coffeeQuoteContext(),calendarMonth:coffeeCalendar().month};}
 function failedRecord(){return {cycle:state.month,status:'blocked',saveFailed:true};}
 let mapDrawDepth=0;
 function mapLanding(){
  const m=state?.town?.movement;
  if(!townEnabled()||!m)return false;
  const role=CareerLearningRules.role(state.job);
  if(role==='barista'||role==='shiftLead')return isTownCareerLanding(m);
  return !m.resolved&&m.month===state.month&&TOWN_TYPES[m.to]==='career';
 }
 function noDrawRecord(){return {cycle:state.month,eventId:null,status:'none'};}
 function prepareQuotes(r,id){if(r.status!=='pending'||r.quotes)return r;const result=E.transaction(state,()=>{const q={...context(),...r.quoteContext,calendarMonth:r.calendarMonth||r.quoteContext?.month||coffeeCalendar().month};const definitions=id==='barista-cut'&&!r.cutFlowVersion?COFFEE_EVENTS.cut.choices.map((c,i)=>({label:c.label,effects:{hours:c.hours,paidHours:c.hours,tipFormula:'cut',energy:c.energy,stress:c.stress}})):D[id].options;r.quotes=definitions.map(o=>{const e=E.quote(state,o.effects,q);if(id.startsWith('barista-')&&!r.serviceXpAtMonthEnd&&e.service)e.service*=2;return {...e,label:o.label};});return {};},save);return result.ok?r:failedRecord();}
 const unsavedCoffeeDraws=new WeakMap();
 ensureCoffeeMonth=function(){
  if(!coffeeWorking())return coffeeRecord();
  const existing=coffeeRecord();
  if(existing)return prepareQuotes(existing,'barista-'+existing.eventId);
  if(!mapDrawDepth||!mapLanding())return noDrawRecord();

  let draw=unsavedCoffeeDraws.get(state);
  if(!draw||draw.cycle!==state.month||draw.slot!==slot){
   const q=context(),sampled=sampleCoffeeEvent(q.calendarMonth);
   const eventId=sampled==='cut'&&window.RelationshipLifeCards.showedExtraShifts(state)?null:sampled;
   const definition=eventId&&D['barista-'+eventId];
   const record={id:'barista-'+state.month,version:2,cycle:state.month,calendarMonth:q.calendarMonth,eventId,status:eventId?'pending':'none',quoteContext:q,cutFlowVersion:2,serviceXpAtMonthEnd:true,quotes:definition?definition.options.map(o=>({...E.quote(state,o.effects,q),label:o.label})):null,extraWages:0,extraTips:0,workHoursDelta:0,choice:null};
   draw={cycle:state.month,slot,record};
   unsavedCoffeeDraws.set(state,draw);
  }
  const result=E.transaction(state,()=>{coffeeData().monthly=draw.record;return {};},save);
  if(!result.ok)return failedRecord();
  unsavedCoffeeDraws.delete(state);
  return coffeeRecord();
 };
 ensureShiftMonth=function(){if(!shiftWorking())return shiftRecord();if(shiftRecord())return prepareQuotes(shiftRecord(),'shift-'+shiftRecord().eventId);if(!mapDrawDepth||!mapLanding())return noDrawRecord();const eventId=sampleShiftEvent(),q=context(),roll=Math.random(),result=E.transaction(state,()=>{const c=shiftData(),def=eventId&&D['shift-'+eventId];c.monthly={id:'shift-'+state.month,version:2,cycle:state.month,calendarMonth:q.calendarMonth,eventId,status:eventId?'pending':'none',quoteContext:q,followRoll:roll,choice:null,presented:false,mainApplied:false,followGenerated:false,follow:null,extraWages:0,extraTips:0,bonus:0,workHoursDelta:0,applied:[],receipts:[],quotes:def?def.options.map(o=>E.quote(state,o.effects,q)):null};return {};},save);return result.ok?shiftRecord():failedRecord();};
 function options(forced=false){return {free:currentCareerTime().free,reserve:typeof necessaryPetCareHours==='function'?necessaryPetCareHours():0,recovery:isRecoveryMonth(state),forced,save};}
 function addShift(r,phase,e){if(r.applied.includes(phase))return false;const actual=E.apply(state,e,{...r,storeId:E.storeKey(state)},phase);r.extraWages=roundCash((r.extraWages||0)+(e.wages||0));r.extraTips=roundCash((r.extraTips||0)+(e.tips||0));r.bonus=roundCash((r.bonus||0)+(e.bonus||0));r.workHoursDelta=(r.workHoursDelta||0)+(e.hours||0);r.applied.push(phase);r.receipts.push({phase,effects:actual});return true;}
 const retryRolls=new Map();
 function lockedRoll(r){if(Number.isFinite(r.followRoll))return r.followRoll;const k=key(slot)+':'+state.month+':'+r.eventId;if(!retryRolls.has(k))retryRolls.set(k,Math.random());return retryRolls.get(k);}
 function shiftFollow(r,type,roll){const level=r.managementLevelAtChoice??shiftLevel(),prob=type==='acting'?.4+level*.1:.5,success=roll<prob,id='shift-'+type+'-'+(success?'success':'failure'),def=D[id];return {type,success,probability:prob,managementLevel:level,title:def.title,desc:def.story,effects:E.quote(state,def.effects,{...r.quoteContext,calendarMonth:r.calendarMonth}),artId:id,settled:false};}
 resolveCoffeeEvent=function(cycle,id,index){const r=coffeeRecord();if(!coffeeWorking()||!r||r.cycle!==cycle||r.eventId!==id||r.status!=='pending'||r.mainApplied)return false;const e=r.quotes?.[index];if(!e)return false;const miss=E.guard(state,e,options());if(miss){CareerEventPages.message(miss);return false;}const result=E.transaction(state,()=>{if(id==='cut'&&index===1&&r.cutFlowVersion){r.mainApplied=true;r.choice='先与经理商量';r.follow={artId:'barista-cut-followup',effects:E.quote(state,D['barista-cut-followup'].effects,{...r.quoteContext,calendarMonth:r.calendarMonth}),settled:false};return {};}const immediateEffects={...e};if(r.serviceXpAtMonthEnd)delete immediateEffects.service;const actual=E.apply(state,immediateEffects,{...r,id:r.id||'barista-'+cycle},'main');if(r.serviceXpAtMonthEnd&&e.service)actual.service=e.service;r.status='resolved';r.choice=e.label||COFFEE_EVENTS[id].choices[index].label;r.extraWages=e.wages||0;r.extraTips=e.tips||0;r.workHoursDelta=e.hours||0;r.resolvedEffects=actual;return {};},save);if(!result.ok){CareerEventPages.message(result.reason);return false;}if(r.status==='resolved')finish();else CareerEventPages.barista();return true;};
 window.settleCoffeeCutFollow=function(cycle){const r=coffeeRecord();if(!coffeeWorking()||!r||r.cycle!==cycle||r.eventId!=='cut'||!r.follow||r.follow.settled||r.status!=='pending')return false;const e=r.follow.effects,miss=E.guard(state,e,options());if(miss){CareerEventPages.message(miss);return false;}const out=E.transaction(state,()=>{r.resolvedEffects=E.apply(state,e,{...r,id:r.id||'barista-'+cycle},'follow');r.extraWages=e.wages||0;r.extraTips=e.tips||0;r.workHoursDelta=e.hours||0;r.follow.settled=true;r.status='resolved';return {};},save);if(!out.ok){CareerEventPages.message(out.reason);return false;}finish();return true;};
 resolveShiftEvent=function(cycle,id,index,random){const r=shiftRecord();if(!shiftWorking()||!r||r.cycle!==cycle||r.eventId!==id||r.status!=='pending'||r.mainApplied)return false;const def=D['shift-'+id],o=def?.options[index];if(!o)return false;const e=r.quotes?.[index]||E.quote(state,o.effects,context()),miss=E.guard(state,e,options());if(miss){CareerEventPages.message(miss);return false;}const roll=lockedRoll(r),result=E.transaction(state,()=>{shiftData();r.id??='shift-'+cycle;r.applied??=[];r.receipts??=[];r.followRoll=roll;r.choiceIndex=index;r.choice=e.label||o.label;r.managementLevelAtChoice=shiftLevel();addShift(r,'main',e);r.mainApplied=true;if(o.follow){r.follow=shiftFollow(r,o.follow,roll);r.followGenerated=true;r.status='followup';}else r.status='resolved';r.presented=true;return {};},save);if(!result.ok){CareerEventPages.message(result.reason);return false;}CareerEventPages.shift();return true;};
 settleShiftFollow=function(cycle,id){const r=shiftRecord();if(!shiftWorking()||!r||r.cycle!==cycle||r.eventId!==id||!r.followGenerated||r.follow?.settled)return false;const e=r.follow.effects,miss=E.guard(state,e,options(id==='schedule'));if(miss){CareerEventPages.message(miss);return false;}const result=E.transaction(state,()=>{if(id==='schedule'&&e.hours>0){const entry=recordForcedEventTime(state,{id:'shift-schedule-follow',month:cycle,hours:e.hours,available:Math.max(0,currentCareerTime().free-necessaryPetCareHours())});r.follow.timeEntry=entry;if(entry.returnRequired)state.forcedTimeReturn={month:cycle,id:entry.id,debt:entry.debt};}addShift(r,'follow',e);r.follow.settled=true;r.status='resolved';r.presented=true;return {};},save);if(!result.ok){CareerEventPages.message(result.reason);return false;}CareerEventPages.shift();return true;};
 const oldTime=currentCareerTime;currentCareerTime=function(){const t=oldTime();if(isMonthOnLeave(state)||!E.runsStore(state))return t;const h=E.earned(state).hours;return {...t,free:Math.max(0,t.free-h),monthlyWork:(t.monthlyWork||180)+h,workHoursDelta:(t.workHoursDelta||0)+h};};
 const oldIncome=coffeeMonthlyIncome;coffeeMonthlyIncome=function(){const x=oldIncome();if(!x||!E.runsStore(state))return x;const e=E.earned(state);return {...x,extraWages:roundCash(x.extraWages+e.wages+e.bonus),eventWages:roundCash((x.eventWages||0)+e.wages),eventBonus:e.bonus,extraTips:roundCash(x.extraTips+e.tips),total:roundCash(x.total+e.wages+e.bonus+e.tips),workHoursDelta:x.workHoursDelta+e.hours,freeHours:currentCareerTime().free};};
 const oldFinalize=finalizeCoffeeMonth;finalizeCoffeeMonth=function(s){if(['manager','partner'].includes(s.careerIncome?.role))E.book(state,s.careerIncome.cycle);return oldFinalize(s);};
 const oldWorkplace=workplaceEvent;
 workplaceEvent=function(){
  const role=CareerLearningRules.role(state?.job);
  if(!mapLanding())return role?workplaceBeforeCoffee():oldWorkplace();
  if(role&&E.runsStore(state)){
   if(E.pending(state))return CareerEventPages.manager();
   const result=E.drawManager(state,options());
   if(!result.ok){
    showEvent('暂未保存','职业事件尚未保存',result.reason,[],[['重试',()=>{clearModals();openTownLanding();},true]]);
    return true;
   }
   if(result.record)return CareerEventPages.manager();
  }
  mapDrawDepth++;try{return oldWorkplace();}finally{mapDrawDepth--;}
 };
 const oldSettle=settleMonth;settleMonth=function(){
  if(state?.turn?.index===9&&state.housing&&state.housing!=='unselected'&&!state.gameOver&&!state.requiredIncident&&
   !document.querySelector('.event-active')&&!$('v242RE').classList.contains('open')){
   const bakery=E.bakeryResult(state);
   if(bakery){CareerEventPages.bakeryResult(bakery);return false;}
  }
  if(state&&!isRecoveryMonth(state)&&!state.requiredIncident&&!state.gameOver?.final){const role=CareerLearningRules.role(state.job);if(role&&E.runsStore(state)){
   if(E.pending(state)){CareerEventPages.manager();return false;}
   if(showDueMachine())return false;
  }if(state.turn?.index===9&&!document.querySelector('.event-active')&&(!townEnabled()||(state.town?.movement&&!state.town.movement.resolved&&state.town.movement.payExpected&&state.month<state.town.movement.payExpected))&&role&&(role==='barista'||role==='shiftLead')){const r=role==='barista'?ensureCoffeeMonth():ensureShiftMonth();if(r?.saveFailed){showEvent('暂未保存','职业安排尚未保存','请重试本次保存。',[],[['重试',()=>{clearModals();settleMonth();},true]]);return false;}}}return oldSettle();};
 function showDueMachine(){
  if(!state||state.requiredIncident||state.gameOver?.final||isRecoveryMonth(state)||
   !E.runsStore(state)||CareerLearningRules.role(state.job)!=='partner'||!E.machineLoanDue(state))return false;
  if(document.querySelector('.event-active'))return false;
  const result=E.drawManager(state,options());
  if(result.record)return CareerEventPages.manager();
  if(result.ok)return false;
  showEvent('暂未保存','咖啡机处理尚未保存',result.reason,[],[['重试',()=>{clearModals();showDueMachine();},true]]);
  return true;
 }
 const oldGame=openGame;
 openGame=function(){
  const result=oldGame();
  if(state&&!state.requiredIncident&&!isRecoveryMonth(state)&&E.runsStore(state)&&E.pending(state)){
   if(window.townPending?.()&&window.townHousingBlocked?.())return result;
   CareerEventPages.manager();
  }
  else showDueMachine();
  return result;
 };
 const oldFinish=finish;
 finish=function(){
  const result=oldFinish.apply(this,arguments);
  showDueMachine();
  return result;
 };
 const originalCareerHero=careerHero;careerHero=function(id){const d=D[id];return d?'<div class="career-hero career-event-hero"><img src="'+d.art+'" alt="" decoding="async"></div>':originalCareerHero(id);};
 window.CareerEventRuntime={options,addShift};
})();
