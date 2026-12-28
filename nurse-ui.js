window.NurseUI=(()=>{
 'use strict';
 const root='assets/career/hospital/nurse/';
 const degree=()=>({bachelor:"本科",master:"硕士",doctorate:"博士",professional:"专业学位"}[state.education]||"本科");
 const dollars=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:0,maximumFractionDigits:2});
 function doctoratePay(){
  const {active,annual,extra,base,total}=HospitalCareers.nursePay(state);
  const when=active?'已生效':state.education==='doctorate'?'下月生效':'毕业次月起';
  return {when,currentAnnual:dollars(annual),monthly:dollars(extra/12),annual:dollars(extra),decade:dollars(extra*10),base:dollars(base),total:dollars(total)};
 }
 function study(p){
  p.section.classList.add('doctor-study-menu');
  const paper=p.section.querySelector('.career-paper');
  paper.style.backgroundImage='url("'+root+'study.png")';
  paper.classList.add('rn-study-paper');
  const hobbies=document.createElement('span');
  hobbies.className='rn-study-hobbies';
  hobbies.textContent='健身 · 瑜伽';
  paper.append(hobbies);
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
  const {index,skill,degree:bonus,required,eligible,pending,full,cut,hours}=plan;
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
    b.textContent='确认下月任职 · 每周 40 小时';
    return;
   }
   const result=CareerLearningRules.atomic(state,()=>H.advance(state,next.job)?{}:false,save);
   if(!result.ok){b.textContent=result.reason||'请重新打开职业页';return;}
   render();nav.career();
  };
  if(lead){
   // Align variable values with the 1024 × 1536 illustration. Keep the original frames and icons.
   const field=(value,x,y,w,h,cls)=>label(value,x*100/1024,y*100/1536,w*100/1024,h*100/1536,'rl-field '+cls);
   field(degree(),783,311,182,55,'rl-degree');
   const qualified=['bachelor','professional','master','doctorate'].includes(state.education);
   for(const [ok,y,text] of [[state.licenses?.includes('RN'),525,'未取得'],[qualified,605,'未满足']]){
    if(!ok){
     field('□',107,y,77,62,'rl-check');
     field(text,707,y,177,62,'rl-missing');
    }
   }
   const months=field(worked+' / '+required,564,705,302,75,'rl-months');
   months.setAttribute('aria-label','当班组长任职 '+worked+' 个月，要求 '+required+' 个月');
   const bar=field('',79,805,868,45,'rl-track');
   const percent=Math.min(100,100*worked/required);
   bar.style.setProperty('--done',percent+'%');
   bar.setAttribute('role','progressbar');
   bar.setAttribute('aria-label','任职进度');
   bar.setAttribute('aria-valuenow',Math.floor(percent));
   field(remaining?'再任职 '+remaining+' 个月即可申请':eligible?'已符合竞聘条件':'暂不可申请',154,876,720,58,'rl-status');
   const total=bonus+cut;
   const heading=cut?(bonus?'学历与技能加成已生效':'技能加成已生效'):bonus?degree()+'加成已生效':'护士长竞聘年限';
   field(heading,326,1012,478,70,'rl-heading');
   field(total?'任职要求从 24 个月缩短到 '+required+' 个月':'本科需担任当班组长 24 个月',56,1106,644,57,'rl-summary');
   field(total?'提前 '+total+' 个月':'基础年限',716,1108,240,53,'rl-saving');
   // Show comparable requirements at the player's current coordination level.
   const active=bonus/6;
   if(active!==1||full)['本科','硕士','博士'].forEach((name,i)=>{
    const x=[51,354,671][i],width=[303,317,302][i];
    const style='rl-cell rl-col-'+i+(active===i?' rl-current':'');
    field(name+(active===i?'（当前）':''),x,1182,width,71,style);
    field(Math.max(12,24-i*6-(full?6:0))+'个月',x,1255,width,74,style+' rl-count');
   });
   const note=full?'协调满级已计入':bonus===12?'已达最短年限':'协调满级减6个月';
   const explanation=full&&bonus===12
    ?'博士已达最短12个月，协调满级不再缩短 · 各岗加薪10%'
    :note+' · 最短12个月 · 博士各岗加薪10%';
   field(explanation,135,934,754,42,'rl-note');
   action('申请竞聘',promote,11.5,89.8,76.8,8.3,'rn-cta rl-apply').disabled=!eligible;
   return;
  }
  careerLeaveNotice(p.section);
  const pay=doctoratePay();
  label('博士津贴 +10% · '+pay.when+' · 每月多 '+pay.monthly,6,18.95,88,3.8,'rn-pay-strip');
  label(state.job,74,9.3,22,3.1);
  label(degree(),74,12.2,22,3);
  label(state.licenses?.includes('RN')?'RN':'未取得',74,15.2,22,2.9);
  label('$'+(isMonthOnLeave()?0:state.salary).toLocaleString('en-US',{maximumFractionDigits:2}),58,22.7,35,2.8,'rn-end');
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
   if(pending){
    const leaving=state.pendingResignation||state.pendingJobChange;
    label(leaving?'已安排离岗，原晋升不再生效':'本月岗位、薪资和工时不变',4,71,92,5);
    label(leaving?'下月办理离岗':(index===2?'竞聘成功':'晋升成功')+' · 下月任职'+next.job,7,76.5,86,6.9,'rn-cta').setAttribute('role','status');
   }else{
    label((bonus?'学历 −'+bonus+' 个月 · ':'')+(bonus===12?'已达最短期限':hint),4,71,92,5);
    action(index===2?'查看护士长竞聘资格 →':eligible?'下月晋升'+next.job:next.job+' · '+status,index===2?()=>profile(nav,true):promote,7,76.5,86,6.9,'rn-cta').disabled=index!==2&&!eligible;
   }
  }else{
   label('护士长 · 已达到最高岗位',5,66,90,6,'rn-bold');
   label('税前年薪 '+pay.currentAnnual,5,72,90,5);
   label('按现薪估算，博士津贴每年 '+pay.annual+' · 10 年 '+pay.decade,4,77,92,5);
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
  if(!highest&&mode==='enroll'&&(state.cash<E.routes[target].cost/E.routes[target].months.fast||isRecoveryMonth(state))){
   if(target==='doctorate'){
    const note=document.createElement('p'),pay=doctoratePay();
    note.className='rn-pay-notice';
    note.textContent='博士毕业次月起，护士各岗位加薪 10%。按当前岗位每月多 '+pay.monthly+'，每年多 '+pay.annual+'。';
    paper.querySelector('.education-enrollment-fees')?.append(note);
   }
   return;
  }
  const key=highest?'degree':mode==='enroll'?target:mode==='progress'?'progress':target+'-done';
  const {put,label}=card(section,key),master=target==='master';
  const buttons=[...actions.querySelectorAll('button')];
  const full=NurseSkills.progress('coordination').level===5;
  const manager=state.job==='护士长';
  const title=master?'硕士':'博士';
  if(!master&&mode!=='progress'){
   const pay=doctoratePay(),enroll=!highest&&mode==='enroll';
   const y=enroll?71.3:highest?77.7:75.8;
   const x=enroll?26.5:highest?30:27;
   const panel=label('',x,y,96-x,(enroll?83.6:89.4)-y,'rn-pay-panel');
   for(const text of ['博士津贴 +10% · '+pay.when,'本岗年薪 '+pay.base+' → '+pay.total,'月增 '+pay.monthly+' · 年增 '+pay.annual]){
    const row=document.createElement('span');
    row.textContent=text;
    panel.append(row);
   }
  }
  if(manager&&(highest||mode==='graduation'&&!master)){
   label('已担任护士长，无需竞聘',27,68.5,69,highest?8.8:7.2,'rn-pay-limit');
  }
  if(highest){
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
   if(!master&&(full||manager)){
    label(manager?'已担任护士长':'竞聘年限已达最短 12 个月',26,62,70,9,'rn-pay-limit');
   }else if(master&&(full||manager)){
    label(manager?'已担任护士长，无需竞聘':'当班协调满级 · 硕士毕业后任职满 12 个月可竞聘',5,65,90,17);
   }
  }else{
   // Coordinates follow the 1024 × 1536 original. Keep its frames, labels and icons visible.
   const field=(value,x,y,w,h,style='',name='')=>{
    const el=label(value,x*100/1024,y*100/1536,w*100/1024,h*100/1536,'rp-value '+style);
    if(name)el.setAttribute('aria-label',name+' '+value);
    return el;
   };
   const percent=Math.min(100,Math.floor(st.completedUnits/st.requiredUnits*100));
   field(title+'在读',560,244,198,51,'rp-tag');
   field(st.pace==='fast'?'加快进修':'轻松进修',791,244,167,51,'rp-tag');
   field(percent+'%',627,380,238,73,'rp-percent','课程完成');
   const bar=field('',109,465,804,41,'rp-track');
   bar.style.setProperty('--done',percent+'%');
   bar.setAttribute('role','progressbar');
   bar.setAttribute('aria-label','课程完成');
   bar.setAttribute('aria-valuenow',percent);
   field('已学习 '+st.elapsedMonths+' 个月',145,510,310,46,'rp-months');
   field('预计还需 '+E.projection(st,st.pace)+' 个月',554,510,359,46,'rp-months');
   field(E.reserved(state)+'小时',302,668,167,52,'rp-time','学习预留');
   field(currentCareerTime().free+'小时',830,668,155,52,'rp-time','剩余自由时间');
   field(money(st.receipt.books).replace(/\.00$/,''),828,760,133,44,'rp-books','含书籍费');
   const due=E.due(st);
   [st.receipt.tuition,st.paidCents/100,E.balance(st),due].forEach((amount,i)=>{
    field(money(amount),607,[821,874,925,979][i],351,i===3?57:45,
     'rp-money'+(i===3?' rp-due':''),['课程总费用','已缴','剩余','本期应缴'][i]);
   });
   if(!master)field('博士毕业后',351,1077,330,47,'rp-heading');
   if(manager||full||!master){
    const benefit=manager?(master?'已担任护士长':'博士津贴 +10%'):master?'24个月 → 12个月':full?'已达最短 12 个月':'18个月 → 12个月';
    if(manager)field('当前岗位',303,1127,585,41,'rp-note');
    field(benefit,302,1179,449,51,'rp-benefit');
    field(manager?(master?'无需竞聘':'次月生效'):master?'合计减12个月':full?'不再缩短':'提前6个月',786,1178,178,50,'rp-badge');
    field(manager?(master?'可继续攻读博士学位':'博士毕业次月起发放津贴'):master?'已计入当班协调满级加成，最短12个月':'博士毕业次月起，所有护士岗位加薪10%',293,1238,667,36,'rp-note');
   }
   // Keep the original payment handler, disabled state and accessible name.
   const pay=put(buttons[0],10.8,84.2,77.9,8,'rp-pay');
   const caption=document.createElement('span');
   caption.textContent=due?'缴清本期学费 '+money(due):'本月学费已缴清';
   pay.replaceChildren(caption);
   put(buttons[1],11.8,93.3,38.2,5.3,'rn-hit');
   put(buttons[2],51,93.3,36.5,5.3,'rn-hit');
  }
  put(message,4,72,92,10,'rn-message');
 }
 return {profile,study,education};
})();
