// PT appointments, practice and the additional MHA credential share the hospital
// service clock, the normal monthly tuition ledger and the player's current pay.
window.RehabCareer=(()=>{
 'use strict';
 const skills=[
  {id:'assessment',name:'功能评估',energy:3},
  {id:'training',name:'康复训练',energy:5},
  {id:'tracking',name:'进度跟踪',energy:3}
 ];
 const salaries=[78000,85800,96096,120120],raises=[10,12,25];
 const cent=n=>Math.round(n*100)/100;
 const active=s=>!!s&&!s.retired&&!s.unemployedMonths&&HospitalCareers.roleFor(s.job)==='rehab-therapist';
 const xp=(s,i)=>Math.min(100,Math.max(0,Math.trunc(s.ptSkills?.[skills[i].id]?.xp)||0));
 const level=(s,i)=>Math.floor(xp(s,i)/20);
 function time(s){
  return {bonus:active(s)?level(s,2):0,used:s?.ptPractice&&s.ptPractice.month===s.month?s.ptPractice.hours:0};
 }
 function eventEffects(s,category,raw){
  const q={...raw};
  if(active(s)){
   if(category==='assessment'&&q.stress>0)q.stress=Math.max(0,q.stress-level(s,0));
   if(category==='training'&&q.energy<0)q.energy=Math.min(0,q.energy+level(s,1));
  }
  return q;
 }
 function blocked(s,i){
  if(!active(s))return '当前岗位无法练习';
  if(xp(s,i)>=100)return '已满级 Lv.5';
  if(timeReturnPending())return '请先完成强制回家结算';
  if(isRecoveryMonth(s)||s.health<30||unfinishedTreatment())return '康复期间暂停练习';
  if(currentCareerTime().free-necessaryPetCareHours()<2)return '可用自由时间不足';
  if(s.energy<skills[i].energy)return '能量不足';
  return '';
 }
 function practice(s,i,saveGame){
  const reason=blocked(s,i);
  if(reason)return {ok:false,reason};
  const before=xp(s,i),gain=Math.min(10,100-before);
  return CareerLearningRules.atomic(s,()=>{
   const records=s.ptSkills??={};
   (records[skills[i].id]??={}).xp=before+gain;
   s.ptPractice={month:s.month,hours:time(s).used+2};
   s.energy-=skills[i].energy;
   return {gain};
  },saveGame);
 }
 function plan(s){
  const stage=HospitalCareers.stageFor(s);
  if(stage?.id!=='rehab-therapist')return null;
  const index=stage.stages.indexOf(stage.current);
  const full=index<3&&level(s,index)===5,degree=index===2&&!!s.ptMHA;
  const required=(stage.current.months||0)-(full?6:0)-(degree?6:0);
  const worked=s.hospitalService?.job===s.job?s.hospitalService.months:0;
  const pending=s.pendingPTPromotion?.from===s.job?s.pendingPTPromotion:null;
  const licensed=!!s.licenses?.includes('PT');
  const eligible=!!stage.next&&active(s)&&licensed&&worked>=required&&!pending&&!s.pendingResignation&&!s.pendingJobChange;
  return {index,stage,full,degree,required,worked,pending,licensed,eligible};
 }
 const allowances=Object.freeze([0,0,10,15]);
 // Older saves only recorded whether the flat 5% was included.
 const paidPercent=s=>s.ptAllowanceApplied?(s.ptAllowancePercent??5):0;
 const allowanceFor=(s,index,month)=>s.ptMHA?.effectiveMonth<=month?allowances[index]:0;
 // Strip the already-paid supplement before applying another grade's raise.
 function calculatePay(s,promote,month,external=false){
  const {index}=plan(s);
  const annual=cent(s.salary*12)===s.annualSalary||cent(s.annualSalary/12)===s.salary?s.annualSalary:cent(s.salary*12);
  const base=cent(annual*100/(100+paidPercent(s)));
  const standard=promote?cent(base*(100+raises[index])/100):base;
  const next=external?cent(standard*110/100):standard;
  const percent=allowanceFor(s,index+Number(promote),month);
  const total=cent(next+cent(next*percent/100));
  return {annual,base:next,total,allowance:percent>0,percent,monthly:cent(total/12)};
 }
 function pay(s,promote=false,month=s.month){
  return calculatePay(s,promote,month);
 }
 function referralOffer(s,professorId){
  const q=plan(s);
  if(!q?.eligible||q.index!==2||!s.ptMHA?.id||!(s.ptMHA.effectiveMonth<=s.month)||
     s.forcedTimeReturn?.month===s.month||isRecoveryMonth(s)||
     !s.people?.some(p=>p.id===professorId&&p.relationshipRole==='teacher'&&
       p.mhaProfessor&&p.studyProjectId===s.ptMHA.id&&Number.isFinite(p.relation)&&p.relation>=80))return null;
  return {...calculatePay(s,true,s.month+1,true),professorId,to:q.stage.next.job,effectiveMonth:s.month+1};
 }
 function referralPending(s){
  const pending=s?.pendingPTPromotion;
  return !!pending?.referral&&pending.from===s.job&&active(s);
 }
 function queueReferral(s,offer){
  const current=offer&&referralOffer(s,offer.professorId);
  if(!current||current.effectiveMonth!==offer.effectiveMonth||current.to!==offer.to||
     current.total!==offer.total||!queue(s,current.to))return false;
  s.pendingPTPromotion.referral=current;
  return true;
 }
 function applyPay(s,q){
  s.annualSalary=q.total;s.salary=q.monthly;s.ptAllowanceApplied=q.allowance;s.ptAllowancePercent=q.percent;
 }
 function sync(s){
  if(HospitalCareers.roleFor(s.job)!=='rehab-therapist'){
   delete s.ptAllowanceApplied;delete s.ptAllowancePercent;delete s.pendingPTPromotion;return;
  }
  if(!active(s))return;
  const {index}=plan(s);
  // Pre-release promoted saves could retain the identical starting wage.
  if(!s.ptTerms&&index>0&&s.annualSalary===78000&&s.salary===6500){
   s.annualSalary=salaries[index];s.salary=s.annualSalary/12;
  }
  s.ptTerms=true;
  s.workHoursPerWeek=index===3?44:40;
  if(paidPercent(s)!==allowanceFor(s,index,s.month))applyPay(s,pay(s));
 }
 function queue(s,expected){
  const q=plan(s);
  if(!q?.eligible||q.stage.next.job!==expected||s.forcedTimeReturn?.month===s.month||isRecoveryMonth(s))return false;
  s.pendingPTPromotion={from:s.job,to:expected,effectiveMonth:s.month+1};
  return true;
 }
 function startMonth(s){
  const pending=s.pendingPTPromotion;
  if(pending&&pending.effectiveMonth<=s.month){
   delete s.pendingPTPromotion;
   if(active(s)&&pending.from===s.job&&plan(s).stage.next?.job===pending.to){
    applyPay(s,pending.referral||pay(s,true));
    s.job=pending.to;
    s.careerStartedAt=s.lastPromotionMonth=s.month;
    s.hospitalService={job:s.job,months:0};
    (s.timeline??=[]).push('晋升'+s.job);
   }
  }
  sync(s);
 }
 // Register after the generic degree ladder has been initialized. The MHA is
 // an additional master, never the next degree for every professional graduate.
 EducationPlans.routes.mha={name:'医疗管理硕士（MHA）',target:'master',cost:36000,tuition:36000,books:0,months:{mha:24},rates:{mha:24},units:576};
 const canEnroll=s=>active(s)&&!s.study&&!s.ptMHA&&s.licenses?.includes('PT')&&s.education==='professional';
 function graduate(s,month,defer){
  const st=s.study;
  const g=s.educationPlans.graduates.find(x=>x.id===st.id);
  g.field='mha';
  s.ptMHA={id:st.id,effectiveMonth:month+(defer?1:0)};
  s.study=null;
  (s.timeline??=[]).push('取得医疗管理硕士（MHA），保留 DPT 学位及 PT 执照。');
 }
 return {allowances,skills,active,plan,time,xp,level,blocked,practice,eventEffects,queue,referralOffer,referralPending,queueReferral,sync,pay,startMonth,canEnroll,graduate};
})();
