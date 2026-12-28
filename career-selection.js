// Separate the approved character selection from the detailed career preview.
(function(){
 const el=id=>document.getElementById(id);
 const approvedDetails=window.coffeeStartMarkup;
 window.coffeeSelectionMarkup=function(){return '<section id="careerSelection" aria-label="选择职业"><header><p class="career-brand">财富人生 · WEALTH LIFE</p><h2>选择你的人生起点</h2><p>从一份工作，开启自己的故事</p></header><div class="career-character"><button type="button" data-career-selection="prev" aria-label="上一个职业">‹</button><img src="assets/career/barista-character-20261101.webp" width="1254" height="1254" alt="咖啡师小人物：丸子头、绿色围裙，双手捧着一杯拿铁"><button type="button" data-career-selection="next" aria-label="下一个职业">›</button></div><h3>咖啡师 <small>Barista</small></h3><p class="career-start-data">20岁 · 高中学历<br>初始现金 $10,000.00 · 债务 $0.00</p><p class="career-income">基础年薪 $32,000.00 ＋ 浮动小费</p><div class="career-selection-actions"><button type="button" data-career-selection="browse">浏览该职业 →</button><button type="button" data-career-selection="choose">选择该职业，进入游戏 →</button></div><button type="button" class="career-selection-back" data-career-selection="home">← 返回首页</button></section>';};
 window.coffeeStartMarkup=()=>window.coffeeSelectionMarkup();
 const teacherPortrait='assets/school-career/teacher-portrait.webp';
 const teacherPay=()=>money(JOBS.teacher[1]);
 window.teacherSelectionMarkup=()=>window.coffeeSelectionMarkup()
  .replace('assets/career/barista-character-20261101.webp',teacherPortrait)
  .replace('width="1254" height="1254"','width="627" height="627"')
  .replace('咖啡师小人物：丸子头、绿色围裙，双手捧着一杯拿铁','穿绿背心、抱着教案本的青年男教师')
  .replace('咖啡师 <small>Barista</small>','小学教师 <small>Elementary Teacher</small>')
  .replace('20岁 · 高中学历','22岁 · 本科学历')
  .replace('基础年薪 $32,000.00 ＋ 浮动小费','基础年薪 '+teacherPay());
 window.hospitalSelectionMarkup=function(id){
  const role=window.HospitalCareers.byId(id),job=JOBS[id];
  const degree=role.age+'岁 · '+(role.degreeLabel??EDU[job[5]].name);
  return window.coffeeSelectionMarkup()
   .replace('assets/career/barista-character-20261101.webp',window.HospitalCareers.path(id,'portrait'))
   .replace('width="1254" height="1254"','width="640" height="640"')
   .replace('咖啡师小人物：丸子头、绿色围裙，双手捧着一杯拿铁',role.label+'职业小像')
   .replace('咖啡师 <small>Barista</small>',role.label+' <small>'+role.english+'</small>')
   .replace('20岁 · 高中学历',id==='doctor'?degree+'<br>开局岗位 '+job[0]:degree)
   .replace('基础年薪 $32,000.00 ＋ 浮动小费','基础年薪 '+money(job[1]));
 };
 window.restaurantSelectionMarkup=function(id){
  const role=STARTER_ROLES[id];
  return window.coffeeSelectionMarkup()
   .replace('assets/career/barista-character-20261101.webp',role.portrait||'assets/career/restaurant/'+role.art+'-portrait.webp')
   .replace('width="1254" height="1254"','width="640" height="640"')
   .replace('咖啡师小人物：丸子头、绿色围裙，双手捧着一杯拿铁',role.job+'职业小像')
   .replace('咖啡师 <small>Barista</small>',role.label+' <small>'+role.english+'</small>')
   .replace('20岁 · 高中学历','20岁 · 高中学历<br>开局岗位 '+role.job)
   .replace('基础年薪 $32,000.00 ＋ 浮动小费',id==='restaurant-server'?'基础时薪 '+money(SERVER_STAGES[0].rate)+' ＋ 浮动小费':'基础年薪 '+money(role.salary));
 };
 function serverOverview(){
  const role=STARTER_ROLES['restaurant-server'],stage=SERVER_STAGES[0];
  const time=careerTimeBudget(stage.weeklyHours),base=role.salary/12;
  const dollars=v=>money(v).replace(/\.00$/,'');
  const range=offset=>stage.extra.map(v=>dollars(offset+v)).join('–');
  const rows=[
   ['开局岗位',stage.job,355],
   ['基础时薪',dollars(stage.rate),401],
   ['基础月薪',dollars(base),444],
   ['正常月小费',range(0),486],
   ['预计税前月收入',range(base),401],
   ['默认工时',stage.weeklyHours+' 小时/周',529],
   ['每月工时',time.monthlyWork+' 小时/月',571],
   ['自由时间',time.free+' 小时/月',612]
  ];
  return `<section id="careerSelection" class="teacher-overview hospital-overview server-overview" aria-label="服务员路线职业总览">
   <img src="assets/career/restaurant/server-overview.webp" width="1220" height="1289" alt="服务员路线，20 岁，高中学历，已入职。初始现金 $10,000，无债务。能量 79，压力 28，幸福度 68。前厅服务、浮动小费、灵活排班。职业发展：${role.steps}。">
   <dl class="server-start-data" aria-label="正常排班与正常客流下的职业数据">
    ${rows.map(([label,value,y])=>`<div><dt><i aria-hidden="true" style="background-position-y:${(y-24)/1241*100}%"></i>${label}</dt><dd>${value}</dd></div>`).join('')}
   </dl>
   <button type="button" class="teacher-overview-back" data-career-selection="back" aria-label="返回职业选择"></button>
   <button type="button" class="teacher-overview-choose" data-career-selection="choose" aria-label="选择这个人生：服务员路线"></button>
   <button type="button" class="teacher-overview-other" data-career-selection="next" aria-label="看看其他职业"></button>
  </section>`;
 }
 function restaurantOverview(id){
  const role=STARTER_ROLES[id];
  if(id==='real-estate')return `<section id="careerSelection" class="teacher-overview hospital-overview" aria-label="房产经纪人职业总览">
   <img src="assets/career/real-estate/overview.webp" width="1220" height="1289" alt="房产经纪人，20 岁，高中学历，开局任房产经纪人助理。税前年薪 $36,000，月薪 $3,000，每周工作 40 小时，月自由时间 100 小时。初始现金 $10,000，无债务。">
   <button type="button" class="teacher-overview-back" data-career-selection="back" aria-label="返回职业选择"></button>
   <button type="button" class="teacher-overview-choose" data-career-selection="choose" aria-label="选择这个人生：房产经纪人"></button>
   <button type="button" class="teacher-overview-other" data-career-selection="next" aria-label="看看其他职业"></button>
  </section>`;
  if(id==='restaurant-server')return serverOverview();
  if(id==='restaurant-chef')return `<section id="careerSelection" class="teacher-overview hospital-overview" aria-label="主厨路线职业总览">
   <img src="assets/career/restaurant/chef-overview-79.webp" width="1220" height="1289" alt="主厨路线。20 岁，高中学历，开局任备料厨工。税前年薪 $32,000，税前月薪 $2,666.67，每周工作 40 小时，每月工作 160 小时，自由时间 100 小时。初始现金 $10,000，无债务。开局能量 79，压力 28，幸福度 68。晋升路线：备料厨工、厨师、副主厨、主厨。">
   <button type="button" class="teacher-overview-back" data-career-selection="back" aria-label="返回职业选择"></button>
   <button type="button" class="teacher-overview-choose" data-career-selection="choose" aria-label="选择这个人生：主厨路线"></button>
   <button type="button" class="teacher-overview-other" data-career-selection="next" aria-label="看看其他职业"></button>
  </section>`;
  return `<section id="careerSelection" aria-label="${role.label}职业总览">
   <header><h2>${role.label}</h2></header>
   <div class="career-character"><img src="assets/career/restaurant/${role.art}-portrait.webp" width="640" height="640" alt="${role.job}职业小像"></div>
   <h3>开局岗位 · ${role.job}</h3>
   <p class="career-start-data">${role.steps}</p>
   <div class="career-selection-actions"><button type="button" data-career-selection="choose">选择该职业，进入游戏 →</button></div>
   <button type="button" class="career-selection-back" data-career-selection="back">← 返回职业选择</button>
  </section>`;
 }
 const overviewDescriptions={
  doctor:'医生，26 岁，医学专业博士，开局任住院医师。税前年薪 65,000 美元，月薪约 5,417 美元。每周 48 小时，每月自由时间 68 小时。住院培训 3 个游戏年。能量 72，压力 40，幸福度 68。职业路线从住院医师到独立执业医生（医院聘用的主治医师），再到资深医生。资深医生可继续临床工作，或自愿竞聘科室负责人。',
  nurse:'护士，22 岁，护理学本科，持 RN 执照入职。税前年薪 68,000 美元，月薪约 5,667 美元。每周 36 小时，3 班，每班 12 小时，每月自由时间 116 小时。能量 74，压力 36，幸福度 68。路线为注册护士、资深护士、当班组长、竞聘护士长。',
  'rehab-therapist':'康复治疗师，24 岁，物理治疗博士，持 PT 执照入职。税前年薪 78,000 美元，月薪 6,500 美元。每周 40 小时，5 天，每天 8 小时，每月自由时间 100 小时。能量 76，压力 32，幸福度 68。路线为康复治疗师、资深康复治疗师、康复组长、竞聘康复科负责人。'
 };
 function hospitalOverview(id){
  const hospital=window.HospitalCareers,role=hospital.byId(id);
  return `<section id="careerSelection" class="teacher-overview hospital-overview" aria-label="${role.label}职业总览">
   <img src="${hospital.path(id,'overview')}${id==='doctor'?'?v=20261211-doctor-overview1':''}" width="1220" height="1289" alt="${overviewDescriptions[id]} 初始现金 10,000 美元，无债务。">
   <button type="button" class="teacher-overview-back" data-career-selection="back" aria-label="返回职业选择"></button>
   <button type="button" class="teacher-overview-choose" data-career-selection="choose" aria-label="选择这个人生：${role.label}"></button>
   <button type="button" class="teacher-overview-other" data-career-selection="next" aria-label="看看其他职业"></button>
  </section>`;
 }
 function teacherOverview(){
  return `<section id="careerSelection" class="teacher-overview" aria-label="小学教师职业总览">
   <img src="assets/school-career/teacher-overview.webp" width="1221" height="1289" alt="小学教师。22 岁，本科学历，开局已入职，初始现金 10,000 美元，无债务。税前年薪 50,400 美元，每月 4,200 美元，寒暑假照常发薪。正常教学月上班 160 小时，自由时间 100 小时。12 月寒假上班 96 小时，自由时间 164 小时。6、7 月暑假不上班，自由时间 260 小时。压力中等，收入稳定性高。职业技能为教学设计、沟通协调、学校管理。晋升路线为小学教师、资深小学教师、年级组长、副校长、校长。">
   <button type="button" class="teacher-overview-back" data-career-selection="back" aria-label="返回职业选择"></button>
   <button type="button" class="teacher-overview-choose" data-career-selection="choose" aria-label="选择这个人生：小学教师"></button>
   <button type="button" class="teacher-overview-other" data-career-selection="next" aria-label="看看其他职业"></button>
  </section>`;
 }
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-career-selection]');
  if(!b||b.disabled||el('home').classList.contains('hidden')||el('newGame').classList.contains('hidden'))return;
  switch(b.dataset.careerSelection){
   case 'browse':{
    const id=el('job').value;
    if(STARTER_ROLES[id]){
     el('wlJob').innerHTML=restaurantOverview(id);
     el('careerSelection').scrollIntoView({block:'start'});
     el('wlJob').querySelector('button').focus({preventScroll:true});
     break;
    }
    if(window.HospitalCareers.byId(id)||id==='teacher'){
     el('wlJob').innerHTML=id==='teacher'?teacherOverview():hospitalOverview(id);
     if(id!=='teacher')el('careerSelection').scrollIntoView({block:'start'});
     el('wlJob').querySelector('button').focus({preventScroll:true});
     break;
    }el('wlJob').innerHTML=approvedDetails().replace('data-coffee-intro="back"','data-career-selection="back"').replace('data-coffee-intro="choose"','data-career-selection="choose"').replace('← 返回存档','← 返回职业选择');break;
   }
   case 'choose':window.DreamOpening.choose();break;
   case 'back':el('job').dispatchEvent(new Event('change',{bubbles:true}));el('wlJob').querySelector('[data-career-selection=browse]')?.focus();break;
   case 'home':el('cancel').click();break;
   case 'prev':case 'next':{
    const s=el('job'),d=b.dataset.careerSelection==='next'?1:-1;
    s.selectedIndex=(s.selectedIndex+d+s.options.length)%s.options.length;
    s.dispatchEvent(new Event('change',{bubbles:true}));break;
   }
  }
 });
 el('job').dispatchEvent(new Event('change',{bubbles:true}));
})();
