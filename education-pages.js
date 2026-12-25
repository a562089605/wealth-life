// Actual data/controls over preserved approved illustration headers; no baked sample values.
(function(){'use strict';const E=EducationPlans,money=n=>'$'+Number(n).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});let overlay=null;
 const assets={associate:'associate-enrollment-preview',bachelor:'bachelor-enrollment-preview',bachelorDirect:'bachelor-enrollment-preview',master:'master-enrollment-preview',doctorate:'doctorate-enrollment-preview',progress:'associate-progress-arrangement-label-preview',paused:'paused-study-progress-preview',pace:'change-study-arrangement-preview',pause:'pause-study-confirmation-preview',resume:'resume-study-confirmation-preview',withdraw:'withdraw-study-confirmation-preview',refund:'cancel-enrollment-refund-preview',graduation:'associate-graduation-preview'};
 const names={highschool:'高中',associate:'副学士 AA',bachelor:'本科',bachelorDirect:'本科',master:'硕士',doctorate:'博士',professional:'专业学位'};
 // Existing courses keep their original duration and payment receipt; only new enrollments use this catalog.
 Object.assign(EDU,{doctorate:{name:'博士 / Doctorate',next:null,months:0,cost:0,mult:EDU.master.mult}});EDU_RANK.doctorate=5;EDU.bachelorDirect={...EDU.bachelor,name:'本科'};
 for(const [target,r]of Object.entries(E.routes))Object.assign(EDU[r.from],{next:target,months:r.months.slow,cost:r.cost});
 const node=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n;};
 function close(){overlay?.remove();overlay=null;document.body.classList.remove('education-open');}
 function available(){return Math.max(0,currentCareerTime().free-(typeof necessaryPetCareHours==='function'?necessaryPetCareHours():0));}
 function nextAvailable(){const t=currentCareerTime(),base=t.baseFree??100;const debts=Object.values(state.eventTimeLedger?.events||{}).filter(e=>e.month<=state.month).reduce((n,e)=>n+(e.remaining||0),0)+Object.values(state.housingTimeDebt?.entries||{}).reduce((n,e)=>n+(e.remaining||0),0);return Math.max(0,base-debts-(typeof necessaryPetCareHours==='function'?necessaryPetCareHours():0));}
 const lateTime=currentCareerTime;currentCareerTime=function(){const t=lateTime();if(!state)return t;const recovery=isRecoveryMonth(state),h=recovery?0:E.reserved(state);return {...t,free:recovery?0:Math.max(0,t.free-h),educationHours:h};};
 const legacy=openEducation;
 openEducation=function(){if(!state)return;if(isRecoveryMonth(state)||state.health<30)return openHealthTreatment();if(state.study&&!E.modern(state.study))return legacy();const g=(state.educationPlans?.graduates||[]).find(g=>!g.seen);if(window.RehabPages?.education(g))return;if(g)return show('graduation',g);return show(state.study?'progress':'enroll');};
 $('studyBtn').onclick=()=>openEducation();
 const {quote:tuitionFunding,loanMonths}=EmergencyPayment;
 const fundTuition=(payment,cost)=>EmergencyPayment.apply(payment,cost,'tuition');
 function tuitionRow(parent,label,value,cls=''){
  const item=node('div',null,'study-tuition-row '+cls);
  item.append(node('span',label),node('strong',money(value)));parent.append(item);
 }
 function fundingDetails(funding,title){
  const details=node('div',null,'study-tuition-funding');
  const cash=node('p',null,'study-tuition-cash');
  cash.append(node('span','当前现金 '+money(funding.cash)),node('span','每月基本开支 '+money(funding.basics)));
  details.append(cash);
  tuitionRow(details,'应急金可用',funding.available);
  tuitionRow(details,'本次使用应急金',funding.used);
  if(funding.principal){
   const terms=node('header',null,'study-tuition-caption');
   terms.append(node('h3',title),node('span',loanMonths+' 期 · 固定年利率 '+(funding.apr*100).toFixed(2)+'%'));
   details.append(terms);
   tuitionRow(details,'借款本金',funding.principal);
   tuitionRow(details,'利息',funding.interest);
   tuitionRow(details,'应还总额',funding.total,'study-tuition-total');
  }
  return details;
 }
 function show(mode,graduate,routeChoice){close();clearModals();window.RelationshipPages?.close();window.hideRoom?.();const owner=state,chosen=slot,month=state.month,st=state.study,id=st?.id,revision=st?.revision;let pace=st?.pending?.pace||st?.pace||'slow';
 const doctor=mode==='enroll'&&!st&&window.HospitalCareers?.roleFor(state.job)==='doctor';
 const target=doctor?null:mode==='graduation'?graduate.target:st?.route||st?.target||routeChoice||EDU[state.education]?.next,r=st&&!E.current(st)?E.legacyRoutes[target]:E.routes[target];
 const valid=()=>state===owner&&slot===chosen&&state.month===month&&overlay===section&&(!st? !state.study:state.study?.id===id&&state.study?.revision===revision);
 const section=node('section',null,'education-overlay');overlay=section;section.setAttribute('role','dialog');section.setAttribute('aria-modal','true');section.setAttribute('aria-label',({enroll:'学历学习',progress:'学习进度',pace:'更改学习安排',pause:'暂停学习',resume:'恢复学习',withdraw:'退出学习',refund:'撤销本月报名',graduation:'毕业完成'})[mode]);document.body.append(section);document.body.classList.add('education-open');
 if(doctor){
  section.classList.add('doctor-degree');
  const card=node('div',null,'doctor-degree-card'),art=node('img');
  const degree=node('h2',HospitalCareers.byId('doctor').degreeLabel);
  const message=node('p','你已达到游戏中的最高学历等级，无需继续升学。');
  const back=node('button','返回房屋','education-primary');
  back.type='button';
  back.onclick=()=>{if(valid())returnRoom();};
  section.onkeydown=e=>{
   if(e.key==='Tab'||e.key==='Escape')e.preventDefault();
   if(e.key==='Escape')back.click();
  };
  art.alt='';
  art.onload=()=>card.classList.add('ready');
  art.src='assets/career/hospital/doctor/degree.webp';
  card.append(art,degree,message,back);
  section.append(card);
  back.focus({preventScroll:true});
  return;
 }
 const paper=node('div',null,'education-paper'),scene=node('div',null,'education-scene'),img=node('img');
 const progress=mode==='progress',enrolling=mode==='enroll'&&!!r;
 const room=document.querySelector('#roomView .room-canvas>img')?.getAttribute('src');
 const teacherDegree=window.SchoolCareer?.role(state.job)&&['master','doctorate'].includes(target);
 const chef=CHEF_STAGES.some(stage=>stage.job===state.job);
 const chefProgress=progress&&chef;
 const doctorNotice='博士毕业次月起，每月工资 +$600';
 if(teacherDegree&&enrolling){
  section.classList.add('school-degree-enrollment');
  if(room)section.style.setProperty('--school-degree-room','url("'+room+'")');
 }
 if(teacherDegree&&(enrolling||progress))paper.classList.add('school-degree-reviewed');
 if(teacherDegree&&mode==='graduation')paper.classList.add('school-degree-certificate');
 const paintedRoute=['associate','bachelor','bachelorDirect'].includes(target);
 const emergencyEnrollment=enrolling&&['associate','bachelorDirect'].includes(target);
 const paintedEnrollment=paintedRoute&&enrolling&&available()>=E.hours('fast')&&(state.cash>=Math.round(r.cost*100/r.months.slow)/100||emergencyEnrollment&&tuitionFunding(r.cost/r.months.slow));
 const tuitionDue=progress&&E.current(st)?E.due(st):0;
 const funding=tuitionFunding(tuitionDue);
 const paintedArrangement=paintedRoute&&mode==='pace'&&E.current(st)&&nextAvailable()>=E.hours('fast');
 img.src=enrolling?'assets/education/enrollment-desk.webp':progress?'assets/education/progress-frame/scene.webp':'assets/education/'+assets[mode==='enroll'?(r?target:'progress'):mode]+'.webp';
 if(chefProgress)img.src='assets/education/progress-frame/chef-scene.webp';
 if(teacherDegree&&(enrolling||progress||mode==='graduation')){
  const artMode=enrolling?'enroll':progress?'progress':'certificate';
  img.src='assets/school-career/study-'+artMode+'-'+target+'.webp';
 }
 img.alt=enrolling?'书桌上的笔记本、课本、书包和台灯':chefProgress?'主厨在窗边书桌读书写字':progress?'手绘书桌学习场景':'学历学习手绘场景';
 scene.append(img);paper.append(scene);section.append(paper);
 const back=node('button',progress?'← 返回房屋':enrolling?'← 返回':'返回');back.type='button';
 back.setAttribute('aria-label',mode==='enroll'||progress||mode==='graduation'?'返回房屋':'返回学习进度');
 back.onclick=()=>{if(valid()){if(['enroll','progress','graduation'].includes(mode))returnRoom();else show('progress');}};
 if(enrolling){
  paper.classList.add('education-enrollment-paper');
  section.classList.add('education-enrollment-overlay');
  const heading=node('header',null,'education-enrollment-heading');
  const bar=node('div');
  bar.append(back,node('span',names[r.from]+' → '+r.name));
  heading.append(bar,node('h1',r.name));
  if(teacherDegree){scene.append(back);heading.classList.add('school-degree-heading-hidden');}
  paper.prepend(heading);
 }else if(progress){
  paper.classList.add('education-progress-paper','study-progress-redrawn');
  section.classList.add('study-progress-redrawn-overlay');
  const heading=node('header',null,'education-progress-heading');
  heading.append(node('h1','学习进度'),node('span','第 '+(Math.floor(month/12)+1)+' 年 · 第 '+(month%12+1)+' 月','study-progress-date'));
  if(teacherDegree){scene.append(back);heading.classList.add('school-degree-heading-hidden');}
  paper.prepend(heading);
 }else if(!teacherDegree||mode!=='graduation')scene.append(back);
 const content=node('div',null,'education-content');paper.append(content);const message=node('p',null,'education-message');message.setAttribute('role','status');
 function panel(){const p=node('div',null,'education-panel');content.append(p);return p;}
 function note(text,parent=content){parent.append(node('p',text,'education-notice'));}
 function button(label,fn,primary=false,disabled=false,parent=actions){const b=node('button',label,primary?'education-primary':'');b.type='button';b.disabled=disabled;b.onclick=()=>{if(!valid())return;b.disabled=true;const result=fn();if(result===false&&b.isConnected)b.disabled=false;};parent.append(b);return b;}
 function process(result,after){if(!result.ok){message.textContent=({time:'可安排的时间不足，请先调整其他安排。',funds:'现金不足，请先筹措学费。',stale:'学习计划已变化，请重新打开页面。',save:'未能保存，本次更改已全部撤回，请重试。'})[result.reason]||'本次未完成，请重试。';return false;}render();after();return true;}
 function options(resume=false){const cap=mode==='enroll'?available():nextAvailable(),group=node('div');group.setAttribute('role','radiogroup');group.setAttribute('aria-label','学习安排');content.append(group);const choices=[];
 for(const p of ['slow','fast']){
  const h=E.hours(p),months=st?E.projection(st,p):r.months[p],remaining=Math.max(0,cap-h);
  const title=p==='slow'?'轻松进修':'加快进修',b=node('button',null,'education-option');
  b.type='button';b.setAttribute('role','radio');b.setAttribute('aria-checked',String(pace===p));b.setAttribute('aria-label',title);
  if(enrolling){
   b.append(node('strong',title));
   const facts=node('span',null,'education-enrollment-facts');
   for(const [label,value] of [['每月学习',h+' 小时'],['预计学制',months+' 个月'],['每月余下时间',remaining+' 小时']]){
    const row=node('span');row.append(node('span',label),node('b',value));facts.append(row);
   }
   b.append(facts);
  }else b.append(node('strong',title+(st?.pace===p?' · 当前安排':'')),node('span','每月学习 '+h+' 小时'),node('span',(paintedArrangement?'下月预计余下 ':'下月预计剩余可安排时间 ')+remaining+' 小时'),node('span',(resume?'恢复后预计还需 ':st?'预计还需 ':'预计学制 ')+months+' 个月'));
  b.disabled=cap<h;if(b.disabled)b.append(node('span','时间不足，需保留必要宠物照护时间'));
  b.onclick=()=>{if(!valid())return;pace=p;for(const q of choices)q.b.setAttribute('aria-checked',String(q.p===pace));updateSubmit();};
  choices.push({p,b});group.append(b);
 }
 return ()=>cap<E.hours(pace);}
 let updateSubmit=()=>{},blocked=()=>false;
 const course=panel();
 if(progress){
  course.classList.add('study-progress-course');
  course.append(node('div',null,'study-course-status'));
 }
 if(!enrolling)course.append(node('h2',mode==='graduation'?'已获得'+names[target]+'学历':r?names[target]:'当前学历：'+(names[state.education]||EDU[state.education]?.name)));
 if(enrolling){
  course.classList.add('education-enrollment-fees');
  const total=node('div',null,'education-enrollment-total'),fees=node('div',null,'education-enrollment-breakdown');
  total.append(node('h2','课程总费用'),node('strong',money(r.cost)));
  fees.append(node('span','学费 '+money(r.tuition)),node('span','书籍费 '+money(r.books)));
  if(teacherDegree){
   const degree=node('div',null,'school-degree-enrollment-title');
   degree.append(node('h2',names[target]),node('span',names[r.from]+' → '+r.name));
   course.append(degree);
  }
  course.append(total,fees);
  if(target==='associate')content.append(node('p','毕业后可申请副学士岗位，或继续读本科。','education-enrollment-note'));
  content.append(node('h3','选择学习安排'));blocked=options();
 }
 else if(mode==='graduation'&&teacherDegree){
  paper.prepend(node('h1',names[target]+'毕业证书','school-certificate-title'));
  note('本次学习计划已完成。',course);
  if(target==='doctorate')note(doctorNotice,course);
 }else if(mode==='graduation'){const p=node('progress',null,'education-progress');p.max=1;p.value=1;course.append(p);note('本次学习计划已完成。',course);}
 else if(st){const p=node('progress',null,'education-progress');p.max=st.requiredUnits;p.value=st.completedUnits;course.append(node('span',st.paused?'学习已暂停':st.pace==='fast'?'加快进修':'轻松进修','education-badge'),node('div','课程完成 '+Math.min(100,Math.floor(st.completedUnits/st.requiredUnits*100))+'%','education-progress-count'),p);note('已学习 '+st.elapsedMonths+' 个月 · '+(st.paused?'进度保留': '预计还需 '+E.projection(st,st.pace)+' 个月'),course);
 if(progress){
  course.firstElementChild.append(course.querySelector('h2'),course.querySelector('.education-badge'));
  const count=course.querySelector('.education-progress-count');
  const percent=Math.min(100,Math.floor(st.completedUnits/st.requiredUnits*100));
  count.replaceChildren(node('span','课程完成'),node('strong',percent+'%'));
 }
 if(st.pending)note('已安排：下月'+(st.pending.paused?'暂停学习':st.paused?'恢复学习':st.pending.pace==='fast'?'改为加快进修':'改为轻松进修')+'。',course);
 if(mode==='progress'){const times=panel();times.classList.add('education-study-times');times.append(node('h3','本月学习安排'));for(const [label,value]of [['学习预留',isRecoveryMonth(state)?0:E.reserved(state)],['剩余自由时间',currentCareerTime().free]]){const row=node('div',null,'education-row');row.append(node('span',label),node('strong',value+' 小时'));times.append(row);}const tuition=panel();tuition.classList.add('education-study-tuition');
 if(E.current(st)){
  const caption=node('header',null,'study-tuition-caption');
  caption.append(node('h3','学费'),node('span','含书籍费 '+money(st.receipt.books)));
  tuition.append(caption);
  tuitionRow(tuition,'课程总费用',st.receipt.tuition);
  tuitionRow(tuition,'已缴',st.paidCents/100);
  tuitionRow(tuition,'剩余',E.balance(st));
  tuitionRow(tuition,'本期应缴',tuitionDue,'study-tuition-highlight');
  if(funding)tuition.append(fundingDetails(funding,'本期借款明细'));
 }else note('原课程学杂费 '+money(st.receipt.tuition)+' · 已支付，按原合同继续',tuition);
 }
 else if(mode==='pace'||mode==='resume'){content.append(node('h3',mode==='resume'?'选择恢复后的安排':'选择下月的安排'));blocked=options(mode==='resume');}
 else if(mode==='refund'){content.append(node('p','本次可退回 '+money(st.receipt.tuition),'education-price'));}}
 content.append(message);const actions=node('div',null,'education-actions');content.append(actions);
 function returnRoom(){close();openRoom();}
 if(mode==='enroll'&&r){
  const leadership=target==='master'&&window.SchoolCareer?.role(state.job);
  if(leadership)course.append(node('p','专业方向：教育领导'));
  if(teacherDegree){
   if(target==='doctorate')note(doctorNotice,course);
  }
  const first=()=>Math.round(r.cost*100/r.months[pace])/100;
  const quote=()=>emergencyEnrollment?tuitionFunding(first()):null;
  let enrollmentFunding=null;
  const fundingPanel=node('div',null,'education-enrollment-funding');
  const submit=button('确认报名',()=>{
   if(JSON.stringify(enrollmentFunding)!==JSON.stringify(quote())){updateSubmit();return false;}
   return process(E.enroll(state,target,pace,{
    available:available(),recovery:isRecoveryMonth(state),save,
    ...(enrollmentFunding?{fund:cost=>fundTuition(enrollmentFunding,cost)}:{}),
    enroll:(s,study)=>{RelationshipLifeCards.enroll(s,study);TeacherRelationships.enroll(s,study);if(leadership)study.field='educationLeadership';}
   }),()=>show('progress'));
  },true);
  const shortfall=node('p','现金不足，请先筹措首期学费。','education-notice');
  const studentLoan=button('申请学生贷款',()=>{close();openBankLoan(first(),{type:'学生贷款',educationTarget:target,after:()=>openEducation()});});
  actions.insertBefore(shortfall,studentLoan);
  const foot=node('div',null,'education-enrollment-footer');
  actions.append(foot);
  button('返回，不报名',returnRoom,false,false,foot);
  if(state.education==='highschool'){
   const other=target==='associate'?'bachelorDirect':'associate';
   button(other==='associate'?'副学士 AA（就业型或转学型）':'直接读本科',()=>show('enroll',null,other),false,false,foot);
  }
  updateSubmit=()=>{
   enrollmentFunding=quote();
   const firstLabel='首期 '+money(first());
   const label=enrollmentFunding?.principal?'借款报名':enrollmentFunding?'使用应急金报名':paintedEnrollment?'确认':'确认报名';
   const total='总费用 '+money(r.cost).replace(/\.00$/,'');
   const labels=paintedEnrollment||teacherDegree?[node('span',label),node('span',total,'aa-confirm-total'),node('strong',firstLabel)]:[node('span',label),node('strong',firstLabel)];
   submit.replaceChildren(...labels);
   submit.setAttribute('aria-label',labels.map(n=>n.textContent).join(' · '));
   submit.disabled=blocked()||!enrollmentFunding&&state.cash<first();
   studentLoan.hidden=shortfall.hidden=!!enrollmentFunding||state.cash>=first();
   paper.classList.toggle('education-enrollment-funded',!!enrollmentFunding);
   if(enrollmentFunding){
    fundingPanel.replaceChildren(fundingDetails(enrollmentFunding,'首期借款明细'),message,submit);
    if(paintedEnrollment)paper.insertBefore(fundingPanel,foot);
    else actions.insertBefore(fundingPanel,shortfall);
   }else{
    actions.insertBefore(submit,shortfall);
    if(actions.parentNode===content)content.insertBefore(message,actions);
    fundingPanel.remove();
   }
  };
  if(paintedEnrollment)EducationPainted.enrollment(paper,room,target!=='associate',chef);
  updateSubmit();
 }
 else if(mode==='enroll'){note('当前没有更高学历课程，可以继续职业技能学习。');button('返回房屋',returnRoom,true);}
 else if(mode==='progress'){
  if(E.current(st)){
   const label=tuitionDue===0?'本月学费已缴清':funding?.principal?'借款缴清本期学费':funding?'使用应急金缴清本期学费':'缴清本期学费 · '+money(tuitionDue);
   const payment=button(label,()=>{
    if(JSON.stringify(funding)!==JSON.stringify(tuitionFunding(E.due(state.study))))return show('progress');
    const opts=funding?{save,fund:cost=>fundTuition(funding,cost)}:{save};
    return process(E.pay(state,id,revision,false,opts),()=>show('progress'));
   },true,tuitionDue===0);
   payment.classList.add('study-tuition-pay');
   if(teacherDegree&&tuitionDue>0){
    payment.classList.add('school-tuition-pay-row');
    const caption=funding?label:'缴清本期学费';
    payment.replaceChildren(node('span',caption),node('strong',money(tuitionDue)));
    payment.setAttribute('aria-label',caption+' · '+money(tuitionDue));
   }
   if(!funding&&tuitionDue>state.cash)button('筹措学费',()=>{close();showFundingOptions(tuitionDue,()=>openEducation());});
  }
  const manage=node('div',null,'education-management');actions.append(manage);
  if(st.paused)button('恢复学习',()=>show('resume'),false,false,manage).classList.add('study-manage-button');
  else{
   button('更改学习安排',()=>show('pace'),false,false,manage).classList.add('study-manage-button');
   if(!E.current(st))button('暂停学习',()=>show('pause'),false,false,manage);
  }
  button('返回房屋',returnRoom,false,false,manage).classList.add('study-return-room');
  if(!E.current(st))button(E.cancelQuote(state)?'撤销本月报名':'退出学习',()=>show(E.cancelQuote(state)?'refund':'withdraw'));
 }
 else if(['pace','pause','resume'].includes(mode)){const submit=button(({pace:'确认更改，下月生效',pause:'确认暂停，下月生效',resume:'确认恢复，下月生效'})[mode],()=>process(E.schedule(state,id,revision,mode,pace,{available:nextAvailable(),save}),()=>show('progress')),true);updateSubmit=()=>submit.disabled=mode!=='pause'&&blocked();updateSubmit();button('返回，保留原安排',()=>show('progress'));}
 else if(mode==='withdraw'||mode==='refund'){button('返回，保留学习计划',()=>show('progress'),true);button(mode==='refund'?'确认撤销，退回 '+money(st.receipt.tuition):'确认退出，不退学费',()=>process(E.withdraw(state,id,revision,mode==='refund',{save}),()=>show('enroll')));}
 else if(mode==='graduation'){const acknowledge=next=>{const snapshot=JSON.parse(JSON.stringify(state)),actual=state.educationPlans.graduates.find(g=>g.id===graduate.id);if(!actual||actual.seen)return false;actual.seen=true;try{if(save()===false)throw Error('save');}catch(e){for(const k of Object.keys(state))delete state[k];Object.assign(state,snapshot);message.textContent='未能保存，请重试。';return false;}next();};button('返回房屋',()=>acknowledge(returnRoom),true);if(EDU[target]?.next)button('查看'+names[EDU[target].next]+'课程',()=>acknowledge(()=>show('enroll')));}
 if(teacherDegree&&st&&['pace','pause','resume'].includes(mode)){
  const frame=node('div',null,'school-study-notebook'),art=node('img');
  const group=content.querySelector('[role="radiogroup"]');
  frame.dataset.mode=mode;
  art.alt=section.getAttribute('aria-label');
  art.onload=()=>{
   if(!paper.isConnected)return;
   const progressLabel=course.querySelector('.education-progress-count').textContent;
   const detail=course.querySelector('.education-notice').textContent;
   const summary=node('div',null,'school-study-summary');
   summary.append(node('strong',names[target]+' · '+(st.paused?'学习已暂停':progressLabel)),node('span',detail));
   const pending=st.pending&&course.querySelector('.education-notice:last-child');
   frame.append(art,summary);
   if(group){
    group.classList.add('school-study-choices');
    for(const choice of group.children){
     for(const line of choice.querySelectorAll('span')){
      line.textContent=line.textContent.replace('下月预计剩余可安排时间','下月剩余')
       .replace('恢复后预计还需','预计还需').replace('时间不足，需保留必要宠物照护时间','时间不足');
     }
    }
    frame.append(group);
   }
   frame.append(actions);
   paper.classList.add('school-study-notebook-paper');
   scene.hidden=true;
   content.hidden=true;
   paper.append(frame);
   if(pending)paper.append(pending);
   paper.append(message);
   if(section.contains(document.activeElement)||document.activeElement===document.body)
    (group?.querySelector('[aria-checked="true"]:not(:disabled)')||actions.querySelector('button:not(:disabled)'))?.focus({preventScroll:true});
  };
  const artwork=mode==='pace'&&target==='doctorate'?'pace-doctorate':mode;
  art.src='assets/school-career/study-notebook-'+artwork+'.webp';
 }
 if(mode==='graduation'&&window.SchoolCareer?.role(state.job)&&['associate','master','doctorate'].includes(target)){
  const frame=node('div',null,'school-graduation-art'),art=node('img');
  const [roomButton,courseButton]=actions.querySelectorAll('button');
  art.alt='毕业啦！已获得'+names[target]+'学历。本次学习计划已完成。'+(target==='doctorate'?doctorNotice:'');
  art.onload=()=>{
   if(!paper.isConnected)return;
   frame.dataset.degree=target;
   const topButton=node('button','返回房屋','school-graduation-top');
   topButton.type='button';
   topButton.onclick=()=>roomButton.click();
   roomButton.classList.add('school-graduation-room');
   if(courseButton)courseButton.classList.add('school-graduation-next');
   frame.append(art,topButton,roomButton);
   if(courseButton)frame.append(courseButton);
   paper.classList.add('school-graduation-reviewed');
   scene.hidden=true;
   content.hidden=true;
   paper.append(frame,message);
   if(section.contains(document.activeElement)||document.activeElement===document.body)roomButton.focus({preventScroll:true});
  };
  art.src='assets/school-career/graduation-'+target+'-reviewed.webp';
 }
 if(window.HospitalCareers?.roleFor(state.job)==='nurse'&&window.NurseUI)
  NurseUI.education({section,paper,mode,target,st,actions,message,back,E,funding,money});
 if(paintedArrangement)EducationPainted.arrangement(paper,room,!!st.pending);
 if(chef&&enrolling){
  const amount=CHEF_EDUCATION_ALLOWANCES[r.target||target];
  if(amount){
   const allowance=node('p','税前学历津贴 '+money(amount).replace(/\.00$/,'')+'／月。毕业次月起，担任厨师或以上岗位的在岗月份随工资发放。若仍是备料厨工，从晋升生效且在岗的月份开始领。','education-notice chef-enrollment-allowance');
   if(paintedEnrollment)paper.insertBefore(allowance,paper.querySelector('.education-enrollment-footer'));
   else content.insertBefore(allowance,actions);
  }
 }
 if(chef&&mode==='graduation'){
  const amount=CHEF_EDUCATION_ALLOWANCES[target];
  if(amount){
   const firstMonth=graduate.chefAllowanceStartMonth;
   const pending=state.pendingJobChange;
   const promotionMonth=pending?.from===state.job&&pending.offer?.chefPromotion?pending.effectiveMonth:null;
   const eligibleMonth=firstMonth==null?null:Math.max(firstMonth,promotionMonth??firstMonth);
   const start=chefPayrollStage(state)>=1||promotionMonth?
    (eligibleMonth==null?'毕业次月起':'从第 '+(eligibleMonth+1)+' 月起')+'，在岗月份随工资发放。':
    (firstMonth==null?'毕业次月起具备学历资格。':'最早从第 '+(firstMonth+1)+' 月起发放。')+
     '你目前是备料厨工，须等晋升为厨师生效且在岗后才开始领。';
   note('税前学历津贴 '+money(amount).replace(/\.00$/,'')+'／月。'+start,course);
  }
 }
 if(chef&&progress)EducationPainted.chefAllowance(paper);
 const focusableButtons=()=>[...section.querySelectorAll('button:not(:disabled)')].filter(button=>button.getClientRects().length);
 section.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();back.click();}if(e.key==='Tab'){const bs=focusableButtons(),first=bs[0],last=bs.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}}};(back.getClientRects().length?back:focusableButtons()[0])?.focus({preventScroll:true});
 }
 const beforeSave=save;save=function(){if(!state)return beforeSave();try{const raw=localStorage.getItem(key(slot)),backup=key(slot)+'_before_education_20261113';if(raw&&localStorage.getItem(backup)===null)localStorage.setItem(backup,raw);return beforeSave();}catch(e){return false;}};
 const beforeClear=clearModals;clearModals=function(){close();return beforeClear.apply(this,arguments);};
 const beforeShow=showEvent;showEvent=function(){close();return beforeShow.apply(this,arguments);};
 const beforeRoom=openRoom;openRoom=function(){close();return beforeRoom.apply(this,arguments);};
 const beforeHome=home;home=function(){close();return beforeHome.apply(this,arguments);};
 const beforeRender=render;render=function(){const result=beforeRender();
 if(['doctor','rehab-therapist'].includes(window.HospitalCareers?.roleFor(state?.job))||state?.study?.field==='mha')$('studyBtn').disabled=false;
 if(E.modern(state?.study)){$('studyInfo').textContent=names[state.study.target]+' · '+(state.study.paused?'已暂停':'预计还需 '+E.projection(state.study,state.study.pace)+' 个月');$('studyBtn').textContent='查看学习进度';}return result;};
 window.EducationPages={open:()=>openEducation(),route:target=>show('enroll',null,target),close};
})();
