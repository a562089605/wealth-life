// In-service residents get one draw per month on their first career landing.
(function(){
 'use strict';
 const handoff={
  hours:1,energyCost:2,stressCost:0,skillGain:5,restEnergy:3,
  id:'resident-night-handoff',title:'夜班交接',art:'night-handoff',
  story:'夜班终于结束了。完成常规交接后，接班医生想和你再讨论一下昨晚收治的一位复杂病例。',
  A:'留下来一起讨论病例，自由时间 −1 小时，能量 −2，临床判断 +5 XP，团队协作 +5 XP',
  B:'按时下班，回家休息，能量 +3，压力 −2'
 };
 const rounds={
  id:'resident-morning-rounds',title:'晨间查房',art:'morning-rounds',
  story:'带教医生在查房时突然提问，让你分析一位患者昨晚病情变化的原因。',
  A:'主动分享自己的判断，临床判断 +10 XP，压力 +2',
  B:'请带教医生进一步讲解，临床判断 +5 XP，压力 −1'
 };
 const family={
  id:'resident-family-update',title:'焦急的家属',art:'family-update',
  story:'患者同意你向家属介绍病情。面对迟迟没有出来的检查结果，家属焦急地询问接下来的治疗安排。',
  A:'耐心解释检查进度，安抚家属，沟通协调 +10 XP，压力 +2',
  B:'邀请带教医生一起沟通，沟通协调 +3 XP，团队协作 +3 XP'
 };
 const overtime={
  id:'resident-overtime',title:'帮忙加班',art:'overtime',
  hours:3,energyCost:6,stressCost:3,skillGain:10,restEnergy:2,
  story:'快到下班时间了，科室突然接收了几名新患者。同事忙得不可开交，希望你能留下来帮忙加班。',
  A:'留下来帮忙加班，自由时间 −3 小时，能量 −6，压力 +3，临床判断 +10 XP，团队协作 +10 XP',
  B:'婉拒请求，按时下班，能量 +2，压力 −2'
 };
 const letter={
  id:'resident-thank-you-letter',title:'患者的感谢信',art:'thank-you-letter',
  story:'一位康复出院的患者特意给医院寄来了一封感谢信，感谢你在住院期间给予的耐心照顾和专业帮助。',
  accept:'收下这份感谢，能量 +5，压力 −5，幸福度 +5'
 };
 const dispute={
  id:'resident-patient-dispute',title:'医患纠纷',art:'patient-dispute',
  story:'一位患者家属对治疗效果不满，在病房里情绪激动地质问你。尽管你耐心解释，对方仍然向医院提出了投诉。',
  accept:'调整心态，继续工作，能量 −5，压力 +8，幸福度 −5'
 };
 const cards=[handoff,rounds,family,overtime,letter,dispute];
 const isResidentCard=entry=>entry.type==='career'&&cards.some(card=>card.id===entry.offerId);
 // Older saves reused the completed career move for the trip home. Only
 // repair a matching resident roll, never an ordinary contact encounter.
 function restoreResidentReturn(town){
  const history=town?.history,move=town?.movement;
  if(!history?.length)return;
  const recorded=new Map();
  for(const entry of history){
   if(entry.id!=null&&isResidentCard(entry))recorded.set(entry.id,entry);
  }
  if(!recorded.size)return;
  const matches=entry=>{
   const prior=recorded.get(entry.id);
   return prior&&prior.to===entry.to&&prior.die===entry.die;
  };
  town.history=history.filter(entry=>!(entry.type==='career'&&entry.offerId==null&&
   entry.outcome==null&&matches(entry)&&entry.month===recorded.get(entry.id).month+1));
  if(!move||townMoveType(move)!=='career'||!matches(move))return;
  if(move.returnReason==='forced-time'&&move.payExpected){
   move.type='payday';
   move.settlementOnly=true;
  }else if(move.resolved){
   move.landingRecorded=true;
  }
 }
 const loadBefore=openGame;
 openGame=function(...args){
  restoreResidentReturn(state?.town);
  return loadBefore.apply(this,args);
 };
 const resident=()=>state.job===JOBS.doctor[0]&&!state.retired&&!state.unemployedMonths;
 const before=currentCareerTime;
 currentCareerTime=function(){
  const time=before(),used=state?.doctorMapTime;
  return used&&used.month===state.month?{...time,free:Math.max(0,time.free-used.hours)}:time;
 };
 function blocked(card){
  if(!card.hours)return '';
  if(currentCareerTime().free-necessaryPetCareHours()<card.hours)return '可用自由时间不足 '+card.hours+' 小时';
  if(state.energy<card.energyCost)return '能量不足 '+card.energyCost+' 点';
  return '';
 }
 function gainXP(skill,amount){
  const h=HospitalCareers,key=h.doctorSkills[skill].saveKey;
  (state[key]??={}).xp=Math.min(h.doctorSkillMaxXP,h.doctorSkillXP(state,skill)+amount);
 }
 function settle(move,card,choice){
  const draw=state.residentDraw;
  if(draw?.cycle!==state.month||draw.status!=='pending'||draw.eventId!==card.id||draw.moveId!==move.id)return false;
  draw.status='resolved';
  if(card===dispute){
   state.energy=Math.max(0,state.energy-5);
   state.stress=Math.min(100,state.stress+8);
   state.happiness=Math.max(0,state.happiness-5);
  }else if(card===letter){
   state.energy=Math.min(100,state.energy+5);
   state.stress=Math.max(0,state.stress-5);
   state.happiness=Math.min(100,state.happiness+5);
  }else if(card===family){
   gainXP('coordination',choice==='A'?10:3);
   if(choice==='A')state.stress=Math.min(100,state.stress+2);
   else gainXP('teamwork',3);
  }else if(card===rounds){
   gainXP('clinicalJudgment',choice==='A'?10:5);
   state.stress=Math.min(100,Math.max(0,state.stress+(choice==='A'?2:-1)));
  }else if(choice==='A'){
   state.energy-=card.energyCost;
   if(card.stressCost)state.stress=Math.min(100,state.stress+card.stressCost);
   if(state.doctorMapTime?.month!==state.month)state.doctorMapTime={month:state.month,hours:0};
   state.doctorMapTime.hours+=card.hours;
   gainXP('clinicalJudgment',card.skillGain);
   gainXP('teamwork',card.skillGain);
  }else{
   state.energy=Math.min(100,state.energy+card.restEnergy);
   state.stress=Math.max(0,state.stress-2);
  }
  move.resolved=true;
  move.landingRecorded=true;
  move.completedMonth=state.month;
  (state.town.history??=[]).push({id:move.id,die:move.die,to:move.to,month:state.month,
   type:'career',offerId:card.id,outcome:choice});
 }
 const unsavedDraws=new WeakMap();
 function monthlyDraw(move){
  if(state.residentDraw?.cycle===state.month)return state.residentDraw;
  // Pre-monthly saves may already have awarded a card in this cycle.
  if(state.town.history?.some(entry=>entry.month===state.month&&isResidentCard(entry)))return null;
  let draw=unsavedDraws.get(state);
  if(!draw||draw.slot!==slot||draw.record.cycle!==state.month||draw.record.moveId!==move.id){
   const hit=Math.random()<0.85;
   const eventId=hit?cards[Math.floor(Math.random()*cards.length)].id:null;
   draw={slot,record:{cycle:state.month,moveId:move.id,eventId,status:eventId?'pending':'none'}};
   unsavedDraws.set(state,draw);
  }
  const result=CareerLearningRules.atomic(state,()=>{state.residentDraw=draw.record;},save);
  if(!result.ok)return {saveFailed:true};
  unsavedDraws.delete(state);
  return state.residentDraw;
 }
 function open(move){
  if(!resident()||!townEnabled()||move.resolved||move!==state.town?.movement||
     move.month!==state.month||townMoveType(move)!=='career'||TOWN_TYPES[move.to]!=='career')return false;
  const draw=monthlyDraw(move);
  if(draw?.saveFailed){
   const owner=state,month=state.month,chosen=slot,pendingMove=state.town.movement;
   showEvent('暂未保存','职业事件尚未保存','请重试保存本次职业安排。',[],[['重试',()=>{
    if(state!==owner||slot!==chosen||state.month!==month||state.town?.movement!==pendingMove||pendingMove.resolved)return;
    clearModals();openTownLanding();
   },true]]);
   return true;
  }
  if(draw?.status!=='pending'||draw.moveId!==move.id)return false;
  const card=cards.find(item=>item.id===draw.eventId);
  if(!card)return false;
  const owner=state,month=state.month,chosen=slot;
  const dialog=document.createElement('dialog');
  dialog.className='resident-handoff';
  dialog.dataset.card=card.art;
  dialog.setAttribute('aria-label','住院医师 · '+card.title);
  dialog.innerHTML=`
   <img src="assets/career/hospital/doctor/${card.art}.gif" alt="${card.story}">
   ${card.accept
    ? `<button type="button" data-choice="accept">${card.accept}</button>`
    : `<button type="button" data-choice="A">A ${card.A}</button>
       <button type="button" data-choice="B">B ${card.B}</button>`}
   <output role="status"></output>`;
  const art=dialog.querySelector('img');
  art.onerror=()=>{
   dialog.classList.add('text-only');
   const story=document.createElement('p');
   story.textContent=card.title+' · '+art.alt;
   art.replaceWith(story);
  };
  const message=dialog.querySelector('output');
  const buttons=dialog.querySelectorAll('button');
  function refresh(){
   message.textContent=blocked(card);
   buttons[0].disabled=!!message.textContent;
  }
  dialog.oncancel=e=>e.preventDefault();
  function close(){dialog.close();dialog.remove()}
  document.querySelector('dialog.resident-handoff')?.remove();
  document.body.append(dialog);
  refresh();
  dialog.showModal();
  dialog.focus({preventScroll:true});
  for(const button of buttons)button.onclick=()=>{
   if(!dialog.isConnected||state!==owner||slot!==chosen||state.month!==month||
      state.town?.movement!==move||move.resolved||!resident())return;
   const choice=button.dataset.choice;
   if(choice==='A'&&blocked(card))return refresh();
   const result=CareerLearningRules.atomic(state,()=>settle(move,card,choice),save);
   if(!result.ok){
    // The transaction restores a deep copy, including the movement.
    move=state.town.movement;
    message.textContent=result.reason;
    return;
   }
   close();
   clearModals();
   finish();
  };
  return true;
 }
 window.DoctorMapCards={open};
})();
