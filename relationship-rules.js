// Confirmed house relationship rules. No map selector or probability is introduced here.
(function(root){'use strict';
 const copy=x=>JSON.parse(JSON.stringify(x)),clamp=n=>Math.max(0,Math.min(100,n));
 const plans={chat:{cost:0,hours:1,min:0},walk:{cost:0,hours:1,min:0},meal:{cost:45,hours:2,min:21},visit:{cost:30,hours:3,min:51}};
 const stage=p=>{const n=Number.isFinite(p.relation)?p.relation:0;return n<15?'认识':n<30?'熟人':n<50?'普通朋友':n<70?'较好朋友':n<88?'好朋友':'挚友';};
 const role=p=>p.relationshipRole==='regular'?'熟客':p.relationshipRole==='teacher'?'教师':p.relationshipRole==='manager'||p.houseRole==='manager'||['经理','上司'].includes(p.status)?'经理':p.relationshipRole==='landlord'||p.houseRole==='landlord'||p.status==='房东'?'房东':p.relationshipRole==='classmate'?'同学':p.relationshipRole==='coworker'?'同事':p.origin==='pet-social'||p.status==='养宠物的朋友'||p.status==='宠友'?'宠友':p.status||'认识的人';
 const identity=p=>JSON.stringify([p.id,p.name,p.origin,p.relationshipRole||p.houseRole]);
 function data(s){return s.relationshipHome??={version:1,startedMonth:s.month,sequence:0,actions:[],settlements:{},managers:{}};}
 const nurseUnit='nurse-unit';
 const chefRestaurant='chef-restaurant';
 const chefJobs=['备料厨工','厨师','副主厨','主厨'];
 const serverJobs=['餐厅服务员','资深服务员','领班','前厅主管'];
 const unitJobs=['当班组长','资深护士','注册护士 RN','护士'];
 function workKey(job){
  if(['持牌房产经纪人','资深房产经纪人','经纪团队负责人','房地产经纪公司负责人'].includes(job))return '房产经纪人助理'; // 同门店转岗，沿用原上司和同事。
  if(unitJobs.includes(job))return nurseUnit;
  if(chefJobs.includes(job))return chefRestaurant;
  if(serverJobs.includes(job))return 'restaurant-server';
  return /咖啡师|值班主管|Barista|Shift Lead|店长|Store Manager|合伙人|Partner/i.test(job||'')?'coffee':job;}
 // Keep the manager role for interactions. A former supervisor belongs to the job where they met.
 function nurseSupervisorTitle(s,p){
  if(role(p)!=='经理')return '';
  const job=p.sourceJob||Object.keys(s.relationshipHome?.managers||{}).find(k=>s.relationshipHome.managers[k]===p.id);
  if(job===nurseUnit)return '护士长';
  if(root.HospitalCareers?.roleFor(job)!=='nurse')return '';
  return job==='护士长'?'院长':'护士长';
 }
 const nurseSupervisor=(s,p)=>!!nurseSupervisorTitle(s,p);
 const nurseCoworker=p=>p.origin==='work'&&role(p)==='同事'&&root.HospitalCareers?.roleFor(p.sourceJob||p.job)==='nurse';
 const directorJob=job=>['小学教师','资深小学教师'].includes(job);
 const isSchoolDirector=p=>role(p)==='经理'&&directorJob(p.sourceJob);
 const schoolSupervisorTitles=new Map([
  ['小学教师','教务主任'],
  ['资深小学教师','教务主任'],
  ['年级组长','小学副校长'],
  ['小学副校长','小学校长'],
  ['小学校长','学区负责人']
 ]);
 const schoolSupervisorTitle=job=>schoolSupervisorTitles.get(job);
 // Supervisor assignments can change within a career. Coworkers stay on the same track.
 function careerTrack(job){
  if(!job)return null;
  const hospital=root.HospitalCareers?.roleFor(job);
  if(hospital)return hospital;
  if(schoolSupervisorTitle(job))return 'school';
  return workKey(job);
 }
 // Both clinical PT grades report to the same lead. Keep the original save key.
 const managerKey=job=>serverJobs.includes(job)?chefRestaurant:job==='资深康复治疗师'?'康复治疗师':workKey(job);
 function formerWorkRole(s,p){
  const kind=role(p);
  if(kind==='经理'){
   const current=s.relationshipHome?.currentManagerId;
   if(current!=null&&current!==p.id)return '前上司';
   // A career change can precede the next contact sync.
   const source=p.sourceJob||(current!=null&&s.relationshipHome.currentWorkKey);
   if(s.job&&source&&managerKey(s.job)!==managerKey(source))return '前上司';
   return '';
  }
  if(kind!=='同事')return '';
  const source=careerTrack(p.sourceJob||p.job);
  return source&&s.job&&source!==careerTrack(s.job)?'前同事':'';
 }
 const contactTitle=p=>(role(p)==='经理'&&schoolSupervisorTitle(p.sourceJob||p.job))||
  p.teacherLabel||p.supervisorTitle||role(p);
 function education(p,careers){const job=p.job||p.sourceJob||'',exact=careers.find(c=>c.name===job);if(exact?.edu)return exact.edu;if(/医生|医师|兽医|律师|牙医|药剂师/.test(job))return 'professional';if(/教授|研究员/.test(job))return 'master';if(/教师|老师|护士|工程师|开发|会计|项目经理/.test(job))return 'bachelor';if(/技师|技术员|设计|剪辑/.test(job))return 'associate';return 'highschool';}
 // Keep legacy per-job links for former contacts, without merging their histories.
 function unitManager(s,d){
  const find=id=>s.people.find(p=>p.id===id&&role(p)==='经理');
  const current=find(d.currentManagerId);
  if(current&&(workKey(current.sourceJob||d.currentWorkKey)===nurseUnit||
     unitJobs.some(job=>d.managers[job]===current.id)))return current;
  for(const key of [nurseUnit,s.job,...unitJobs]){
   const saved=find(d.managers[key]);
   if(saved)return saved;
  }
  return s.people.find(p=>role(p)==='经理'&&p.sourceJob===s.job);
 }
 function sync(s,{makePerson,careers=[]}={}){
  const d=data(s);s.people??=[];d.managers??={};
  let serial=0;for(const p of s.people)if(p.id==null){do{serial++;}while(s.people.some(q=>q.id==='relationship-legacy-'+serial));p.id='relationship-legacy-'+serial;}
  if(s.relationshipNewGame){delete s.relationshipNewGame;s.schoolNetworkVersion=1;}
  if(s.job&&s.job!=='房地产经纪公司负责人'&&!s.retired&&!s.unemployedMonths){const k=managerKey(s.job);let manager=k===nurseUnit?unitManager(s,d):s.people.find(p=>p.id===d.managers[k]);
   if(!manager&&k==='康复治疗师')manager=s.people.find(p=>p.id===d.managers['资深康复治疗师']&&role(p)==='经理');
   if(!manager&&k===chefRestaurant){
    const legacyIds=[...chefJobs,...serverJobs].map(job=>d.managers[job]);
    manager=s.people.find(p=>p.id===d.currentManagerId&&role(p)==='经理'&&
     (legacyIds.includes(p.id)||managerKey(p.sourceJob||p.job)===chefRestaurant));
    if(!manager)manager=s.people.find(p=>p.id===d.managers[s.job]&&role(p)==='经理');
   }
   // Match the player's position, never the former manager's own job title.
   if(k==='康复组长'||k==='康复科负责人'){
    if(!manager||role(manager)!=='经理'||(manager.sourceJob&&manager.sourceJob!==k)||
       manager.id===d.managers['康复治疗师']||manager.id===d.managers['资深康复治疗师']||
       (k==='康复科负责人'&&manager.id===d.managers['康复组长'])){
     manager=s.people.find(p=>role(p)==='经理'&&p.sourceJob===k);
    }
   }else if(!manager)manager=s.people.find(p=>role(p)==='经理'&&managerKey(p.sourceJob||p.job)===k);
   if(!manager&&makePerson){manager=makePerson('manager');s.people.push(manager);}
   const estateTitle={'房产经纪人助理':'门店经理','持牌房产经纪人':'门店经理','资深房产经纪人':'团队负责人','经纪团队负责人':'公司负责人'}[k];
   if(manager&&estateTitle)manager.supervisorTitle=estateTitle;
   if(manager&&k===chefRestaurant)manager.supervisorTitle='店长';
   if(manager&&k==='coffee'){manager.supervisorTitle=/店长|Store Manager|合伙人|Partner/i.test(s.job)?'老板':'经理';}
   if(manager){d.managers[k]=manager.id;d.currentManagerId=manager.id;d.currentWorkKey=k;}
  }else{delete d.currentManagerId;delete d.currentWorkKey;}
  const rented=['shared','studio','rent1'].includes(s.housing),lease=s.housingLease;
  if(rented){const k=JSON.stringify([lease?.key||s.housing,lease?.startMonth??null]);if(k!==d.leaseKey){d.leaseKey=k;d.rentStarted=Number.isInteger(lease?.startMonth)?lease.startMonth:s.month;delete d.landlordId;}
   if(s.month>=Math.max(1,d.rentStarted+1)&&!d.landlordId&&makePerson){const p=makePerson('landlord');s.people.push(p);d.landlordId=p.id;}
  }else{delete d.leaseKey;delete d.rentStarted;delete d.landlordId;}
  const ptColleague=s.people.find(p=>p.origin==='work'&&role(p)==='同事'&&
   root.HospitalCareers?.roleFor(p.sourceJob||p.job)==='rehab-therapist');
  for(const p of s.people){
   const missing=![p.education,p.educationLevel].some(x=>typeof x==='string'&&x.trim());
   if(p===ptColleague){
    p.sourceJob??=p.job;
    p.job='康复治疗师';
    p.education='professional';
    p.educationSource='rehab-coworker-dpt';
    p.degrees??=[];
    if(!p.degrees.includes('DPT'))p.degrees.push('DPT');
    p.licenses??=[];
    if(!p.licenses.includes('PT'))p.licenses.push('PT');
    continue;
   }
   // Keep the manager role and original contact ID for interactions and former supervisors.
   if(role(p)==='经理'&&(p.sourceJob==='康复科负责人'||(!p.sourceJob&&d.managers['康复科负责人']===p.id))){
    p.sourceJob='康复科负责人';
    p.supervisorTitle=p.job='医院运营副院长';
    p.education='master';
    p.educationSource='hospital-operations-vp-mha';
    p.degrees??=[];
    if(!p.degrees.includes('MHA'))p.degrees.push('MHA');
    continue;
   }
   if(role(p)==='经理'&&(p.sourceJob==='康复组长'||(!p.sourceJob&&d.managers['康复组长']===p.id))){
    p.sourceJob='康复组长';
    p.supervisorTitle=p.job='康复科负责人';
    p.education='professional';
    p.educationSource='rehab-director-dpt-mha';
    p.degrees??=[];
    for(const degree of ['DPT','MHA'])if(!p.degrees.includes(degree))p.degrees.push(degree);
    p.licenses??=[];
    if(!p.licenses.includes('PT'))p.licenses.push('PT');
    continue;
   }
   if(role(p)==='经理'&&(managerKey(p.sourceJob)==='康复治疗师'||(!p.sourceJob&&d.managers['康复治疗师']===p.id))){
    if(!p.sourceJob)p.sourceJob='康复治疗师';
    p.supervisorTitle=p.job='康复组长';
    p.licenses??=[];
    if(!p.licenses.includes('PT'))p.licenses.push('PT');
    if(missing||(p.education==='highschool'&&!p.educationLevel&&(!p.educationSource||p.educationSource==='occupation-background-v1'))){
     p.education='professional';
     p.educationSource='rehab-supervisor-dpt';
    }
    continue;
   }
   // Upgrade only the generated fallback in older saves, preserving explicit education.
   if((missing||(p.education==='highschool'&&!p.educationLevel&&(!p.educationSource||p.educationSource==='occupation-background-v1')))&&nurseSupervisor(s,p)){
    p.education='master';p.educationSource='nurse-supervisor-msn';
   }else if((missing||(p.education==='highschool'&&!p.educationLevel&&p.educationSource==='occupation-background-v1'))&&nurseCoworker(p)){
    p.education='bachelor';p.educationSource='nurse-coworker-bsn';
   }else if(missing){p.education=education(p,careers);p.educationSource='occupation-background-v1';}
  }
  // Mark existing map exchanges only after a real same-month change is saved; viewing is not contact.
  if(d.observed?.month===s.month&&s.townMode){for(const p of s.people){const old=d.observed.people.find(x=>x.id===p.id);if(!old||old.relation!==p.relation)p.lastContactMonth=s.month;}}
  d.observed={month:s.month,people:s.people.map(p=>({id:p.id,relation:p.relation}))};return s;
 }
 function hours(s){return (s.relationshipHome?.actions||[]).filter(r=>r.month===s.month).reduce((n,r)=>n+r.hours,0);}
 function contacted(s,p,month){return [p.lastContactMonth,p.lastInteractionMonth,p.metMonth].includes(month)||(s.relationshipHome?.actions||[]).some(r=>r.month===month&&r.people.includes(identity(p)))||(s.socialMonth?.month===month&&[p.id,p.name].includes(s.socialMonth.person));}
 const teacherChatGain=2;
 function quote(s,kind,ids,{free,recovery=false}={}){
  const plan=kind==='teacherChat'?{cost:0,hours:1,min:0}:plans[kind],people=ids.map(id=>(s.people||[]).find(p=>identity(p)===id)),n=people.length;
  const q={kind,people:[...ids],hours:plan?.hours||0,cost:plan?plan.cost*(kind==='visit'?n:1):0,energy:2*n};const fail=reason=>({...q,ok:false,reason});
  if(!plan||!n||n>(kind==='visit'?5:1)||new Set(ids).size!==n||people.some(p=>!p))return fail('请选择有效联系人');
  if(kind==='teacherChat'&&(people.some(p=>p.relationshipRole!=='teacher')||(s.relationshipHome?.actions||[]).some(r=>r.month===s.month&&r.kind===kind&&r.people.some(id=>ids.includes(id)))))return fail('本月已与这位教师聊过');
  if(kind!=='teacherChat'&&people.some(p=>p?.relationshipRole==='teacher'))return fail('请使用教师聊天');
  if(people.some(p=>!Number.isFinite(p.relation)||p.relation<plan.min))return fail('亲密度暂不足');
  if(recovery)return fail('康复月暂不能安排');if(!Number.isFinite(s.health)||s.health<30)return fail('健康需达到30');
  if(kind==='visit'&&(!s.housing||s.housing==='unselected'))return fail('请先确认入住住房');
  if(!Number.isFinite(s.cash)||s.cash<q.cost)return fail('现金不足');if(!Number.isFinite(free)||free<q.hours)return fail('自由时间不足');
  if(!Number.isFinite(s.energy)||s.energy<q.energy)return fail('能量不足');return {...q,ok:true};
 }
 const token=(s,kind,ids)=>JSON.stringify([s.month,kind,ids,s.relationshipHome?.sequence||0]);
 // One draw per completed activity, including group visits. Store the line with the receipt.
 const agentMoments={
  chat:[
   '挂了电话，你收到一张照片，原来刚才一直在叫的是邻居家的猫。',
   '电话刚挂，消息又来了。“刚才忘了说，明天降温，记得多穿点。”',
   '几分钟后，对方发来一首歌。“刚才一直想不起歌名，终于找到了。”'
  ],
  walk:[
   '走到路口才发现，你们俩都以为自己在送对方回家。',
   '分别后，手机里多了一张刚才的晚霞。照片一角还拍到了你的背影。',
   '快到岔路口时，一只小狗叼着球跑来，你们又陪它玩了一会儿。'
  ],
  meal:[
   '走出餐厅，对方忽然笑了。“咱俩刚才是不是都在等对方吃最后一口？”',
   '回去的路上，你收到餐厅的定位。“存一下，下回就不用绕远路了。”',
   '刚走出几步，服务员追了出来，把你落在椅背上的外套递给你。'
  ],
  visit:[
   '送走客人，你回到厨房才发现，茶杯已经洗好了。',
   '门刚关上，敲门声又响了。原来有人把手机落在了沙发缝里。',
   '收拾桌子时，你发现最后两块饼干被包好，旁边留了张纸条。“给你当明早的点心。”'
  ]
 };
 function confirm(s,kind,ids,expected,{free,recovery=false,outcome,save}){
  if(token(s,kind,ids)!==expected)return {ok:false,reason:'页面已过期，请重新打开'};const q=quote(s,kind,ids,{free,recovery});if(!q.ok)return q;
  const before=copy(s);try{const outcomes=ids.map(id=>{const p=s.people.find(p=>identity(p)===id);return {...(kind==='teacherChat'?{scene:p.teacherLabel==='导师'?'与导师聊聊':'与老师聊聊',success:true,gain:teacherChatGain,happiness:0}:outcome(p)),person:id,name:p.name};});if(outcomes.some(o=>!Number.isFinite(o.gain)||!Number.isFinite(o.happiness)))throw Error('invalid outcome');
   const d=data(s),id='relationship-home-'+(++d.sequence),happy=s.happiness;s.cash=Math.round((s.cash-q.cost)*100)/100;s.energy=clamp(s.energy-q.energy);s.happiness=clamp(s.happiness+outcomes.reduce((n,o)=>n+o.happiness,0));
   for(const o of outcomes){const p=s.people.find(p=>identity(p)===o.person),prior=p.relation;p.relation=clamp(prior+o.gain);o.appliedGain=Math.round((p.relation-prior)*100)/100;p.lastContactMonth=s.month;}
   const receipt={id,month:s.month,...q,outcomes,happinessChange:s.happiness-happy};
   const moments=['房产经纪人助理','持牌房产经纪人','资深房产经纪人','经纪团队负责人','房地产经纪公司负责人'].includes(s.job)&&agentMoments[kind];
   if(moments&&Math.random()<0.5)receipt.agentMoment=moments[Math.floor(Math.random()*moments.length)];
   d.actions.push(receipt);if(q.cost)(s.financeLedger??=[]).push({kind:kind==='visit'?'socialVisit':'socialMeal',source:'relationshipHome',month:s.month,amount:q.cost,eventId:id});
   if(save()===false)throw Error('save failed');return {ok:true,receipt};
  }catch(e){for(const k of Object.keys(s))delete s[k];Object.assign(s,before);return {ok:false,reason:'保存失败，本次互动未结算，请重试'};}
 }
 function settle(s,month){if(month!==s.month)return [];const d=data(s);if(d.settlements[month])return [];const rows=[];for(const p of s.people||[]){if(!Number.isFinite(p.relation))continue;const before=p.relation,kept=contacted(s,p,month);p.relation=clamp(before-(kept?0:1));rows.push({person:p.id,before,after:p.relation,contacted:kept});}d.settlements[month]=rows;return rows;}
 const api={teacherChatGain,formerWorkRole,nurseSupervisorTitle,nurseSupervisor,nurseCoworker,directorJob,isSchoolDirector,schoolSupervisorTitle,contactTitle,plans,data,identity,stage,role,sync,hours,quote,token,confirm,settle,contacted,workKey};root.RelationshipHomeRules=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window==='undefined'?globalThis:window);
