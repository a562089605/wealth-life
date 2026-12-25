// Approved hospital career artwork and image-space hit targets.
window.HospitalCareers=(()=>{
 const roles={
  doctor:{label:'医生',english:'Doctor',age:26,degreeLabel:'医学专业博士（MD/DO）',openingStats:{energy:72,stress:40,happiness:68},jobs:['住院医师 / Resident','医生']},
  nurse:{label:'护士',english:'Nurse',age:22,degreeLabel:'护理学本科（BSN）',openingStats:{energy:74,stress:36,happiness:68},jobs:['注册护士 RN','护士']},
  'rehab-therapist':{label:'康复治疗师',english:'Rehabilitation Therapist',age:24,degreeLabel:'物理治疗博士（DPT）',openingStats:{energy:76,stress:32,happiness:68},jobs:['康复治疗师']}
 };
 const doctorSkillMaxXP=100,doctorSkillXPPerLevel=20,doctorSkillPracticeXP=10;
 const doctorEarlyReviewMonths=48;
 const doctorSkills={
  clinicalJudgment:{name:'临床判断',lesson:'病例复盘',art:'case-review',thumbnail:'case-review',hours:2,energy:2,saveKey:'doctorClinicalJudgment'},
  coordination:{name:'沟通协调',lesson:'模拟随访沟通',art:'coordination-practice',thumbnail:'coordination',hours:1,energy:1,saveKey:'doctorCoordination'},
  teamwork:{name:'团队协作',lesson:'模拟病例交接',art:'teamwork-practice',thumbnail:'teamwork',hours:2,energy:2,saveKey:'doctorTeamwork'}
 };
 const tracks={
  doctor:[
   {job:'住院医师 / Resident',months:36},
   {job:'独立执业医生',months:60,terms:{
    annualSalary:230000,weeklyHours:44,clinicalHours:36,
    description:'同一家医院聘用的主治医师（Attending Physician），以门诊为主，可独立接诊并承担诊疗责任。',
    nonClinicalLabel:'病历、随访与协调',
    duties:[
     '独立接诊并制订诊疗计划，承担诊疗和随访责任。',
     '管理慢病，跟进检查回报及复诊安排。',
     '协调转诊，与护士、康复治疗师及其他专科医生协作。'
    ]
   }},
   {job:'资深医生',months:36,terms:{
    annualSalary:260000,weeklyHours:44,clinicalHours:32,nonClinicalLabel:'病历、随访、带教与病例讨论',
    duties:[
     '继续独立接诊，处理更复杂的病例。',
     '协助同事复核诊疗计划，组织疑难病例讨论。',
     '带教住院医师，参与转诊、随访和诊疗质量复盘。'
    ]
   }},
   {job:'科室负责人',terms:{
    annualSalary:300000,weeklyHours:48,clinicalHours:20,followUpHours:8,managementHours:20,
    description:'同一家医院的门诊科室医疗负责人（Medical Director），兼顾临床与科室管理。',
    duties:[
     '保留固定门诊，继续处理病历、检查结果和患者随访。',
     '协调医生排班和门诊容量，主持病例讨论与安全事件复盘。',
     '与护理及运营负责人协作，落实临床质量改进。'
    ]
   }}
  ],
  nurse:[
   {job:'注册护士 RN',months:36},
   {job:'资深护士',months:24},
   {job:'当班组长',months:24},
   {job:'护士长'}
  ],
  'rehab-therapist':[
   {job:'康复治疗师',months:36},
   {job:'资深康复治疗师',months:24},
   {job:'康复组长',months:24},
   {job:'康复科负责人'}
  ]
 };
 const rooms={
  "doctor": {
   family: [978, 1608, [218, 26], [870, 44], [20, 609], [125, 242], [81, 947], [818, 728], [391, 962], [785, 1100], [380, 1150], [184, 1464]],
   // Live labels use center coordinates on the redrawn apartment.
   shared: [978, 1956, null, null, [310,1170], [108,490], [366,511], [859,494], [670,1170], [835,1586], [414,1780]],
   studio: [1001, 1572, null, null, [116,762], [282,469], [698,507], [889,703], [106,1040], [884,1148], [536,1384]],
   rent1: [887, 1774, null, null, [239,924], [286,692], [564,654], [787,940], [151,1663], [786,1415], [489,1675]],
  },
  "nurse": {
   family: [1001, 1572, [229, 26], [894, 44], [37, 571], [240, 252], [40, 857], [835, 490], [429, 941], [424, 400], [273, 1150], [196, 1433]],
   shared: [1001, 1572, [229, 51], [888, 75], [45, 1102], [37, 488], [253, 466], [813, 647], [490, 1095], [795, 1329, "bottom"], [806, 1059], [196, 1439]],
   studio: [1012, 1554, [235, 43], [900, 65], [756, 879], [318, 550], [38, 720], [696, 523], [26, 1150], [835, 1220], [250, 1287], [202, 1429]],
   rent1: [1013, 1553, [236, 41], [902, 65], [182, 699], [213, 469], [554, 449], [844, 668], [28, 1368], [835, 1130], [505, 1282], [202, 1448]],
  },
  "rehab-therapist": {
   family: [1012, 1554, [235, 26], [908, 45], [20, 567], [252, 285], [42, 898], [839, 493], [423, 969], [841, 689], [315, 1208], [202, 1422]],
   shared: [1012, 1554, [235, 51], [899, 75], [40, 1034], [93, 494], [300, 471], [822, 641], [443, 1094], [818, 1285], [804, 1000], [201, 1425]],
   studio: [1012, 1554, [235, 43], [900, 65], [429, 1085], [754, 442], [561, 604], [855, 702], [709, 936], [835, 1143], [42, 1374, "bottom", 148], [202, 1425]],
   rent1: [1013, 1552, [236, 41], [902, 65], [240, 1191], [213, 459], [556, 425], [852, 662], [40, 1364], [839, 1132], [510, 1320, "bottom"], [202, 1440]],
  },
 };
 const controls={
  calendar:[542,150],menu:[79,76],work:[151,57],study:[150,58],rest:[140,57],
  life:[145,59],relations:[155,62],finance:[158,62],pets:[178,65],leave:[609,105]
 };
 const byId=id=>Object.hasOwn(roles,id)?roles[id]:null;
 const roleFor=job=>Object.keys(roles).find(id=>roles[id].jobs.includes(job)||tracks[id].some(stage=>stage.job===job));
 function sameTrack(s,job){
  const current=roleFor(s.job);
  return !!current&&!s.unemployedMonths&&current===roleFor(job);
 }
 function syncDoctorCredentials(s){
  if(roleFor(s.job)!=='doctor')return;
  s.medicalDegree??='MD/DO';
  if(tracks.doctor.slice(1).some(stage=>stage.job===s.job)){
   s.hospitalClinicalPrivileges??=true;
   s.licenses??=[];
   if(!s.licenses.includes('physician'))s.licenses.push('physician');
  }
 }
 function stageFor(s){
  const id=roleFor(s.job);
  if(!id)return null;
  const stages=tracks[id],index=stages.findIndex(stage=>stage.job===s.job);
  const position=Math.max(0,index),current=stages[position],next=stages[position+1];
  return {id,stages,current,next,leadership:position===stages.length-2};
 }
 function syncDoctorTerms(s){
  if(s.independentDoctorTerms){
   s.doctorTermsJob??=tracks.doctor[1].job;
   delete s.independentDoctorTerms;
  }
  const terms=stageFor(s)?.current.terms;
  if(!terms||s.doctorTermsJob===s.job||s.retired||s.unemployedMonths)return;
  if((s.annualSalary??0)<terms.annualSalary){
   s.annualSalary=terms.annualSalary;
   s.salary=Math.round(terms.annualSalary/12*100)/100;
  }
  s.workHoursPerWeek=terms.weeklyHours;
  s.doctorTermsJob=s.job;
 }
 function doctorWeeklyHours(s){
  const stage=stageFor(s);
  if(stage?.id!=='doctor')return undefined;
  return stage.current.terms?.weeklyHours??
   (stage.current!==stage.stages[0]&&s.doctorTermsJob?s.workHoursPerWeek:undefined);
 }
 const nurseStages=tracks.nurse;
 const nurseSalaries=[null,null,96000,125000];
 const nurseSkills=['observation','handoff','coordination'];
 function nursePlan(s){
  const stage=stageFor(s);
  if(stage?.id!=='nurse')return null;
  const index=nurseStages.indexOf(stage.current), skill=nurseSkills[index];
  const degree= index===2 ? ({master:6,doctorate:12}[s.education]||0) : 0;
  const full=!!skill&&s.nurseSkills?.[skill]?.xp>=100;
  const cut=full?Math.min(6,12-degree):0;
  const required=stage.next?stage.current.months-degree-cut:0;
  const pending=s.pendingNursePromotion?.from===s.job&&stage.next?.job===s.pendingNursePromotion.to
    ?s.pendingNursePromotion:null;
  const eligible=!pending&&eligibleForNextStage(s,stage,required)&&s.licenses?.includes('RN')&&
    ['bachelor','master','professional','doctorate'].includes(s.education);
  return {index,skill,degree,full,cut,required,eligible,pending,base:nurseSalaries[index],hours:index===3?40:36};
 }
 // Salaries in saves already include any applied allowance. Keep annual raises and
 // pay adjustments, and reapply only when an appointment replaces the pay scale.
 function nursePay(s){
  const active=s.education==='doctorate'&&s.nurseDoctorateStart!=null&&s.nurseAllowanceApplied===s.nurseDoctorateStart;
  const monthlyCents=Math.round(s.salary*100);
  const annual=Math.round(s.annualSalary*100/12)===monthlyCents?s.annualSalary:monthlyCents*12/100;
  const base=active?Math.round(annual*100/1.1)/100:annual;
  const extra=Math.round(base*10)/100;
  return {active,annual,base,extra,total:Math.round((base+extra)*100)/100};
 }
 function syncNurse(s,promoted=false){
  const plan=nursePlan(s);
  if(!plan){delete s.nurseDoctorateStart;return;}
  if(s.retired||s.unemployedMonths)return;
  s.licenses??=[];
  if(!s.licenses.includes('RN'))s.licenses.push('RN');
  if(promoted){
   // Use the outgoing base after annual raises, before the doctoral allowance.
   const previousCents=Math.round(nursePay(s).base*100);
   const raisePercent=s.job==='资深护士'?8:s.job==='护士长'?12:0;
   const protectedCents=Math.round(previousCents*(100+raisePercent)/100);
   const baseCents=Math.max((plan.base??0)*100,protectedCents);
   s.annualSalary=baseCents/100;
   s.salary=Math.round(baseCents/12)/100;
   delete s.nurseAllowanceApplied;
  }
  if(s.education==='doctorate'){
   // Existing graduates (including transfers) qualify on their first active payroll.
   s.nurseDoctorateStart??=s.nurseAllowanceApplied??s.month;
   if(s.nurseDoctorateStart<=s.month&&s.nurseAllowanceApplied!==s.nurseDoctorateStart&&s.salary>0){
    s.annualSalary=nursePay(s).total;
    s.salary=Math.round(s.annualSalary*100/12)/100;
    s.nurseAllowanceApplied=s.nurseDoctorateStart;
   }
  }else{
   delete s.nurseDoctorateStart;
   delete s.nurseAllowanceApplied;
  }
  s.workHoursPerWeek=plan.hours;
 }
 function syncService(s){
  syncNurse(s);
  window.RehabCareer?.sync(s);
  const stage=stageFor(s);
  if(s.job!==tracks.doctor[2].job||s.hospitalService?.job!==s.job)delete s.doctorLeadershipApplication;
  if(s.job!==tracks.doctor[1].job||s.hospitalService?.job!==s.job)delete s.doctorEarlyReview;
  if(!stage){delete s.hospitalService;return;}
  if(s.hospitalService?.job===s.job)return;
  const firstTracking=s.hospitalService==null;
  const oldMonths=Math.max(0,Math.min(s.workMonths??(s.experienceYears||0)*12,s.month-(s.careerStartedAt??0)));
  s.hospitalService={job:s.job,months:firstTracking&&stage.current===stage.stages[0]?oldMonths:0};
 }
 function recordWorkMonth(s){
  if(s.hospitalService?.job===s.job)s.hospitalService.months++;
 }
 function eligibleForNextStage(s,stage,months=stage?.current.months){
  return !!(stage?.next&&!s.retired&&!s.unemployedMonths&&!s.pendingJobChange&&!s.pendingResignation&&
   s.hospitalService?.job===s.job&&s.hospitalService.months>=months);
 }
 const doctorSkillXP=(s,id)=>s[doctorSkills[id].saveKey]?.xp??0;
 const doctorSkillLevel=xp=>Math.floor(Math.min(xp,doctorSkillMaxXP)/doctorSkillXPPerLevel);
 const practicedThisMonth=(s,skill)=>s[skill.saveKey]?.lastPracticeMonth===s.month;
 function doctorPracticeHours(s){
  return Object.values(doctorSkills).reduce((total,skill)=>total+(practicedThisMonth(s,skill)?skill.hours:0),0);
 }
 function doctorSkillBenefitLevel(s,id){
  if(roleFor(s.job)!=='doctor'||s.retired||s.unemployedMonths)return 0;
  const skill=doctorSkills[id],record=s[skill.saveKey];
  if(record&&record.benefitMonth===s.month)return record.benefitLevel;
  // Older saves only recorded the level before practice.
  if(practicedThisMonth(s,skill)&&record.levelBeforePractice!=null)return record.levelBeforePractice;
  return doctorSkillLevel(doctorSkillXP(s,id));
 }
 function grantDoctorSkillXP(s,id,amount){
  const key=doctorSkills[id].saveKey,record=s[key]??={};
  const xp=Math.min(doctorSkillMaxXP,doctorSkillXP(s,id)+amount);
  // Freeze only passive bonuses, regardless of practice/event order.
  if(id!=='clinicalJudgment'&&doctorSkillLevel(xp)>doctorSkillLevel(record.xp??0)){
   const level=doctorSkillBenefitLevel(s,id);
   record.benefitMonth=s.month;
   record.benefitLevel=level;
  }
  record.xp=xp;
 }
 function doctorPracticeBlock(s,id,{free,recovery}){
  const skill=doctorSkills[id];
  if(roleFor(s.job)!=='doctor'||s.retired||s.unemployedMonths)return '当前无法参加'+skill.lesson+'。';
  if(doctorSkillXP(s,id)>=doctorSkillMaxXP)return '已达 Lv.5。';
  if(practicedThisMonth(s,skill))return '本月已完成'+skill.lesson+'。';
  if(recovery)return '康复期间暂停练习。';
  if(!(free>=skill.hours))return '可用自由时间不足。';
  if(!(s.energy>=skill.energy))return '能量不足。';
  return '';
 }
 function practiceDoctorSkill(s,id,context){
  if(doctorPracticeBlock(s,id,context))return false;
  const skill=doctorSkills[id];
  grantDoctorSkillXP(s,id,doctorSkillPracticeXP);
  const record=s[skill.saveKey];
  record.levelBeforePractice=doctorSkillBenefitLevel(s,id);
  record.lastPracticeMonth=s.month;
  s.energy-=skill.energy;
  return true;
 }
 function doctorEarlyReviewStatus(s){
  if(s.job!==tracks.doctor[1].job||doctorSkillXP(s,'clinicalJudgment')<doctorSkillMaxXP||
     !eligibleForNextStage(s,stageFor(s),doctorEarlyReviewMonths))return 'ineligible';
  if(!s.doctorEarlyReview)return 'eligible';
  return s.month>s.doctorEarlyReview.month?'approved':'pending';
 }
 function requestDoctorEarlyReview(s){
  if(doctorEarlyReviewStatus(s)!=='eligible'||eligibleForNextStage(s,stageFor(s)))return false;
  s.doctorEarlyReview={month:s.month};
  return true;
 }
 function doctorLeadershipStatus(s){
  const stage=stageFor(s);
  if(stage?.id!=='doctor'||!stage.leadership||!eligibleForNextStage(s,stage)||
     !s.licenses?.includes('physician')||s.hospitalClinicalPrivileges!==true)return 'ineligible';
  const application=s.doctorLeadershipApplication;
  if(!application)return 'eligible';
  // This hospital reviews applications in the following game month.
  return s.month>application.month?'offered':'pending';
 }
 function applyForDoctorLeadership(s){
  if(doctorLeadershipStatus(s)!=='eligible')return false;
  s.doctorLeadershipApplication={month:s.month};
  return true;
 }
 function declineDoctorLeadership(s){
  if(s.job!==tracks.doctor[2].job||!s.doctorLeadershipApplication)return false;
  delete s.doctorLeadershipApplication;
  return true;
 }
 function advance(s,expected){
  const stage=stageFor(s);
  if(!stage?.next||stage.next.job!==expected)return false;
  if(stage.id==='rehab-therapist')return window.RehabCareer.queue(s,expected);
  if(stage.id==='nurse'){
   if(!nursePlan(s).eligible)return false;
   s.pendingNursePromotion={from:s.job,to:expected,effectiveMonth:s.month+1};
   return true;
  }
  if(!eligibleForNextStage(s,stage)&&doctorEarlyReviewStatus(s)!=='approved')return false;
  if(stage.id==='doctor'&&stage.leadership){
   if(doctorLeadershipStatus(s)!=='offered')return false;
   delete s.doctorLeadershipApplication;
  }
  return appoint(s,stage);
 }
 // Run after the outgoing month's payroll, resignations and accepted transfers.
 function startNurseMonth(s){
  const pending=s.pendingNursePromotion;
  if(pending&&pending.effectiveMonth<=s.month){
   delete s.pendingNursePromotion;
   const stage=stageFor(s);
   if(stage?.id==='nurse'&&s.job===pending.from&&stage.next?.job===pending.to&&
      !s.retired&&!s.unemployedMonths){
    return appoint(s,stage);
   }
  }
  syncNurse(s);
 }
 function appoint(s,stage){
  delete s.doctorEarlyReview;
  s.job=stage.next.job;
  if(stage.id==='nurse')syncNurse(s,true);
  syncDoctorCredentials(s);
  syncDoctorTerms(s);
  s.careerStartedAt=s.month;
  s.lastPromotionMonth=s.month;
  s.hospitalService={job:s.job,months:0};
  (s.timeline??=[]).push('晋升'+s.job);
  return true;
 }
 const path=(id,file)=>'assets/career/hospital/'+id+'/'+file+'.webp';
 function roomFor(job,housing){
  const id=roleFor(job),layout=rooms[id]?.[housing];
  if(!layout)return null;
  const [width,height,...positions]=layout;
  const liveLabels=id==='doctor'&&housing!=='family';
  return {id,housing,liveLabels,art:path(id,liveLabels?housing+'-home':housing),width,height,positions};
 }
 function positionRoom(box,room){
  const extendedRoom=room?.id==='doctor';
  box.classList.toggle('room-doctor-extended',extendedRoom);
  const target=key=>key==='calendar'?box.querySelector('.room-date'):box.querySelector('[data-room="'+key+'"]');
  // Inline coordinates take precedence over the existing housing-specific hit areas.
  Object.entries(controls).forEach(([key,[width,height]],index)=>{
   const button=target(key),style=button.style;
   // The footer grid positions its own buttons independently of the illustration.
   const footer=button.closest('.room-month-actions');
   if(footer)footer.style.removeProperty('top');
   if(!room||footer||(extendedRoom&&(key==='calendar'||key==='menu'))){
    for(const prop of ['left','right','top','bottom','width','height'])style.removeProperty(prop);
    return;
   }
   if(room.liveLabels){
    const [x,y]=room.positions[index];
    Object.assign(style,{left:x/room.width*100+'%',top:y/room.height*100+'%',right:'auto',bottom:'auto',width:'17%',height:'44px'});
    return;
   }
   const [x,y,anchor,hitWidth=width]=room.positions[index];
   // Near the exit, grow minimum-height targets upward from the illustrated label.
   const growsUp=anchor==='bottom';
   Object.assign(style,{left:x/room.width*100+'%',right:'auto',
    top:growsUp?'auto':y/room.height*100+'%',
    bottom:growsUp?(room.height-y-height)/room.height*100+'%':'auto',
    width:hitWidth/room.width*100+'%',height:height/room.height*100+'%'});
  });
 }
 return {nursePlan,nursePay,syncNurse,startNurseMonth,byId,roleFor,path,roomFor,positionRoom,stageFor,syncService,recordWorkMonth,advance,sameTrack,syncDoctorCredentials,syncDoctorTerms,doctorWeeklyHours,doctorLeadershipStatus,applyForDoctorLeadership,declineDoctorLeadership,doctorSkills,doctorSkillMaxXP,doctorSkillXPPerLevel,doctorSkillPracticeXP,doctorEarlyReviewMonths,doctorSkillXP,doctorSkillLevel,doctorPracticeHours,doctorSkillBenefitLevel,grantDoctorSkillXP,doctorPracticeBlock,practiceDoctorSkill,doctorEarlyReviewStatus,requestDoctorEarlyReview};
})();
