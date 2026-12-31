function careerLeaveNotice(parent,regularPay=state.salary){
 if(!state.job||state.retired||state.unemployedMonths||!isMonthOnLeave(state))return;
 const note=document.createElement('section');
 note.className='month-off-note';
 const title=document.createElement('strong'),body=document.createElement('div'),detail=document.createElement('small');
 title.textContent='整月请假中';
 body.textContent='本月工资 '+money(calcMetrics().grossSalary)+' · 工作 '+currentCareerTime().monthlyWork+' 小时';
 detail.textContent='岗位月薪 '+money(regularPay)+' · 原定工时 '+scheduledCareerWeeklyHours(state)+' 小时/周';
 note.append(title,body,detail);parent.prepend(note);
}
// Approved illustration headers + actual DOM/data. No preview values are used as player state.
(function(){'use strict';const R=CareerLearningRules,H=HobbyLearning;let active=null;
 const node=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n;};
 const date=m=>'第'+(Math.floor(m/12)+1)+'年 · '+(m%12+1)+'月';
 function close(){active?._careerCleanup?.();active?.remove();active=null;document.body.classList.remove('career-pages-open');}
 const priorClear=clearModals;clearModals=function(){close();return priorClear.apply(this,arguments);};
 const priorHome=home;home=function(){close();return priorHome.apply(this,arguments);};
 function panel(title,art,back,month=state.month,keepRoom=false){close();clearModals();window.HobbyPages?.close();window.EducationPages?.close();window.RelationshipPages?.close();window.PetPages?.close();if(!keepRoom)window.hideRoom?.();
  const owner=state,chosen=slot,cycle=state.month,section=node('section',null,'career-overlay');active=section;section.setAttribute('role','dialog');section.setAttribute('aria-modal','true');section.setAttribute('aria-label',title);document.body.append(section);document.body.classList.add('career-pages-open');
  const valid=()=>state===owner&&slot===chosen&&state.month===cycle&&active===section&&section.isConnected;
  const paper=node('div',null,'career-paper'),scene=node('div',null,'career-scene'),img=node('img');scene.dataset.art=art;img.src=art==='server-profile'?'assets/career/restaurant/server-hall.webp':'assets/career-learning-20261115/'+art+'.webp';if(art==='management'||art==='customer-service')img.src='assets/practice-crayon/'+art+'.webp';if(art==='career'){section.classList.add('career-cafe-home');img.src='assets/career-crayon/cafe.webp';}if(art==='chef-profile')img.src='assets/career/restaurant/'+RESTAURANT_CAREERS['restaurant-chef'].art+'-portrait.webp';if(art==='school'){section.classList.add('career-school');img.src='assets/school-career/classroom.webp';}img.alt='';scene.append(img);paper.append(scene);section.append(paper);
  const content=node('div',null,'career-content'),header=node('header');paper.append(content);const returnButton=node('button','← 返回');returnButton.type='button';returnButton.onclick=()=>{if(valid())back();};header.append(returnButton,node('span',date(month)));content.append(header,node('h1',title));
  const message=node('p','','career-message');message.setAttribute('role','status');
  function button(label,fn,{primary=false,disabled=false,parent=content}={}){const b=node('button',label,primary?'career-primary':'');b.type='button';b.disabled=disabled;b.onclick=()=>{if(valid())fn(b);};parent.append(b);return b;}
  function box(title){const e=node('section',null,'career-panel');if(title)e.append(node('h2',title));content.append(e);return e;}
  function row(parent,label,value,met){const e=node('div',null,'career-row'+(met?' career-met':''));e.append(node('span',(met?'✓ ':'')+label),node('span',value));parent.append(e);return e;}
  function choice(parent,title,subtitle,artwork,fn){const b=button('',fn,{parent});b.className='career-choice';const thumb=node('div',null,'career-thumb'),im=node('img');im.src=artwork;im.alt='';if(artwork.endsWith('-tile.webp'))thumb.classList.add('career-learning-tile');thumb.append(im);const text=node('span');text.append(node('strong',title),node('small',subtitle));b.append(thumb,text);return b;}
  section.onkeydown=e=>{if(e.key==='Escape'&&valid()){e.preventDefault();back();}if(e.key==='Tab'){const bs=[...section.querySelectorAll('button:not(:disabled),[tabindex="0"]')].filter(b=>b.getClientRects().length),first=bs[0],last=bs.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}}};returnButton.focus({preventScroll:true});return {content,valid,button,box,row,choice,message,section};
 }
 function compactCareer(p,promotionCard=false){
  const incomeCard=p.section.classList.contains('career-income-fixed');
  p.section.classList.add('career-fixed');if(promotionCard)p.section.classList.add('career-promotion-fixed');const paper=p.section.querySelector('.career-paper'),heading=node('div',null,'career-fixed-heading'),header=p.content.querySelector('header'),title=p.content.querySelector('h1'),viewport=node('div',null,'career-scroll-viewport'),scroll=node('div',null,'career-fixed-scroll'),body=node('div',null,'career-scroll-body');
  header.insertBefore(title,header.lastChild);heading.append(header);paper.prepend(heading);for(const child of [...p.content.children])body.append(child);scroll.append(body);scroll.id=incomeCard?'career-income-scroll':promotionCard?'career-promotion-scroll':'career-home-scroll';scroll.tabIndex=0;scroll.setAttribute('aria-label',incomeCard?'本月职业收入，可上下滑动':promotionCard?'晋升条件与待遇，可上下滑动':'职业信息，可上下滑动');viewport.append(scroll);p.content.replaceChildren(viewport);
  const sections=[...body.querySelectorAll(':scope > .career-panel')],icons=promotionCard?['management','coffee']:['coffee','management','clock'];sections.forEach((section,i)=>{if(p.section.classList.contains('career-school'))return;const h=section.querySelector('h2'),icon=node('span',null,'career-heading-icon');icon.innerHTML=coffeeIcon(icons[i]);h.prepend(icon);});
  const rail=node('div',null,'career-scroll-rail'),thumb=node('div',null,'career-scroll-thumb');thumb.tabIndex=0;thumb.setAttribute('role','scrollbar');thumb.setAttribute('aria-label',incomeCard?'滚动职业收入':'滚动职业信息');thumb.setAttribute('aria-controls',scroll.id);thumb.setAttribute('aria-orientation','vertical');thumb.setAttribute('aria-valuemin','0');rail.append(thumb);viewport.append(rail);
  function update(){if(!p.valid())return;const max=Math.max(0,scroll.scrollHeight-scroll.clientHeight);if(p.section.matches('.career-approved-profile,.school-senior-promotion'))rail.hidden=!max;const height=Math.min(rail.clientHeight,Math.max(44,rail.clientHeight*scroll.clientHeight/Math.max(1,scroll.scrollHeight))),travel=Math.max(0,rail.clientHeight-height);thumb.style.height=height+'px';thumb.style.transform='translateY('+(max?travel*scroll.scrollTop/max:0)+'px)';thumb.setAttribute('aria-valuemax',String(max));thumb.setAttribute('aria-valuenow',String(Math.round(scroll.scrollTop)));thumb.setAttribute('aria-disabled',String(!max));}
  scroll.addEventListener('scroll',update,{passive:true});const observer=new ResizeObserver(update);observer.observe(scroll);observer.observe(body);p.section._careerCleanup=()=>observer.disconnect();requestAnimationFrame(update);header.querySelector('button').focus({preventScroll:true});
  let drag=null;thumb.onpointerdown=e=>{if(!p.valid())return;drag={y:e.clientY,top:scroll.scrollTop};thumb.setPointerCapture(e.pointerId);e.preventDefault();};thumb.onpointermove=e=>{if(!drag||!p.valid())return;const travel=rail.clientHeight-thumb.offsetHeight,max=scroll.scrollHeight-scroll.clientHeight;if(travel>0)scroll.scrollTop=drag.top+(e.clientY-drag.y)*max/travel;};thumb.onpointerup=thumb.onpointercancel=()=>{drag=null;};
  rail.onclick=e=>{if(e.target!==rail||!p.valid())return;scroll.scrollTop=(e.clientY-rail.getBoundingClientRect().top)/Math.max(1,rail.clientHeight)*(scroll.scrollHeight-scroll.clientHeight);};thumb.onkeydown=e=>{if(!p.valid())return;const delta={ArrowDown:64,ArrowUp:-64,PageDown:scroll.clientHeight*.8,PageUp:-scroll.clientHeight*.8};if(e.key in delta){e.preventDefault();scroll.scrollTop+=delta[e.key];}else if(e.key==='Home'||e.key==='End'){e.preventDefault();scroll.scrollTop=e.key==='Home'?0:scroll.scrollHeight;}};
 }
 function room(){close();openRoom();}
 function learning(){
  if(!state)return;
  const roomArt=elRoomArtwork();
  const p=panel('学习','learning-banner',room);
  p.section.classList.add('career-study-story');
  if(chefStage()!==-1)p.section.classList.add('chef-study-menu');
  const doctor = window.HospitalCareers?.roleFor(state.job) === 'doctor';
  if(doctor)p.section.classList.add('doctor-study-menu');
  if(window.HospitalCareers?.roleFor(state.job)==='nurse')NurseUI.study(p);
  if(window.HospitalCareers?.roleFor(state.job)==='rehab-therapist'){
   p.section.querySelector('.career-paper').style.backgroundImage='url("assets/career/hospital/rehab-therapist/study.png")';
  }
  if(window.SchoolCareer?.role(state.job))p.section.classList.add('school-study-menu');
  if(roomArt)p.section.style.setProperty('--learning-room-art','url("'+roomArt+'")');
  const scene=p.section.querySelector('.career-scene');
  const month=p.content.querySelector('header > span');
  const title=p.content.querySelector('h1');
  p.content.replaceChildren(title,month);
  scene.remove();
  title.className='career-study-heading';
  month.className='career-study-date';
  if(state.month===0)month.classList.add('career-study-art-date');
  for(const [label,action,key] of [
   ['学历学习',education,'education'],['职业技能',()=>skills('learning'),'skills'],
   ['兴趣爱好',hobbies,'hobbies'],['返回房屋',room,'back']
  ]){
   if(doctor && key === 'education' && !state.study){
    const degree = node('p', null, 'career-study-doctor-degree');
    degree.append(node('strong', '当前学历：'), node('span', HospitalCareers.byId('doctor').degreeLabel));
    p.content.append(degree);
    continue;
   }
   const button=p.button(label,action);
   button.className='career-study-target career-study-'+key;
  }
  if(doctor && !state.study){
   p.section.tabIndex = -1;
   p.section.focus({preventScroll:true});
  }else p.content.querySelector('button').focus({preventScroll:true});
 }
 function elRoomArtwork(){
  return document.querySelector('#roomView .room-canvas>img')?.getAttribute('src');
 }
 const originalEducation=openEducation;
 function education(){if(state.study||state.education!=='highschool'||(state.educationPlans?.graduates||[]).some(g=>!g.seen)){close();return originalEducation();}const p=panel('学历学习','education-route-banner',learning),list=node('div',null,'career-list');
  p.section.classList.add('career-education-route');
  p.content.append(node('p','当前学历：高中','career-education-level'),list);
  const art='assets/career-learning-20261115/education-crayon-';
  p.section.querySelector('.career-scene img').src=art+'banner.webp';
  const {associate,bachelor,bachelorDirect}=EducationPlans.routes;
  const price=value=>'$'+value.toLocaleString('en-US',{maximumFractionDigits:2});
  const transferTotal=associate.cost+bachelor.cost;
  for(const [id,title,lines,image] of [
   ['associate','副学士起步',[
    '毕业可就业（如汽车技师、助理剪辑师），也可升读本科。',
    '副学士 '+price(associate.cost)+' · 升读本科另付 '+price(bachelor.cost),
    '两段合计 '+price(transferTotal),
    '比直读本科省 '+price(bachelorDirect.cost-transferTotal)
   ],'aa'],
   ['bachelorDirect','直接读本科',[
    '高中直读，省去转学。毕业后可应聘小学教师、机械工程师等岗位。',
    '总费用 '+price(bachelorDirect.cost),
    '中途不授副学士学位'
   ],'bachelor']
  ]){
   const choice=p.choice(list,title,lines.join('\n'),art+image+'.webp',()=>{close();EducationPages.route(id);});
   choice.classList.add('career-education-option');
   const small=choice.querySelector('small');
   small.replaceChildren(...lines.map((line,index)=>node('span',line,index===0?'edu-route-copy':index===lines.length-1?'edu-route-saving':'edu-route-price')));
  }
  p.button('返回学习',learning).classList.add('career-back');
  EducationPainted.routes(p.section,elRoomArtwork(),chefStage()!==-1);
 }
 function nailEntry(p,list){
  const paper=p.content.parentElement;
  const id='nailArt',a=H.practice(state,id),xp=H.xp(state,id);
  const label='Lv.'+H.level(xp,id)+(xp>=H.maxXP(id)?' · 已满级':'');
  const b=p.choice(list||paper,a.name,label,a.practiceArt,()=>{close();HobbyPages.detail(id);});
  b.classList.add('nail-entry');
  const arrow=node('span','›','career-skills-arrow');
  arrow.setAttribute('aria-hidden','true');
  b.append(arrow);
  const img=b.querySelector('img');
  const fallback=()=>img.replaceWith(node('span','💅','hobby-fallback'));
  if(img.complete&&!img.naturalWidth)fallback();
  else img.addEventListener('error',fallback,{once:true});
  if(!list){
   b.classList.remove('career-choice');
   img.parentElement.className='nail-thumbnail';
   paper.prepend(b);
  }
 }
 function yogaEntry(p){
  const button=p.button('🧘 瑜伽 · Lv.'+H.level(H.xp(state,'yoga'))+' →',()=>{close();HobbyPages.detail('yoga');},{parent:p.content.parentElement});
  button.className='yoga-entry';
 }
 function rehabHobbies(){
  const p=panel('个人爱好','hobbies',learning,state.month,true);
  p.section.classList.add('pt-hobbies','career-hobbies-over-home');
  window.showRoomBehindPanel?.();
  p.section.querySelector('.career-scene').remove();
  const art=node('img');
  art.src='assets/career/hospital/rehab-therapist/hobbies.png';
  art.alt='';
  art.width=855;
  art.height=1840;
  p.content.replaceChildren(art);
  const back=p.button('← 返回学习',learning);
  back.className='pt-hobby-back';
  p.content.append(node('span',date(state.month).replace('· ','· 第'),'pt-hobby-date'));
  // Row centers in the approved 855 × 1840 artwork.
  const rows={tasting:510,baking:661,photography:812,drawing:964,personalReading:1117,gardening:1267,fitness:1410,cooking:1561,yoga:1717};
  for(const [id,y] of Object.entries(rows)){
   const lv=id==='cooking'?H.cookingLevel(state):H.level(H.xp(state,id));
   const b=p.button('',()=>{close();HobbyPages.detail(id);});
   b.style.top=(y-70)/1840*100+'%';
   b.setAttribute('aria-label',H.activities[id].name+' Lv.'+lv+(['fitness','yoga'].includes(id)?' 推荐':''));
   if(lv)b.append(node('span','Lv.'+lv));
  }
  nailEntry(p);
  back.focus({preventScroll:true});
 }
 function nurseHobbies(){
  const p=panel('个人爱好','hobbies',learning);
  p.section.classList.add('rn-hobbies');
  p.section.querySelector('.career-scene').remove();
  const image=node('img');
  image.src='assets/hobbies/yoga/overview.png';
  image.alt='护士个人爱好';
  p.content.replaceChildren(image);
  const back=p.button('← 返回学习',learning);
  back.className='rn-hobby-back';
  p.content.append(node('span',date(state.month),'rn-hobby-date'));
  const rows=[23.4,31.8,40.2,48.3,56.3,64,72,80,88];
  [...H.hobbies.filter(id=>id!=='nailArt'),'cooking'].forEach((id,i)=>{
   const lv=id==='cooking'?H.cookingLevel(state):H.level(H.xp(state,id));
   const b=p.button('',()=>{close();HobbyPages.detail(id);});
   b.style.top=rows[i]+'%';
   b.setAttribute('aria-label',H.activities[id].name+' Lv.'+lv+(['fitness','yoga'].includes(id)?' 推荐':''));
   if(lv)b.append(node('span','Lv.'+lv));
  });
  nailEntry(p);
  back.focus({preventScroll:true});
 }
 function chefHobbies(){
  const p=panel('兴趣爱好','chef-profile',learning,state.month,true);
  p.section.classList.add('chef-hobby-overview','career-hobbies-over-home');
  window.showRoomBehindPanel?.();
  p.section.querySelector('.career-scene').remove();
  const art=node('img');
  art.src='assets/career/restaurant/chef-hobbies-overview.webp';
  art.alt='';
  p.content.replaceChildren(art);
  const back=p.button('',learning);
  back.className='chef-hobby-back';
  back.setAttribute('aria-label','返回学习');
  p.content.append(node('span',state.job,'chef-hobby-stage'),node('span',date(state.month),'chef-hobby-date'));
  for(const top of [28.0,35.7]){
   const patch=node('span',null,'chef-hobby-label-background');
   patch.style.top=top+'%';
   p.content.append(patch);
  }
  const activities=['tasting','baking','photography','drawing','personalReading','gardening','fitness','yoga','cooking'];
  const tops=[22.8,30.8,38.7,46.7,54.6,62.4,70.1,77.9,85.8];
  activities.forEach((id,index)=>{
   const {name}=H.activities[id],level=id==='cooking'?H.cookingLevel(state):H.level(H.xp(state,id));
   const row=p.button('',()=>{close();HobbyPages.detail(id);});
   row.className='chef-hobby-row';
   row.style.top=tops[index]+'%';
   row.setAttribute('aria-label',name+' · Lv.'+level+(id==='cooking'?' · 主厨推荐':''));
   row.append(node('span','Lv.'+level,'chef-hobby-level'));
  });
  nailEntry(p);
  back.focus({preventScroll:true});
 }
 function hobbies(){const hospitalRole=window.HospitalCareers?.roleFor(state.job);if(hospitalRole==='rehab-therapist')return rehabHobbies();if(hospitalRole==='nurse')return nurseHobbies();if(chefStage()!==-1)return chefHobbies();const floatOverRoom=R.role(state.job)==='barista';const p=panel('个人爱好','hobbies',learning,state.month,floatOverRoom),list=node('div',null,'career-list career-hobby-grid');p.section.classList.add('career-hobby-menu');const paper=p.section.querySelector('.career-paper'),heading=node('div',null,'career-skills-heading');heading.append(p.content.querySelector('header'),p.content.querySelector('h1'));paper.prepend(heading);paper.querySelector('.career-scene img').src='assets/learning-redraw/hobbies.webp';p.content.append(list);for(const id of H.hobbies){if(id==='yoga'||id==='nailArt')continue;const a=H.activities[id],xp=H.xp(state,id);p.choice(list,a.name,'Lv.'+H.level(xp)+(xp>=800?' · 已满级':''),(id==='fitness'?'assets/hobby-review/':'assets/learning-redraw/')+id+'.webp',()=>{close();HobbyPages.detail(id);});const arrow=node('span','›','career-skills-arrow');arrow.setAttribute('aria-hidden','true');list.lastElementChild.append(arrow);}p.button('返回学习',learning).classList.add('career-back');
  const cafeRole=R.role(state.job);
  const role=cafeRole?'barista':window.SchoolCareer?.working(state)?'teacher':hospitalRole==='doctor'?'doctor':null;
  const cookingLevel=H.cookingLevel(state);
  const cooking=p.button('厨艺 · Lv.'+cookingLevel+' →',()=>{close();HobbyPages.detail('cooking');});
  cooking.className='cooking-shared-entry';
  if(role){
   const roleLabel=cafeRole&&cafeRole!=='barista'?R.roles[cafeRole].name.split(' ')[0]:null;
   SkillCardArt.hobbyOverview(p,role,heading,list,cooking,cookingLevel,roleLabel);
  }
  yogaEntry(p);
  if(role)nailEntry(p);
  else{
   const icons=['☕','🧁','📷','🎨','📖','🌱','🏋️'];
   list.querySelectorAll('.career-thumb img').forEach((img,i)=>{
    const fallback=()=>img.replaceWith(node('span',icons[i],'hobby-fallback'));
    if(img.complete&&!img.naturalWidth)fallback();
    else img.addEventListener('error',fallback,{once:true});
   });
   nailEntry(p,list);
   const banner=paper.querySelector('.career-scene img');
   const hideBanner=()=>banner.parentElement.hidden=true;
   if(banner.complete&&!banner.naturalWidth)hideBanner();
   else banner.addEventListener('error',hideBanner,{once:true});
  }
  if(floatOverRoom){
   p.section.classList.add('career-hobbies-over-home');
   window.showRoomBehindPanel?.();
  }
 }
 const hospitalSkillTopics={
  'rehab-therapist':[
   ['功能评估','了解患者的活动能力、功能限制和康复目标。'],
   ['康复训练','根据评估安排训练，并随患者表现调整计划。'],
   ['进度跟踪','记录功能变化，并和患者及团队回顾康复目标。']
  ]
 };
 function doctorSkillCard(id,back,earnedXP){
  const hospital=window.HospitalCareers,{doctorSkillMaxXP,doctorSkillXPPerLevel,doctorSkillPracticeXP,doctorEarlyReviewMonths}=hospital;
  const skill=hospital.doctorSkills[id],xp=hospital.doctorSkillXP(state,id),level=hospital.doctorSkillLevel(xp);
  const context=()=>({free:currentCareerTime().free-necessaryPetCareHours(),recovery:isRecoveryMonth(state)});
  const blocked=hospital.doctorPracticeBlock(state,id,context());
  const gain=earnedXP??Math.min(doctorSkillPracticeXP,doctorSkillMaxXP-xp);
  const effect=gain>0?'+'+gain+' XP':'已满级';
  const notice=earnedXP==null?'':skill.lesson+'已记录，'+skill.name+' '+effect+'。';
  const descriptions={
   coordination:'向患者解释随访安排，请对方复述确认。',
   teamwork:'和护士、同事一起交接病例，核对待办和分工。'
  };
  const notes=[(descriptions[id]??'')+'每个游戏月最多一次，压力不变。'];
  if(xp<doctorSkillMaxXP){
   const remaining=Math.ceil(((level+1)*doctorSkillXPPerLevel-xp)/doctorSkillPracticeXP);
   notes.push('再练 '+remaining+' 次，共 '+remaining*skill.hours+' 小时，升到 Lv.'+(level+1)+'。');
  }
  if(id==='coordination'){
   const bonus=hospital.doctorSkillBenefitLevel(state,id);
   notes.push('升一级，从次月起每月多 1 小时自由时间。Lv.5 每月多 5 小时。');
   notes.push('本月沟通协调奖励 +'+bonus+' 小时。'+(bonus!==level?' 下月起 +'+level+' 小时。':''));
  }else if(id==='teamwork'){
   const reduction=hospital.doctorSkillBenefitLevel(state,id);
   notes.push('升一级，从次月起每个有效在岗月结算时少 1 点压力。Lv.5 最多减 5 点，压力最低为 0。');
   notes.push('本月结算最多减 '+reduction+' 点压力。'+(reduction!==level?' 下月起最多减 '+level+' 点。':''));
  }else{
   const months=state.hospitalService?.job===state.job?state.hospitalService.months:0;
   const tenure=state.job==='独立执业医生'
    ?' 当前 '+Math.min(months,doctorEarlyReviewMonths)+' / '+doctorEarlyReviewMonths+' 个有效在岗月。':'';
   notes.push('临床判断达 Lv.5（'+doctorSkillMaxXP+' XP），且独立执业满 '+doctorEarlyReviewMonths+' 个有效在岗月，可申请提前评审。常规晋升为 60 个月。'+tenure);
  }
  const detail=HobbyPages.skill({
   id,title:skill.lesson,art:hospital.path('doctor',skill.art),
   back,backLabel:'返回职业技能',level,xp,max:doctorSkillMaxXP,
   stats:[
    ['自由时间','−'+skill.hours+' 小时','assets/approved-skills/crayon-b/time.webp'],
    ['能量','−'+skill.energy,'assets/approved-skills/crayon-b/energy.webp'],
    [skill.name,effect,'assets/approved-skills/crayon-b/xp-management.webp']
   ],
   note:notes,notice:notice||(xp<doctorSkillMaxXP?blocked:''),action:'完成'+skill.lesson,disabled:!!blocked,
   confirm(){
    const reason=hospital.doctorPracticeBlock(state,id,context());
    if(reason)return reason;
    const beforeXP=hospital.doctorSkillXP(state,id);
    const result=R.atomic(state,()=>hospital.practiceDoctorSkill(state,id,context())?{}:false,save);
    if(!result.ok)return result.reason;
    render();doctorSkillCard(id,back,hospital.doctorSkillXP(state,id)-beforeXP);
   }
  });
  const overlay=detail.content.closest('.hobby-overlay');
  overlay.classList.add('clinical-judgment-over-home','doctor-skill-feedback');
 }
 function hospitalSkills(id,back,origin){
  if(id==='rehab-therapist')return RehabPages.skills(back);
  if(id==='nurse')return NurseSkills.overview(back);
  const hospital=window.HospitalCareers,role=hospital.byId(id);
  if(id==='doctor'){
   const entries=Object.entries(hospital.doctorSkills).map(([key,skill])=>{
    const xp=hospital.doctorSkillXP(state,key);
    return [skill.name,'Lv.'+hospital.doctorSkillLevel(xp)+' · '+xp+' / '+hospital.doctorSkillMaxXP+' XP',
     hospital.path(id,skill.thumbnail),()=>doctorSkillCard(key,()=>hospitalSkills(id,back,origin))];
   });
   skillsList(role.label+'职业技能',hospital.path(id,'skills'),back,origin,entries,true,'doctor');
   return;
  }
  const p=panel(role.label+'职业技能','skills',back,state.month,true);
  p.section.classList.add('career-skills-over-home');
  window.showRoomBehindPanel?.();
  const topics=node('dl',null,'rehab-skill-topics');
  p.content.append(topics);
  for(const [title,description] of hospitalSkillTopics[id]){
   const topic=node('div');
   topic.append(node('dt',title),node('dd',description));
   topics.append(topic);
  }
  const note=node('p','晋升按有效在职月数计算，进度可在「我的职业」查看。','rehab-skill-note');
  SkillCardArt.rehabOverview(p,topics,note,origin);
 }
 function skillsList(title,banner,back,origin,entries,keepRoom=false,artId){
  const p=panel(title,'skills',back,state.month,keepRoom);
  p.section.classList.add('career-skills-room');
  if(keepRoom){
   p.section.classList.add('career-skills-over-home');
   window.showRoomBehindPanel?.();
  }
  const paper=p.section.querySelector('.career-paper');
  paper.querySelector('.career-scene img').src=banner;
  const heading=node('div',null,'career-skills-heading'),label=p.content.querySelector('h1');
  label.textContent='职业技能';
  heading.append(p.content.querySelector('header'),label);
  paper.prepend(heading);
  const list=node('div',null,'career-list');
  p.content.append(list);
  for(const [name,progress,thumbnail,open,locked=false] of entries){
   const entry=p.choice(list,name,progress,thumbnail,open);
   entry.disabled=locked;
   if(open){
    const arrow=node('span',locked?'🔒':'›','career-skills-arrow');
    arrow.setAttribute('aria-hidden','true');
    entry.append(arrow);
   }
  }
  p.button(origin==='career'?'返回我的职业':'返回学习',back).classList.add('career-back');
  if(artId){
   const role=artId==='barista'?R.role(state.job):null;
   const roleLabel=role&&role!=='barista'?R.roles[role].name.split(' ')[0]:null;
   SkillCardArt.overview(p,artId,heading,list,origin,roleLabel);
  }
  else heading.querySelector('button').focus({preventScroll:true});
 }
 let skillOrigin='learning';
 function skills(origin=skillOrigin){
  skillOrigin=origin;
  const back=origin==='career'?career:learning;
  if(chefStage()!==-1)return chefSkillList(back,origin==='career'?'返回我的职业':'返回学习');
  const hospitalId=window.HospitalCareers.roleFor(state.job);
  if(hospitalId)return hospitalSkills(hospitalId,back,origin);
  const school=window.SchoolCareer;
  if(school?.working(state)){
   const entries=Object.entries(school.skills).map(([id,skill])=>{
    const locked=id==='administration'&&state.job==='小学教师';
    const status=locked?'资深小学教师解锁':'Lv.'+school.level(state,id);
    return [skill.name,status,'assets/school-career/skills-thumb-'+id+'.webp',()=>schoolSkillDetail(id,()=>skills(origin)),locked];
   });
   return skillsList('职业技能','assets/school-career/skills-list.webp',back,origin,entries,false,'teacher');
  }
  const art='assets/learning-redraw/';
  skillsList('职业技能',art+'skills.webp',back,origin,[
   [H.activities.latte.name,'Lv.'+H.level(H.xp(state,'latte')),art+'latte.webp',()=>{close();HobbyPages.detail('latte');}],
   [H.activities.pourOver.name,'Lv.'+H.level(H.xp(state,'pourOver')),art+'pour.webp',()=>{close();HobbyPages.detail('pourOver');}],
   ['管理课程','Lv.'+R.skillLevel(state,'management'),art+'management.webp',()=>management()]
  ],R.role(state.job)==='barista',R.role(state.job)?'barista':undefined);
 }
 function management(notice='',back=skills){
  coffeeCareerData();
  const opts=()=>({free:currentCareerTime().free,reserve:necessaryPetCareHours(),recovery:isRecoveryMonth(state),save});
  const expected=R.courseToken(state),missing=R.courseMissing(state,opts());
  const xp=Math.max(0,state.coffee.skills.management.xp||0),level=R.skillLevel(state,'management');
  return HobbyPages.skill({id:'management',title:'管理基础课程',back,backLabel:back===career?'返回我的职业':'返回职业技能',
   xp,max:400,level,stats:[['课程费用',money(120)],['自由时间','−3小时'],['能量','−1'],
   ['管理经验',level>=5?'已满级':'+'+Math.min(10,400-xp)+' XP']],
   note:'本月已学习 '+R.courseRows(state).length+' 次',
   notice:R.role(state.job)==='barista'&&level>=5?'':(typeof notice==='string'&&notice)||missing.join('；'),
   action:level>=5&&R.role(state.job)!=='barista'?'已满级':'确认学习',disabled:level>=5||!!missing.length,confirm(){
    const result=R.course(state,expected,opts());
    if(!result.ok)return result.reason;
    render();management('本次课程已保存。',back);
   }});
 }
 const doctorProfileStages={
  '独立执业医生':{art:'attending',date:'第5年·第1月',wage:'$19,166.67/月',stats:45.8,options:84,footer:90.8},
  '资深医生':{art:'senior',date:'第9年·第1月',wage:'$21,666.67/月',stats:44.1,options:86,footer:93},
  '科室负责人':{art:'director',date:'第12年·第1月',wage:'$25,000.00/月',stats:44.1,options:84.7,footer:90.8}
 };
 function doctorReviewedCard(p,image,work,growth,options,back,profile){
  const paper=p.section.querySelector('.career-paper');
  const dateText=p.content.querySelector('header span').textContent;
  const topBack=p.content.querySelector('header button');
  const growthButtons=[...growth.querySelectorAll('button')];
  const advance=growthButtons[0];
  const values=parent=>new Map([...parent.querySelectorAll('.career-row')].map(row=>[
   row.firstElementChild.textContent.replace(/^✓ /,''),row.lastElementChild.textContent
  ]));
  if(!profile&&!advance)return;
  const current=values(work),next=values(growth);
  const frame=node('div',null,'resident-reviewed-frame');
  const art=new Image();
  art.alt='';
  art.src=image.src;
  frame.append(art);
  function place(element,[x,y,w,h],className){
   element.classList.add(className);
   Object.assign(element.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'});
   frame.append(element);
  }
  function field(label,value,sample,box,color){
   value??='—';
   const text=node('span',value,'resident-reviewed-'+color);
   text.setAttribute('aria-label',label+' '+value);
   if(value.replace(/\s/g,'')===sample.replace(/\s/g,''))text.classList.add('resident-reviewed-sample');
   place(text,box,'resident-reviewed-value');
  }
  function mount(){
   if(!p.valid())return;
   field('日期',dateText,profile?.date||'第2年·第6月',[38,6.35,24,2.1],'cream');
   field('岗位',current.get('岗位'),profile?state.job:'住院医师 / Resident',[48,33.15,42,2.35],'green');
   field('学历',current.get('学历'),'医学专业博士（MD/DO）',[47,profile?.art==='attending'?35.9:36.9,43.2,2.45],'green');
   const shorterWeek=profile&&profile.art!=='director';
   const stats=profile?.stats??44.1;
   field('工资',current.get('工资'),profile?.wage||'$5,416.67/月',[15.3,stats,19.65,2.8],'yellow');
   field('基础工时',current.get('基础工时'),shorterWeek?'44小时/周':'48小时/周',[44.9,stats,16,2.8],'green');
   field('本月自由时间',current.get('本月自由时间'),shorterWeek?'84小时':'68小时',[72.5,stats,16,2.8],'peach');
   function action(button,box,printedLabel){
    if(!button){
     place(node('span',null,'resident-reviewed-green'),box,'resident-reviewed-value');
     return;
    }
    place(button,box,'resident-reviewed-hit');
    if(!button.disabled||button.textContent!==printedLabel)button.classList.add(button.disabled?'resident-reviewed-label':'resident-reviewed-enabled');
   }
   if(!profile){
    field('住院培训',next.get('住院培训（3 个游戏年）'),'0 / 36个月',[69.5,61.65,18.5,2.6],'green');
    field('转岗基础年薪',next.get('转岗基础年薪'),'$230,000.00',[66,65.65,24,2.7],'green');
    field('转岗基础工时',next.get('转岗基础工时'),'44小时/周',[69,69.55,21,2.7],'green');
    action(advance,[26.3,72.5,47.5,4.8],'完成培训，转为独立执业');
    advance.classList.add('doctor-promotion-action','resident-reviewed-label');
   }else{
    const art=profile.art;
    const schedule={
     attending:'36小时门诊 · 8小时病历、随访与协调',
     senior:'32小时门诊 · 12小时病历、随访、带教与病例讨论',
     director:'20小时门诊 · 8小时病历与随访 · 20小时管理'
    };
    field('每周工时分配',current.get('每周工时分配'),schedule[art],
     art==='attending'?[24,50,56,2.6]:[19.5,49.5,72,2.8],'cream');
    if(art==='attending'){
     field('执业资格',current.get('执业资格'),'独立执业医师',[61,38.8,29,2.5],'green');
     field('下一岗位',next.get('下一岗位'),'资深医生',[40,58.9,18,2.7],'yellow');
     field('任职进度',next.get('本岗位任职'),'12 / 60个月',[40,62.8,22,2.6],'green');
     field('转岗待遇',next.get('转岗基础年薪')+' · '+next.get('转岗基础工时'),'$260,000.00 · 44小时/周',[41,66.2,39,2.6],'green');
     field('提前评审',next.get('提前评审'),'0 / 100 XP · 12 / 48个月',[41,69.9,38,2.4],'green');
     const review=growthButtons.find(button=>button.textContent.includes('提前'));
     if(review){
      action(review,[12.2,73.05,36,4.3],'申请提前评审');
      review.classList.add('doctor-promotion-action');
     }
     else if(growth.querySelector('p:not(.career-message)')){
      field('提前评审状态','院方下月完成评审','',[12.2,73.05,36,4.3],'green');
     }else{
      const unavailable=node('button','申请提前评审');
      unavailable.type='button';
      unavailable.disabled=true;
      unavailable.classList.add('doctor-promotion-action');
      action(unavailable,[12.2,73.05,36,4.3],'申请提前评审');
     }
     const promote=growthButtons.find(button=>button.textContent==='确认晋升');
     action(promote,[51.5,73.05,36,4.3],'确认晋升');
     if(promote){
      promote.classList.remove('resident-reviewed-enabled');
      promote.classList.add('doctor-promotion-action','doctor-promotion-printed');
     }
    }else if(art==='senior'){
     field('竞聘岗位',next.get('竞聘岗位'),'科室负责人',[40,59.25,22,2.7],'yellow');
     field('本岗位任职',next.get('本岗位任职'),'12 / 36个月',[70,63.7,19,2.4],'green');
     field('转岗基础年薪',next.get('转岗基础年薪'),'$300,000.00',[68,66.9,21,2.6],'green');
     field('转岗基础工时',next.get('转岗基础工时'),'48小时/周',[69,70.2,20,2.6],'green');
     if(advance?.textContent.startsWith('撤回申请')){
      field('竞聘状态','申请已提交，院方下月评估','',[19.7,73.05,60.5,3.35],'green');
     }
     else if(advance?.textContent==='提交竞聘申请'){
      const stage=HospitalCareers.stageFor(state),months=stage.current.months;
      const items=[['任职满'+months+'个月',state.hospitalService?.job===state.job&&state.hospitalService.months>=months],
       ['医生执照',state.licenses?.includes('physician')],['本院临床权限',state.hospitalClinicalPrivileges===true]];
      const line=node('div',null,'doctor-qualifications');
      for(const [name,ok] of items){
       const item=node('span',(ok?'✓ ':'○ ')+name,ok?'qualified':'waiting');
       item.setAttribute('aria-label',name+(ok?'已满足':'未满足'));line.append(item);
      }
      place(line,[11,73.05,78,3.35],'resident-reviewed-value');
     }
     action(advance,[27.3,76.9,45.4,3.9],'提交竞聘申请');
    }
   }
   place(topBack,[6.7,2,14.5,6.3],'resident-reviewed-hit');
   [...options.querySelectorAll('button')].forEach((button,index)=>{
    place(button,[index===0?7.1:index===1?35.9:66.9,profile?.options??84,index===1?30.3:27.1,5],'resident-reviewed-hit');
    if(button.textContent!=='申请辞职'&&index===2)button.classList.add('resident-reviewed-label');
   });
   place(back,[31,profile?.footer??90.8,38,6.4],'resident-reviewed-hit');
   paper.replaceChildren(frame);careerLeaveNotice(paper);
   const extra=[...work.querySelectorAll('.career-row')].filter(row=>['执业资格','下个月入职'].includes(row.firstElementChild.textContent));
   if(extra.length)paper.append(...extra);
   paper.append(p.message);
   p.section.classList.add('resident-reviewed-overlay');
   topBack.focus({preventScroll:true});
  }
  art.decode().then(mount,()=>{});
 }
 function hospitalCareer(id){
  if(id==='rehab-therapist')return RehabPages.profile({career,room,opportunities,resignation});
  if(id==='nurse')return NurseUI.profile({career,room,opportunities,resignation,close});
  const role=window.HospitalCareers.byId(id),p=panel('我的职业','career',room,state.month,true);
  p.section.classList.remove('career-cafe-home');
  const image=p.section.querySelector('.career-scene img');
  const profile=id==='doctor'?doctorProfileStages[state.job]:null;
  image.src=window.HospitalCareers.path(id,profile?'profile-'+profile.art+'-reviewed':id==='doctor'?'profile-reviewed':'portrait');
  if(id==='doctor')p.section.classList.add('career-approved-profile','doctor-career-reviewed');
  const work=p.box('工作'),time=currentCareerTime();if(isMonthOnLeave())time.weeklyHours=scheduledCareerWeeklyHours(state);
  p.row(work,'岗位',state.job);
  const degree=state.education===JOBS[id][5]?role.degreeLabel:EDU[state.education]?.name;
  if(degree)p.row(work,'学历',degree);
  if(id==='doctor'&&state.licenses?.includes('physician'))p.row(work,'执业资格','独立执业医师');
  if(id==='rehab-therapist'&&state.licenses?.includes('PT'))p.row(work,'执照','物理治疗师（PT）');
  const wage=p.row(work,'工资',money(state.retired||state.unemployedMonths||isMonthOnLeave()?0:state.salary)+'/月');
  const hours=p.row(work,'基础工时',time.weeklyHours+'小时/周');
  if(id==='nurse'&&time.weeklyHours>0)p.row(work,'基础班制','每周3班 · 每班12小时');
  if(id==='rehab-therapist'&&time.weeklyHours===40)p.row(work,'基础班制','每周5天 · 每天8小时');
  const free=p.row(work,'本月自由时间',time.free+'小时');
  if(id==='doctor'){
   const stats=node('div',null,'doctor-career-stats');
   wage.before(stats);
   stats.append(wage,hours,free);
  }
  const terms=window.HospitalCareers.stageFor(state)?.current.terms;
  if(terms){
   p.row(work,'税前基础年薪',money(terms.annualSalary));
   if(terms.description)work.append(node('p',terms.description));
   if(time.weeklyHours>0){
    const nonClinical=terms.managementHours
     ?terms.followUpHours+'小时病历与随访 · '+terms.managementHours+'小时管理'
     :(terms.weeklyHours-terms.clinicalHours)+'小时'+terms.nonClinicalLabel;
    p.row(work,'每周工时分配',terms.clinicalHours+'小时门诊 · '+nonClinical);
   }
   const duties=p.box(state.job==='独立执业医生'?'独立执业职责':'岗位职责');
   const list=node('ul');
   for(const duty of terms.duties)list.append(node('li',duty));
   duties.append(list);
  }
  if(state.pendingJobChange)p.row(work,'下个月入职',state.pendingJobChange.offer.name);
  hospitalProgress(p);
  const growth=p.content.lastElementChild;
  const options=id==='doctor'?p.box('其他选择'):p.content;
  if(id==='doctor'){
   options.classList.add('doctor-career-options');
   p.button('查看职业技能',()=>skills('career'),{parent:options});
  }
  p.button('查看其他工作机会',opportunities,{parent:options});
  p.button(state.pendingResignation?'已安排下个月离职':'申请辞职',resignation,{parent:options,disabled:!!state.retired});
  const back=p.button('返回房屋',room);
  back.classList.add('career-back');
  if(id==='doctor'){
   if(state.job===JOBS.doctor[0]||profile)doctorReviewedCard(p,image,work,growth,options,back,profile);
   else {p.section.querySelector('.career-paper').append(back);compactCareer(p);}
  }
  window.showRoomBehindPanel?.();
 }
 function doctorLeadershipProgress(p,growth){
  const hospital=window.HospitalCareers,status=hospital.doctorLeadershipStatus(state);
  growth.append(node('p','竞聘需要在本院担任资深医生满 36 个有效在岗月，并持有有效医生执照和本院临床执业权限。你可以继续担任资深医生。'));
  const commit=(action,message=p.message)=>{
   const result=R.atomic(state,()=>action()?{}:false,save);
   if(!result.ok){message.textContent=result.reason;return;}
   render();career();
  };
  if(status==='eligible'||status==='ineligible'){
   growth.append(node('p','提交后，院方将在下个游戏月评估临床质量、带教和团队协调经历。'));
   p.button('提交竞聘申请',()=>commit(()=>hospital.applyForDoctorLeadership(state)),{parent:growth,disabled:status==='ineligible'});
  }else if(status==='pending'){
   growth.append(node('p','申请已提交，院方下月完成评估。评估期间继续担任资深医生。'));
   p.button('撤回申请，继续担任资深医生',()=>commit(()=>hospital.declineDoctorLeadership(state)),{parent:growth});
  }else{
   p.button('查看院方评估',()=>{
    const review=panel('院方评估与任命','career',career,state.month,true);
    review.section.classList.remove('career-cafe-home');
    review.section.querySelector('.career-scene img').src=hospital.path('doctor','portrait');
    review.content.append(node('p','院方审阅了你在资深医生岗位承担的临床质量、带教和团队协调职责，确认任职资格，邀请你担任门诊科室负责人。'),review.message);
    const accept=review.button('接受任命',()=>commit(()=>hospital.advance(state,'科室负责人'),review.message),{primary:true});
    const decline=review.button('婉拒任命，继续担任资深医生',()=>commit(()=>hospital.declineDoctorLeadership(state),review.message));
    const topBack=review.content.querySelector('header button');
    const month=review.content.querySelector('header span').textContent;
    const frame=node('div',null,'resident-reviewed-frame doctor-appointment-reviewed-frame');
    const art=new Image();
    art.alt='院方已确认你的任职资格，邀请你担任门诊科室负责人。';
    art.src=hospital.path('doctor','appointment-reviewed');
    frame.append(art);
    art.decode().then(()=>{
     if(!review.valid())return;
     const dateLabel=node('span',month,'resident-reviewed-value resident-reviewed-cream doctor-appointment-month');
     if(month.replace(/\s/g,'')==='第12年·1月')dateLabel.classList.add('resident-reviewed-sample');
     frame.append(dateLabel);
     [topBack,accept,decline].forEach((button,index)=>{
      button.classList.add('resident-reviewed-hit','doctor-appointment-action-'+index);
      frame.append(button);
     });
     review.section.querySelector('.career-paper').replaceChildren(frame,review.message);
     review.section.classList.add('resident-reviewed-overlay','doctor-appointment-reviewed');
     topBack.focus({preventScroll:true});
    },()=>{});

   },{parent:growth});
  }
  growth.append(p.message);
 }
 function hospitalProgress(p){
  const hospital=window.HospitalCareers,stage=hospital.stageFor(state);
  if(!stage)return;
  const growth=p.box('职业发展');
  p.row(growth,'路线',stage.stages.map(item=>item.job.split(' / ')[0]).join(' → '));
  if(!stage.next)return;
  const worked=state.hospitalService?.job===state.job?state.hospitalService.months:0;
  const required=stage.current.months;
  const residency=stage.current.job===JOBS.doctor[0];
  p.row(growth,residency?'住院培训（3 个游戏年）':'本岗位任职',Math.min(worked,required)+' / '+required+' 个月',worked>=required);
  p.row(growth,stage.leadership?'竞聘岗位':'下一岗位',stage.next.job);
  if(stage.next.terms){
   p.row(growth,'转岗基础年薪',money(stage.next.terms.annualSalary));
   p.row(growth,'转岗基础工时',stage.next.terms.weeklyHours+'小时/周');
  }
  if(stage.id==='doctor'&&stage.leadership){doctorLeadershipProgress(p,growth);return;}
  if(stage.leadership)growth.append(node('p','达到任职要求后可自愿竞聘，也可以继续担任现有岗位。'));
  const disabled=worked<required||!!(state.retired||state.unemployedMonths||state.pendingJobChange||state.pendingResignation);
  const promote=()=>{
   const result=R.atomic(state,()=>hospital.advance(state,stage.next.job)?{}:false,save);
   if(!result.ok)return result;
   render();career();
   return result;
  };
  if(stage.id==='doctor'&&stage.next.job==='资深医生'&&worked<required){
   const {doctorSkillMaxXP,doctorEarlyReviewMonths}=hospital,review=hospital.doctorEarlyReviewStatus(state);
   p.row(growth,'提前评审',hospital.doctorSkillXP(state,'clinicalJudgment')+' / '+doctorSkillMaxXP+' XP · '+Math.min(worked,doctorEarlyReviewMonths)+' / '+doctorEarlyReviewMonths+' 个月');
   if(review==='pending')growth.append(node('p','申请已提交，院方将在下个游戏月完成评审。'));
   else if(review==='approved'){
    growth.append(node('p','院方已完成提前评审，认可你的独立执业经历和病例复盘记录。'));
    p.button('接受提前晋升',()=>{const result=promote();if(!result.ok)p.message.textContent=result.reason;},{parent:growth});
   }else{
    p.button('申请提前评审',()=>{
     const result=R.atomic(state,()=>hospital.requestDoctorEarlyReview(state)?{}:false,save);
     if(!result.ok){p.message.textContent=result.reason;return;}
     render();career();
    },{parent:growth,disabled:review!=='eligible'});
   }
  }
  p.button(stage.leadership?'申请竞聘':residency?'完成培训，转为独立执业':'确认晋升',()=>{
   if(stage.leadership){
    const confirmation=panel('竞聘确认','career',career,state.month,true);
    confirmation.section.classList.remove('career-cafe-home');
    confirmation.section.querySelector('.career-scene img').src=hospital.path(stage.id,'portrait');
    confirmation.content.append(node('p','竞聘岗位：'+stage.next.job),node('p','你已达到任职要求，确认后将担任该岗位。'),confirmation.message);
    confirmation.button('确认竞聘',()=>{
     const result=promote();
     if(!result.ok)confirmation.message.textContent=result.reason;
    },{primary:true});
    return;
   }
   const result=promote();
   if(!result.ok)p.message.textContent=result.reason;
  },{parent:growth,disabled});
  growth.append(p.message);
 }
 const chefSkills=[
  {id:'prep',name:'备料与刀工',source:'日常备料',purpose:'独立备齐工位用料',
   description:'切配、称量和分装，备齐工位用料。'},
  {id:'cooking',name:'烹饪技法',source:'跟练与灶台出餐',purpose:'掌握火候与出餐节奏',
   description:'备料厨工可跟练火候与调味。升任厨师后，可通过灶台出餐积累经验。'},
  {id:'management',name:'厨房管理',source:'协助带班',purpose:'分配工位、协调出餐',
   description:'升任厨师后，可通过协助带班积累经验，学习分配工位、协调出餐。'}
 ];
 const chefRequirements=[{prep:3,cooking:2},{prep:4,cooking:3,management:2},{prep:5,cooking:5,management:5}];
 const chefStage=()=>CHEF_STAGES.findIndex(({job})=>job===state.job);
 const chefXP=id=>Math.max(0,Math.min(500,Math.floor(Number(state.chefCareer?.xp?.[id])||0)));
 const chefLevel=id=>Math.floor(chefXP(id)/100);
 const chefPractice={
  prep:{title:'跟练备菜',energy:3,stress:1,minStage:0,buttonsTop:90,gainTop:83.8},
  cooking:{title:'跟练火候',energy:4,stress:2,minStage:0,buttonsTop:89.5,gainTop:83.05},
  management:{title:'协助带班',energy:2,stress:3,minStage:1,buttonsTop:89,gainTop:84}
 };
 const chefPracticeHours=2,chefPracticeXP=10;
 const priorChefPracticeTime=currentCareerTime;
 currentCareerTime=function(){
  const time=priorChefPracticeTime(),practice=state?.chefCareer?.practice;
  return practice?.month===state?.month&&practice?.hours?
   {...time,free:Math.max(0,time.free-practice.hours)}:time;
 };
 function chefPracticeBlock(skill,practice){
  if(chefStage()<practice.minStage||state.retired||state.unemployedMonths)return skill.id==='management'?'任职厨师及以上岗位后可协助带班。':'在职时才可跟练。';
  if(state.requiredIncident||state.gameOver?.final||isRecoveryMonth(state)||unfinishedTreatment()||healthTreatmentKind(state.health))return '请先处理当前健康或必要事项。';
  if(chefXP(skill.id)>=500)return '这项技能已满级。';
  const reserve=typeof necessaryPetCareHours==='function'?necessaryPetCareHours():0;
  if(currentCareerTime().free-reserve<chefPracticeHours)return '可用自由时间不足。';
  if(state.energy<practice.energy)return '能量不足，请先休息。';
  return '';
 }
 function chefPracticePage(skill,back){
  const practice=chefPractice[skill.id];
  const p=panel(practice.title,'chef-profile',back,state.month,true);
  p.section.classList.add('career-chef','chef-approved-skills','chef-approved-practice');
  p.section.querySelector('.career-scene').remove();
  const art=node('img');
  art.src='assets/career/restaurant/chef-practice-'+skill.id+'.webp';
  const quotedGain=Math.min(chefPracticeXP,500-chefXP(skill.id));
  art.alt=practice.title+'，自由时间减少 '+chefPracticeHours+' 小时，能量减少 '+practice.energy+
   '，压力增加 '+practice.stress;
  const initialBlock=chefPracticeBlock(skill,practice);
  const gainLabel=node('p',initialBlock?'本次未安排跟练':skill.name+'经验 +'+quotedGain,'chef-practice-gain');
  p.content.replaceChildren(art,gainLabel);
  p.content.style.setProperty('--practice-buttons-top',practice.buttonsTop+'%');
  p.content.style.setProperty('--practice-gain-top',practice.gainTop+'%');
  const confirm=p.button('确认安排',button=>{
   const blocked=chefPracticeBlock(skill,practice);
   if(blocked){p.message.textContent=blocked;return;}
   button.disabled=true;
   const previousXP=chefXP(skill.id),gain=Math.min(chefPracticeXP,500-previousXP);
   const result=R.atomic(state,()=>{
    const chef=state.chefCareer??={};
    (chef.xp??={})[skill.id]=previousXP+gain;
    if(chef.practice?.month!==state.month)chef.practice={month:state.month,hours:0};
    chef.practice.hours+=chefPracticeHours;
    state.energy-=practice.energy;
    state.stress=Math.min(100,state.stress+practice.stress);
    return {};
   },save);
   if(!result.ok){p.message.textContent=result.reason;button.disabled=false;return;}
   render();
   back(skill.name+'经验 +'+gain);
  },{disabled:!!initialBlock});
  confirm.className='chef-practice-confirm';
  const cancel=p.button('返回技能',()=>back());
  cancel.className='chef-practice-cancel';
  p.section.querySelector('.career-paper').append(p.message);
  p.message.textContent=initialBlock;
 }
 const chefTransition=index=>CHEF_STAGES[index].job+' → '+CHEF_STAGES[index+1].job;
 function chefSheet(title,back,backLabel){
  const p=panel(title,'chef-profile',back,state.month,true);
  p.section.classList.add('career-chef','chef-sheet');
  p.section.querySelector('.career-scene').remove();
  p.content.querySelector('header button').textContent='← '+backLabel;
  const art=node('div',null,'chef-sheet-art');
  art.setAttribute('aria-hidden','true');
  const hero=node('div',null,'chef-sheet-hero'),heading=p.content.querySelector('h1');
  p.content.insertBefore(hero,heading);
  hero.append(art,heading,node('p','主厨路线 · '+state.job));
  return p;
 }
 function chefSkillList(back=career,backLabel='返回我的职业'){
  const title='职业技能';
  const p=panel(title,'chef-profile',back,state.month,true);
  p.section.classList.add('career-chef','chef-approved-skills');
  p.section.querySelector('.career-scene').remove();
  const art=node('img');
  art.src='assets/career/restaurant/chef-skills-art.webp';
  art.width=941;
  art.height=1672;
  art.alt='职业技能 · 主厨路线 · '+state.job;
  p.content.replaceChildren(art);
  const returnButton=p.button('',back);
  returnButton.className='chef-art-back';
  returnButton.setAttribute('aria-label','← '+backLabel);
  if(backLabel!=='返回我的职业')returnButton.append(node('span','← '+backLabel,'chef-art-label'));
  if(chefStage()>0)p.content.append(node('span','主厨路线 · '+state.job,'chef-art-role'));

  const reopen=()=>chefSkillList(back,backLabel);
  for(const skill of chefSkills){
   const xp=chefXP(skill.id);
   const button=p.button('',()=>chefSkillDetail(skill,reopen));
   button.className='chef-skill-card';
   button.dataset.skill=skill.id;
   button.setAttribute('aria-label',skill.name+' · '+xp+' XP。经验来源：'+skill.source+'。用途：'+skill.purpose);
   if(xp>0)button.append(node('span',xp+' XP','chef-art-xp'));
  }
  returnButton.focus({preventScroll:true});
 }
 function chefSkillDetail(skill,back,notice){
  const p=panel(skill.name,'chef-profile',back,state.month,true);
  p.section.classList.add('career-chef','chef-approved-skills','chef-approved-detail');
  p.section.querySelector('.career-scene').remove();
  const xp=chefXP(skill.id),level=chefLevel(skill.id),maxed=level===5;
  const levelXP=maxed?100:xp%100;
  const progress=maxed?'500 XP · 已满级':levelXP+' / 100 XP';
  const stage=chefStage();
  const index=chefRequirements.findIndex((entry,idx)=>idx>=stage&&entry[skill.id]);
  const target=chefRequirements[index]?.[skill.id];
  const status=index>stage?'后续岗位':level>=target?'已达标':'尚未达标';

  const art=node('img');
  art.src='assets/career/restaurant/chef-detail-'+skill.id+'.webp';
  art.width=941;
  art.height=skill.id==='management'?1670:1672;
  art.alt='';
  const summary=node('div',null,'chef-detail-summary');
  summary.append(node('p','主厨路线 · '+state.job),
   node('p','当前进度 · Lv.'+level+' · '+progress),
   node('p',target?chefTransition(index)+' · 要求 Lv.'+target+' · '+status:'已任主厨。'),
   node('p','经验来源 · '+skill.source+'。'+skill.description));
  p.content.replaceChildren(art,summary);
  const addLabel=(text,part)=>p.content.append(node('span',text,'chef-detail-value chef-detail-'+part));
  if(stage>0)addLabel('主厨路线 · '+state.job,'role');
  if(level>0){
   addLabel('Lv.'+level,'level');
   addLabel(maxed?'已满级':'下一级 Lv.'+(level+1),'next');
  }
  if(xp>0){
   addLabel(progress,'xp');
   const fill=node('span',null,'chef-detail-fill');
   fill.style.width=(60*levelXP/100)+'%';
   fill.setAttribute('aria-hidden','true');
   p.content.append(fill);
  }
  const openingIndex=skill.id==='management'?1:0;
  if(index!==openingIndex){
   addLabel(target?chefTransition(index):'已任主厨','transition');
   addLabel(target?'要求 Lv.'+target:'—','target');
  }
  if(index!==openingIndex||status!==(openingIndex===1?'后续岗位':'尚未达标')){
   addLabel(target?status:'—','status');
  }

  const returnButton=p.button('',back);
  returnButton.className='chef-art-back';
  returnButton.setAttribute('aria-label','← 返回职业技能');
  const promotion=p.button('',()=>chefPromotion(()=>chefSkillDetail(skill,back),'返回'+skill.name));
  promotion.className='chef-detail-promotion';
  promotion.setAttribute('aria-label','查看全部晋升条件 →');
  const actions=node('div',null,'chef-detail-practice-entry');
  p.section.querySelector('.career-paper').append(actions);
  p.button('开始练习',
   ()=>chefPracticePage(skill,message=>chefSkillDetail(skill,back,message)),{parent:actions,primary:true});
  if(notice){p.message.textContent=notice;actions.append(p.message);}

  returnButton.focus({preventScroll:true});
 }
 function chefPromotionReady(index){
  const requirements=chefRequirements[index];
  return !!requirements&&chefStage()===index&&!state.retired&&!state.unemployedMonths&&
   Object.entries(requirements).every(([skill,required])=>chefLevel(skill)>=required)&&
   (index!==2||(H.cookingLevel(state)===5&&H.cookingCollection(state).length===H.recipes.length));
 }
 function queueChefPromotion(index,button,message,back){
  const blocked=jobChangeBlock(state);
  if(!chefPromotionReady(index)||blocked){
   message.textContent=blocked||'目前尚未满足晋升条件。';
   return;
  }
  const target=CHEF_STAGES[index+1];
  button.disabled=true;
  const result=R.atomic(state,()=>{
   state.pendingJobChange={from:state.job,effectiveMonth:state.month+1,
    offer:{name:target.job,annualSalary:target.annualSalary,weeklyHours:target.weeklyHours,chefPromotion:true}};
   return {};
  },save);
  if(!result.ok){button.disabled=false;message.textContent=result.reason;return;}
  render();
  back();
 }
 function pendingChefPromotion(){
  const pending=state.pendingJobChange;
  return pending?.from===state.job&&(pending.offer?.chefPromotion||pending.offer?.chefCompetition)?pending:null;
 }
 const chefRecipePurpose='餐厅要求把五道粤菜收录成作品集，用来检验主厨能否稳定掌握备料、调味和火候，并给团队示范。';
 function chefCompetition(back){
  const target=CHEF_STAGES[3],p=panel('主厨竞聘确认','chef-profile',back,state.month,true);
  p.section.classList.add('chef-competition-card');
  p.section.querySelector('.career-scene').remove();
  const card=node('div',null,'chef-competition-art');
  const art=node('img');
  art.src='assets/career/restaurant/chef-competition.webp?v=chef-promotion-crayon1';
  art.width=1024;
  art.height=1536;
  art.alt='主厨竞聘确认。副主厨晋升主厨，基础年薪 '+money(target.annualSalary)+'，每周 '+target.weeklyHours+' 小时。本月按副主厨待遇结算，下个游戏月起担任主厨。';
  card.append(art);
  const recipes=node('section',null,'chef-competition-recipes');
  recipes.append(node('h2','五道菜作品集'),node('p',chefRecipePurpose),
   node('p',H.recipes.map(({name})=>name).join('、')+'。'));
  // Printed portfolio block sits above the actions; retain its text for assistive technology.
  recipes.classList.add('chef-promotion-reading-text');
  p.content.replaceChildren(card,recipes,p.message);
  p.button('提交竞聘申请',button=>{
   queueChefPromotion(2,button,p.message,back);
  },{parent:card}).classList.add('chef-competition-submit');
  p.button('返回晋升条件',back,{parent:card}).classList.add('chef-competition-back');
  card.querySelector('button').focus({preventScroll:true});
 }
 function chefPromotion(back=career,backLabel='返回我的职业'){
  const p=chefSheet('晋升条件',back,backLabel);
  p.section.classList.add('chef-promotion-sheet');
  const frame=node('div',null,'chef-promotion-art');
  const art=node('img');
  art.width=1024;
  art.height=1536;
  art.alt='两次晋升达标后确认，主厨需提交竞聘。下个游戏月起生效。';
  frame.append(art);
  p.content.prepend(frame);
  const footer=node('div',null,'chef-promotion-art-footer');
  const backButton=p.button(backLabel,back,{parent:footer});
  backButton.classList.add('chef-promotion-art-back');
  if(backLabel!=='返回我的职业')backButton.classList.add('chef-promotion-art-back-context');
  art.onload=()=>{
   if(!p.valid())return;
   const focusWasOnBack=document.activeElement===p.content.querySelector('header button');
   const current=p.content.querySelector('.chef-promotion-current');
   frame.after(footer);
   if(current?.querySelector('button,.chef-promotion-pending')){
    current.classList.add('chef-promotion-has-action');
    if(current.querySelector('button'))footer.classList.add('chef-promotion-art-footer-secondary');
    footer.before(current);
   }
   p.section.classList.add('chef-promotion-illustrated');
   if(focusWasOnBack)backButton.focus({preventScroll:true});
  };
  art.src='assets/career/restaurant/chef-promotion-requirements.webp';
  const rowTops=[[27.9,32.5],[44.5,48.5,52.6],[64.4,68.1,71.9,75.5,79.3]];
  const addStatus=(top,label,met)=>{
   const badge=node('span',(met?'✓ ':'')+label,'chef-promotion-badge');
   if(met)badge.classList.add('chef-promotion-badge-met');
   badge.style.top=(top*1.5)+'cqw';
   badge.setAttribute('aria-hidden','true');
   frame.append(badge);
  };
  chefRequirements.forEach((requirements,index)=>{
   const box=p.box(chefTransition(index));
   if(index===2)box.querySelector('h2').append(node('small','竞聘资格'));
   const icon=node('span',null,'chef-skill-icon');
   icon.dataset.skill=chefSkills[index].id;
   icon.setAttribute('aria-hidden','true');
   box.prepend(icon);
   let rowIndex=0;
   for(const skill of chefSkills){
    const required=requirements[skill.id];
    if(!required)continue;
    const level=chefLevel(skill.id),met=level>=required;
    p.row(box,skill.name,'要求 Lv.'+required,met);
    addStatus(rowTops[index][rowIndex++],'Lv.'+level,met);
   }
   if(index===2){
    const cookingLevel=H.cookingLevel(state),recipes=H.cookingCollection(state).length;
    p.row(box,'厨艺 Lv.5','当前 Lv.'+cookingLevel,cookingLevel===5);
    p.row(box,'五道菜全部收录',recipes+' / '+H.recipes.length,recipes===H.recipes.length);
    addStatus(rowTops[2][3],'Lv.'+cookingLevel,cookingLevel===5);
    addStatus(rowTops[2][4],recipes+' / '+H.recipes.length,recipes===H.recipes.length);
   }
   const current=chefStage();
   if(current>index){
    box.append(node('p',current===index+1?'当前已担任'+CHEF_STAGES[current].job+'。':'该阶段已完成。'));
    return;
   }
   if(current!==index)return;
   box.classList.add('chef-promotion-current');
   const pending=pendingChefPromotion(),ready=chefPromotionReady(index);
   if(pending){
    box.append(node('p',index===2?'竞聘申请已提交':'已确认晋升为'+pending.offer.name,'chef-promotion-pending'));
    return;
   }
   if(!ready){
    box.append(node('p',index===2?'副主厨须满足以上全部条件，方可竞聘主厨。':'技能达标后可确认晋升。'));
    return;
   }
   const blocked=jobChangeBlock(state),message=node('p',blocked||'','chef-promotion-message');
   message.setAttribute('role','status');
   box.append(message);
   p.button(index===2?'申请竞聘主厨':'确认晋升为'+CHEF_STAGES[index+1].job,button=>{
    const reopen=()=>chefPromotion(back,backLabel);
    if(index===2)chefCompetition(reopen);
    else queueChefPromotion(index,button,message,reopen);
   },{parent:box,primary:true,disabled:!!blocked});
  });
 }
 function attachCareerBookRail(p){
  const viewport=p.section,rail=node('div',null,'book-rail'),thumb=node('div');
  rail.setAttribute('aria-hidden','true');
  rail.append(thumb);viewport.append(rail);
  function syncRail(){
   const range=viewport.scrollHeight-viewport.clientHeight;
   rail.hidden=range<=1;
   if(rail.hidden)return;
   const height=Math.max(32,rail.clientHeight*viewport.clientHeight/viewport.scrollHeight);
   thumb.style.height=height+'px';
   thumb.style.transform='translateY('+((rail.clientHeight-height)*Math.max(0,Math.min(1,viewport.scrollTop/range)))+'px)';
  }
  let grip=null;
  function dragRail(e){
   if(grip===null||e.pointerId!==grip.id)return;
   const travel=rail.clientHeight-thumb.offsetHeight;
   if(travel>0)viewport.scrollTop=(e.clientY-rail.getBoundingClientRect().top-grip.offset)*(viewport.scrollHeight-viewport.clientHeight)/travel;
  }
  rail.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return;
   rail.setPointerCapture(e.pointerId);
   grip={id:e.pointerId,offset:e.target===thumb?e.clientY-thumb.getBoundingClientRect().top:thumb.offsetHeight/2};
   dragRail(e);
  };
  rail.onpointermove=dragRail;
  rail.onlostpointercapture=()=>{grip=null;};
  viewport.addEventListener('scroll',syncRail,{passive:true});
  const resizeRail=new ResizeObserver(syncRail);
  resizeRail.observe(viewport);resizeRail.observe(p.content.parentElement);
  const previousCleanup=viewport._careerCleanup;
  viewport._careerCleanup=()=>{resizeRail.disconnect();previousCleanup?.call(viewport);};
  syncRail();
 }
 function serverSchedulePage(stage){
  const p=panel('每月工作安排','server-profile',career,state.month,true);
  p.section.classList.add('faculty-book','cook-book','server-book','shift-book');
  p.section.querySelector('.career-scene').remove();
  const header=p.content.querySelector('header');
  header.insertBefore(p.content.querySelector('h1'),header.lastChild);
  const hero=node('div',null,'shift-hero'),label=node('div'),name=node('strong');
  label.append(node('span',stage.job),name,node('span','基础时薪 '+money(state.salary/160).replace(/\.00$/,'')));
  hero.append(label);p.content.append(hero);
  const options=p.box('选择本月排班');
  options.querySelector('h2').append(node('small','每月可确认一次'));
  const t=currentCareerTime(),buttons=new Map();
  let selected;
  const positions=[660,810,961,1102,1250];
  SERVER_SHIFTS.forEach((shift,i)=>{
   const q=serverShiftQuote(stage,shift);
   const b=p.button('',()=>select(shift),{parent:options,disabled:!!q.reason});
   b.className='shift-choice';b.dataset.shift=shift.id;buttons.set(shift,b);
   const top=node('span',null,'shift-top'),icon=node('i'),check=node('span','✓','shift-check');
   icon.style.backgroundPositionY=((positions[i]-68)/1724*100)+'%';
   check.setAttribute('aria-hidden','true');
   top.append(icon,node('strong',shift.name),node('em','每周 '+shift.weekly+' 小时 · 小费 ×'+shift.tips.toFixed(2)),check);
   b.append(top);
   if(q.reason){b.append(node('small',q.reason));return;}
   const hours=node('span',null,'shift-hours');
   for(const [title,from,to] of [['月工时',t.monthlyWork,q.work],['自由时间',t.free,q.free]]){
    const item=node('span',title+' ');item.append(node('b',from+' → '+to+' 小时'));hours.append(item);
   }
   const grid=node('span',null,'shift-stats');
   for(const [key,title] of [['energy','能量'],['happiness','幸福度'],['stress','压力']]){
    const item=node('span',title),v=q.after[key],change=(v-state[key])*(key==='stress'?-1:1);
    item.append(node('b',state[key]+' → '+v,change>0?'gain':change<0?'loss':''));grid.append(item);
   }
   b.append(hours,grid);
  });
  const pay=p.box('本月预计收入');pay.classList.add('book-pay');
  pay.querySelector('h2').append(node('small','正常客流 · 税前'));
  const rows=node('div',null,'shift-income'),note=node('small',null,'shift-note');
  pay.append(rows,note);p.content.append(p.message);
  const confirm=p.button('确认本月安排',()=>{
   const result=confirmServerShift(stage,selected);
   if(!result.ok){p.message.textContent=result.reason;return;}
   render();career();
  },{primary:true});
  confirm.classList.add('shift-confirm');
  function select(shift){
   selected=shift;
   const q=serverShiftQuote(stage,shift);
   name.textContent=shift.name;
   buttons.forEach((b,item)=>b.setAttribute('aria-pressed',String(item===shift)));
   const dollars=n=>money(n).replace(/\.00$/,'');
   const range=base=>q.extra.map(x=>dollars(roundCash(x+base))).join(' – ');
   rows.replaceChildren();
   p.row(rows,'基础工资',dollars(q.wages.base));
   if(q.wages.overtime)p.row(rows,'加班费（32 小时 × '+dollars(q.wages.rate*1.5)+'）',dollars(q.wages.overtime));
   if(q.leave?.wages)p.row(rows,'已请假扣薪','−'+dollars(q.leave.wages));
   p.row(rows,'预计小费',range(0));p.row(rows,'预计合计',range(q.total));
   note.textContent=(q.adjustment?'已计入状态调整 '+(q.adjustment>0?'+':'')+q.adjustment+'%。':'')+(q.leave?.tips?'已扣除请假小费 '+dollars(q.leave.tips)+'。':'')+'月底小费随客流、能量和压力浮动。';
   p.message.textContent=q.reason||'确认后立即调整工时和状态，下月恢复正常排班。';confirm.disabled=!!q.reason;
  }
  select(SERVER_SHIFTS.find(x=>x.id==='normal'));
  attachCareerBookRail(p);
 }
 function serverCareer(stage){
  const p=panel('我的职业','server-profile',room,state.month,true);
  p.section.classList.add('faculty-book','cook-book','server-book');
  const header=p.content.querySelector('header');
  header.insertBefore(p.content.querySelector('h1'),header.lastChild);
  const scene=p.section.querySelector('.career-scene'),art=scene.querySelector('img');
  scene.className='book-scene';
  art.alt='服务员在前厅端着咖啡和草莓蛋糕';
  const title=node('div');
  title.append(node('span',RESTAURANT_CAREERS['restaurant-server'].label),node('strong',state.job),
   node('small',state.age+' 岁 · '+(state.education==='highschool'?'高中学历':EDU[state.education]?.name?.split(' / ')[0]||state.education)));
  scene.append(title);p.content.append(scene);
  const t=currentCareerTime(),recovery=isRecoveryMonth(state),leave=isMonthOnLeave(state)||recovery,weekly=scheduledCareerWeeklyHours(state);
  const plan=serverShift(state);
  const q=stage.bonus||leave?null:serverShiftQuote(stage,plan||SERVER_SHIFTS.find(x=>x.id==='normal'));
  const extra=q?.extra??stage.extra;
  const dollars=v=>money(v).replace(/\.00$/,'');
  const range=(pair,base=0)=>pair.map(n=>dollars(base+n)).join(' – ');
  // Existing saves and later job offers may have different contracted pay.
  const base=q?.total??state.salary,rate=state.salary/(stage.weeklyHours*4);
  const work=p.box('薪资与工时');work.classList.add('book-pay');
  work.querySelector('h2').append(node('small','税前'));
  if(leave)work.append(node('div',recovery?'康复中':'整月请假中','leave-flag'));
  const grid=node('div',null,'book-grid');
  for(const [icon,label,value] of [['coins','基础时薪',money(rate)],['calendar','本月工作',t.monthlyWork+' 小时'],['clock','自由时间',t.free+' 小时']]){
   const cell=node('div'),img=node('img');img.src='assets/education/progress-frame/'+icon+'.webp';img.alt='';
   cell.append(img,node('span',label),node('b',value));grid.append(cell);
  }
  work.append(grid,node('small','每周 '+weekly+' 小时　·　'+(leave?'岗位月薪 ':q?.wages.overtime?'含加班费月薪 ':'基础月薪 ')+dollars(base),'book-normal'));
  if(!stage.bonus&&!leave){
   const locked=state.serverSchedule?.month===state.month;
   const text=locked?(plan?plan.name+' · 小费 ×'+plan.tips.toFixed(2)+' · 已确认':'本月已确认排班'):'每月工作安排  ›';
   p.button(text,()=>serverSchedulePage(stage),{parent:work,disabled:locked||t.recoveryPending}).classList.add('shift-open');
  }
  const tips=p.box(stage.bonus?'绩效奖金':'我的小费');tips.classList.add('server-extra');
  tips.querySelector('h2').append(node('small',leave?(recovery?'康复中':'整月请假'):'正常营业 · 每月'));
  const amounts=node('div',null,'server-amounts'),jar=node('img'),detail=node('div');
  jar.src='assets/career/restaurant/server-tips.webp';jar.alt='';
  detail.append(node('strong',leave?'$0':range(extra)),node('small',leave?'请假期间无浮动收入':stage.bonus?'根据餐厅经营表现浮动':'随客流和服务表现浮动'));
  amounts.append(jar,detail);tips.append(amounts);
  const total=node('div',null,'server-total');
  total.append(node('span',leave?'本月税前收入':'预计税前月收入'),node('b',leave?money(calcMetrics().grossSalary):range(extra,base)));
  tips.append(total);
  const last=state.history?.at(-1);
  if(last?.serverPay){
   const actual=node('div',null,'server-total');
   actual.append(node('span','上月'+serverPayLabel(last.serverPay)+' · '+last.serverPay.scene),node('b',dollars(last.serverPay.amount)));
   tips.append(actual);
  }
  const track=p.box('前厅晋升路线');track.classList.add('book-track');
  track.querySelector('h2').append(node('small','基础时薪 · 每周工时'));
  for(const [i,item] of SERVER_STAGES.entries()){
   const row=node('div',null,'book-step'),label=node('strong',item.job);
   if(item===stage){row.classList.add('book-current');label.setAttribute('aria-current','step');label.append(node('small','当前'));}
   row.append(node('i',i+1),label,node('b',dollars(item.rate)+'/时 · '+item.weeklyHours+' 小时'));
   track.append(row);
  }
  const other=p.box('其他选择');
  p.button('查看其他工作机会',opportunities,{parent:other});
  p.button(state.pendingResignation?'已安排下个月离职':'申请辞职',resignation,{parent:other});
  p.button('返回房屋',room,{primary:true}).classList.add('book-home');
  header.querySelector('button').focus({preventScroll:true});
  attachCareerBookRail(p);
 }
 function chefCareer(){
  const role=RESTAURANT_CAREERS['restaurant-chef'];
  const p=panel('我的职业','chef-profile',room,state.month,true);
  p.section.classList.add('faculty-book','cook-book');
  p.section.querySelector('.career-scene').remove();
  const header=p.content.querySelector('header');
  header.insertBefore(p.content.querySelector('h1'),header.lastChild);
  const scene=node('div',null,'book-scene'),art=node('img');
  art.src='assets/career/restaurant/kitchen-break.png';art.alt='暖阳下，白帽厨师在厨房里端着备料碗';
  const title=node('div');
  title.append(node('span',role.label),node('strong',state.job),node('small',state.age+' 岁 · '+(state.education==='highschool'?'高中学历':EDU[state.education]?.name||'')));
  scene.append(art,title);p.content.append(scene);
  const time=currentCareerTime(),leave=isMonthOnLeave(state),working=!state.retired&&!state.unemployedMonths;
  const annual=state.annualSalary??state.salary*12;
  const work=p.box('薪资与工时');work.classList.add('book-pay');
  work.querySelector('h2').append(node('small','税前'));
  if(leave)work.append(node('div','整月请假中','leave-flag'));
  const cells=node('div',null,'book-grid');
  for(const [name,value,icon] of [[leave?'本月工资':'岗位月薪',money(leave?calcMetrics().grossSalary:working?state.salary:0),'coins'],['本月工作',time.monthlyWork+' 小时','calendar'],['自由时间',time.free+' 小时','clock']]){
   const cell=node('div'),img=node('img');img.src='assets/education/progress-frame/'+icon+'.webp';img.alt='';
   cell.append(img,node('span',name),node('b',value));cells.append(cell);
  }
  work.append(cells);
  const pay=money(working?annual:0).replace(/\.00$/,''),hours=leave?scheduledCareerWeeklyHours(state):time.weeklyHours;
  work.append(node('small','岗位年薪 '+pay+'　·　基础工时 '+hours+' 小时/周','book-normal'));
  if(leave)p.row(work,'岗位月薪',money(working?state.salary:0));
  const allowance=chefEducationAllowance(state);
  if(allowance&&!leave){
   p.row(work,'本月学历津贴','+'+money(allowance));
   p.row(work,'本月预计税前收入',money(state.salary+allowance));
  }
  const pending=pendingChefPromotion();
  if(pending)p.row(work,'晋升状态','下个游戏月起担任'+pending.offer.name);
  const growth=p.box('职业成长'),list=node('div',null,'book-grid book-skills');
  for(const skill of chefSkills){
   const item=node('div'),img=node('img');img.src='assets/career/restaurant/book-'+skill.id+'.svg';img.alt='';
   item.append(img,node('b',skill.name),node('span','Lv.'+chefLevel(skill.id)));list.append(item);
  }
  growth.append(list);
  p.button('职业技能',()=>chefSkillList(),{parent:growth});
  p.button('晋升条件',()=>chefPromotion(),{parent:growth});
  const track=p.box('主厨晋升路线');track.classList.add('book-track');
  track.querySelector('h2').append(node('small','税前基础待遇'));
  for(const [i,{job,weeklyHours,annualSalary}] of CHEF_STAGES.entries()){
   const row=node('div',null,'book-step'),label=node('strong',job),salary=node('b',money(annualSalary).replace(/\.00$/,'')+' / 年');
   if(job===state.job){row.classList.add('book-current');label.setAttribute('aria-current','true');label.append(node('small','当前'));}
   label.append(node('em',weeklyHours+' 小时/周 · '+careerTimeBudget(weeklyHours).baseMonthlyWork+' 小时/月'));
   salary.append(node('em',money(annualSalary/12)+' / 月'));
   row.append(node('i',String(i+1)),label,salary);track.append(row);
  }
  const other=p.box('其他选择');
  p.button('查看其他工作机会',()=>{close();openCareerMarket();},{parent:other});
  p.button(state.pendingResignation?'已安排下个月离职':'申请辞职',resignation,{parent:other});
  p.button('返回房屋',room,{primary:true}).classList.add('book-home');
  header.querySelector('button').focus({preventScroll:true});
  attachCareerBookRail(p);
 }
 // Shared career sheet. Keep the complete career records and secondary actions accessible.
 function career(){
  const s=state;
  if(s.retired||s.unemployedMonths||!s.job)return careerDetails();
  const server=SERVER_STAGES.find(stage=>stage.job===s.job);
  if(server)return serverCareer(server);
  const coffee=R.role(s.job),doctor=HospitalCareers.roleFor(s.job)==='doctor';
  const teaching=SchoolCareer.role(s.job),chef=chefStage();
  if(!coffee&&!doctor&&!teaching&&chef<0)return careerDetails();
  if(teaching&&showReadySchoolPromotion(career))return;
  if(coffee)coffeeCareerData();
  const p=panel('我的职业','career',room,s.month,true);
  const box=node('div',null,'folio'),t=currentCareerTime(),leave=isMonthOnLeave(s);
  const n=coffee?0:doctor?1:teaching?2:3;
  p.section.className='career-overlay folio-layer';
  p.section.replaceChildren(box);
  const el=(tag,cls,text,parent=box)=>{const item=node(tag,text,cls);parent.append(item);return item};
  const pic=(file,cls,parent)=>{const i=el('img',cls,null,parent);i.src=file;i.alt='';return i};
  const button=(name,fn,parent,cls)=>{const b=p.button(name,fn,{parent});b.className=cls;return b};
  const school=SchoolCareer,doc=HospitalCareers;
  const levelLabel=level=>typeof level==='number'?'Lv.'+level:level;
  const job=coffee?R.roles[coffee].name.split(' ')[0]:s.job.split(' / ')[0];
  const extras=[];
  let rank,roles,skillsData,heading,hint,cta,fn,now,total,sub,action,unit='个月',salary=s.salary;
  if(coffee){
   const income=coffeeMonthlyIncome(),next=R.next(s);
   rank=['barista','shiftLead','manager','partner'].indexOf(coffee);
   roles=['咖啡师','值班主管','店长','合伙人'];
   const service=R.skillLevel(s,'service'),xp=Math.floor(s.coffee.skills.service.xp);
   const specialty=id=>()=>{close();HobbyPages.detail(id,'',career)};
   skillsData=[
    ['拉花',R.specialty(s,'latte'),'latte',specialty('latte')],
    ['手冲咖啡',R.specialty(s,'pourOver'),'pourOver',specialty('pourOver')],
    ['顾客服务',service,'customer-service',()=>serviceSkill(service,service===5?xp+' XP · 已满级':xp+' / '+(service*100)+' XP')],
    ['管理技能',R.skillLevel(s,'management'),'management',()=>management('',career)]
   ].map(([name,lv,art,open])=>[name,lv,'assets/career-crayon/profile-reviewed/'+art+'.webp',open]);
   salary=income?.baseWages??salary;
   sub='本月小费　'+money(leave?0:income?.baseTips||0);
   if(coffee==='manager')sub+=' · 固定奖金 '+money(leave?0:income?.fixedBonus||0);
   const shop=CafeEquity.current(s),holdings=CafeEquity.position(s);
   if(next){
    const tenure=R.requirements(s).find(q=>q.id==='tenure');
    heading=tenure.label;now=tenure.value;total=tenure.target;
    hint=coffee==='barista'?'拉花或手冲 Lv.3 · 顾客服务 Lv.3 · 上司认可度 4':'晋升需同时满足技能和上司认可度要求';
    cta='查看'+R.roles[next].name.split(' ')[0]+'晋升条件';fn=()=>promotion();
   }else{
    heading=coffee==='manager'?'店长 · 门店经营':'合伙人 · 在店管理';
    hint='入股后可选择在店管理或由店长管理';
    if(CafeEquity.eligible(s)&&!shop?.shares&&!shop?.trade){
     cta='门店股权购买';fn=()=>CafeEquityPages.invitation();
    }else if(holdings.length){cta='我的股份';fn=()=>CafeEquityPages.holdings();}
    else {cta='查看岗位详情';fn=careerDetails;}
   }
   if(holdings.length&&cta!=='我的股份')extras.push(['我的股份',()=>CafeEquityPages.holdings()]);
  }else if(doctor){
   const stage=doc.stageFor(s);
   roles=stage.stages.map(j=>j.job.split(' / ')[0]);rank=stage.stages.indexOf(stage.current);
   skillsData=Object.entries(doc.doctorSkills).map(([key,v])=>[v.name,doc.doctorSkillLevel(doc.doctorSkillXP(s,key)),doc.path('doctor',v.thumbnail),()=>doctorSkillCard(key,()=>skills('career'))]);
   sub=rank===0?'住院培训 · 3 个游戏年':'岗位职责与执业资格';
   if(stage.next){
    heading=rank===0?'住院医师培训':job+'任职';
    now=s.hospitalService?.job===s.job?s.hospitalService.months||0:0;
    total=stage.current.months;
    const terms=stage.next.terms;
    hint=(stage.leadership?'竞聘':'转岗')+'年薪 '+money(terms.annualSalary).replace(/\.00$/,'')+' · 每周 '+terms.weeklyHours+' 小时';
    if(rank===0){
     // Reuse the original transaction, eligibility checks and save failure feedback.
     hospitalProgress(p);
     action=p.content.lastElementChild.querySelector('button');
     if(now<total)action.textContent='独立执业医生 · 还需 '+(total-now)+' 个月';
    }else{
     cta=stage.leadership?'查看科室负责人竞聘':'查看晋升与提前评审';
     fn=careerDetails;
    }
   }else{
    heading=job;hint='已达到医生路线最高职级';cta='查看岗位职责';fn=careerDetails;
   }
  }else if(teaching){
   roles=['小学教师','资深小学教师','年级组长','副校长','校长'];
   rank=school.stages.indexOf(teaching);
   salary=roundCash(s.salary+school.skillAllowance(s)+school.doctorateAllowance(s)+school.transferRaise(s));
   skillsData=[['教学设计','instruction'],['沟通协调','communication'],['学校管理','administration']].map(([name,key])=>{
    const locked=key==='administration'&&rank===0;
    return [name,locked?'待解锁':school.level(s,key),'assets/school-career/work-'+key+'.webp',locked?()=>skills('career'):()=>schoolSkillDetail(key,()=>skills('career'))];
   });
   const review=school.reviewTasks(s).length>0,management=school.reviewType(s)==='management';
   sub=review?'年度'+(management?'管理':'教学')+'考核 · 本学年 '+school.reviewMonths(s)+' / '+school.reviewRequiredMonths+' 个月':'岗位详情与职业历程';
   if(teaching.months){
    heading=job+'任职';now=school.entry(s).months||0;total=teaching.months;
    hint=review?'年度考核 · 每年 5 月结算':'教育领导资格评估 · 副校长岗位面试';
    cta='查看'+roles[rank+1]+'晋升条件';fn=()=>schoolPromotion();
    if(rank===3)extras.push(['全校改进项目',schoolProject]);
   }else{
    heading=job;hint='已达到小学教师路线最高职级';cta='职业历程';fn=schoolHistory;
    if(s.schoolCareer?.campusProject||s.schoolCareer?.latestCampusProject)extras.push(['校庆募捐工程',careerDetails]);
   }
  }else{
   rank=chef;roles=CHEF_STAGES.map(j=>j.job);
   skillsData=chefSkills.map(v=>[v.name,chefLevel(v.id),'assets/career/restaurant/book-'+v.id+'.svg',()=>chefSkillDetail(v,()=>chefSkillList())]);
   const req=Object.entries(chefRequirements[rank]||{}),pending=pendingChefPromotion();
   const allowance=chefEducationAllowance(s);
   sub='岗位年薪　'+money(s.annualSalary??s.salary*12).replace(/\.00$/,'');
   if(allowance)sub+=' · 学历津贴 +'+money(allowance);
   heading=rank===3?'满级职业技能':'晋升技能已达标';unit='项';
   now=rank===3?skillsData.filter(v=>v[1]===5).length:req.filter(([id,min])=>chefLevel(id)>=min).length;
   total=rank===3?3:req.length;
   hint=rank===3?'已达到主厨路线最高职级':rank===2?'另需烹饪 Lv.5 并收集全部菜谱':req.map(([key,min])=>chefSkills.find(v=>v.id===key).name+' Lv.'+min).join(' · ');
   if(pending)hint='下个游戏月起担任'+pending.offer.name;
   cta=rank===3?'查看职业技能':'查看'+roles[rank+1]+'晋升条件';fn=rank===3?()=>chefSkillList():()=>chefPromotion();
  }
  const hero=el('div','hero h'+n);
  pic(['assets/career-crayon/profile-reviewed/barista.webp','assets/career/hospital/doctor/profile-reviewed.webp','assets/school-career/work-classroom.webp','assets/career/restaurant/kitchen-break.png'][n],'art',hero);
  const back=button('← 返回',room,hero,'bk');
  const info=el('div','info',null,hero);
  pic(['assets/career-crayon/profile-reviewed/latte.webp','assets/education/progress-frame/check.webp','assets/education/progress-frame/books.webp','assets/career/restaurant/book-cooking.svg'][n],'mark',info);
  el('strong','title','我的职业',info);
  const degree={highschool:'高中',associate:'副学士',bachelor:'本科',master:'硕士',doctorate:'博士',professional:doctor?'医学博士（MD/DO）':'专业学位'}[s.education]||EDU[s.education]?.name||'—';
  for(const [a,b] of [['当前岗位',job],['学历',degree],['日期',date(s.month)]]){
   const l=el('div','idrow',null,info);el('span','',a,l);el('b','',b,l);
  }
  const pay=el('div','pay');
  const details=button(sub+'  ›',careerDetails,pay,'sub');
  if(sub.length>23)details.classList.add('long');
  details.setAttribute('aria-label',sub+'，查看岗位详情');
  if(leave)el('div','status','整月请假中 · 岗位月薪 '+money(salary),pay);
  const weekly=leave?scheduledCareerWeeklyHours(s):t.weeklyHours;
  for(const [i,[name,value]] of [[leave?'本月工资':'税前月薪',money(leave?calcMetrics().grossSalary:salary)],['基础工时',weekly+' 小时/周'],['本月工作',t.monthlyWork+' 小时'],['本月自由时间',t.free+' 小时']].entries()){
   const l=el('div','payline',null,pay);el('i','sign sign'+i,null,l);el('span','',name,l);el('b','',value,l);
  }
  if(s.pendingJobChange)el('div','status','下个月入职 · '+s.pendingJobChange.offer.name,pay);
  const sk=el('div','skillbox');
  const skillTitle=button('',()=>skills('career'),sk,'strip strip1');
  skillTitle.setAttribute('aria-label','查看职业技能');
  const list=el('div','tilelist count'+skillsData.length,null,sk);
  for(const [name,lv,src,open] of skillsData){
   const tile=button('',open,list,'tile');
   pic(src,'',tile);el('b','',name,tile);el('span','',levelLabel(lv),tile);
  }
  const grade=el('div','grade');
  const route=button('',careerDetails,grade,'strip strip2');
  route.setAttribute('aria-label','职业发展与岗位详情');
  const steps=el('div','steps steps'+roles.length,null,grade);
  for(const [i,name] of roles.entries()){
   const step=el('div','step'+(i===rank?' here':''),null,steps);
   if(i===rank)step.setAttribute('aria-current','step');
   const avatar=el('div','man',null,step);avatar.style.backgroundPosition=(i*25)+'% '+(n*100/3)+'%';
   el('b','',name,step);
   if(i<roles.length-1)el('i','arr'+(coffee&&i===2?' equity':''),coffee&&i===2?'入股':'→',step);
  }
  el('div','summary',heading+(total?'　'+Math.min(now,total)+' / '+total+' '+unit:''),grade);
  if(total)el('div','fill',null,el('div','meter',null,grade)).style.width=Math.min(100,now*100/total)+'%';
  el('div','hint',hint,grade);
  if(action){action.className='go';grade.append(action,p.message);}
  else button(cta,fn,grade,'go');
  for(const [name,open] of extras)button(name,open,grade,'extra');
  const foot=el('div','foot');
  button('查看其他工作机会',doctor?opportunities:()=>{close();openCareerMarket();},foot,'');
  button(s.pendingResignation?'已安排下个月离职':'申请辞职',resignation,foot,s.pendingResignation?'scheduled':'');
  button('返回房屋',room,foot,'');
  window.showRoomBehindPanel?.();
  back.focus({preventScroll:true});
 }
 function careerDetails(){
  if(['房产经纪人助理','持牌房产经纪人','资深房产经纪人','经纪团队负责人','房地产经纪公司负责人'].includes(state.job)&&!state.retired&&!state.unemployedMonths&&window.createAgentOffice){
   close();clearModals();
   const owner=state,chosen=slot,cycle=state.month,role=state.job;
   const office=window.createAgentOffice({
    src:'assets/career/real-estate/office.webp',profile:()=>({date:date(cycle)}),
    valid:()=>active===office&&state===owner&&slot===chosen&&state.month===cycle&&state.job===role&&!state.retired&&!state.unemployedMonths,
    exit:room,market:opportunities,resign:resignation
   });
   active=office;return;
  }
  if(chefStage()!==-1)return chefCareer();
  const hospital=window.HospitalCareers.roleFor(state.job);if(hospital)return hospitalCareer(hospital);if(SchoolCareer.role(state.job)){if(showReadySchoolPromotion(schoolWork))return;return schoolWork();}coffeeCareerData();const k=R.role(state.job),p=panel('我的职业','career',room,state.month,true),work=p.box('工作'),x=coffeeMonthlyIncome();work.classList.add('career-job-summary');if(k)careerLeaveNotice(work);  const delegated=window.CafeEquity?.position(state).find(a=>a.shares===CafeEquity.controlShare&&!a.managing&&!CafeEquity.isStoreManager(state,a.id));
  const ownerOnly=delegated&&!state.job;
  if(ownerOnly){
   p.section.classList.add('owner-preview','career-approved-profile');
   const scene=p.section.querySelector('.career-scene');
   scene.querySelector('img').src='assets/career-learning-20261115/cafe-storefront-equity.webp';
   const intro=node('div',null,'owner-intro');
   intro.append(node('strong','咖啡店合伙人'),node('span','门店由店长管理'),node('span','无需到店排班'));
   scene.append(intro);
   work.querySelector('h2').textContent='持股与分红';
   const last=delegated.months?.[state.month-1];
   const summary=node('div',null,'owner-summary');
   for(const [title,value] of [['持股比例',delegated.shares+'%'],['上月分红到账',last?money(last.dividend):'暂无结算记录']]){
    const cell=node('div');cell.append(node('span',title),node('strong',value));summary.append(cell);
   }
   work.append(summary);
  }else{
p.row(work,'岗位',state.job||'未就业');p.row(work,'工资',money(k&&isMonthOnLeave()?0:x?.baseWages??(state.job&&!state.retired&&!state.unemployedMonths?state.salary:0))+'/月');p.row(work,'时间',k&&isMonthOnLeave()?'0小时':state.job&&!state.retired?(state.workHoursPerWeek||R.roles[k]?.weekly||40)+'小时/周':'—');p.row(work,'小费',money(k&&isMonthOnLeave()?0:x?.baseTips||0)+'/月');
  if(state.pendingJobChange)p.row(work,'下个月入职',state.pendingJobChange.offer.name);
  if(delegated)work.append(node('div','咖啡店合伙人 · 持股 '+delegated.shares+'% · 由店长管理','owner-other'));
  }
  if(k==='manager')p.section.classList.add('career-store-manager');
  if(k==='manager'&&x){
   const bonus=isMonthOnLeave(state)?0:x.fixedBonus;
   const line=node('div',null,'manager-bonus');
   line.append(node('span','固定奖金'),node('small',isMonthOnLeave(state)?'本月休假':bonus?'本月暂无缺席':'本月有缺席'),node('strong',money(bonus)+'/月'));
   work.append(line);
  }
  if(window.CafeEquityPages){
   const position=CafeEquity.position(state);
   if(CafeEquity.eligible(state)&&!CafeEquity.current(state)?.shares&&!CafeEquity.current(state)?.trade)p.button('门店股权购买',CafeEquityPages.invitation,{parent:work}).classList.add('career-equity-entry');
   if(position.length)p.button('我的股份',()=>CafeEquityPages.holdings(),{parent:work});
  }
  if(k){
   p.section.classList.add('career-approved-profile');
   p.section.querySelector('.career-scene img').src='assets/career-crayon/profile-reviewed/'+k+'.webp';
  }
  const growth=p.box('职业成长'),list=node('div',null,'career-skill-list');growth.classList.add('career-growth-options');growth.append(list);
  const serviceLevel=R.skillLevel(state,'service'),serviceXP=Math.floor(state.coffee.skills.service.xp);
  const serviceProgress=serviceLevel===5?serviceXP+' XP · 已满级':serviceXP+' / '+(serviceLevel*100)+' XP';
  const managementXP=Math.floor(state.coffee.skills.management.xp);
  const entries=['latte','pourOver'].map(id=>[
   H.activities[id].name,R.specialty(state,id),H.xp(state,id)+' XP',id,
   ()=>{close();HobbyPages.detail(id,'',career);}
  ]);
  entries.push(['顾客服务',serviceLevel,serviceProgress,'customer-service',()=>serviceSkill(serviceLevel,serviceProgress)]);
  entries.push(['管理技能',R.skillLevel(state,'management'),managementXP+' / 400 XP','management',()=>management('',career)]);
  for(const [name,level,experience,art,open] of entries){
   const entry=p.button('',open,{parent:list});entry.classList.add('career-skill-entry');
   const illustration=node('img',null,'career-skill-illustration');
   illustration.src='assets/career-crayon/'+(k||ownerOnly?'profile-reviewed/':'')+art+'.webp';illustration.alt='';
   const summary=node('span',null,'career-skill-summary');
   summary.append(node('strong',name),node('small',experience));
   const rank=node('span','Lv. '+level,'career-skill-level');
   const arrow=node('span','›','career-skill-arrow');arrow.setAttribute('aria-hidden','true');
   entry.append(illustration,summary,rank,arrow);
  }
  if(R.next(state))p.button('查看晋升条件',promotion,{parent:growth});const other=p.box('其他选择');p.button('查看其他工作机会',()=>{close();openCareerMarket();},{parent:other});if(!ownerOnly)p.button(state.pendingResignation?'已安排下个月离职':'申请辞职',resignation,{parent:other,disabled:!state.job});p.button('返回房屋',room).classList.add('career-back');
  window.showRoomBehindPanel?.();
  p.section.classList.add('career-story-profile');
  compactCareer(p);
  if(k||ownerOnly)p.section.querySelector('.career-paper').append(p.content.querySelector('.career-back'));
 }
 function serviceSkill(level,experience){
  return HobbyPages.skill({id:'service',title:'顾客服务',back:career,backLabel:'返回我的职业',
   level,xp:Math.floor(state.coffee.skills.service.xp),max:level===5?400:level*100,
   progressText:experience,note:'经验来源 · 日常工作'});
 }
 function schoolWork(){
  const S=SchoolCareer,working=S.working(state),p=panel('我的职业','school',room);
  const allowance=S.skillAllowance(state),monthlySalary=working?roundCash(state.salary+allowance+S.doctorateAllowance(state)+S.transferRaise(state)):0;
  function schoolPayDetails(){
   const doctorate=S.doctorateAllowance(state),transfer=S.transferRaise(state),stipend=S.role(state.job).allowance;
   if(!working||!(doctorate||transfer||stipend||allowance))return;
   const pay=p.box(isMonthOnLeave()?'常规工资明细':'工资明细');
   if(allowance)p.row(pay,'技能津贴','+'+money(allowance)+' / 月');
   if(stipend)p.row(pay,'年级组长岗位津贴','+'+money(stipend/12)+' / 月');
   if(doctorate)p.row(pay,'博士学历津贴','+'+money(doctorate)+' / 月');
   if(transfer)p.row(pay,'换校基础工资增幅','+'+money(transfer)+' / 月');
  }
  if(state.job==='小学校长'){
   const box=p.box('工作'),time=currentCareerTime();careerLeaveNotice(box,monthlySalary);
   p.row(box,'岗位',state.job);
   p.row(box,'基础年薪',working?money(S.role(state.job).base)+'/年':'—');
   p.row(box,'本月工作时间',time.monthlyWork+' 小时');
   p.row(box,'本月自由时间',time.free+' 小时');
   schoolPayDetails();
   const pendingProject=state.schoolCareer?.campusProject,completedProject=state.schoolCareer?.latestCampusProject;
   if(pendingProject||completedProject){
    const projects=p.box('校庆募捐工程');
    if(pendingProject)p.row(projects,pendingProject.kind==='track'?'翻新并扩大操场':'改造饭堂并安装空调',
     '已排期 · 第 '+coffeeCalendar(pendingProject.dueMonth).year+' 年 8 月看完工回执');
    if(completedProject)p.button('查看最近完工回执',()=>{
     close();
     SchoolMapCards.showCampusProject(completedProject,career);
    },{parent:projects});
   }
   const growth=p.box('职业成长');
   growth.append(node('p','已达到本职业最高岗位'));
   p.button('职业历程',schoolHistory,{parent:growth});
   p.button('查看其他工作机会',()=>{close();openCareerMarket();});
   p.button('申请辞职',resignation);
   p.button('返回房屋',room,{primary:true});
   compactCareer(p);
   return;
  }
  p.section.classList.add('faculty-book');
  p.section.querySelector('.career-scene').remove();
  const header=p.content.querySelector('header');
  header.insertBefore(p.content.querySelector('h1'),header.lastChild);
  const art=node('img',null,'book-scene');
  art.src='assets/school-career/work-classroom.webp';art.alt='小学教师在教室里备课';
  p.content.append(art);
  const leave=isMonthOnLeave(state),t=currentCareerTime();
  const work=p.box('工作');work.classList.add('book-pay');
  work.querySelector('h2').append(node('b',state.job));
  if(leave){
   const flag=node('div','整月请假中','leave-flag');work.append(flag);
  }
  const cells=node('div',null,'book-grid');
  for(const [name,value,icon] of [['本月工资',money(leave?calcMetrics().grossSalary:monthlySalary),'coins'],['本月工作',t.monthlyWork+' 小时','calendar'],['自由时间',t.free+' 小时','clock']]){
   const cell=node('div'),img=node('img');img.src='assets/education/progress-frame/'+icon+'.webp';img.alt='';
   cell.append(img,node('span',name),node('b',value));cells.append(cell);
  }
  work.append(cells);
  if(leave)work.append(node('small','岗位月薪 '+money(monthlySalary)+'　·　原定工时 '+scheduledCareerWeeklyHours(state)+' 小时/周','book-normal'));
  schoolPayDetails();
  const growth=p.box('职业成长'),list=node('div',null,'book-grid book-skills');
  for(const [id,name] of [['instruction','教学设计'],['communication','沟通协调'],['administration','学校管理']]){
   const item=node('div'),img=node('img');img.src='assets/school-career/work-'+id+'.webp';img.alt='';
   item.append(img,node('b',name),node('span',id==='administration'&&state.job==='小学教师'?'待解锁':'Lv.'+S.level(state,id)));
   list.append(item);
  }
  growth.append(list);
  p.button('职业技能',()=>skills('career'),{parent:growth,disabled:!working});
  p.button('晋升条件',()=>schoolPromotion(),{parent:growth,disabled:!working});
  if(working&&S.reviewTasks(state).length)schoolReviewEntry(p);
  if(working&&state.job==='小学副校长')p.button('全校改进项目 · '+Number(S.projectProgress(state)===3)+'/1',schoolProject);
  const track=p.box('小学教师晋升路线');track.classList.add('book-track');
  track.querySelector('h2').append(node('small','基础年薪'));
  for(const [i,{name,base,allowance=0}] of S.stages.entries()){
   const row=node('div',null,'book-step'),label=node('strong',name);
   if(name===state.job){row.classList.add('book-current');label.append(node('small','当前'));}
   row.append(node('i',String(i+1)),label,node('b',money(base+allowance).replace(/\.00$/,'')));
   if(allowance)label.append(node('em','含岗位津贴 '+money(allowance).replace(/\.00$/,'')+'/年'));
   track.append(row);
  }
  p.button('职业历程',schoolHistory,{parent:track});
  const other=p.box('其他选择');
  p.button('查看其他工作机会',()=>{close();openCareerMarket();},{parent:other});
  p.button(state.pendingResignation?'已安排下个月离职':'申请辞职',resignation,{parent:other});
  p.button('返回房屋',room,{primary:true}).classList.add('book-home');
  header.querySelector('button').focus({preventScroll:true});
  attachCareerBookRail(p);

 }
 function schoolSkillDetail(id,back,notice=''){
  const S=SchoolCareer,skill=S.skills[id],job=state.job;
  if(!S.working(state)||(id==='administration'&&job==='小学教师'))return back();
  const xp=S.xp(state,id),level=S.level(state,id),maxed=level===S.thresholds.length;
  const blocked=S.practiceBlock(state,id);
  const allowance=S.skillAllowanceForXP(xp),next=S.allowanceMilestones.find(m=>m.xp>xp);
  const hints=['现金 '+money(state.cash)+' · 自由时间 '+currentCareerTime().free+'小时 · 能量 '+Math.round(state.energy)];
  if(!blocked)hints.push('本月可练习 1 次');
  if(next){
   const monthly=S.skillAllowanceForXP(next.xp);
   hints.push('再获 '+(next.xp-xp)+' XP，月津贴 '+money(allowance)+' → '+money(monthly));
  }else if(allowance)hints.push('本项技能津贴每月 +'+money(allowance));
  if(id==='administration'&&job==='资深小学教师')hints.push('升副校长需要学校管理 Lv.3');
  close();
  return HobbyPages.skill({id,art:'assets/school-career/skills-detail-'+id+'.webp',title:skill.name,
   back,backLabel:'返回职业技能',level,xp,max:S.thresholds[level]??S.thresholds.at(-1),
   progressText:maxed?'已满级':'',
   stats:[['费用',money(0)],['自由时间','−'+skill.hours+'小时'],['能量','−2'],
    [skill.name+'经验',maxed?'已满级':'+'+Math.min(S.practiceXP,S.thresholds.at(-1)-xp)+' XP']],
   note:hints.join(' · '),notice:maxed?'':notice||blocked,action:'开始练习',disabled:!!blocked,
   confirm(){
    if(state.job!==job)return '岗位已变化，请重新打开。';
    const block=S.practiceBlock(state,id);
    if(block){schoolSkillDetail(id,back);return;}
    if(!S.practice(state,id))return '保存失败，本次练习已全部撤回，请重试。';
    const increase=S.skillAllowanceForXP(S.xp(state,id))-allowance;
    render();
    schoolSkillDetail(id,back,increase?'下次发薪起每月多领 '+money(increase)+'。':'本次练习已保存。');
   }});
 }
 function schoolArtwork(p,id,description){
  const img=node('img');
  img.src='assets/school-career/'+id+'.webp';
  img.alt=description;
  img.style.cssText='display:block;width:100%;height:auto;border-radius:12px';
  p.content.append(img);
 }
 function schoolHistory(){
  const p=panel('职业历程','school',career);
  if(state.job==='小学校长')schoolArtwork(p,'approved-history','小学教师至小学校长的职业路线');
  else p.row(p.box('小学教师职业线'),'当前岗位',state.job);
  const history=Object.values(state.schoolCareer?.reviewHistory??{}).sort((a,b)=>b.year-a.year);
  if(history.length){
   const box=p.box('历年考核');
   for(const review of history)p.row(box,'第 '+review.year+' 学年 · '+review.job,
    review.rating+(review.bonus?' · 税前绩效奖 '+money(review.bonus):''));
  }
  p.button('返回职业页',career);
  compactCareer(p,true);
 }
 function schoolReviewEntry(p){
  const S=SchoolCareer,management=S.reviewType(state)==='management';
  const label=management?'管理跟进':'教学改进';
  const box=p.box(management?'年度管理考核':'年度教学考核');
  box.classList.add('book-review');
  box.querySelector('h2').append(node('small','每年 5 月结算'));
  box.append(node('div','考核学年　6 月至次年 5 月','book-year'));
  const months=S.reviewMonths(state),goal=S.excellence(state);
  function progress(name,now,max,unit){
   const line=p.row(box,name,now+' / '+max+' '+unit);
   line.classList.add('book-count');
   const meter=node('div',null,'book-meter'),fill=node('div');
   fill.style.width=Math.min(100,100*now/max)+'%';meter.append(fill);box.append(meter);
  }
  progress(management?'日常管理':'日常教学',months,S.reviewRequiredMonths,'个月');
  box.append(node('small','正常上班时自动记录','book-auto'));
  const task=S.reviewTasks(state)[S.improvement(state)?.index]?.[0];
  p.row(box,label,task?'已完成 · '+task:'本学年待完成');
  const check=S.requirements(state).find(([name])=>name.startsWith('年度'));
  if(check)p.row(box,'晋升所需考核',check[1]);
  const prize=node('div',null,'book-prize');
  p.row(prize,'年度绩效奖','税前 '+money(goal.bonus));
  prize.append(node('small','年度考核合格且以下技能达标后发放'));
  for(const target of goal.targets)p.row(prize,target.name+' Lv.'+target.level,target.xp>=target.target?'已达标 ✓':target.xp+' / '+target.target+' XP');
  box.append(prize);
  p.button(label,schoolImprovement,{parent:box});
  if(state.schoolCareer?.latestReview)p.button('查看最近考核结果',()=>schoolReviewResult(state.schoolCareer.latestReview,career),{parent:box});

 }
 function schoolPaintedCard(p,asset,alt){
  p.section.classList.add('school-painted-improvement');
  p.section.querySelector('.career-scene').remove();
  const card=node('div',null,'school-improvement-art');
  const img=node('img');
  img.src='assets/school-career/'+asset+'.webp';
  img.alt=alt;
  card.append(img);
  p.content.replaceChildren(card);
  return card;
 }
 function improvementHit(p,card,label,action,[x,y,w,h]){
  const button=p.button('',action,{parent:card});
  button.setAttribute('aria-label',label);
  button.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%';
  button.classList.add('school-improvement-hit');
  return button;
 }
 function teachingReviewValue(card,region,value,size){
  const field=paintedValue(card,region,value);
  field.classList.add('school-teaching-review-value');
  field.style.fontSize=size+'cqw';
 }
 function schoolImprovement(notice=''){
  const S=SchoolCareer,management=S.reviewType(state)==='management',job=state.job,month=state.month;
  const label=management?'管理跟进':'教学改进';
  const p=panel(label,'school',career),done=S.improvement(state);
  const tasks=S.reviewTasks(state),blocked=S.improvementBlock(state);
  const workTime='计入上班时间，不额外扣自由时间';
  const attendance='有效任职 '+S.reviewMonths(state)+' / '+S.reviewRequiredMonths+' 个月';
  function choose(i){
   if(S.improvementBlock(state))return schoolImprovement();
   const [title,description]=tasks[i];
   const q=panel(title,'school',schoolImprovement);
   const confirm=()=>{
    if(state.job!==job||state.month!==month)return career();
    if(S.improve(state,i))schoolImprovement('已完成。');
    else q.message.textContent=S.improvementBlock(state)||'本次未保存，请重试。';
   };
   if(!management){
    const card=schoolPaintedCard(q,'teaching-review-task-'+i,title+'。'+description+' '+workTime+'。本学年教学改进。');
    teachingReviewValue(card,[65,74,26.2,6.4],'0/1 → 1/1',4);
    improvementHit(q,card,'返回',schoolImprovement,[5.8,5.2,16,6]);
    improvementHit(q,card,'返回选择',schoolImprovement,[6,86.1,41.8,7.9]).focus({preventScroll:true});
    improvementHit(q,card,'确认执行',confirm,[50.2,86.1,43.8,7.9]);
   }else{
    q.content.append(node('p',description),q.message);
    q.row(q.content,'工时安排',workTime);
    q.row(q.content,'本学年'+label,'0/1 → 1/1');
    q.button('确认执行',confirm,{primary:true});
    q.button('返回选择',schoolImprovement);
    compactCareer(q,true);
   }
   if(!management)q.content.append(q.message);
  }
  if(management&&!done&&!blocked){
   const card=schoolPaintedCard(p,'approved-management-menu',
    '年度管理考核。日常管理随上班自动记录。管理跟进本学年 0/1，任选一项。'+workTime+'。');
   paintedValue(card,[5,51.4,90,3.1],workTime).classList.add('school-task-work-time');
   const reviews=S.requirements(state).find(([name])=>name==='年度管理考核');
   paintedValue(card,[82,78,10,3.4],reviews?.[1].match(/^(\d+) /)?.[1]+'/2');
   paintedValue(card,[74,86.4,11,3.4],Number(S.projectProgress(state)===3)+'/1');
   p.content.prepend(node('p',attendance,'school-review-attendance'));
   if(S.schoolYear(state)>0)paintedValue(card,[78,2,19,4.5],'第 '+(S.schoolYear(state)+1)+' 学年');
   improvementHit(p,card,'返回职业页',career,[3,2,20,5]).focus({preventScroll:true});
   for(const [i,[title]] of tasks.entries())improvementHit(p,card,title,()=>choose(i),[74,55.5+i*7.1,20,4.6]);
   improvementHit(p,card,'全校改进项目',schoolProject,[2,84.5,96,7]);
   improvementHit(p,card,'返回房屋',room,[28,92.7,44,6.5]);
   return;
  }
  if(!management&&!done&&!blocked){
   const card=schoolPaintedCard(p,'teaching-review-menu','年度教学考核。日常教学随上班自动记录。教学改进任选一项。'+workTime+'。学年末自动评定。');
   p.content.prepend(node('p',attendance,'school-review-attendance'));
   teachingReviewValue(card,[79,4,14.6,4.2],'第 '+(S.schoolYear(state)+1)+' 学年',3);
   teachingReviewValue(card,[62,34.8,29.4,4],job,3.25);
   teachingReviewValue(card,[67,47.8,24.2,4],'本学年 0/1',3.45);
   improvementHit(p,card,'返回职业页',career,[5.8,3.9,16,4.5]).focus({preventScroll:true});
   for(const [i,[title]] of tasks.entries())improvementHit(p,card,title,()=>choose(i),[75.9,61.9+i*8.425,15.2,4.2]);
   improvementHit(p,card,'返回房屋',room,[24.2,91.4,51.6,5.2]);
   return;
  }
  if(!management&&done&&tasks[done.index]){
   const card=schoolPaintedCard(p,'teaching-review-done-'+done.index,
    '教学改进。已完成 · '+tasks[done.index][0]+'。学年末自动评定。');
   p.content.prepend(node('p',attendance,'school-review-attendance'));
   teachingReviewValue(card,[74,5.4,19.5,6],date(state.month),3);
   teachingReviewValue(card,[75,69,16.2,6.6],'1/1',4.65);
   improvementHit(p,card,'返回',career,[5.8,5.7,16,6.5]);
   improvementHit(p,card,'返回职业页',career,[24.2,85.9,51.6,8.4]).focus({preventScroll:true});
   return;
  }
  if(typeof notice==='string'&&notice)p.content.append(node('p',notice));
  p.content.append(node('p','本学年 '+Number(!!done)+'/1 · 学年末自动评定'));
  if(done)p.content.append(node('p','已完成 · '+tasks[done.index][0]));
  else if(blocked)p.content.append(node('p',blocked));
  p.button('返回职业页',career);
  compactCareer(p,true);
 }
 function schoolReviewResult(result,back){
  const management=result.type==='management',label=management?'管理':'教学';
  const dismiss=()=>{close();back();};
  const p=panel('年度'+label+'考核','school',dismiss);
  const box=p.box('第 '+result.year+' 学年');
  p.row(box,'日常'+label,result.months==null?(result.daily?'已完成':'未完成'):
   result.months+' / '+result.requiredMonths+' 个月');
  p.row(box,management?'管理跟进':'教学改进',result.task?'已完成 · '+result.task:'未完成');
  p.row(box,'考核结果',result.rating??(result.passed?'合格':'未合格'),result.passed);
  for(const target of result.targets??[])p.row(box,'奖金条件 · '+target.name,
   target.xp>=target.target?'已达标 ✓':target.xp+' / '+target.target+' XP');
  if(result.bonus){
   const award=state.schoolCareer?.annualAwards?.['school-'+(result.year-1)];
   const status=award?.paidMonth!=null?'已发放':award?.forfeitedMonth!=null?'离职后不再发放':'随下次发薪结算';
   p.row(box,'年度绩效奖','税前 '+money(result.bonus)+' · '+status);
  }
  const total=result.total;
  if(total!=null)p.row(box,'晋升进度',total+'/'+result.target);
  p.button('继续',dismiss,{primary:true});
  compactCareer(p,true);
 }
 function paintedValue(card,region,value){
  const [x,y,w,h]=region,field=node('span',value,'school-painted-value');
  field.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%';
  card.append(field);
  return field;
 }
 function schoolProject(){
  const S=SchoolCareer,progress=S.projectProgress(state),job=state.job,month=state.month;
  const p=panel('全校改进项目','school',career);
  const card=schoolPaintedCard(p,'approved-project',
   '全校改进项目：早上第一节课，谁还没到？按月完成查原因、试办法、看结果。');
  if(progress){
   paintedValue(card,[35,45.2,10,3.4],progress+'/3');
   paintedValue(card,[84.5,45.2,10,3.4],Number(progress===3)+'/1');
  }
  const steps=[
   [73.8,55.9,22,5.1],[73.8,67.7,22,5.1],[72,79.7,24.5,5.1],
  ];
  const actions=['开始','试行改进办法','提交总结'];
  const blocked=!S.working(state)||S.entry(state).project?.month===month||isRecoveryMonth(state);
  for(const [i,region] of steps.entries()){
   if(i<progress||i===progress&&(progress>0||blocked)){
    const text=i<progress?'已完成':blocked?'待开放':actions[i];
    const value=paintedValue(card,region,text);
    value.classList.add('school-painted-step');
    if(i===progress&&!blocked)value.classList.add('school-painted-step-ready');
   }
   if(i===progress&&!blocked)improvementHit(p,card,actions[i],()=>{
    if(state.job!==job||state.month!==month)return career();
    if(S.advanceProject(state))schoolProject();
    else p.message.textContent='当前无法推进，请在下个月再试。';
   },region);
  }
  p.content.append(p.message);
  improvementHit(p,card,'返回',career,[3,2,17,4]).focus({preventScroll:true});
  improvementHit(p,card,'返回职业页',career,[25,91,50,7.5]);
 }
 function schoolOpenClass(){
  const S=SchoolCareer,attempt=S.drawOpenClass(state);
  if(!attempt)return schoolPromotion('公开课未能打开。');
  const card=S.openClasses.find(item=>item.id===attempt.id);
  const q=panel(card.title,'school',schoolPromotion);
  schoolArtwork(q,'approved-'+card.id,card.title+'，公开课情境与三个选项');
  for(const [choice,label] of card.choices.entries())q.button('ABC'[choice]+' · '+label,()=>{
   const result=S.resolveOpenClass(state,attempt,choice);
   if(!result){q.message.textContent='本次未保存，请重试。';return;}
   const reward=result.instructionXP?'教学设计 +'+result.instructionXP+' XP。':'';
   const feedback=(result.passed?'公开课通过。':'公开课未通过。')+reward+result.feedback;
   if(!showReadySchoolPromotion(()=>schoolPromotion(feedback)))schoolPromotion(feedback);
  });
  q.content.append(q.message);
  q.button('返回晋升条件',schoolPromotion);
  compactCareer(q,true);
 }
 function schoolPromotion(notice=''){
  const S=SchoolCareer,current=state.job,month=state.month,stage=S.role(current),index=S.stages.indexOf(stage),next=S.stages[index+1];
  if(!next||!S.working(state))return career();
  const p=panel('晋升'+next.name,'school',career),checks=p.box('晋升条件'),r=S.entry(state),recovery=isRecoveryMonth(state);
  if(index===0){
   p.section.classList.add('school-senior-promotion');
   p.section.querySelector('.career-scene img').src='assets/school-career/senior-promotion-scene.webp';
  }
  const requirementIcons=[
   'assets/shift-map-20261208/time.webp',
   'assets/school-career/skills-thumb-instruction.webp',
   'assets/promotion-crayon/checklist.webp',
   'assets/school-career/skills-thumb-communication.webp'
  ];
  if(index===2||index===3){
   p.section.classList.add('school-lead','school-lead-'+index);
   const img=p.section.querySelector('.career-scene img');
   img.src='assets/school-career/curly-'+(index===2?'deputy':'principal')+'-scene.png';
   const items=S.requirements(state),count=items.filter(x=>x[2]).length;
   const title=node('div',null,'lead-ribbon');
   title.append(node('strong','晋升条件'),node('span','已达成 '+count+' / '+items.length+' 项'));
   checks.before(title);
   checks.classList.add('lead-list');
   checks.querySelector('h2').remove();
   const icons=index===2?['calendar','talk','books','cap','test','talk']:['calendar','books','test','house','talk'];
   for(const [i,[label,value,met]] of items.entries()){
    const row=node('div',null,'lead-item '+(met?'done':'todo'));
    const icon=node('img'),id=icons[i];
    icon.alt='';icon.src=id==='talk'?'assets/school-career/skills-thumb-communication.webp':id==='test'?'assets/promotion-crayon/checklist.webp':'assets/education/progress-frame/'+id+'.webp';
    const info=node('div'),status=value==='已通过'?(met?'已通过':'待通过'):(met?'已满足':'待完成');
    info.append(node('strong',label));
    if(value!=='已通过')info.append(node('small',value));
    row.append(icon,info,node('span',status));checks.append(row);
   }
  }
  else   for(const [i,[label,value,met]] of S.requirements(state).entries()){
   if(index!==0){
    const status=value==='已通过'?(met?'已通过':'待通过'):value+' · '+(met?'已满足':'待完成');
    p.row(checks,label,status,met);
    continue;
   }
   const row=node('div',null,'school-promotion-requirement');
   const icon=node('img');
   icon.src=requirementIcons[i];icon.alt='';
   const copy=node('div');
   copy.append(node('strong',label),node('span',value));
   row.append(icon,copy,node('small',met?'已满足':'待完成',met?'school-promotion-met':''));
   checks.append(row);
  }
  if(typeof notice==='string'&&notice)p.content.append(node('p',notice));
  if(recovery)p.content.append(node('p','康复期间暂停公开课、协作、评估和面试，复工后可继续。'));
  function scenario(id,submit){
   const card=S.scenarios[id];
   p.button(card.title,()=>{
    const q=panel(card.title,'school',schoolPromotion);
    const select=i=>{
     if(state.job!==current||state.month!==month)return career();
     const passed=i===card.answer;
     const saved=submit(passed),message=saved?(passed?'已通过并保存。':'本次未通过，结果已保存。'):'本次未保存，请重试。';
     if(!saved||!passed||!showReadySchoolPromotion(()=>schoolPromotion(message)))schoolPromotion(message);
    };
    const regions={
     sports:[[3,56.2,94,11.5],[3,69.4,94,13],[3,83.8,94,12.7]],
     parents:[[3,56.1,94,11.7],[3,69.3,94,12],[3,82.9,94,13.6]],
     cafeteria:[[4.7,53.4,90.6,13],[4.7,67.9,90.6,13],[4.7,82.4,90.6,13]],
     deputy:[[3,54.6,94,12.4],[3,68.4,94,13.9],[3,83.4,94,12.8]],
     principal:[[3,54.6,94,12.4],[3,68.4,94,12.4],[3,81.8,94,14.5]],
    }[id];
    const painted=schoolPaintedCard(q,'approved-'+id+'-card',[card.title,card.intro,card.prompt].filter(Boolean).join(' '));
    for(const [i,[name,detail]] of card.choices.entries()){
     improvementHit(q,painted,'ABC'[i]+' · '+name+'。'+detail,()=>select(i),regions[i]);
    }
    q.button('返回晋升条件',schoolPromotion).focus({preventScroll:true});

   });
  }
  if(S.reviewTasks(state).length)p.button(S.reviewType(state)==='management'?'管理跟进':'教学改进',schoolImprovement).classList.add('school-promotion-improve');
  if(index<2){
   const classes=S.openClassRecord(state);
   if(S.openClassPasses(classes)<S.requiredOpenClassPasses){
    if(classes.taskAttempt!==month&&S.canTeach(state))p.button('报名公开课',schoolOpenClass).classList.add('school-promotion-open-class');
    else p.content.append(node('p',classes.taskAttempt===month?'本月已参加公开课。':'教学月可报名公开课。'));
   }
  }
  if(index===1){
   if(S.isSummerBreak(state)&&['sports','parents'].some(id=>!S.collaborationPassed(state,id))){
    p.content.append(node('p','暑假期间暂停年级协作任务，8 月可继续。'));
   }else if(!S.isSummerBreak(state)&&!recovery){
    for(const id of ['sports','parents']){
     if(!S.collaborationPassed(state,id)&&r.collaborationAttempt?.[id]!==month)scenario(id,passed=>S.collaborate(state,id,passed));
    }
   }
  }
  if(index===2){
   if(!S.hasMasters(state))p.button('查看学历学习',education);
   else if(!recovery&&!r.task&&r.taskAttempt!==month)scenario('cafeteria',passed=>S.assess(state,passed));
  }
  if(index===3)p.button('全校改进项目',schoolProject);
  const interview=S.interview(current);
  if(interview){
   const status=S.interviewStatus(state);
   if(S.canInterview(state))scenario(interview.card,passed=>S.completeInterview(state,passed));
   else if(!status.passed&&status.attempted)p.content.append(node('p','本轮'+interview.task+'未通过，'+S.nextSelectionDate(state)+'起可再参加。'));
  }
  if(state.pendingJobChange)p.content.append(node('p','已接受其他岗位录取，完成交接前不能申请校内晋升。'));
  else if(S.pendingTransfer(state))p.content.append(node('p','已接受同级换校安排，交接完成前不能申请校内晋升。'));
  else if(state.schoolCareer?.pending)p.content.append(node('p','晋升已安排，下月上任。'));
  else if(r.applicationYear===S.year(state))p.content.append(node('p','本轮已申请晋升，'+S.nextSelectionDate(state)+'起可再申请。'));
  else if(schoolPromotionReady())p.button('查看晋升通知',()=>schoolPromotionOffer(schoolPromotion),{primary:true});
  p.button('返回我的职业',career).classList.add('school-promotion-return');
  if(index===0){
   const activities=[...p.content.querySelectorAll('.school-promotion-improve,.school-promotion-open-class')];
   if(activities.length){
    const group=node('div',null,'school-promotion-activities');
    activities[0].before(group);
    group.append(...activities);
   }
  }
  compactCareer(p,true);
  if(index===0)paintSeniorPromotion(p);
 }
 function paintSeniorPromotion(p){
  const paper=p.section.querySelector('.career-paper');
  const scroll=paper.querySelector('.career-scroll-body');
  const actions=[
   [paper.querySelector('.career-fixed-heading button'),[4,3,21,6.5]],
   [scroll.querySelector('.school-promotion-improve'),[4,74.8,45.5,10.4]],
   [scroll.querySelector('.school-promotion-open-class'),[50.5,74.8,45.5,10.4]],
   [scroll.querySelector('.school-promotion-return'),[9,87,82,9.2]]
  ];
  if(actions.some(([button])=>!button)||scroll.querySelector(':scope > p,:scope > button:not(.school-promotion-return)'))return;
  const img=node('img');
  img.src='assets/school-career/senior-promotion-approved.webp';
  img.alt='晋升资深小学教师 · 晋升条件';
  img.decode().then(()=>{
   if(!p.valid())return;
   const frame=node('div',null,'school-senior-painted-frame');
   frame.append(img);
   const position=(item,[x,y,width,height])=>{
    Object.assign(item.style,{left:x+'%',top:y+'%',width:width+'%',height:height+'%'});
    frame.append(item);
   };
   const assessment=node('span',null,'school-painted-assessment-icon');
   const checklist=node('img');
   checklist.src='assets/promotion-crayon/checklist.webp';
   checklist.alt='';
   assessment.append(checklist);
   position(assessment,[8,58.5,9.5,4.7]);
   const date=paper.querySelector('.career-fixed-heading header > span');
   date.className='school-senior-painted-date';
   position(date,[75,4.6,20.5,3.4]);
   for(const [i,row] of [...scroll.querySelectorAll('.school-promotion-requirement')].entries()){
    const value=row.querySelector('div span'),status=row.querySelector('small');
    const field=node('div',null,'school-senior-painted-value');
    field.setAttribute('aria-label',row.querySelector('strong').textContent+' '+value.textContent+' '+status.textContent);
    field.append(value,status);
    position(field,[65,42.65+i*7.4,27.5,6.2]);
   }
   for(const [button,bounds] of actions){
    button.classList.add('school-senior-painted-action');
    position(button,bounds);
   }
   paper.append(frame);
   p.section.classList.add('school-senior-painted');
   actions[0][0].focus({preventScroll:true});
  },()=>{});
 }
 function schoolPromotionReady(){
  return SchoolCareer.canApply(state);
 }
 function showReadySchoolPromotion(back){
  if(!schoolPromotionReady()||state.schoolCareer?.seenOffers?.[state.job])return false;
  const saved=R.atomic(state,()=>{
   (state.schoolCareer.seenOffers??={})[state.job]=true;
   return {};
  },save);
  if(!saved.ok)return false;
  schoolPromotionOffer(back);
  return true;
 }
 function schoolPromotionOffer(back){
  const S=SchoolCareer,current=state.job,month=state.month,index=S.stages.indexOf(S.role(current)),next=S.stages[index+1];
  if(!next||!schoolPromotionReady())return back();
  const q=panel('升任'+next.name,'school',()=>{close();back();});
  q.section.querySelector('.career-scene')?.remove();
  schoolArtwork(q,'approved-promotion-'+index,'升任'+next.name+'，晋升条件已达标');
  q.section.classList.add('school-offer');
  const scene=node('div',null,'offer-scene');
  scene.append(q.content.lastElementChild);q.content.append(scene);
  const checks=node('div',null,'offer-checks');
  for(const [label,detail,met] of S.requirements(state)){
   if(!met)continue;
   let title=label;
   if(label==='当前岗位资历')title='任职满 '+S.role(current).months+' 个月';
   if(label.startsWith('年度'))title=label.slice(2)+' '+detail.split('/ ')[1];
   if(label==='公开课')title='公开课 '+detail.split('/ ')[1];
   if(label==='年级协作任务')title='年级协作 '+detail.split('/ ')[1]+' 项';
   if(label==='学历')title='学历达标';
   checks.append(node('span',title));
  }
  q.content.append(node('div','晋升条件已达成','notice-caption'));
  q.content.append(checks);
  const forecast={...state,job:next.name,month:month+1,annualSalary:next.base+(next.allowance||0)};
  forecast.salary=roundCash(forecast.annualSalary/12);
  const skill=S.skillAllowance(forecast),degree=S.doctorateAllowance(forecast),transfer=S.transferRaise(forecast);
  const total=roundCash(forecast.salary+skill+degree+transfer);
  const pay=q.box('预计税前月薪');
  pay.classList.add('offer-pay');
  pay.querySelector('h2').append(node('small','常规工作月'));
  if(index===3)q.row(pay,'基础年薪',money(next.base)+'/年');
  q.row(pay,'基础月薪',money(next.base/12));
  if(next.allowance)q.row(pay,'岗位津贴','+'+money(next.allowance/12));
  for(const [id,cfg] of Object.entries(S.skills)){
   const value=S.skillAllowanceForXP(S.xp(forecast,id));
   if(value)q.row(pay,cfg.name+'津贴','+'+money(value));
  }
  if(degree)q.row(pay,'博士津贴','+'+money(degree));
  if(transfer)q.row(pay,'换校加薪','+'+money(transfer));
  pay.querySelector('h2').after(node('div',money(total),'offer-total'));
  const time=node('div',null,'offer-time');
  time.append(node('span','工作 160 小时/月'),node('span','自由 100 小时/月'));pay.append(time);
  q.content.append(node('p','接受后，下月起按新岗位结算。','offer-note'));
  if(index===0)q.content.append(node('p','解锁学校管理技能，升副校长需达到 Lv.3。','offer-note'));
  q.content.append(q.message);
  q.button('接受晋升',()=>{
   if(state.job!==current||state.month!==month)return;
   if(!S.canApply(state))return schoolPromotion();
   if(!S.apply(state,true)){q.message.textContent='本次未保存，请重试。';return;}
   close();back();
  },{primary:true});
  q.button('稍后决定',()=>{close();back();});
  compactCareer(q,true);
 }
 function promotion(notice=''){if(typeof notice!=='string')notice='';coffeeCareerData();const next=R.next(state);if(!next)return career();const p=panel(next==='manager'?'晋升店长':'晋升值班主管',next==='manager'?'manager-promotion':'shift-promotion',career),box=p.box('晋升条件'),token=R.promotionToken(state),pending=state.coffee.progression.pending;
  p.section.classList.add('career-crayon-cards','career-crayon-promotion');
  const baristaPromotion=next==='shiftLead';
  if(baristaPromotion)p.section.classList.add('career-barista-promotion');
  if(next==='manager')p.section.classList.add('career-manager-promotion');
  p.section.querySelector('.career-scene img').src='assets/promotion-crayon/'+next+'-scene.webp';
  function requirement(id,label,value,met){
   p.row(box,label,value,met);
   box.lastElementChild.dataset.requirement=id;
  }
  function xpProgress(current,target,perPractice,practiceLabel){
   const remaining=Math.max(0,roundCash(target-current));
   const xp=current+' / '+target+' XP';
   if(!remaining)return xp;
   const estimate=perPractice?' · 约 '+Math.ceil(remaining/perPractice)+' 次'+practiceLabel:'';
   return xp+' · 还差 '+remaining+' XP'+estimate;
  }
  function specialtyProgress(id,target){
   return xpProgress(HobbyLearning.xp(state,id),HobbyLearning.thresholds[target],HobbyLearning.activities[id].xp,'练习');
  }
  for(const r of R.requirements(state)){
   if(r.id==='specialty'){
    requirement(r.id,r.label,'拉花或手冲咖啡任一达到 Lv.'+r.target+'（'+HobbyLearning.thresholds[r.target]+' XP）',r.value>=r.target);
    for(const [id,label] of [['latte','拉花'],['pourOver','手冲咖啡']]){
     requirement(id,label,'Lv.'+r.levels[id]+' · '+specialtyProgress(id,r.target),r.levels[id]>=r.target);
    }
    continue;
   }
   let value=r.unit?r.value+' / '+r.target+r.unit:r.id==='trust'?r.value+' / '+r.target:'Lv.'+r.value+' / Lv.'+r.target;
   if(baristaPromotion&&r.id==='tenure'&&r.value<r.target){
    value+=' · 还差 '+(r.target-r.value)+' 个月';
   }
   if(r.id==='service'||r.id==='management'){
    const current=Math.max(0,Number(state.coffee.skills[r.id]?.xp)||0);
    const target=R.skillTargetXP(r.target);
    value+=' · '+xpProgress(current,target,r.id==='management'?R.managementCourseXP:0,'管理课');
    if(baristaPromotion&&r.id==='service'&&current<target){
     const normalMonthlyService=R.monthlyHours(R.roles.barista.weekly)/8;
     value+=' · 按正常排班约还需 '+Math.ceil((target-current)/normalMonthlyService)+' 次月结';
    }
   }else if(r.id==='latte'||r.id==='pourOver'){
    value+=' · '+specialtyProgress(r.id,r.target);
   }
   requirement(r.id,r.label,value,r.value>=r.target);
  }
  if(baristaPromotion)box.append(node('p','全部条件满足后可确认晋升，下个月生效。','career-note'));
  const cfg=R.roles[next],pay=p.box('晋升后待遇');
  if(!baristaPromotion)p.row(pay,'岗位基础年薪',money(cfg.base));
  p.row(pay,'晋升后预计年薪',money(R.promotionAnnual(state,next)));
  if(baristaPromotion)pay.lastElementChild.classList.add('career-promotion-annual');
  const calendarMonth=coffeeCalendar().month,tips=next==='manager'?coffeeSeason(calendarMonth).tips*1.5:shiftBaseTips(calendarMonth);p.row(pay,'本季基础小费',money(tips)+'/月');if(next==='manager'){p.row(pay,'固定奖金',money(500)+'/月');pay.append(node('p','当月有缺席则无固定奖金，加班不能补回。','career-note'));}p.row(pay,'每周工作',cfg.weekly+'小时');p.row(pay,'基础自由时间',(260-R.monthlyHours(cfg.weekly))+'小时/月');
  p.content.append(p.message);p.message.textContent=notice||'';const miss=R.missing(state);const confirm=p.button(pending?'已确认，下个月生效':miss.length?'条件尚未满足':'确认晋升，下个月生效',b=>{b.disabled=true;const r=R.promote(state,token,save);if(!r.ok){p.message.textContent=r.reason;b.disabled=false;return;}render();promotion('晋升安排已保存，下个月生效。');},{primary:true,disabled:!!pending||!!miss.length});
  if(baristaPromotion&&!pending&&miss.length){
   confirm.classList.add('career-promotion-locked');
   const lock=node('span',null,'career-promotion-lock');
   lock.setAttribute('aria-hidden','true');
   confirm.prepend(lock);
  }
  p.button('返回我的职业',career).classList.add('career-back');
  compactCareer(p,true);
 }
 const showCareerResult=showEvent;
 showEvent=function(type,title,...args){
  const result=showCareerResult(type,title,...args);
  const heading=$('eventTitle'),modal=heading.closest('.event');
  const matched=type==='CAREER'&&heading.textContent===title;
  modal.classList.toggle('career-job-result',matched&&['求职成功','这次没有录取'].includes(title));
  modal.classList.toggle('job-hired',matched&&title==='求职成功');
  return result;
 };
 const generalCareerMarket=openCareerMarket;
 function opportunities(){close();const offers=window.CafeEquity?.hasDelegatedControl(state)?CAREERS:CAREERS.filter(c=>c.name===SERVER_STAGES[0].job||degreeOpening(c)||c.acceptsGeneralDegree||window.HospitalCareers.roleFor(state.job)&&window.HospitalCareers.roleFor(c.name));return generalCareerMarket(offers,career);}
 function adjustment(){return resignation();}
 function resignation(){const job=state.job,scheduled=state.pendingResignation,p=panel('辞职确认','resignation',career);p.content.append(node('p',job||'未就业'),node('h2','确定离开当前工作吗？'),node('p','本月仍正常结算应得工资，辞职从下个月开始生效。'),p.message);
  const keepsShares=window.CafeEquity?.position(state).some(a=>a.managing&&a.shares>0&&a.trade?.target!==0||a.trade?.buy&&a.trade.from===0);
  if(keepsShares)p.content.insertBefore(node('p','离职后保留门店股份和按股比分红的资格。已确认的首次入股照常交割，离职后由店长管理。'),p.message);
  const transfer=SchoolCareer.pendingTransfer(state);
  if(transfer)p.content.append(node('p','已接受同级换校安排，交接完成后可申请辞职。'));
  p.button(scheduled?'已安排，下个月离职':'确认辞职',b=>{if(state.job!==job||!job||state.pendingJobChange||state.pendingResignation||SchoolCareer.pendingTransfer(state))return;b.disabled=true;const r=R.atomic(state,()=>{state.pendingResignation={from:job,requestedCycle:state.month,effectiveCycle:state.month+1};if(state.coffee?.progression)state.coffee.progression.pending=null;return {};},save);if(!r.ok){p.message.textContent=r.reason;b.disabled=false;return;}render();career();},{disabled:!!scheduled||!!state.pendingJobChange||transfer||!job});p.button(scheduled?'返回我的职业':'继续当前工作',career,{primary:true});compactCareer(p);
 }
 function layoutCareerIncome(p,status,total,automatic){
  const paper=p.section.querySelector('.career-paper'),scene=paper.querySelector('.career-scene');
  const header=p.content.querySelector('header'),back=p.content.querySelector('.career-back');
  header.append(p.content.querySelector('h1'));
  header.classList.add('income-header');
  if(automatic){
   const close=header.querySelector('button');close.textContent='×';close.setAttribute('aria-label','返回房屋');
  }
  scene.querySelector('img').src='assets/career-learning-20261115/income-crayon.webp';
  p.section.classList.add('income-redraw');
  paper.prepend(header);
  if(total){
   const statusLabel=status.querySelector('p');
   p.section.dataset.settled=String(statusLabel.textContent==='已结算');
   statusLabel.className='income-state';
   const summary=node('section',null,'income-summary');
   summary.append(node('span','税前合计'),node('strong',money(total.amount)),statusLabel);
   scene.after(summary);
  }
  paper.append(...p.content.children,back);
  p.content.remove();
  header.querySelector('button').focus({preventScroll:true});
 }
 function income(receipt=null,automatic=false){const settled=receipt||state.lastSettlement,hasActual=!!settled?.careerIncome,x=hasActual?settled.careerIncome:coffeeMonthlyIncome(),month=hasActual?settled.month-1:state.month,p=panel('本月职业收入','income-banner',automatic?room:career,month,automatic);
  if(!x){p.content.append(node('p','本月没有职业收入记录。'));p.button(automatic?'返回房屋':'返回我的职业',automatic?room:career).classList.add('career-back');layoutCareerIncome(p,null,null,automatic);return;}
  const box=p.box('收入明细'),table=node('table',null,'career-income-table'),head=node('thead'),headRow=node('tr');table.setAttribute('aria-label',hasActual?'本月已结算职业收入':'本月预计职业收入');for(const label of ['项目','金额']){const th=node('th',label);th.scope='col';headRow.append(th);}head.append(headRow);table.append(head);const body=node('tbody');table.append(body);function entry(label,amount){const row=node('tr'),th=node('th',label);th.scope='row';row.append(th,node('td',money(amount)));body.append(row);}entry('基础工资',x.baseWages);entry('基础小费',x.baseTips);if(x.fixedBonus!=null)entry('固定奖金',x.fixedBonus);const eventWages=x.eventWages??x.extraWages;if(eventWages)entry(x.familyLeave?.hours?'工资调整（含请假）':x.eventId==='cut'&&eventWages<0?'排班工资调整':'加班工资',eventWages);if(x.eventBonus)entry('职业事件奖金',x.eventBonus);if(x.extraTips)entry('小费调整',x.extraTips);box.append(table);
  const status=p.box('结算状态');status.append(node('p',hasActual?'已结算':'待月末结算'),node('p',hasActual?'本月职业收入已按月末账单结算。':'这是本月预计收入，尚未到账。','career-note'));
  const t=p.box('工作时间');p.row(t,'基础工时',x.baseWeeklyHours+'小时/周');p.row(t,'本月临时工时',(x.workHoursDelta>0?'+':'')+x.workHoursDelta+'小时');p.row(t,'本月自由时间',x.freeHours+'小时');p.button(automatic?'返回房屋':'返回我的职业',automatic?room:career).classList.add('career-back');layoutCareerIncome(p,status,{amount:x.total},automatic);
  if(hasActual) window.MonthlyStatements?.coffee(p.section.querySelector(".career-paper"),x.role,settled);
 }
 function afterArrival(){const a=state?.homeArrival,r=state?.careerLearning?.receipts?.[state?.month-1];if(!a||a.status!=='completed'||a.fromMonth!==state.month-1||!r||r.shown||state.requiredIncident||isRecoveryMonth(state)||state.gameOver?.final)return false;
  const result=R.atomic(state,()=>{r.shown=true;return {};},save);if(!result.ok)return false;income(r.settlement,true);return true;
 }
 openCareerMarket=opportunities;$('jobMarketBtn').onclick=opportunities;
 window.CareerPages={panel,compactCareer,learning,education,skills,hobbies,management,career,promotion,adjustment,resignation,income,afterArrival,schoolReviewResult,showReadySchoolPromotion,close};
 openEducation=education;openWorkAdjustment=career;openCoffeeCourses=()=>skills('career');previewCoffeePromotion=promotion;confirmCoffeePromotion=()=>R.promote(state,R.promotionToken(state),save).ok;
 $('hobbyBtn').onclick=hobbies;
 // Capture the study hotspot before the legacy listener; all other room actions remain original.
 document.addEventListener('click',e=>{const b=e.target.closest('[data-room="study"]');if(!b||b.disabled||document.querySelector('.event-active')||!$('wlDrawer').hidden)return;e.stopImmediatePropagation();learning();},true);
 const auditBefore=showMonthlyAudit;showMonthlyAudit=function(s){if(s.careerIncome&&state?.homeArrival&&state.month>=state.homeArrival.targetMonth&&state.homeArrival.fromMonth===s.month-1){state.homeArrival.status='ready';save();return openRoom();}return auditBefore(s);};
})();

