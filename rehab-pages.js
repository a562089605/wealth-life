// Coordinates use the full uncropped approved sheet, normalized to 365 units.
// Static illustration and labels stay on the original, changing data lives in DOM.
window.RehabPages=(()=>{
 'use strict';
 const R=RehabCareer,E=EducationPlans;
 const root='assets/career/hospital/rehab-therapist/';
 const profiles=['pt','senior','lead','director'];
 const price=v=>money(v).replace(/\.00$/,'');
 function sheet(file,height,title,back,dated=false){
  const p=CareerPages.panel(title,'career',back,state.month,true);
  const frame=document.createElement('div'),image=new Image();
  p.section.className='career-overlay pt-overlay';
  frame.className='pt-sheet';
  frame.style.aspectRatio='365/'+height;
  image.src=root+file+'.png';image.alt=title;
  frame.append(image);p.section.replaceChildren(frame);if(title==='我的职业'&&profiles.includes(file))careerLeaveNotice(p.section);
  window.showRoomBehindPanel?.();
  function position(el,x,y,w,h){
   el.classList.add('pt-item');
   Object.assign(el.style,{left:x/3.65+'%',width:w/3.65+'%',top:y*100/height+'%',height:h*100/height+'%'});
   return el;
  }
  function field(text,x,y,w,h,size=14,theme=''){
   const f=document.createElement('span');
   f.className='pt-field '+theme;f.textContent=text;
   f.style.fontSize=size/3.65+'cqw';
   frame.append(f);position(f,x,y,w,h);
   // Fit longer salaries and accessibility font substitutions without distortion.
   requestAnimationFrame(()=>{
    if(f.clientWidth&&f.scrollWidth>f.clientWidth)f.style.fontSize=size*f.clientWidth/f.scrollWidth/3.65+'cqw';
   });
   return f;
  }
  function hit(label,x,y,w,h,fn,disabled=false){
   const b=p.button(label,fn,{parent:frame,disabled});
   b.setAttribute('aria-label',label);
   return position(b,x,y,w,h);
  }
  function bar(fraction,x,y,w,h){
   const track=field('',x,y,w,h,12,'pt-bar'),fill=document.createElement('i');
   fill.style.width=Math.max(0,Math.min(100,fraction*100))+'%';
   track.append(fill);
  }
  const status=document.createElement('div');status.className='pt-note';
  status.setAttribute('role','status');
  const note=msg=>{status.textContent=msg;frame.append(status);};
  if(dated)field('第'+(Math.floor(state.month/12)+1)+'年 · 第'+(state.month%12+1)+'月',91,height===790?32:5,183,height===790?27:35,16,'pt-date');
  p.section.tabIndex=-1;p.section.focus({preventScroll:true});
  return {field,hit,bar,note};
 }
 function profile(nav){
  const q=R.plan(state),i=q.index,t=currentCareerTime(),director=i===3;
  const {field,hit,bar}=sheet(profiles[i],790,'我的职业',nav.room,true);
  hit('返回',7,59,77,36,nav.room);
  const salary=R.active(state)?state.salary:0;
  field(money(isMonthOnLeave()?0:salary),220,director?201:i===2?201:205,117,20,15);
  field((isMonthOnLeave()?scheduledCareerWeeklyHours(state):t.weeklyHours)+'小时/周',237,director||i===2?221:228,100,19,14);
  field(t.free+'小时',236,director||i===2?261:273,101,19,14);
  if(state.ptMHA)field('DPT + MHA',259,143,89,17,11);
  const sy=[359,359,369,389][i];
  R.skills.forEach(({name},n)=>{
   const lv=R.level(state,n);
   field('Lv.'+lv,69+113*n,sy-3,46,19,13,'pt-green');
   hit(name,13+113*n,sy-29,111,54,()=>detail(n,()=>skills(CareerPages.learning)));
  });
  if(director){
   field('税前年薪 '+price(state.annualSalary),60,618,246,25,15);
  }else{
   const left=Math.max(0,q.required-q.worked),lead=i===2;
   field(state.job+'任职   '+q.worked+' / '+q.required+' 个月',37,lead?520:516,290,22,14);
   bar(q.worked/q.required,31,lead?545:542,302,14);
   const label=lead?'查看康复科负责人竞聘资格 →':q.stage.next.job;
   let action=q.pending?'已确认 · 下个月生效':lead?label:left?label+' · 还需 '+left+' 个月':'晋升'+label;
   if(!lead&&!q.pending&&!left&&!q.eligible)action='暂不可晋升';
   const enabled=!q.pending&&(lead||q.eligible);
   field(action,lead?25:28,lead?594:592,lead?315:308,44,16,enabled?'pt-gold':'pt-soft');
   hit(action,24,590,317,50,()=>lead?eligibility(nav):promotion(nav),!enabled);
  }
  hit('查看其他工作机会',24,648,161,38,nav.opportunities);
  hit(state.pendingResignation?'已安排下个月离职':'申请辞职',186,648,156,38,nav.resignation,!!state.retired);
  hit('返回房屋',27,687,311,46,nav.room);
 }
 function eligibility(nav){
  const q=R.plan(state),back=()=>profile(nav);
  const {field,hit,bar}=sheet('eligibility',730,'康复科负责人竞聘',back,true);
  hit('我的职业',6,50,100,38,back);
  for(const [y,ok] of [[271,q.full],[304,q.degree]]){
   field(ok?'☑':'☐',30,y,34,26,22);
   field(ok?'减免 6 个月':'未达成',235,y,109,26,16,ok?'pt-green':'');
  }
  field(q.worked+' / '+q.required+' 个月',211,336,133,28,17);
  bar(q.worked/q.required,24,370,316,15);
  const label=q.eligible?'已符合竞聘条件':q.pending?'已申请 · 下个月生效':q.worked<q.required?'还需任职 '+(q.required-q.worked)+' 个月':'暂不可竞聘';
  field(label,89,395,188,30,19);
  ['基础要求','仅进度跟踪 Lv.5','仅获得 MHA','两项均达成'].forEach((name,n)=>{
   const current=n===Number(q.full)+2*Number(q.degree);
   field(name+(current?'（当前）':''),17,504+n*25.5,180,25,13,current?'pt-green pt-cell':'pt-cell');
   field([24,18,18,12][n]+' 个月',199,504+n*25.5,149,25,14,current?'pt-green pt-cell':'pt-cell');
  });
  if(!q.eligible)field(label,34,622,293,49,17,'pt-soft');
  hit('申请竞聘',30,617,303,58,()=>promotion(nav),!q.eligible);
 }
 function promotion(nav){
  const q=R.plan(state),i=q.index,lead=i===2,job=q.stage.next?.job;
  if(!q.eligible)return profile(nav);
  const back=()=>lead?eligibility(nav):profile(nav),verb=lead?'竞聘':'晋升';
  const {field,hit,note}=sheet(['promote-senior','promote-lead','appoint-director'][i],730,verb+job,back,true);
  const pay=R.pay(state,true,state.month+1),y=lead?422:451;
  for(const [x,w,a,m] of [[128,105,pay.annual,state.salary],[237,114,pay.total,pay.monthly]]){
   field(price(a),x,y,w,lead?22:23,16,x===237?'pt-green':'');
   field(price(m),x,y+(lead?25:27),w,lead?22:23,16,x===237?'pt-green':'');
  }
  const increase=price(roundCash(pay.monthly-state.salary));
  field((pay.allowance&&i===1?'加薪 12% + MHA 5%':'加薪 '+[10,12,25][i]+'%')+'  ·  每月增加 '+increase,83,lead?525:511,260,lead?24:26,15);
  const bonus=R.level(state,2);
  if(lead){
   field((100+bonus)+' 小时',132,494,100,21,14);
   field((84+bonus)+' 小时',240,494,106,21,14,'pt-green');
  }else if(bonus)field('每月自由时间 '+(100+bonus)+' 小时',213,553,139,27,13);
  hit('暂不'+verb,10,634,173,54,back);
  hit('确认'+verb,183,634,172,54,()=>{
   if(timeReturnPending()||isRecoveryMonth(state)||state.health<30)return note('请先处理回家结算或康复事项');
   if(!R.plan(state)?.eligible||R.plan(state).stage.next.job!==job)return note('任职条件已变化，请返回查看');
   const result=CareerLearningRules.atomic(state,()=>HospitalCareers.advance(state,job),save);
   if(!result.ok)return note(result.reason);
   render();profile(nav);
  });
 }
 function skills(back){
  const {field,hit,bar}=sheet('skills',608,'康复治疗师职业技能',back);
  R.skills.forEach(({name},i)=>{
   const y=[218,303,390][i],xp=R.xp(state,i);
   field('Lv.'+R.level(state,i),176,y-1,47,20,14,'pt-green');
   field(xp+' / 100 XP',97,y+19,73,17,12);
   bar(xp/100,172,y+24,154,9);
   hit(name,7,y-6,350,83,()=>detail(i,()=>skills(back)));
  });
  hit('返回学习',8,499,349,60,back);
 }
 function detail(i,back,notice=''){
  const skill=R.skills[i],xp=R.xp(state,i),lv=R.level(state,i),gain=Math.min(10,100-xp);
  const {field,hit,bar,note}=sheet(skill.id,i?576:608,skill.name,back);
  const y=i?227:244,action=i?434:457,reason=R.blocked(state,i);
  // The shorter artwork places its printed level and XP lower than assessment.
  const labelY=i?230:y;
  field('Lv.'+lv,i?22:20,labelY,i?59:70,24,18,'pt-green');
  field(xp+' / 100 XP',223,labelY,122,24,16);
  // The two shorter cards share a lower, narrower painted track.
  if(i)bar(xp/100,21,260.5,323,12);
  else bar(xp/100,21,y+30,322,14);
  const times=Math.ceil((20-xp%20)/10);
  field(gain?'再练 '+times+' 次，共 '+2*times+' 小时，升至 Lv.'+(lv+1):'已满级 Lv.5',40,y+49,285,20,14);
  if(reason)field(reason,23,action,317,i?73:78,18,'pt-soft');
  else if(gain<10)field('+'+gain+' XP',262,action+39,58,23,14);
  const practice=hit(reason||'开始练习',18,action-2,328,79,()=>{
   const r=R.practice(state,i,save);
   if(!r.ok)return note(r.reason);
   render();detail(i,back,'练习完成 · +'+r.gain+' XP');
  },!!reason);
  if(notice){
   note(notice);
   if(!reason){
    practice.disabled=true;
    setTimeout(()=>{practice.disabled=false;},400);
   }
  }
  hit('返回职业技能',39,i?510:539,289,39,back);
 }
 function education(g){
  if(g&&g.field!=='mha')return false;
  const st=state.study;
  if(!g&&(st?st.field!=='mha':!R.active(state)))return false;
  const room=()=>{CareerPages.close();openRoom();};
  if(g||(!st&&state.ptMHA)){
   function acknowledge(){
    if(g){
     const r=CareerLearningRules.atomic(state,()=>{
      const current=state.educationPlans.graduates.find(x=>x.id===g.id);
      if(!current||current.seen)return false;
      current.seen=true;return {};
     },save);
     if(!r.ok)return note(r.reason);
    }
    room();
   }
   const {hit,note}=sheet('graduate-crayon',609,'医疗管理硕士毕业',acknowledge);
   hit('返回房屋',32,533,303,66,acknowledge);
   return true;
  }
  if(!st){
   const {hit,note}=sheet('enroll-crayon',547.5,'医疗管理硕士报名',room);
   hit('确认报名',12,423,340,66,()=>{
    if(!R.canEnroll(state))return note('需持有 DPT 学位与 PT 执照，且无在读课程');
    if(timeReturnPending()||isRecoveryMonth(state)||state.health<30)return note('请先完成回家结算或康复事项');
    const result=E.enroll(state,'mha','mha',{
     available:currentCareerTime().free-necessaryPetCareHours(),save,
     enroll(s,study){
      study.field='mha';
      RelationshipLifeCards.enroll(s,study);TeacherRelationships.enroll(s,study);
     }
    });
    if(!result.ok)return note(({funds:'首期学费需 $1,500，现金不足',time:'本月需预留 24 小时学习',save:'保存失败，已撤回报名'})[result.reason]||'请重新打开学历学习');
    render();education();
   });
   hit('返回，不报名',60,493,242,26,room);
   return true;
  }
  const {field,bar,hit,note}=sheet('progress-crayon',608,'医疗管理硕士学习进度',room);
  const due=E.due(st),remaining=E.balance(st),id=st.id,revision=st.revision;
  const fraction=st.progress/st.total;
  field('已完成 '+st.progress+' / '+st.total+' 个月',85,157,127,29,14);
  field(Math.floor(fraction*100)+'%',229,158,88,27,20,'pt-green');
  bar(fraction,35,190,293,13);
  field('预计还需 '+E.projection(st,st.pace)+' 个月',76,205,214,19,14);
  field('剩余自由时间 '+currentCareerTime().free+' 小时',211,258,139,23,12);
  field(price(st.paidCents/100),221,339,115,18,14);
  field(price(remaining),221,357,115,19,14);
  field(price(due),220,378,116,22,15);
  if(!due)field('本期学费已缴清',34,495,296,50,17,'pt-green pt-pill');
  hit(due?'缴清本期学费':'本期学费已缴清',32,493,302,55,()=>{
   if(!state.study||state.study.id!==id||state.study.revision!==revision)return note('学习进度已变化，请重新打开');
   if(state.cash<due){
    CareerPages.close();showFundingOptions(due,()=>openEducation());return;
   }
   const r=E.pay(state,id,revision,false,{save});
   if(!r.ok)return note(r.reason==='save'?'保存失败，已撤回扣款':'缴费未完成，请核对现金和进度');
   render();education();
  },!due);
  hit('返回房屋',48,549,270,39,room);
  return true;
 }
 return {profile,skills,education};
})();
