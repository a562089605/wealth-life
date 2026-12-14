function applyMonthlyHealthEffects(s,cycle){s.monthlyHealthEffects??={};if(s.monthlyHealthEffects[cycle])return s.monthlyHealthEffects[cycle];const energy=s.energy<20?5:s.energy<30?2:0,stress=s.stress>=80?5:s.stress>=70?2:0,before=s.health;s.health=Math.max(0,s.health-energy-stress);return s.monthlyHealthEffects[cycle]={cycle,energyPenalty:energy,stressPenalty:stress,healthChange:s.health-before};}
function monthlyRest(){if(state.extraRest?.month!==state.month)state.extraRest={month:state.month,entries:[]};return state.extraRest;}
function restMissing(){const missing=[];if(state.health<30||isRecoveryMonth(state))missing.push('低健康请执行医疗康复');const reserve=necessaryPetCareHours(),free=currentCareerTime().free;if(free<4)missing.push('自由时间不足4h');else if(free-4<reserve)missing.push('需保留必要宠物照护时间');return missing;}
function confirmExtraRest(cycle,count){
 if(state.month!==cycle||monthlyRest().entries.length!==count||restMissing().length)return false;
 const snapshot=JSON.parse(JSON.stringify(state));
 const before={energy:state.energy,stress:state.stress,health:state.health,happiness:state.happiness};
 state.energy=Math.min(100,state.energy+4);state.stress=Math.max(0,state.stress-2);state.health=Math.min(100,state.health+1);state.happiness=Math.min(100,state.happiness+1);
 monthlyRest().entries.push({energy:state.energy-before.energy,stress:state.stress-before.stress,health:state.health-before.health,happiness:state.happiness-before.happiness,hours:4});
 try{if(save()===false)throw Error('rest save failed');}catch(e){for(const k of Object.keys(state))delete state[k];Object.assign(state,snapshot);return false;}
 render();openExtraRest();return true;
}
function openExtraRest(){if(state.health<30||isRecoveryMonth(state))return openHealthTreatment();const cycle=state.month,count=monthlyRest().entries.length,missing=restMissing();showEvent('休息','额外休息4小时','每次4h：能量+4、压力−2、健康+1、幸福度+1；最高100。可重复安排，不自动执行。',[
 ['本月剩余时间',currentCareerTime().free+'h'],['费用','$0.00'],...(missing.length?[['尚缺',missing.join('；')]]:[])],[['确认休息4h',()=>confirmExtraRest(cycle,count),true,!!missing.length],['返回，不休息',finish,false]]);}
const restTimeBefore=currentCareerTime;currentCareerTime=function(){const t=restTimeBefore(),used=state.extraRest?.month===state.month?state.extraRest.entries.length*4:0;return {...t,free:Math.max(0,t.free-used),restHours:used};};
$('wellnessBtn').onclick=openExtraRest;


function canSchedulePriorityRest(){
 return state.energy<20&&currentCareerTime().free<4&&state.health>=30&&!isRecoveryMonth(state);
}

function priorityRestScheduled(){
 return state.priorityRest?.month===state.month+1;
}

function schedulePriorityRest(){
 if(priorityRestScheduled()||!canSchedulePriorityRest())return false;
 const previous=state.priorityRest;
 state.priorityRest={month:state.month+1};
 if(save()!==false)return true;
 if(previous)state.priorityRest=previous;
 else delete state.priorityRest;
 return false;
}

function applyPriorityRest(s){
 if(s.priorityRest?.month!==s.month)return;
 delete s.priorityRest;
 if(s.health<30||isRecoveryMonth(s)||currentCareerTime().free-necessaryPetCareHours()<4)return;
 const energy=Math.min(4,100-s.energy);
 s.energy+=energy;
 monthlyRest().entries.push({energy,stress:0,health:0,happiness:0,hours:4});
}

function openMonthLeave(){
 const owner=state,chosenSlot=slot,month=owner.month;
 const scheduled=owner.monthLeave?.month===month+1,active=isMonthOnLeave(owner);
 const hours=active?(owner.monthLeave.hours??scheduledCareerWeeklyHours(owner,month)*4):scheduledCareerWeeklyHours(owner,month+1)*4;
 const title=active?'本月正在请假':scheduled?'已安排请假':'请假一个月';
 const actions=scheduled||active?[]:[['确认请假',()=>{
  if(state!==owner||slot!==chosenSlot||state.month!==month||state.monthLeave?.month>=month)return;
  const previous=state.monthLeave;
  state.monthLeave={month:month+1};
  if(save()===false){
   if(previous)state.monthLeave=previous;
   else delete state.monthLeave;
   const notice=$('eventData').querySelector('[role="status"]');
   if(notice)notice.textContent='请假未保存，请重试。';
   return;
  }
  openMonthLeave();
 },true, hours<=0]];
 actions.push(['返回房屋',openRoom,false]);
 showEvent('请假安排',title,'',[],actions);
 if($('eventTitle').textContent!==title)return;
 if(!active){
  const mode=scheduled?'scheduled':'confirm';
  $('eventData').innerHTML='<section class="month-leave-card month-leave-approved" data-leave-face="'+mode+'">'+
   '<img src="assets/pages/month-leave/'+mode+'-face.webp" alt="">'+
   '<strong class="month-leave-hours" aria-label="下月自由时间增加 '+batchEscape(String(hours))+' 小时">+'+batchEscape(String(hours))+' 小时</strong>'+
   '<p class="month-leave-readable">下月请假一个月。工资与小费 $0.00，学历学习照常。自由时间由你安排，能量不自动恢复。</p>'+
   '<p class="month-leave-message" role="status">'+(hours<=0?'下月没有可请假的工作时数。':'')+'</p></section>';
  $('eventData').style.display='block';
  return;
 }
 $('eventData').innerHTML='<section class="month-leave-card">'+
  '<p>本月请假一个月。</p>'+
  '<dl><div><dt><span aria-hidden="true">▦</span> 本月自由时间</dt><dd>+'+batchEscape(String(hours))+' 小时</dd></div>'+
  '<div><dt><span aria-hidden="true">＄</span> 工资与小费</dt><dd>$0.00</dd></div>'+
  '<div><dt><span aria-hidden="true">▤</span> 学历学习</dt><dd>照常</dd></div></dl>'+
  '<p>可安排学习、兴趣爱好、休息或地图探索。</p>'+
  '<img src="assets/pages/month-leave/scheduled.webp" alt=""></section>';
 $('eventData').style.display='block';
}
