window.NurseUI=(()=>{
 'use strict';
 const root='assets/career/hospital/nurse/';
 const degree=()=>({bachelor:"本科",master:"硕士",doctorate:"博士",professional:"专业学位"}[state.education]||"本科");
 function study(p){
  p.section.classList.add('doctor-study-menu');
  const paper=p.section.querySelector('.career-paper');
  paper.style.backgroundImage='url("'+root+'study.png")';
  if(state.education!=='bachelor'){
   const label=document.createElement('span');
   label.className='rn-degree';
   label.textContent='护理学'+degree();
   paper.append(label);
  }
 }
 function card(section,key){
  section.className=section.classList[0]+' rn-layer';
  const box=document.createElement('div'),img=new Image();
  box.className='rn-card rn-'+key;
  img.src=root+key+'.png';
  img.alt=section.getAttribute('aria-label')||'护理职业';
  box.append(img);
  section.replaceChildren(box);
  function put(el,x,y,w,h,cls=''){
   el.className='rn-item '+cls;
   Object.assign(el.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'});
   box.append(el);
   return el;
  }
  function label(text,x,y,w,h,cls=''){
   const node=document.createElement('div');
   node.textContent=text;
   return put(node,x,y,w,h,'rn-label '+cls);
  }
  return {box,put,label};
 }
 function profile(nav,lead=false){
  const H=HospitalCareers,plan=H.nursePlan(state);
  if(!plan)return nav.room();
  const {index,skill,degree:bonus,required,eligible,full,cut,hours}=plan;
  const {stages,next}=H.stageFor(state);
  const worked=state.hospitalService?.months||0;
  const p=CareerPages.panel(lead?'护士长竞聘':'我的职业','career',lead?nav.career:nav.room,state.month,true);
  const {put,label,box}=card(p.section,lead?'leadership':'profile');
  const action=(name,fn,x,y,w,h,cls='rn-hit')=>put(p.button(name,fn,{parent:box}),x,y,w,h,cls);
  const back=lead?nav.career:nav.room;
  action(lead?'我的职业':'返回',back,1,0,27,7);
  const remaining=Math.max(0,required-worked);
  const status=remaining?'还需 '+remaining+' 个月':eligible?'已符合条件':'暂不可申请';
  const hint=full?(cut?'技能满级，提前 '+cut+' 个月':'已达最短期限'):skill?NurseSkills.skills[skill].name+' Lv.5 可提前 6 个月':'';
  const promote=b=>{
   if(lead&&!b.dataset.confirm){
    b.dataset.confirm='1';
    b.textContent='确认任职护士长 · 每周 40 小时';
    return;
   }
   const result=CareerLearningRules.atomic(state,()=>H.advance(state,next.job)?{}:false,save);
   if(!result.ok){b.textContent=result.reason||'请重新打开职业页';return;}
   render();nav.career();
  };
  if(lead){
   label(degree(),76,19.4,19,4.6);
   label('当班组长任职时间　'+worked+' / '+required+' 个月',6,44,88,8,'rn-bold');
   label('',4,52,92,36);
   const bar=label('',9,53,82,3,'rn-bar');
   bar.style.setProperty('--progress',Math.min(100,100*worked/required)+'%');
   label(status,6,57,88,7,'rn-bold');
   label('本科 24 个月　硕士 18 个月　博士 12 个月',5,65,90,7);
   label('学历减免 '+bonus+' 个月 · '+(bonus===12?'已达最短期限':hint),5,72,90,6);
   label('最短 12 个月 · 博士任护士长次月起加薪 10%',5,79,90,7);
   action('申请竞聘',promote,10,89,80,10,'rn-cta').disabled=!eligible;
   return;
  }
  label(state.job,74,9.3,22,3.1);
  label(degree(),74,12.2,22,3);
  label(state.licenses?.includes('RN')?'RN':'未取得',74,15.2,22,2.9);
  label('$'+state.salary.toLocaleString('en-US',{maximumFractionDigits:2}),58,22.7,35,2.8,'rn-end');
  [hours+' 小时/周',index===3?'护理管理岗':'每周 3 班，每班 12 小时',currentCareerTime().free+' 小时'].forEach((v,i)=>label(v,49,25.6+i*3.15,44,3.1,'rn-end'));
  Object.keys(NurseSkills.skills).forEach((key,i)=>{
   const x=3+31.5*i;
   action(NurseSkills.summary(key),()=>NurseSkills.detail(key,nav.career,'我的职业'),x,40,31,8);
   label('Lv.'+NurseSkills.progress(key).level,x+14,44,14,3.6,'rn-level');
  });
  stages.forEach((s,i)=>label(s.job.replace(' RN',''),4+i*23,61.4,23,3,i===index?'rn-now':''));
  label('',3,64.4,94,19.6);
  if(next){
   label(state.job+'任职　'+worked+' / '+required+' 个月',5,64.6,90,3.6);
   const bar=label('',8,68.3,84,2.4,'rn-bar');
   bar.style.setProperty('--progress',Math.min(100,100*worked/required)+'%');
   label((bonus?'学历 −'+bonus+' 个月 · ':'')+(bonus===12?'已达最短期限':hint),4,71,92,5);
   action(index===2?'查看护士长竞聘资格 →':eligible?'晋升'+next.job:next.job+' · '+status,index===2?()=>profile(nav,true):promote,7,76.5,86,6.9,'rn-cta').disabled=index!==2&&!eligible;
  }else{
   label('护士长 · 已达到最高岗位',5,66,90,6,'rn-bold');
   label('税前年薪 $'+state.annualSalary.toLocaleString('en-US'),5,72,90,5);
   label(state.nurseDoctorateStart<=state.month?'博士津贴 +10% 已生效':state.nurseDoctorateStart?'下月起发放博士津贴 +10%':'取得博士学位后，次月起加薪 10%',5,77,90,5);
  }
  action('查看其他工作机会',nav.opportunities,5,85,46,5);
  action('申请辞职',nav.resignation,51,85,44,5);
  action('返回房屋',nav.room,5,90,90,8);
 }
 function education({section,paper,mode,target,st,actions,message,back,E,funding,money}){
  const highest=mode==='enroll'&&!target&&state.education==='doctorate';
  if(!highest&&!['master','doctorate'].includes(target))return;
  if(!['enroll','progress','graduation'].includes(mode))return;
  // Retain the full contract/financing screens whenever an extra decision is needed.
  if(mode==='progress'&&(!E.current(st)||st.paused||st.pending||funding||E.due(st)>state.cash||isRecoveryMonth(state)))return;
  if(!highest&&mode==='enroll'&&(state.cash<E.routes[target].cost/E.routes[target].months.fast||isRecoveryMonth(state)))return;
  const key=highest?'degree':mode==='enroll'?target:mode==='progress'?'progress':target+'-done';
  const {put,label}=card(section,key),master=target==='master';
  const buttons=[...actions.querySelectorAll('button')];
  const full=NurseSkills.progress('coordination').level===5;
  const manager=state.job==='护士长';
  const title=master?'硕士':'博士';
  if(highest){
   if(manager)label(state.nurseDoctorateStart<=state.month?'博士津贴已生效':'博士津贴下月生效',32,84,60,4);
   put(buttons[0],8,90,84,9,'rn-hit');
  }else if(mode==='graduation'){
   if(master&&(full||manager))label(manager?'已担任护士长': '硕士与当班协调满级叠加，任职满 12 个月可竞聘',5,62,90,18);
   put(buttons[0],9,master?80.8:90,82,9,'rn-hit');
   if(master)put(buttons[1],9,91,82,8,'rn-hit');
  }else if(mode==='enroll'){
   const group=paper.querySelector('[role=radiogroup]');
   put(group,3,master?43.7:39,94,master?21:18.6,'rn-options');
   const confirm=buttons[0];
   // Keep the submit button inside actions so the existing price update can reposition it.
   put(actions,5,master?83:84,90,master?11:10,'rn-enroll');
   put(actions.querySelector('.education-enrollment-footer button'),11,94.5,78,5.5,'rn-hit');
   confirm.className='rn-confirm';
   if(full||manager){
    label(manager?'已担任护士长，无需竞聘':master?'当班协调满级 · 硕士毕业后任职满 12 个月可竞聘':'已达最短任职要求 12 个月',5,master?65:58,90,master?17:13);
   }
  }else{
   label(title+'在读 · '+(st.pace==='fast'?'加快进修':'轻松进修'),52,15.4,44,6);
   const percent=Math.min(100,Math.floor(st.completedUnits/st.requiredUnits*100));
   label('',3,24,94,44);
   label('课程完成　'+percent+'%',6,25,88,5,'rn-bold');
   const bar=label('',9,30,82,3,'rn-bar');
   bar.style.setProperty('--progress',percent+'%');
   label('已学习 '+st.elapsedMonths+' 个月　预计还需 '+E.projection(st,st.pace)+' 个月',6,34,88,5);
   label('学习预留 '+E.reserved(state)+' 小时　剩余自由时间 '+currentCareerTime().free+' 小时',5,40,90,6,'rn-now');
   label('学费　含书籍费 '+money(st.receipt.books),6,47,88,5);
   [['课程总费用',st.receipt.tuition],['已缴',st.paidCents/100],['剩余',E.balance(st)],['本期应缴',E.due(st)]].forEach(([k,v],i)=>{
    label(k,6,52+i*4,44,4);
    label(money(v),50,52+i*4,43,4,'rn-end');
   });
   if(!master||manager||full)label(manager?(master?'已担任护士长':'博士毕业次月起加薪 10%'):master?'硕士毕业后任职满 12 个月可竞聘':'博士毕业后任职满 12 个月可竞聘，任护士长次月起加薪 10%',6,69,88,14);
   put(buttons[0],9,84,82,8.5,'rn-cta');
   put(buttons[1],10,93,40,6,'rn-hit');
   put(buttons[2],51,93,39,6,'rn-hit');
  }
  put(message,4,72,92,10,'rn-message');
 }
 return {profile,study,education};
})();
