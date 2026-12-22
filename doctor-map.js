// Doctor stages share one monthly draw (residentDraw in existing saves).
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
 const mentoring={
  id:'attending-mentoring',title:'带教新人',art:'mentoring',hours:1,energyCost:2,
  story:'一位住院医师在处理复杂病例时遇到了困难，希望你能抽出时间，指导他梳理诊疗思路。',
  A:'耐心讲解，带他分析病例，自由时间 −1 小时，能量 −2，沟通协调 +10 XP，团队协作 +5 XP',
  B:'指出关键问题，让他先自行整理，团队协作 +3 XP'
 };
 const consultation={
  id:'attending-consultation',title:'疑难病例会诊',art:'consultation',
  hours:2,energyCost:4,bCost:{hours:3,energyCost:6},
  story:'一位患者的检查结果与临床表现并不完全吻合。为了进一步明确诊断，你需要决定下一步的处理方式。',
  A:'组织多学科会诊，自由时间 −2 小时，能量 −4，临床判断 +10 XP，团队协作 +10 XP',
  B:'独立复查病历和检查结果，自由时间 −3 小时，能量 −6，临床判断 +15 XP，压力 +4'
 };
 const insuranceReview={
  id:'attending-insurance-review',title:'保险审核',art:'insurance-review',
  hours:2,energyCost:4,bCost:{hours:1,energyCost:2},
  story:'医院保险专员通知你，患者的检查申请未获批准。保险公司要求进一步说明检查的医学必要性。',
  A:'亲自与保险公司的审核医生沟通，自由时间 −2 小时，能量 −4，压力 +3，沟通协调 +15 XP',
  B:'补充临床依据，交由保险专员申诉，自由时间 −1 小时，能量 −2，临床判断 +5 XP，团队协作 +5 XP'
 };
 const extraShift={
  id:'attending-extra-shift',title:'临时顶班',art:'extra-shift',hours:8,energyCost:12,
  story:'一位同事因突发状况无法值班，科室负责人询问你是否愿意临时顶班，并提供额外报酬。',
  A:'接受顶班，现金 +$1,200，自由时间 −8 小时，能量 −12，压力 +5，临床判断 +10 XP，团队协作 +5 XP',
  B:'婉拒，按原计划休息，能量 +5，压力 −3'
 };
 const annualAward={
  id:'attending-annual-award',title:'年度优秀医师',art:'annual-award',requiredMonths:12,
  story:'凭借出色的临床表现和良好的患者评价，你获得了医院颁发的年度优秀医师奖。',
  accept:'领取奖励，现金 +$1,000，幸福度 +10，压力 −5'
 };
 const lawsuit={
  id:'attending-medical-lawsuit',title:'医疗诉讼',art:'medical-lawsuit',hours:5,energyCost:8,
  story:'一位患者因治疗结果未达预期，对你提起了医疗诉讼。尽管医院法务部门和医疗责任保险公司已介入处理，你仍需花费时间配合调查。',
  accept:'配合调查，自由时间 −5 小时，能量 −8，压力 +10，幸福度 −5'
 };
 const invitedTalk={
  id:'senior-invited-talk',title:'受邀学术演讲',art:'invited-talk',hours:6,energyCost:8,
  story:'医院邀请你在区域医学会议上分享临床经验。你需要利用休息时间准备演讲材料。',
  A:'接受邀请，认真准备演讲，现金 +$800，自由时间 −6 小时，能量 −8，压力 +3，沟通协调 +10 XP，幸福度 +3',
  B:'婉拒邀请，享受休息时间，能量 +5，压力 −3'
 };
 const disagreement={
  id:'senior-treatment-disagreement',title:'诊疗方案分歧',art:'treatment-disagreement',
  hours:2,energyCost:4,bCost:{hours:1,energyCost:2},
  story:'一位独立执业医师对你的诊疗建议提出了不同意见。双方都认为自己的方案更适合患者。',
  A:'共同查阅最新医学指南，自由时间 −2 小时，能量 −4，临床判断 +10 XP，团队协作 +10 XP，幸福度 +2',
  B:'邀请另一位资深医师提供意见，自由时间 −1 小时，能量 −2，沟通协调 +5 XP，团队协作 +5 XP'
 };
 const peerReview={
  id:'senior-peer-review',title:'医学期刊审稿邀请',art:'peer-review',hours:4,energyCost:5,
  story:'一家医学期刊邀请你担任同行评审专家，对一篇与你专业相关的研究论文进行匿名评审。',
  A:'接受邀请，认真审阅论文，自由时间 −4 小时，能量 −5，压力 +2，临床判断 +15 XP，幸福度 +3',
  B:'婉拒邀请，保留个人时间，能量 +3，压力 −2'
 };
 const complexReferral={
  id:'senior-complex-referral',title:'疑难病例转诊',art:'complex-referral',
  hours:4,energyCost:6,bCost:{hours:2,energyCost:4},
  story:'一位外院医生将一名辗转多家医院、始终未能明确诊断的患者转诊给你，希望借助你丰富的临床经验找到病因。',
  A:'亲自深入研究病历，自由时间 −4 小时，能量 −6，压力 +3，临床判断 +20 XP',
  B:'组织多学科会诊，自由时间 −2 小时，能量 −4，压力 +1，临床判断 +5 XP，团队协作 +10 XP'
 };
 const studentGratitude={
  id:'senior-student-gratitude',title:'昔日学生的感谢',art:'student-gratitude',
  story:'多年前由你带教的一名住院医师，如今已成为独当一面的医生。今天，他特意回到医院，感谢你当年的悉心指导。',
  accept:'欣慰地接受感谢，幸福度 +8，压力 −5，团队协作 +10 XP'
 };
 const patientLoss={
  id:'senior-patient-loss',title:'老患者离世',art:'patient-loss',
  story:'一位由你长期负责治疗的患者因病情恶化离世。尽管你已经尽了全力，多年来建立的医患感情仍让你久久难以释怀。',
  accept:'整理心情，继续工作，能量 −5，压力 +8，幸福度 −8'
 };
 const backlog={
  id:'director-clinic-backlog',title:'门诊预约爆满',art:'clinic-backlog',
  hours:4,energyCost:6,bCost:{hours:2,energyCost:3},
  story:'近期门诊预约量激增，新患者已经需要等待六周才能就诊。运营主管找到你，希望尽快缩短患者的等待时间。',
  A:'协调团队增开晚间门诊，自由时间 −4 小时，能量 −6，沟通协调 +10 XP，团队协作 +10 XP，压力 +3',
  B:'重新调整门诊预约安排，自由时间 −2 小时，能量 −3，沟通协调 +10 XP'
 };
 const safetyReview={
  id:'director-safety-review',title:'医疗安全事件复盘',art:'safety-review',
  hours:4,energyCost:6,bCost:{hours:2,energyCost:3},
  story:'一位患者的异常检查结果未被及时跟进，幸好被同事发现，患者未受到伤害。作为科室负责人，你需要组织调查并改进流程。',
  A:'组织全科室复盘，完善跟进流程，自由时间 −4 小时，能量 −6，临床判断 +10 XP，团队协作 +15 XP，压力 +4',
  B:'与相关人员单独复盘，落实整改，自由时间 −2 小时，能量 −3，沟通协调 +10 XP，压力 +2'
 };
 const retention={
  id:'director-physician-retention',title:'优秀医师挽留',art:'physician-retention',
  hours:5,energyCost:6,bCost:{hours:2,energyCost:2},
  story:'科室里一位表现出色的医师收到了其他医院的高薪邀请，正在考虑离职。作为科室负责人，你希望留住这位骨干。',
  A:'向医院争取加薪和晋升机会，自由时间 −5 小时，能量 −6，沟通协调 +15 XP，团队协作 +10 XP，压力 +4',
  B:'尊重对方选择，提前安排交接，自由时间 −2 小时，能量 −2，团队协作 +10 XP，压力 +2'
 };
 const budgetCuts={
  id:'director-budget-cuts',title:'医院预算削减',art:'budget-cuts',
  hours:6,energyCost:8,bCost:{hours:2,energyCost:3},
  story:'医院面临财务压力，要求各科室削减运营开支。你需要在控制成本的同时，尽量保障医疗质量和团队利益。',
  A:'重新评估科室开支，争取保留人员配置，自由时间 −6 小时，能量 −8，沟通协调 +15 XP，团队协作 +15 XP，压力 +5',
  B:'暂缓非紧急设备更新计划，自由时间 −2 小时，能量 −3，沟通协调 +10 XP，压力 +3'
 };
 const departmentAward={
  id:'director-department-award',title:'科室荣获表彰',art:'department-award',requiredMonths:12,
  story:'在你的带领下，科室的患者满意度和医疗质量显著提升，荣获医院年度优秀科室奖。院方在表彰大会上对你的管理能力给予了高度肯定。',
  accept:'与团队分享这份荣誉，幸福度 +10，压力 −8，绩效奖金 +$3,000'
 };
 const downtime={
  id:'director-ehr-downtime',title:'医院系统瘫痪',art:'ehr-downtime',hours:5,energyCost:10,
  story:'医院的电子病历系统突然瘫痪，门诊工作陷入混乱。作为科室负责人，你不得不紧急协调团队启用纸质病历，并在系统恢复后组织核对和补录工作。',
  accept:'启动应急预案，协调恢复工作，自由时间 −5 小时，能量 −10，压力 +12，幸福度 −5'
 };
 const directors=[backlog,safetyReview,retention,budgetCuts,departmentAward,downtime];
 const seniors=[invitedTalk,disagreement,peerReview,complexReferral,studentGratitude,patientLoss];
 const residents=[handoff,rounds,family,overtime,letter,dispute];
 const attendings=[mentoring,consultation,insuranceReview,extraShift,annualAward,lawsuit];
 const isResidentCard=entry=>entry.type==='career'&&residents.some(card=>card.id===entry.offerId);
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
 function activeDeck(){
  if(state.retired||state.unemployedMonths)return null;
  if(state.job===JOBS.doctor[0])return residents;
  if(state.job==='独立执业医生')return attendings;
  if(state.job==='资深医生')return seniors;
  if(state.job==='科室负责人')return directors;
  return null;
 }
 const before=currentCareerTime;
 currentCareerTime=function(){
  const time=before(),used=state?.doctorMapTime;
  return used&&used.month===state.month?{...time,free:Math.max(0,time.free-used.hours)}:time;
 };
 function choiceCost(card,choice){
  return choice==='B'?card.bCost:card;
 }
 const gameYear=(month=state.month)=>Math.floor(month/12)+1;
 function playable(card){
  if(card===downtime&&state.doctorDowntimeYear===gameYear())return false;
  if(card===departmentAward)return state.hospitalService?.job===state.job&&
   state.hospitalService.months>=card.requiredMonths&&state.doctorDepartmentAwardYear!==gameYear();
  if(card===annualAward)return state.hospitalService?.job===state.job&&
   state.hospitalService.months>=card.requiredMonths&&state.doctorAwardYear!==gameYear();
  if(card===lawsuit){
   const year=gameYear();
   if(state.doctorLawsuitYear===year)return false;
   // Earlier local saves only recorded the settlement in town history.
   if(state.doctorLawsuitYear==null&&state.town.history?.some(entry=>
    entry.offerId===lawsuit.id&&entry.outcome==='accept'&&Number.isInteger(entry.month)&&gameYear(entry.month)===year))return false;
  }
  if(card.accept)return !blocked(card);
  return !card.bCost||!blocked(card)||!blocked(card.bCost);
 }
 function blocked(card){
  if(!card?.hours)return '';
  if(currentCareerTime().free-necessaryPetCareHours()<card.hours)return '可用自由时间不足 '+card.hours+' 小时';
  if(state.energy<card.energyCost)return '能量不足 '+card.energyCost+' 点';
  return '';
 }
 function gainXP(skill,amount,recipient=state){
  const remaining=Math.max(0,HospitalCareers.doctorSkillMaxXP-HospitalCareers.doctorSkillXP(recipient,skill));
  HospitalCareers.grantDoctorSkillXP(recipient,skill,amount);
  if(amount<=remaining)return;
  // Pool unused event XP across doctor skills and months within this save.
  const overflow=(recipient.doctorEventXpRemainder??0)+amount-remaining;
  recipient.doctorEventXpRemainder=overflow%5;
  recipient.happiness=Math.min(100,recipient.happiness+Math.floor(overflow/5));
 }
 function settle(move,card,choice){
  const draw=state.residentDraw;
  if(draw?.cycle!==state.month||draw.status!=='pending'||draw.eventId!==card.id||draw.moveId!==move.id)return false;
  draw.status='resolved';
  const cost=choiceCost(card,choice);
  if(cost?.hours){
   state.energy-=cost.energyCost;
   if(state.doctorMapTime?.month!==state.month)state.doctorMapTime={month:state.month,hours:0};
   state.doctorMapTime.hours+=cost.hours;
  }
  if(card===dispute||card===patientLoss){
   state.energy=Math.max(0,state.energy-5);
   state.stress=Math.min(100,state.stress+8);
   state.happiness=Math.max(0,state.happiness-(card===patientLoss?8:5));
  }else if(card===lawsuit){
   state.doctorLawsuitYear=gameYear();
   state.stress=Math.min(100,state.stress+10);
   state.happiness=Math.max(0,state.happiness-5);
  }else if(card===downtime){
   state.doctorDowntimeYear=gameYear();
   state.stress=Math.min(100,state.stress+12);
   state.happiness=Math.max(0,state.happiness-5);
  }else if(card===departmentAward){
   state.doctorDepartmentAwardYear=gameYear();
   state.cash+=3000;
   state.happiness=Math.min(100,state.happiness+10);
   state.stress=Math.max(0,state.stress-8);
  }else if(card===annualAward){
   state.doctorAwardYear=gameYear();
   state.cash+=1000;
   state.happiness=Math.min(100,state.happiness+10);
   state.stress=Math.max(0,state.stress-5);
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
  }else if(card===extraShift||card===invitedTalk){
   if(choice==='A'&&card===invitedTalk){
    state.cash+=800;
    state.stress=Math.min(100,state.stress+3);
    state.happiness=Math.min(100,state.happiness+3);
    gainXP('coordination',10);
   }else if(choice==='A'){
    state.cash+=1200;
    state.stress=Math.min(100,state.stress+5);
    gainXP('clinicalJudgment',10);
    gainXP('teamwork',5);
   }else{
    state.energy=Math.min(100,state.energy+5);
    state.stress=Math.max(0,state.stress-3);
   }
  }else if(card===studentGratitude){
   state.happiness=Math.min(100,state.happiness+8);
   state.stress=Math.max(0,state.stress-5);
   gainXP('teamwork',10);
  }else if(card===complexReferral){
   state.stress=Math.min(100,state.stress+(choice==='A'?3:1));
   gainXP('clinicalJudgment',choice==='A'?20:5);
   if(choice==='B')gainXP('teamwork',10);
  }else if(card===peerReview){
   if(choice==='A'){
    state.stress=Math.min(100,state.stress+2);
    gainXP('clinicalJudgment',15);
    state.happiness=Math.min(100,state.happiness+3);
   }else{
    state.energy=Math.min(100,state.energy+3);
    state.stress=Math.max(0,state.stress-2);
   }
  }else if(card===budgetCuts){
   state.stress=Math.min(100,state.stress+(choice==='A'?5:3));
   gainXP('coordination',choice==='A'?15:10);
   if(choice==='A')gainXP('teamwork',15);
  }else if(card===retention){
   state.stress=Math.min(100,state.stress+(choice==='A'?4:2));
   if(choice==='A')gainXP('coordination',15);
   gainXP('teamwork',10);
  }else if(card===safetyReview){
   state.stress=Math.min(100,state.stress+(choice==='A'?4:2));
   if(choice==='A'){
    gainXP('clinicalJudgment',10);
    gainXP('teamwork',15);
   }else gainXP('coordination',10);
  }else if(card===backlog){
   gainXP('coordination',10);
   if(choice==='A'){
    gainXP('teamwork',10);
    state.stress=Math.min(100,state.stress+3);
   }
  }else if(card===disagreement){
   if(choice==='A'){
    gainXP('clinicalJudgment',10);
    state.happiness=Math.min(100,state.happiness+2);
   }else gainXP('coordination',5);
   gainXP('teamwork',choice==='A'?10:5);
  }else if(card===insuranceReview){
   if(choice==='A'){
    state.stress=Math.min(100,state.stress+3);
    gainXP('coordination',15);
   }else{
    gainXP('clinicalJudgment',5);
    gainXP('teamwork',5);
   }
  }else if(card===consultation){
   gainXP('clinicalJudgment',choice==='A'?10:15);
   if(choice==='A')gainXP('teamwork',10);
   else state.stress=Math.min(100,state.stress+4);
  }else if(card===mentoring){
   if(choice==='A')gainXP('coordination',10);
   gainXP('teamwork',choice==='A'?5:3);
  }else if(choice==='A'){
   if(card.stressCost)state.stress=Math.min(100,state.stress+card.stressCost);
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
 // Each eligible annual event keeps its own share. Split the remainder evenly.
 function pickEvent(cards){
  const pool=cards.filter(playable);
  if(!pool.length)return null;
  const roll=Math.random();
  if(cards!==attendings&&cards!==directors)return pool[Math.floor(roll*pool.length)].id;
  const negative=cards===directors?downtime:lawsuit;
  const award=cards===directors?departmentAward:annualAward;
  const negativePct=pool.includes(negative)?3:0;
  const awardPct=pool.includes(award)?5:0;
  const ordinaryPct=100-negativePct-awardPct;
  if(roll>=(100-negativePct)/100)return negative.id;
  if(roll>=ordinaryPct/100)return award.id;
  const ordinary=pool.filter(card=>card!==negative&&card!==award);
  // An award alone must not absorb the probability of unaffordable choices.
  if(!ordinary.length)return null;
  return ordinary[Math.floor(roll/(ordinaryPct/100)*ordinary.length)].id;
 }
 const unsavedDraws=new WeakMap();
 function monthlyDraw(move,cards){
  if(state.residentDraw?.cycle===state.month)return state.residentDraw;
  // Pre-monthly saves may already have awarded a card in this cycle.
  if(state.town.history?.some(entry=>entry.month===state.month&&isResidentCard(entry)))return null;
  let draw=unsavedDraws.get(state);
  if(!draw||draw.cards!==cards||draw.slot!==slot||draw.record.cycle!==state.month||draw.record.moveId!==move.id){
   const eventId=Math.random()<0.85?pickEvent(cards):null;
   draw={slot,cards,record:{cycle:state.month,moveId:move.id,eventId,status:eventId?'pending':'none'}};
   unsavedDraws.set(state,draw);
  }
  const result=CareerLearningRules.atomic(state,()=>{state.residentDraw=draw.record;},save);
  if(!result.ok)return {saveFailed:true};
  unsavedDraws.delete(state);
  return state.residentDraw;
 }
 function open(move){
  const cards=activeDeck();
  if(!cards||!townEnabled()||move.resolved||move!==state.town?.movement||
     move.month!==state.month||townMoveType(move)!=='career')return false;
  // Mixed tiles store the resolved type. Older saves used fixed career tiles.
  if(move.tile==='lifeWork'?TOWN_TYPES[move.to]!=='lifeWork':TOWN_LEGACY_TYPES[move.to]!=='career')return false;
  const draw=monthlyDraw(move,cards);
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
  if(!card||!playable(card))return false;
  const owner=state,month=state.month,chosen=slot;
  const dialog=document.createElement('dialog');
  dialog.className='resident-handoff';
  dialog.dataset.card=card.art;
  dialog.setAttribute('aria-label',(cards===residents?'住院医师':state.job)+' · '+card.title);
  dialog.innerHTML=`
   <img src="assets/career/hospital/doctor/crayon/${card.art}.webp?v=2" alt="${card.story}">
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
   message.textContent='';
   for(const button of buttons){
    const choice=button.dataset.choice,reason=blocked(choiceCost(card,choice));
    button.disabled=!!reason;
    if(reason)message.textContent=(card.bCost?choice+' · ':'')+reason;
   }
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
      state.town?.movement!==move||move.resolved||activeDeck()!==cards)return;
   const choice=button.dataset.choice;
   if(blocked(choiceCost(card,choice)))return refresh();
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
 window.DoctorMapCards={open,gainXP};
})();
