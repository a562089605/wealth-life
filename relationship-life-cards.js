// Relationship event eligibility, saved records and outcomes.
(function(root){'use strict';
 const D=root.RelationshipCardData||(typeof require==='function'?require('./relationship-card-data'):null);
 const copy=x=>JSON.parse(JSON.stringify(x)),clamp=n=>Math.max(0,Math.min(100,n));
 const cards=Object.fromEntries(D.cards.map(c=>[c.id,c]));
 const spec={...cards['manager-experience'],art:'assets/relationships/manager-experience-20261110.webp',monthlyLimit:1}; // v1 frozen-record compatibility
 const role=p=>root.RelationshipHomeRules?root.RelationshipHomeRules.role(p):p.relationshipRole==='manager'?'经理':p.relationshipRole==='landlord'?'房东':p.origin==='pet-social'?'宠友':p.status;
 function data(s){const d=s.relationshipLife??={version:2,hours:{},receipts:[],used:[],courses:{}};d.hours??={};d.receipts??=[];d.used??=[];d.courses??={};return d;}
 const schoolColleague=(s,p)=>root.SchoolCareer?.working(s)&&
  !!root.SchoolCareer.role(p.sourceJob||p.job)&&p.origin==='work';
 function commuteSaving(s){
  const saving=s.relationshipLife?.schoolCarpool;
  return saving&&s.month>=saving.startMonth?saving.amount:0;
 }
 const project=s=>s.study&&(s.study.id||s.study.receipt?.id);
 const coffeeRole=s=>['咖啡师 Barista','咖啡师','Barista','值班主管 Shift Lead','值班主管','Shift Lead','店长','店长 Store Manager','Store Manager','在店管理合伙人','管理合伙人','Managing Partner'].includes(s.job);
 const bossLabel=s=>/店长|Store Manager|合伙人|Partner/i.test(s.job||'')?'老板':'经理';
 const workingInCoffee=s=>coffeeRole(s)&&!s.retired&&!s.unemployedMonths;
 const showedCut=s=>s.coffee?.monthly?.cycle===s.month&&s.coffee.monthly.eventId==='cut';
 const showedExtraShifts=s=>[...(s.relationshipLife?.used||[]),...(s.relationshipLife?.receipts||[])].some(r=>r.kind==='manager-extra-shifts'&&r.month===s.month);
 function payQuote(s,c){
  const monthly=Number(s.salary),weekly=Number(s.workHoursPerWeek)||40;
  if(!Number.isFinite(monthly)||monthly<=0||weekly<=0)throw Error('invalid salary');
  const money=n=>Math.round(n*100)/100;
  const pickup=c.payMode==='pickup',month=s.month%12+1;
  const seasonTips=month===9?225:month>=11?450:300;
  const multiplier=/值班主管|Shift Lead/i.test(s.job||'')?1.3:1;
  const rules=root.CareerLearningRules||(typeof require==='function'?require('./career-learning-rules'):null);
  const hourly=pickup?rules.shiftRates(Number(s.annualSalary)||monthly*12,weekly).wage:monthly/(52/12*weekly);
  const wages=money(hourly*(pickup?2:40)*1.5);
  const tips=pickup?0:money(seasonTips/23*(3*1.5+2)*multiplier);
  return {cash:money(wages+tips),wages,tips,payContext:{monthly,weekly,calendarMonth:month}};
 }
 const contactPet=s=>(s.pets||[]).find(p=>['dog','cat'].includes(p.species)||['狗','柯基','猫','银渐层'].includes(p.type));
 function used(s,pid,kind){return (s.relationshipLife?.used||[]).some(r=>r.personId===pid&&r.kind===kind)||(s.relationshipLife?.receipts||[]).some(r=>r.personId===pid&&r.kind===kind);}
 const regulars={
  oat:{name:'林乔',gender:'female'},
  americano:{name:'周屿',gender:'male'}
 };
 const regularId=key=>'coffee-regular-'+key;
 function regularProfile(s,key){
  return {id:regularId(key),...regulars[key],origin:'coffee-regular',relationshipRole:'regular',
   status:'熟客',relation:10,metMonth:s.month,lastContactMonth:s.month,city:s.city};
 }
 function regularCandidates(s){
  if(!workingInCoffee(s))return [];
  return Object.values(cards).flatMap(c=>{
   if(!c.regular)return [];
   const id=regularId(c.regular),person=s.people?.find(p=>p.id===id);
   const available=c.regularMeet
    ? !person&&coffeeRole(s)&&!s.retired&&!s.unemployedMonths&&!used(s,id,c.id)
    : eligible(s,person,c);
   return available?[{kind:c.id,personId:id}]:[];
  });
 }
 function drawRegular(s,moveId,opts){
  const choices=root.SchoolCareer?.working(s)
   ? Object.values(cards).filter(c=>c.role==='教师'&&!c.managerOffer).flatMap(c=>
    (s.people||[]).filter(p=>schoolMentor(s,p)&&schoolContact(s,p)&&eligible(s,p,c)).map(p=>({kind:c.id,personId:p.id})))
   : regularCandidates(s);
  if(!choices.length)return null;
  const random=opts.random||Math.random;
  if(random()>=1/3)return null;
  const pick=choices[Math.floor(random()*choices.length)];
  return saveCard(s,pick.kind,pick.personId,moveId,opts);
 }
 function canTakeManagerOffer(s){
  const R=root.CareerLearningRules;
  return R?.role(s.job)==='shiftLead'&&!s.coffee?.progression?.pending&&!R.missing(s).length;
 }
 function teacherAvailable(s,p){
  return !!(s.study&&!s.study.paused&&project(s)===p.studyProjectId||
   s.educationPlans?.graduates?.some(g=>g.id===p.studyProjectId));
 }
 // Legacy course contacts may only have a linked teacher or a nursing profile.
 function studySource(s,p,id=p.studyProjectId){
  const own=p.mentorSourceJob||p.classmateSourceJob||p.sourceJob;
  if(own)return own;
  if(p.nurseMentor||p.nurseClassmate)return '护士';
  if(id==null)return;
  const mentor=s.people?.find(q=>q.relationshipRole==='teacher'&&q.studyProjectId===id);
  return mentor?.mentorSourceJob||mentor?.sourceJob||(mentor?.nurseMentor?'护士':undefined);
 }
 function matchesStudyJob(s,p,match){
  const job=studySource(s,p);
  // Keep eligibility for old saves with no record of the original job.
  return !job||!!match(job);
 }
 const schoolContact=(s,p)=>matchesStudyJob(s,p,job=>root.SchoolCareer?.role(job));
 function schoolMentor(s,p){
  const study=s.study?.id===p.studyProjectId?s.study:s.educationPlans?.graduates?.find(g=>g.id===p.studyProjectId);
  return root.SchoolCareer?.working(s)&&['master','doctorate'].includes(study?.target);
 }
 function canTakeSchoolOffer(s){
  return root.SchoolCareer?.canScheduleTransfer(s)===true;
 }
 // Classmates belong to a specific active graduate program.
 const schoolClassmate=(s,p)=>root.SchoolCareer?.working(s)&&
  ['master','doctorate'].includes(s.study?.target)&&!s.study.paused&&
  !!project(s)&&p.studyProjectId===project(s);
 const usedInSave=(s,kind)=>s.relationshipLife?.used?.some(r=>r.kind===kind)||
  s.relationshipLife?.receipts?.some(r=>r.kind===kind);
 const currentSchoolDirector=(s,p)=>root.RelationshipHomeRules?.directorJob(s.job)&&
  root.RelationshipHomeRules.isSchoolDirector(p)&&p.id===s.relationshipHome?.currentManagerId;
 const directorLesson=s=>root.RelationshipHomeRules?.directorJob(s.job)&&!s.retired&&!s.unemployedMonths
  ? s.relationshipLife?.directorLesson:null;
 function gainSchoolSkill(s,key,amount){
  const career=s.schoolCareer??={};
  const before=root.SchoolCareer.xp(s,key);
  (career.skills??={})[key]=Math.min(root.SchoolCareer.thresholds.at(-1),before+amount);
 }
 function completeDirectorLesson(s,id,{free,save}){
  const task=directorLesson(s);
  if(!task||task.id!==id||s.month<task.month||typeof save!=='function')return {ok:false,reason:'stale'};
  if(!Number.isFinite(free)||free<task.hours)return {ok:false,reason:'time'};
  return atomic(s,()=>{
   const d=data(s);
   gainSchoolSkill(s,'instruction',task.xp);
   d.hours[s.month]=(d.hours[s.month]||0)+task.hours;
   delete d.directorLesson;
   return {ok:true};
  },save)||{ok:false,reason:'save'};
 }
 function schoolRentRenewal(s,p){
  const lease=s.housingLease;
  const workingDoctor=!s.retired&&!s.unemployedMonths&&root.HospitalCareers?.roleFor(s.job)==='doctor';
  return !!((root.SchoolCareer?.working(s)||workingDoctor)&&p.id===s.relationshipHome?.landlordId&&
   p.relation>=cards['school-landlord-renewal'].minIntimacy&&!s.pendingHousingMove&&
   ['shared','studio','rent1'].includes(s.housing)&&lease?.key===s.housing&&
   Number.isInteger(lease.startMonth)&&Number.isFinite(lease.monthly)&&
   lease.renewalMonth===s.month+1&&!lease.renewalDiscount);
 }
 const nurseInvitations=new Set(['nurse-training','nurse-bbq','nurse-charity']);
 const activeNurse=s=>!s.retired&&!s.unemployedMonths&&root.HospitalCareers?.roleFor(s.job)==='nurse';
 const nurseExperienceJob=s=>root.HospitalCareers?.roleFor(s.job)==='nurse'&&s.job!=='护士长';
 const nurseXP=(s,key)=>clamp(Number(s.nurseSkills?.[key]?.xp)||0);
 const nurseGain=(s,key)=>Math.min(5,100-nurseXP(s,key));
 const observationGain=s=>nurseGain(s,'observation');
 // Preview and settlement use the same capped rewards, without changing practice history.
 function trainingQuote(s,p,option){
  const q={...option};
  if(q.trainingXP){
   const gains={};
   let overflow=0;
   for(const key of ['observation','handoff','coordination']){
    gains[key]=Math.min(q.trainingXP,100-nurseXP(s,key));
    overflow+=q.trainingXP-gains[key];
   }
   q.trainingGains=gains;
   q.overflowXP=overflow;
   q.happiness+=Math.floor(overflow/5);
  }
  q.happiness=Math.min(q.happiness,100-clamp(s.happiness));
  q.intimacy=Math.min(q.intimacy,100-clamp(p.relation));
  return q;
 }
 const chefLease=s=>s.relationshipHome?.leaseKey;
 function privateChefEligible(s,p){
  return ['厨师','副主厨','主厨'].includes(s.job)&&!s.retired&&!s.unemployedMonths&&
   ['shared','studio','rent1'].includes(s.housing)&&!!chefLease(s)&&
   !!p&&p.id===s.relationshipHome?.landlordId&&p.relation>80;
 }
 const chefJob=job=>['备料厨工','厨师','副主厨','主厨'].includes(job);
 const activeChefManager=(s,p)=>!!p&&role(p)==='经理'&&chefJob(s.job)&&
  !s.retired&&!s.unemployedMonths&&p.id===s.relationshipHome?.currentManagerId;
 const gameYear=month=>Math.floor(month/12);
 const chefRewardUsed=(s,c)=>s.relationshipLife?.used?.some(entry=>entry.kind===c.id&&gameYear(entry.month)===gameYear(s.month));
 const chefSkillXP=(s,skill)=>Math.max(0,Math.min(500,Math.floor(Number(s.chefCareer?.xp?.[skill])||0)));
 const chefEventGain=(s,option)=>Math.min(option.chefSkillXP,500-chefSkillXP(s,option.chefSkill));
 const estateJobs=new Set(['房产经纪人助理','持牌房产经纪人','资深房产经纪人','经纪团队负责人']);
 const estateCareerJobs=new Set([...estateJobs,'房地产经纪公司负责人']);
 function activeEstatePeer(s,p){
  const source=p?.sourceJob||p?.job;
  return !!p&&role(p)==='同事'&&estateCareerJobs.has(s.job)&&(!source||estateCareerJobs.has(source))&&
   !s.retired&&!s.unemployedMonths;
 }
 const replacedManagers=new Set(D.cards.filter(c=>c.replaces).map(c=>c.replaces));
 const estateThresholds=[0,50,150,300,500];
 const estateMaxXP=estateThresholds.at(-1);
 function estateProgress(value){
  const xp=Math.max(0,Math.min(estateMaxXP,Number(value)||0));
  const next=estateThresholds.findIndex(min=>min>xp);
  if(next<0)return {xp,tier:estateThresholds.length-1,percent:100,remaining:0};
  const start=estateThresholds[next-1],end=estateThresholds[next];
  return {xp,tier:next-1,percent:100*(xp-start)/(end-start),remaining:end-xp};
 }
 function estateGain(s,key,amount){
  const xp=s.agentCareer?.skills?.[key]||0;
  return Math.max(0,Math.min(amount,estateMaxXP-xp));
 }
 const estateActive=s=>estateCareerJobs.has(s.job)&&!s.retired&&!s.unemployedMonths;
 const estateLife=(s,c)=>estateActive(s)&&Object.hasOwn(D.estateStories,c.id);
 const currentRental=(s,p)=>p&&role(p)==='房东'&&['shared','studio','rent1'].includes(s.housing)&&p.id===s.relationshipHome?.landlordId;
 function eligible(s,p,c,opts={}){
  if(!p||!c||role(p)!==c.role||!Number.isFinite(p.relation)||(c.exclusiveMin?p.relation<=c.minIntimacy:p.relation<c.minIntimacy)||(!c.chefPrivate&&!c.annualChefReward&&used(s,p.id,c.id)))return false;
  if(c.estateReferral&&!estateActive(s))return false;
  if(estateLife(s,c)&&c.role==='房东'&&!currentRental(s,p))return false;
  if(c.estatePeer){
   if(!activeEstatePeer(s,p)||c.legacyPeer&&used(s,p.id,c.legacyPeer))return false;
   if(c.id==='estate-peer-help'&&(opts.estateOnLeave||s.monthLeave?.month===s.month))return false;
  }else if(c.id.startsWith('coworker-')&&estateCareerJobs.has(s.job))return false;
  if(c.role==='经理'&&s.job==='房地产经纪公司负责人')return false;
  if(estateJobs.has(s.job)&&replacedManagers.has(c.id))return false;
  if(c.estateManager){
   if(!estateJobs.has(s.job)||opts.estateOnLeave||s.monthLeave?.month===s.month)return false;
   if(c.replaces&&used(s,p.id,c.replaces))return false;
   if(c.id==='agent-training'&&(!(opts.free>=4)||!(s.energy>=3)))return false;
   if(c.agentChoice&&s.relationshipHome?.actions?.some(a=>a.outcomes?.[0]?.[c.agentChoice]!=null))return false;
  }
  if(c.chefManager&&(!activeChefManager(s,p)||(c.annualChefReward&&chefRewardUsed(s,c))))return false;
  if(c.chefPrivate&&(!privateChefEligible(s,p)||s.relationshipLife?.used?.some(entry=>entry.kind===c.id&&entry.leaseKey===chefLease(s))))return false;
  if(c.role==='经理'){
   if(chefJob(s.job)&&!c.chefManager)return false;
   if(root.RelationshipHomeRules?.formerWorkRole?.(s,p))return false;
   const schoolSupervisor=root.RelationshipHomeRules?.schoolSupervisorTitle(s.job);
   if(c.schoolSupervisorJob){
    if(s.job!==c.schoolSupervisorJob||p.id!==s.relationshipHome?.currentManagerId)return false;
   }else if(c.schoolDirector?!currentSchoolDirector(s,p):schoolSupervisor)return false;
  }
  if(nurseInvitations.has(c.id)&&!activeNurse(s))return false;
  // Filter only new race invitations. Saved offers keep their original terms.
  if(c.id==='coworker-job'&&root.HospitalCareers?.roleFor(s.job)==='nurse'&&
     !root.RelationshipHomeRules?.nurseCoworker(p))return false;
  // Keep the original contact history, but only offer support on a career landing.
  if(c.id==='manager-experience'&&s.job==='护士长'&&
    (!opts.careerSupport||s.town?.movement?.type!=='career'||s.monthLeave?.month===s.month))return false;
  if(c.id==='school-director-lesson'&&directorLesson(s))return false;
  if(c.schoolClassmate&&(!schoolClassmate(s,p)||!schoolContact(s,p)))return false;
  if(c.oncePerSave&&usedInSave(s,c.id))return false;
  if(c.schoolRentRenewal&&!schoolRentRenewal(s,p))return false;
  if(c.schoolCoworker&&(!schoolColleague(s,p)||(c.id==='school-coworker-carpool'&&
    (s.relationshipLife?.schoolCarpool||s.relationshipLife?.used?.some(r=>r.kind===c.id)))))return false;
  if(c.regular&&!workingInCoffee(s))return false;
  if(c.id==='manager-extra-shifts'&&showedCut(s))return false;
  if(c.regular&&(c.regularMeet||p.id!==regularId(c.regular)))return false;
  if(c.rehabReferral)return !!(c.art&&c.offer.art&&c.boxes.length===2&&c.offer.boxes.length===2&&
   root.RehabCareer?.referralOffer(s,p.id));
  if(c.schoolOffer)return schoolMentor(s,p)&&schoolContact(s,p)&&teacherAvailable(s,p)&&canTakeSchoolOffer(s);
  if(c.managerOffer)return teacherAvailable(s,p)&&canTakeManagerOffer(s)&&matchesStudyJob(s,p,job=>coffeeRole({job}));
  if(c.role==='教师'&&(!s.study||s.study.paused||p.studyProjectId!==project(s)))return false;
  if(c.role==='同学'){
   const course=project(s);
   if(!course||s.study.paused)return false;
   // Older contacts may only be linked by the enrollment record.
   if(p.studyProjectId!=null?p.studyProjectId!==course:
      !p.id||s.relationshipLife?.courses?.[course]!==p.id)return false;
  }
  if(c.role==='经理'&&(!s.job||s.retired||s.unemployedMonths||p.id!==s.relationshipHome?.currentManagerId))return false;
  if(c.doctorOnly&&root.HospitalCareers?.roleFor(s.job)!=='doctor')return false;
  if(c.coffeeOnly&&!coffeeRole(s))return false;
  if(c.introduction&&!coffeeRole(s)&&!activeNurse(s))return false;
  if(c.contactPets&&!contactPet(s))return false;
  if(c.currentLandlord&&(!['shared','studio','rent1'].includes(s.housing)||p.id!==s.relationshipHome?.landlordId))return false;
  // Equipment must be verified by the caller; the 50/50 outcome is locked in the saved record.
  if(c.aircon&&opts.hasAirConditioner!==true)return false;
  return true;
 }
 function mapCandidates(s,opts={}){
  return regularCandidates(s).concat(Object.values(cards).filter(c=>!c.regular).flatMap(c=>
   (s.people||[]).filter(p=>eligible(s,p,c,opts)).map(p=>({kind:c.id,personId:p.id}))));
 }
 function atomic(s,fn,save){const before=copy(s);try{const result=fn();if(result===false||save()===false)throw Error('save');return result;}catch(e){for(const k of Object.keys(s))delete s[k];Object.assign(s,before);return false;}}
 const isMHA=course=>course?.target==='master'&&course.field==='mha';
 function mhaTarget(s,p,id){
  if(p.id&&(p.id==='relationship-classmate-'+id||s.relationshipLife?.courses?.[id]===p.id))return 'mha';
  if(typeof p.id==='string'&&p.id.startsWith('relationship-library-'))return 'mha-rn';
 }
 const classmateCourse=(s,p)=>p.studyProjectId??(p.id&&Object.keys(s.relationshipLife?.courses||{}).find(k=>s.relationshipLife.courses[k]===p.id));
 function classmateTarget(s,p){
  if(!p||p.mhaClassmate||p.nurseClassmate||role(p)!=='同学')return;
  const id=classmateCourse(s,p);
  if(!id)return;
  const course=project(s)===id?s.study:s.educationPlans?.graduates?.find(g=>g.id===id);
  if(isMHA(course))return mhaTarget(s,p,id);
  if(!root.HobbyLearning||!['master','doctorate'].includes(course?.target)||course.field==='educationLeadership')return;
  if(root.HospitalCareers?.roleFor(studySource(s,p,id))==='nurse')return course.target;
 }
 function fillClassmate(p,target){
  if(target==='mha'||target==='mha-rn'){
   p.mhaClassmate=true;
   p.job=target==='mha-rn'?'注册护士':'医院行政协调员';
   p.education='bachelor';
   if(target==='mha-rn'){
    p.educationSource='mha-classmate-bsn';
    p.licenses??=[];
    if(!p.licenses.includes('RN'))p.licenses.push('RN');
   }
   return;
  }
  if(!p.job||['学生','未记录','同学'].includes(p.job))p.job='注册护士';
  if(!p.education||['未记录','bachelor','master'].includes(p.education))
   p.education=target==='master'?'护理学本科（BSN）':'护理学硕士（MSN）';
  root.HobbyLearning.fillNursingInterests(p);
  p.nurseClassmate=true;
 }
 function syncClassmates(s){
  const pending=s.town?.movement?.relationshipLifeCard?.newClassmate;
  for(const p of [...(s.people||[]),pending]){
   const target=classmateTarget(s,p);
   if(target==='mha')p.studyProjectId=classmateCourse(s,p);
   if(target)fillClassmate(p,target);
  }
 }
 function makeStudent(s,id,courseId,study=s.study){const gender=Math.random()<.5?'female':'male',names=gender==='female'?['林悦','陈曦','许宁','苏晴','江月']:['林泽','陈远','许言','周明','江川'];let name=names.find(n=>!s.people?.some(p=>p.name===n))||'同学'+((s.people?.length||0)+1);const p={id,name,gender,origin:'school',relationshipRole:'classmate',status:'同学',job:'学生',education:s.education,studyProjectId:courseId,relation:10,metMonth:s.month,lastContactMonth:s.month,city:s.city};
  if(courseId&&courseId===(study?.id||study?.receipt?.id)&&['master','doctorate'].includes(study.target)){
   p.classmateSourceJob=s.job;
   if(isMHA(study)){
    const target=mhaTarget(s,p,courseId);
    if(target==='mha-rn'){
     const peers=(s.people||[]).filter(q=>q.mhaClassmate&&classmateCourse(s,q)===courseId);
     const nurses=peers.filter(q=>q.educationSource==='mha-classmate-bsn');
     const admins=peers.filter(q=>q.job==='医院行政协调员');
     // First library introduction is an RN. Later introductions balance the two backgrounds.
     const nursing=!nurses.length||nurses.length<admins.length;
     fillClassmate(p,nursing?'mha-rn':'mha');
     root.HobbyLearning?.generateDistinct?.(p,nursing?nurses:admins);
    }else if(target)fillClassmate(p,target);
   }else if(root.HospitalCareers?.roleFor(s.job)==='nurse'&&study.field!=='educationLeadership'&&root.HobbyLearning)fillClassmate(p,study.target);
  }
  return p;
 }
 function reserveLegacy(s){
  const r=s.town?.movement?.relationshipLifeCard;
  // Contact sync can reuse a deleted manager's ID before a pending card is opened.
  if(r?.status==='pending'&&!s.people?.some(p=>p.id===r.personId)&&expiredNurseCard(s,r,null)){
   r.missingNurseSupervisor=true;
  }
  if(r?.version===1&&['pending','followup'].includes(r.status)&&!used(s,r.personId,r.kind))data(s).used.push({id:r.id,personId:r.personId,kind:r.kind,month:r.month});}
 function enroll(s,study){const id=study.id||study.receipt?.id;if(!id)throw Error('missing study identity');const d=data(s);if(d.courses[id])return;s.people??=[];const pid='relationship-classmate-'+id;const p=s.people.find(p=>p.id===pid)||makeStudent(s,pid,id,study);if(!s.people.includes(p))s.people.push(p);d.courses[id]=p.id;}
 // Legacy call remains a pure v1 quote builder for existing integrations; new code must use saveCard.
 function create(s,pid,moveId){const c=cards['manager-experience'],p=s.people?.find(p=>p.id===pid);if(!eligible(s,p,c))return null;return {id:s.month+':'+moveId+':'+c.id,version:1,kind:c.id,month:s.month,moveId,personId:pid,personName:p.name,status:'pending',quotes:copy(c.options),art:spec.art};}
 function saveCard(s,kind,pid,moveId,opts){const m=s.town?.movement,c=cards[kind],p=s.people?.find(p=>p.id===pid);
  const petEvent=s.petMapEvents?.records?.[s.month+':'+moveId];
  const afterPetDraw=c?.regular&&petEvent?.status==='legacy'&&!m?.mapLife;
  const meeting=c?.regularMeet&&pid===regularId(c.regular)&&!p&&coffeeRole(s)&&!s.retired&&!s.unemployedMonths&&!used(s,pid,kind);if(!m||m.id!==moveId||m.resolved||m.relationshipLifeCard||m.month!==s.month||((m.opened||petEvent)&&!afterPetDraw)||(!meeting&&!eligible(s,p,c,opts))||typeof opts?.save!=='function')return null;
  return atomic(s,()=>{const r={id:s.month+':'+moveId+':'+kind,version:2,kind,month:s.month,moveId,personId:pid,personName:meeting?'咖啡厅常客':p.name,status:'pending',quotes:copy(c.options),art:c.art,title:c.title,boxes:c.boxes&&copy(c.boxes),role:c.role,studyProjectId:['同学','教师'].includes(c.role)?project(s):null,leaseKey:c.currentLandlord?s.relationshipHome?.leaseKey:null};
   if(estateLife(s,c)){
    r.estateLife=true;
    if(c.role==='房东')r.leaseKey=s.relationshipHome.leaseKey;
   }
   if(c.story)r.story=c.story;
   if(c.estateManager){
    r.estateManager=true;
    r.sourceJob=s.job;
    r.role='上司';
    r.panel=c.panel;
   }
   if(c.agentChoice){
    const named=text=>text.replaceAll('Morgan',()=>p.name);
    r.story=named(c.story);
    for(const q of r.quotes){
     q.resultText=named(q.resultText);
     q.afterText=named(q.afterText);
    }

   }
   if(c.chefManager)r.role='店长';
   // Lock hospital variants at draw time so existing pending cards keep their original choices.
   if(c.estatePeer){
    r.estatePeer=true;
    r.sourceJob=s.job;
    r.half=c.half;
    r.coworkerVariant='estate';
   }else if(c.role==='同事'){
    const track=job=>chefJob(job)?'chef':root.HospitalCareers?.roleFor(job);
    const current=track(s.job);
    r.coworkerVariant=p.origin==='work'&&current&&current===track(p.sourceJob||p.job)
     ?current:'generic';
   }
   if(kind==='coworker-job'&&r.coworkerVariant==='nurse'){
    r.nurseRace=true;
    r.title='同事介绍了一份赛事医疗兼职';
    r.story='周末有场马拉松比赛，赛事医疗队还缺一名护士。同事向负责人推荐了你。';
    r.art='assets/career/hospital/nurse/coworker-job.png';
    r.boxes=[[2,61.6,96,26.5],[2,89.1,96,8.1]];
    r.quotes[0].label='接下这份兼职';
    r.quotes[1].label='这次就不去了';
   }
   if(kind==='coworker-order'&&r.coworkerVariant==='doctor'){
    r.doctorBirthday=true;
    r.title='科室的生日惊喜';
    r.story='同事悄悄告诉你，明天是科室一位老同事的生日，大家打算凑钱准备一份生日礼物，问你要不要一起参加。';
    r.art='assets/career/hospital/doctor/coworker-birthday.png';
    r.boxes=[[2,59.5,96,25.6],[2,86.5,96,11.5]];
    Object.assign(r.quotes[0],{label:'当然，算我一份！',energy:0,intimacy:3});
    r.quotes[1].label='我就不参加了，谢谢。';
   }
   if(kind==='manager-experience'&&root.HospitalCareers?.roleFor(s.job)==='doctor'){
    r.title='上司分享行医经验';
    r.role='上司';
    r.story='午休时，上司聊起了自己曾经遇到的一位棘手患者，以及如何赢得患者和家属的信任。';
    r.art='assets/career/hospital/doctor/manager-experience.png';
    r.boxes=[[2,62.4,96,16.7],[2,80.2,96,16.2]];
    r.quotes[0].label='留下来听听，交流经验';
    r.quotes[0].doctorCoordinationXP=1;
   }
   if(c.schoolSupervisorJob)r.role=root.RelationshipHomeRules.schoolSupervisorTitle(c.schoolSupervisorJob);
   if(c.schoolRentRenewal){
    r.leaseStartMonth=s.housingLease.startMonth;
    if(root.HospitalCareers?.roleFor(s.job)==='doctor')r.art='assets/career/hospital/doctor/landlord-renewal.png';
   }
   if(supervisorCards.has(kind)&&activeNurse(s))r.nurseSupervisorCard=true;
   // Lock the nurse variant at draw time; preserve existing pending cards.
   if(kind==='manager-experience'&&nurseExperienceJob(s)){
    r.nurseExperience=true;
    r.caseDiscussion=true;
    r.art='assets/career/hospital/nurse/case-discussion.png';
    r.title='护士长邀请你参加病例讨论';
    r.story='科室准备开展一次病例讨论，护士长邀请你参加，一起分析患者病情变化背后的原因。';
    r.quotes[0].label='参加病例讨论';
    r.quotes[1].label='今天想早点回家休息';
   }else if(kind==='manager-experience'&&s.job==='护士长'){
    r.directorSupport=true;
    r.title='院长请你支援其他科室';
    r.story='急诊科突然迎来大量患者，人手紧张。院长找到你，希望你能协调本科室的护理人员前往支援。';
    r.art='assets/career/hospital/nurse/director-support.png';
    r.quotes=[
     {label:'协调人员，带队支援',hours:2,energy:-4,intimacy:6,happiness:0,stress:0,cash:0},
     {label:'本科室人手也很紧张，婉拒支援',hours:0,energy:0,intimacy:0,happiness:0,stress:0,cash:0}
    ];
   }
   if(meeting)r.newRegular=regularProfile(s,c.regular);
   if(c.role==='同学')r.nurseCourse=root.HospitalCareers?.roleFor(s.job)==='nurse'&&matchesStudyJob(s,p,job=>root.HospitalCareers.roleFor(job)==='nurse');
   if(c.role==='教师'){
    r.role=p.teacherLabel||'老师';
    if(schoolMentor(s,p)&&schoolContact(s,p))r.schoolMentor=true;
    if(c.schoolOffer)r.sourceJob=s.job;
   }
   if(c.rehabReferral){
    r.studyProjectId=p.studyProjectId;
    r.referral=root.RehabCareer.referralOffer(s,pid);
    if(!r.referral)return false;
   }
   if(c.managerOffer){
    const R=root.CareerLearningRules,annual=Math.round(R.annual(s,'manager')*130)/100;
    r.studyProjectId=null;
    r.managerOffer={annual,base:annual/(1+R.educationRate(s.education)),from:s.job};
   }
   if(c.payMode)Object.assign(r.quotes[0],payQuote(s,c));
   if(c.coffeeOnly){r.sourceJob=s.job;r.role=bossLabel(s);}
   if(c.contactPets){const pet=contactPet(s);r.petIdentity=JSON.stringify([pet.careId,pet.id,pet.species,pet.type,pet.adoptMonth]);}
   if(c.aircon){const random=opts.random||Math.random;r.airconOutcome=['success','failure'].includes(opts.airconOutcome)?opts.airconOutcome:random()<.5?'success':'failure';}
   if(c.introduction){
    const candidate=makeStudent(s,'relationship-industry-'+r.id,null);
    delete candidate.relationshipRole;
    delete candidate.studyProjectId;
    candidate.origin='landlord-introduction';
    if(activeNurse(s)){
     r.nurseIntroduction=true;
     r.art='assets/career/hospital/nurse/landlord-introduction.png';
     candidate.status='业内人士';
     candidate.job='资深护士';
     candidate.workplace='其他医院';
     candidate.education='护理学本科（BSN）';
     if(candidate.name.startsWith('同学'))candidate.name='同行'+(s.people.length+1);
    }else{
     candidate.status='认识的人';
     candidate.job='另一家咖啡店的合伙人';
     delete candidate.education;
    }
    root.HobbyLearning?.generate(candidate);
    r.newIndustryContact=candidate;
   }
   if(c.id==='classmate-library')r.newClassmate=makeStudent(s,'relationship-library-'+r.id,r.studyProjectId);
   data(s).used.push({id:r.id,personId:pid,kind,month:s.month,...(c.chefPrivate?{leaseKey:r.leaseKey}:{})});m.relationshipLifeCard=r;m.opened=true;return r;},opts.save)||null;
 }
 function apply(s,p,q){s.cash=Math.round((s.cash+(q.cash||0))*100)/100;for(const k of ['energy','happiness','stress'])s[k]=clamp(s[k]+(q[k]||0));p.relation=clamp(p.relation+(q.intimacy||0));p.lastContactMonth=s.month;if(q.careCoupons)s.petCareCoupons=(s.petCareCoupons||0)+q.careCoupons;}
 function finishMove(s,m,r){r.status='resolved';m.resolved=true;m.completedMonth=s.month;(s.town.history??=[]).push({id:m.id,to:m.to,month:s.month,type:m.type||'community',relationshipCard:r.kind});}
 const supervisorCards=new Set(['manager-care','manager-bonus']);
 function expiredNurseCard(s,r,p){
  // The shared experience ID alone cannot identify a nurse event in older saves.
  const support=r.kind==='manager-experience'&&r.directorSupport;
  const discussion=r.kind==='manager-experience'&&r.nurseExperience;
  const shared=supervisorCards.has(r.kind)&&(r.nurseSupervisorCard||
   root.HospitalCareers?.roleFor(p?.sourceJob)==='nurse'||root.HospitalCareers?.roleFor(s.job)==='nurse');
  if(r.missingNurseSupervisor)return true;
  if(!support&&!discussion&&!shared&&!nurseInvitations.has(r.kind))return false;
  if(!activeNurse(s)||!p||p.id!==s.relationshipHome?.currentManagerId||role(p)!=='经理')return true;
  if(support)return s.job!=='护士长';
  if(discussion)return !nurseExperienceJob(s);
  return false;
 }
 // Only the current MHA professor's original two choices can borrow.
 function rehabRevision(s,r){
  if(r?.kind!=='teacher-03-revise-assignment'||r.schoolMentor||r.status!=='pending'||
     root.HospitalCareers?.roleFor(s.job)!=='rehab-therapist'||s.study?.target!=='master'||
     s.study.field!=='mha'||!r.studyProjectId||project(s)!==r.studyProjectId||
     !s.people?.some(p=>p.id===r.personId&&p.mhaProfessor&&p.studyProjectId===r.studyProjectId))return false;
  return r.quotes?.length===2&&r.quotes.every((q,i)=>{
   const expected=cards[r.kind].options[i];
   return !q.followup&&Object.keys(expected).every(k=>q[k]===expected[k]);
  });
 }
 function revisionDebt(s,q,free){
  const hours=Math.max(0,q.hours-free),energy=Math.max(0,-q.energy-s.energy);
  return hours||energy?{hours,energy,dueMonth:s.month+1}:null;
 }
 function confirm(s,id,index,opts){const m=s.town?.movement,r=m?.relationshipLifeCard,p=s.people?.find(p=>p.id===r?.personId)||r?.newRegular;let q=r?.quotes?.[index];
  if(!r||!m||m.resolved||r.id!==id||!['pending','followup'].includes(r.status)||r.month!==s.month||r.moveId!==m.id||!Number.isInteger(index)||!q||!Number.isFinite(opts.free)||opts.free<0||typeof opts.save!=='function')return {ok:false,reason:'stale'};
  if(r.status==='followup')return {ok:false,reason:'followup'};
  if(r.estateLife&&r.role==='房东'&&(!currentRental(s,p)||s.relationshipHome?.leaseKey!==r.leaseKey||
     (cards[r.kind].estateReferral&&(!estateActive(s)||p.relation<80)))){
   return atomic(s,()=>{
    r.expired=true;
    finishMove(s,m,r);
    return {ok:true,expired:true,receipt:{resultText:'租住或工作情况已变更，本次事件结束。'}};
   },opts.save)||{ok:false,reason:'save'};
  }
  if(r.estatePeer&&!activeEstatePeer(s,p)){
   return atomic(s,()=>{
    r.expired=true;
    finishMove(s,m,r);
    return {ok:true,expired:true,receipt:{resultText:'同事关系已变更，本次事件结束，未扣除资源。'}};
   },opts.save)||{ok:false,reason:'save'};
  }
  if(r.estateManager&&(!p||role(p)!=='经理'||!estateJobs.has(s.job)||s.job!==r.sourceJob||
     s.retired||s.unemployedMonths||p.id!==s.relationshipHome?.currentManagerId||root.RelationshipHomeRules?.formerWorkRole?.(s,p))){
   return atomic(s,()=>{
    r.expired=true;
    finishMove(s,m,r);
    return {ok:true,expired:true,receipt:{resultText:'岗位或上司已变更，本次事件结束，未扣除资源。'}};
   },opts.save)||{ok:false,reason:'save'};
  }
  if((cards[r.kind]?.chefManager&&!activeChefManager(s,p))||
     (!r.estateManager&&cards[r.kind]?.agentChoice&&(!p||s.job!=='房产经纪人助理'||s.retired||s.unemployedMonths||p.id!==s.relationshipHome?.currentManagerId))){
   return atomic(s,()=>{
    finishMove(s,m,r);
    return {ok:true,expired:true,receipt:{resultText:cards[r.kind]?.agentChoice?'工作或门店经理已变更，本次事件结束。':'工作或店长已变更，本次事件已结束。没有发放奖励或消耗资源。'}};
   },opts.save)||{ok:false,reason:'save'};
  }
  if(expiredNurseCard(s,r,p)){
   // Keep the original draw reservation. Never apply a choice to a former supervisor.
   return atomic(s,()=>{
    r.expired=true;
    finishMove(s,m,r);
    return {ok:true,expired:true,receipt:{resultText:'工作或上司已变更，本次事件已结束。没有获得奖励或消耗资源。'}};
   },opts.save)||{ok:false,reason:'save'};
  }
  if(cards[r.kind]?.rehabReferral){
   if(index!==0&&index!==1)return {ok:false,reason:'stale'};
   return atomic(s,()=>{
    if(index===1){
     finishMove(s,m,r);
     return {ok:true};
    }
    r.status='followup';
    r.followup=copy(cards[r.kind].offer);
    return {ok:true,followup:true};
   },opts.save)||{ok:false,reason:'save'};
  }
  if(!p)return {ok:false,reason:'stale'};
  if(![q.hours,q.energy,q.intimacy,q.happiness,q.stress,q.cash].every(Number.isFinite)||q.hours<0)return {ok:false,reason:'quote'};
  if(q.studyMonths&&root.EducationPlans?.current(s.study)&&s.cash<root.EducationPlans.balance(s.study)-q.cash)return {ok:false,reason:'funds'};
  if(s.cash+q.cash<0)return {ok:false,reason:'funds'};
  const def=cards[r.kind];
  if(def?.chefPrivate&&(!privateChefEligible(s,p)||r.leaseKey!==chefLease(s)))return {ok:false,reason:'lease'};
  if(def?.schoolOffer){
   if(index===0&&(!canTakeSchoolOffer(s)||r.sourceJob!==s.job||!schoolMentor(s,p)||!teacherAvailable(s,p)))return {ok:false,reason:'job'};
   return atomic(s,()=>{
    if(index===0){
     (s.schoolCareer??={}).transfer={month:s.month+1};
     r.status='followup';
     r.followup={key:'school-hired',title:'新学校录取了你',options:[{label:'继续'}]};
     return {ok:true,followup:true};
    }
    finishMove(s,m,r);
    return {ok:true};
   },opts.save)||{ok:false,reason:'save'};
  }
  if(def?.managerOffer){
   if(index===0&&(!canTakeManagerOffer(s)||r.managerOffer?.from!==s.job))return {ok:false,reason:'job'};
   return atomic(s,()=>{
    if(index===0){
     r.status='followup';
     r.followup={key:'teacher-manager-offer',title:'师兄的店长报价',art:r.art,boxes:[],
      options:[{label:'确认入职'},{label:'返回介绍卡'}]};
     return {ok:true,followup:true};
    }
    finishMove(s,m,r);
    return {ok:true};
   },opts.save)||{ok:false,reason:'save'};
  }
  if(def?.schoolSupervisorJob&&(s.job!==def.schoolSupervisorJob||p.id!==s.relationshipHome?.currentManagerId||!root.SchoolCareer?.working(s)))return {ok:false,reason:'job'};
  if(def?.schoolDirector&&!currentSchoolDirector(s,p))return {ok:false,reason:'job'};
  if(def?.schoolRentRenewal&&(!schoolRentRenewal(s,p)||r.leaseStartMonth!==s.housingLease.startMonth))return {ok:false,reason:'lease'};
  if(q.lessonXP&&directorLesson(s))return {ok:false,reason:'stale'};
  if(def?.schoolClassmate&&!schoolClassmate(s,p))return {ok:false,reason:'study'};
  if(def?.oncePerSave&&s.relationshipLife?.receipts?.some(receipt=>receipt.kind===r.kind))return {ok:false,reason:'stale'};
  if(def?.schoolCoworker&&!schoolColleague(s,p))return {ok:false,reason:'job'};
  if(q.commuteSaving&&s.relationshipLife?.schoolCarpool)return {ok:false,reason:'stale'};
  const skill=r.kind==='manager-experience'&&index===0&&
   (r.directorSupport?'coordination':r.nurseExperience?'observation':null);
  if(r.kind==='nurse-training')q=trainingQuote(s,p,q);
  const advance=rehabRevision(s,r)?revisionDebt(s,q,opts.free):null;
  if(!advance&&def?.strictResources&&opts.free<q.hours)return {ok:false,reason:'time'};
  if(!advance&&s.energy+q.energy<0)return {ok:false,reason:'energy'};
  if(r.kind==='regular-oat-taste'&&!workingInCoffee(s))return {ok:false,reason:'job'};
  if(def?.doctorOnly&&index===0&&(root.HospitalCareers?.roleFor(s.job)!=='doctor'||s.retired||s.unemployedMonths||p.id!==s.relationshipHome?.currentManagerId))return {ok:false,reason:'job'};
  if(def?.coffeeOnly&&(!coffeeRole(s)||s.retired||s.unemployedMonths||p.id!==s.relationshipHome?.currentManagerId||r.sourceJob&&r.sourceJob!==s.job))return {ok:false,reason:'job'};
  if(def?.contactPets&&!(s.pets||[]).some(p=>JSON.stringify([p.careId,p.id,p.species,p.type,p.adoptMonth])===r.petIdentity))return {ok:false,reason:'pet'};
  if(r.version===2){if(r.studyProjectId&&project(s)!==r.studyProjectId)return {ok:false,reason:'study'};if(r.leaseKey&&s.relationshipHome?.leaseKey!==r.leaseKey)return {ok:false,reason:'lease'};}
  const result=atomic(s,()=>{const d=data(s);if(!d.used.some(x=>x.id===r.id))d.used.push({id:r.id,personId:r.personId,kind:r.kind,month:s.month});let time=null;if(q.hours>opts.free){if(!opts.forcedTime)throw Error('missing time adapter');time=opts.forcedTime({id:'relationship-'+r.id,month:s.month,hours:q.hours,available:opts.free});if(!time||!Number.isFinite(time.used))throw Error('invalid time adapter');}
   const usedHours=time?time.used:q.hours,prior=p.relation,priorHappy=s.happiness;
   if(q.newRegular){
    s.people??=[];
    if(!r.newRegular||s.people.some(person=>person.id===r.personId))throw Error('contact');
    const contact=copy(r.newRegular);
    root.HobbyLearning?.generate(contact);
    s.people.push(contact);
   }
   if(def?.introduction){if(!r.newIndustryContact||s.people.some(p=>p.id===r.newIndustryContact.id))throw Error('contact');s.people.push(copy(r.newIndustryContact));}
   if(index!==1||!['doctor-manager-lecture','doctor-manager-leave'].includes(r.kind)){
    apply(s,p,q);
    d.hours[s.month]=(d.hours[s.month]||0)+usedHours;
    if(q.freeHours){
     d.bonusHours??={};
     d.bonusHours[s.month]=(d.bonusHours[s.month]||0)+q.freeHours;
    }
   }
   if(q.doctorClinicalXP)root.DoctorMapCards.gainXP('clinicalJudgment',q.doctorClinicalXP,s);
   if(q.doctorCoordinationXP)root.DoctorMapCards.gainXP('coordination',q.doctorCoordinationXP,s);
   if(r.kind==='nurse-training'&&q.trainingGains){
    const records=s.nurseSkills??={};
    for(const [key,gain] of Object.entries(q.trainingGains)){
     if(gain)(records[key]??={}).xp=nurseXP(s,key)+gain;
    }
   }
   const skillReceipt={};
   if(def?.estateReferral&&index===0){
    const career=s.agentCareer??={};
    career.potentialListings=(career.potentialListings||0)+1;
   }
   if(r.estateManager||r.estatePeer){
    for(const key of ['clientXP','dealXP']){
     if(!q[key])continue;
     const gain=estateGain(s,key,q[key]);
     const skills=(s.agentCareer??={}).skills??={};
     skills[key]=(skills[key]||0)+gain;
     skillReceipt[key]=gain;
    }
   }
   if(def?.chefManager&&q.chefSkillXP){
    const gain=chefEventGain(s,q);
    const xp=((s.chefCareer??={}).xp??={});
    xp[q.chefSkill]=chefSkillXP(s,q.chefSkill)+gain;
    skillReceipt.chefSkillXP=gain;
   }
   if(def?.chefPrivate&&q.chefCookingXP){
    const xp=((s.chefCareer??={}).xp??={});
    const previous=Math.max(0,Math.min(500,Math.floor(Number(xp.cooking)||0)));
    skillReceipt.chefCookingXP=Math.min(q.chefCookingXP,500-previous);
    xp.cooking=previous+skillReceipt.chefCookingXP;
   }
   if(skill){
    const gain=nurseGain(s,skill);
    if(gain){
     const record=((s.nurseSkills??={})[skill]??={});
     record.xp=nurseXP(s,skill)+gain;
    }
    skillReceipt[skill+'XP']=gain;
   }
   if(q.instruction)gainSchoolSkill(s,'instruction',q.instruction);
   if(q.communication)gainSchoolSkill(s,'communication',q.communication);
   if(q.administration)gainSchoolSkill(s,'administration',q.administration);
   if(q.lessonXP)d.directorLesson={id:r.id,month:s.month+1,hours:q.lessonHours,xp:q.lessonXP};
   if(q.commuteSaving)d.schoolCarpool={amount:q.commuteSaving,startMonth:s.month+1};
   if(def?.schoolRentRenewal)s.housingLease.renewalDiscount={amount:q.rentDiscount,startMonth:s.housingLease.renewalMonth};
   if(q.studyMonths){if(root.EducationPlans?.current(s.study)&&!root.EducationPlans.settleHelp(s))throw Error('funds');if(!s.study||!Number.isFinite(s.study.total)||!Number.isFinite(s.study.progress)||s.study.total<=s.study.progress)throw Error('study');if(root.EducationPlans?.modern(s.study)){if(!root.EducationPlans?.help(s,q.studyMonths))throw Error('study');}else s.study.total=Math.max(s.study.progress,s.study.total-q.studyMonths);if(s.study.progress>=s.study.total){if(!opts.graduate)throw Error('missing graduation adapter');opts.graduate(s);}}
   if(q.cash){
    // Keep the displayed variant on the receipt even after a career change.
    const title=r.nurseRace?'赛事医疗兼职':opts.cardTitle||r.title||def?.title;
    (s.financeLedger??=[]).push({
     id:r.id,kind:q.cash>0?'relationshipReward':'relationshipExpense',title,
     source:'relationshipLife',incomeKind:def?.payMode||def?.incomeKind||'relationship',
     wages:q.wages||0,tips:q.tips||0,instant:true,eventId:r.id,month:s.month,
     amount:Math.abs(q.cash),personId:p.id
    });
   }
   if(advance){
    skillReceipt.revisionDebt=advance;
    if(advance.energy){
     const debts=d.revisionEnergyDebt??={};
     debts[advance.dueMonth]=(debts[advance.dueMonth]||0)+advance.energy;
    }
   }
   if(def?.agentChoice)skillReceipt.appliedHappiness=s.happiness-priorHappy;
   r.choice=index;r.receipt={...copy(q),...skillReceipt,used:usedHours,time,appliedIntimacy:p.relation-prior};d.receipts.push({id:r.id,kind:r.kind,personId:p.id,month:s.month,choice:index,...r.receipt});
   if(advance||(q.hours>0&&q.hours>=opts.free))s.forcedTimeReturn={month:s.month,id:'relationship-'+r.id,debt:time?.debt||0};
   if(q.followup){const k=q.followup==='aircon'?r.airconOutcome:['moving-meal','estate-peer-meal'].includes(q.followup)?q.followup:'classmate';if(!D.followups[k]||k==='classmate'&&!r.newClassmate)throw Error('missing locked outcome');r.status='followup';r.followup={...copy(D.followups[k]),key:k};}else finishMove(s,m,r);return {ok:true,receipt:r.receipt,followup:r.status==='followup'};
  },opts.save);return result||{ok:false,reason:'save'};
 }
 function confirmFollowup(s,id,opts,index=0){const m=s.town?.movement,r=m?.relationshipLifeCard,p=s.people?.find(p=>p.id===r?.personId);if(!r||m.resolved||r.id!==id||r.status!=='followup'||r.month!==s.month||r.moveId!==m.id||!p||!r.followup||typeof opts.save!=='function')return {ok:false,reason:'stale'};
  if(r.estatePeer&&index!==0)return {ok:false,reason:'invalid'};
  if(cards[r.kind]?.rehabReferral&&r.followup.key==='rehab-director-offer'){
   if(index===1)return atomic(s,()=>{
    r.status='pending';delete r.followup;
    return {ok:true,followup:true};
   },opts.save)||{ok:false,reason:'save'};
   if(index!==0||r.referral?.professorId!==p.id)return {ok:false,reason:'stale'};
   return atomic(s,()=>{
    if(!root.RehabCareer.queueReferral(s,r.referral))return {ok:false,reason:'job'};
    finishMove(s,m,r);
    return {ok:true};
   },opts.save)||{ok:false,reason:'save'};
  }
  if(r.followup.key==='school-hired'){
   if(index!==0)return {ok:false,reason:'stale'};
   return atomic(s,()=>{finishMove(s,m,r);return {ok:true};},opts.save)||{ok:false,reason:'save'};
  }
  if(r.followup.key==='teacher-manager-offer'){
   if(index===1)return atomic(s,()=>{r.status='pending';delete r.followup;return {ok:true,followup:true};},opts.save)||{ok:false,reason:'save'};
   if(index!==0||!canTakeManagerOffer(s)||r.managerOffer?.from!==s.job)return {ok:false,reason:'job'};
   return atomic(s,()=>{
    const R=root.CareerLearningRules;
    s.coffee.progression.pending={from:s.job,to:R.roles.manager.name,effectiveCycle:s.month+1,cycle:s.month,teacherOffer:copy(r.managerOffer)};
    finishMove(s,m,r);
    return {ok:true,receipt:{resultText:'已确认前往师兄的咖啡店任职。当月按原岗位结算，下月起按新店长岗位发薪。'}};
   },opts.save)||{ok:false,reason:'save'};
  }
  if(r.studyProjectId&&project(s)!==r.studyProjectId)return {ok:false,reason:'study'};
  if(r.leaseKey&&s.relationshipHome?.leaseKey!==r.leaseKey)return {ok:false,reason:'lease'};
  if(r.kind==='landlord-aircon'&&r.followup.key==='failure'&&index!==0)return {ok:false,reason:'invalid'};
  return atomic(s,()=>{if(r.followup.key==='classmate'){if(!r.newClassmate||s.people.some(p=>p.id===r.newClassmate.id))throw Error('contact');s.people.push(copy(r.newClassmate));}else apply(s,p,r.followup.options[0]);r.followupReceipt={key:r.followup.key,month:s.month,newPersonId:r.newClassmate?.id};finishMove(s,m,r);return {ok:true};},opts.save)||{ok:false,reason:'save'};
 }
 const api={cards,spec,rehabRevision,revisionDebt,estateProgress,estateMaxXP,estateGain,chefEventGain,trainingQuote,nurseGain,observationGain,data,directorLesson,completeDirectorLesson,commuteSaving,eligible,used,create,saveCard,mapCandidates,regularCandidates,drawRegular,showedExtraShifts,confirm,confirmFollowup,enroll,makeStudent,classmateTarget,syncClassmates,reserveLegacy,payQuote,coffeeRole,bossLabel};root.RelationshipLifeCards=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window==='undefined'?globalThis:window);
