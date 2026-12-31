// Approved relationship list/profile art; live data and original house transactions.
(function(){'use strict';
 const R=RelationshipHomeRules,copy=x=>JSON.parse(JSON.stringify(x));let overlay=null,version=0;
 const previousNetwork=$('networkBtn').onclick,previousPerson=openSocialPerson,previousSocial=doSocial;
 const inHouse=()=>state?.roomLocation==='home'&&!(typeof townPending==='function'&&townPending());
 const recovery=()=>typeof isRecoveryMonth==='function'&&isRecoveryMonth(state);
 function makePerson(kind){const director=kind==='manager'&&R.directorJob(state.job);const gender=director||Math.random()<.5?'female':'male',names=director?['Morgan']:gender==='female'?['Alex','Jamie','Maya','Nora','Ava']:['Morgan','Daniel','Leo','Ethan','Marcus'];const name=names.find(n=>!state.people.some(p=>p.name===n))||(kind==='manager'?'经理':'房东')+(state.people.length+1);let n=1;while(state.people.some(p=>p.id==='relationship-'+kind+'-'+n))n++;return {id:'relationship-'+kind+'-'+n,name,gender,relationshipRole:kind,origin:kind==='manager'?'work':'housing',status:kind==='manager'?'经理':'房东',job:kind==='manager'?(/咖啡|Barista|Shift Lead/i.test(state.job)?'咖啡店经理':'经理'):undefined,sourceJob:kind==='manager'?state.job:undefined,relation:10,metMonth:state.month,city:state.city};}
 const previousSave=save;save=function(){if(!state)return previousSave();const before=copy(state);try{const k=key(slot),raw=localStorage.getItem(k),backup=k+'_before_relationship_pages_20261110';if(raw&&localStorage.getItem(backup)===null)localStorage.setItem(backup,raw);const cardBackup=k+'_before_relationship_cards_20261112';if(raw&&localStorage.getItem(cardBackup)===null)localStorage.setItem(cardBackup,raw);if(typeof RelationshipLifeCards!=='undefined')RelationshipLifeCards.reserveLegacy(state);window.TeacherRelationships?.syncMentors?.(state);window.RelationshipLifeCards?.syncClassmates?.(state);R.sync(state,{makePerson,careers:typeof CAREERS==='undefined'?[]:CAREERS});if(window.RelationshipAvatars?.needsSync(state)){const avatarBackup=k+'_before_relationship_avatars_20261113';if(raw&&localStorage.getItem(avatarBackup)===null)localStorage.setItem(avatarBackup,raw);RelationshipAvatars.sync(state);}if(window.HobbyLearning){const hobbyBackup=k+'_before_hobbies_20261113';if(raw&&localStorage.getItem(hobbyBackup)===null)localStorage.setItem(hobbyBackup,raw);HobbyLearning.syncNewContacts(state,raw?JSON.parse(raw):null);}if(previousSave()===false)throw Error('save failed');return true;}catch(e){for(const k of Object.keys(state))delete state[k];Object.assign(state,before);return false;}};
 const previousTime=currentCareerTime;currentCareerTime=function(){const t=previousTime();return !state?t:{...t,free:Math.max(0,t.free-R.hours(state)),relationshipHours:R.hours(state)};};
 relationStage=p=>R.stage(p);
 const node=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e;};
 // CSS source rectangles show original approved artwork without modifying source images.
 function slice(e,file,x,y,w,h,iw=852,ih=1846){e.style.backgroundImage='url("assets/relationships/'+file+'-20261110.webp")';e.style.backgroundSize=(iw/w*100)+'% '+(ih/h*100)+'%';e.style.backgroundPosition=(x/(iw-w)*100)+'% '+(y/(ih-h)*100)+'%';return e;}
 function close(){version++;overlay?.remove();overlay=null;document.body.classList.remove('relationship-pages-open');}
 function home(){close();openRoom();}
 function panel(title,back){close();clearModals();window.PetPages?.close();window.PetAdoptionEntry?.close();const owner=state,chosen=slot,month=state.month,generation=version;const stage=node('section',null,'relationship-overlay'),paper=node('div',null,'relationship-paper');overlay=stage;stage.setAttribute('role','dialog');stage.setAttribute('aria-modal','true');stage.setAttribute('aria-label',title);stage.append(paper);document.body.append(stage);document.body.classList.add('relationship-pages-open');
  const valid=()=>state===owner&&slot===chosen&&state.month===month&&overlay===stage&&stage.isConnected&&version===generation;
  function button(label,fn,cls='',disabled=false){const b=node('button',label,cls);b.type='button';b.disabled=disabled;b.onclick=()=>{if(valid())fn()};return b;}
  const head=node('header'),x=button('×',back,'relationship-close');x.setAttribute('aria-label','关闭关系页面');head.append(node('span','关系网','relationship-tag'),x);paper.append(head,node('h1',title));stage.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();if(valid())back()}if(e.key==='Tab'){const all=[...stage.querySelectorAll('button,input')].filter(b=>!b.disabled),first=all[0],last=all.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus()}}};x.focus({preventScroll:true});return {stage,paper,valid,button};
 }
 // Center and radius (% of the square source). Legacy portraits share a sheet layout.
 const legacyFrames=[[49.5,50,42],[51,53,35],[50,53,36],[49,53,35],[48,50,39],[47.5,50,40]];
 const portraitFrames={
  'classmate-f':[[53,51,45],[50,51,45],[47,51,45],[51,50,45],[48,50,45]],
  'classmate-m':[[52,51,45],[49,51,45],[53,50,45],[50,50,45],[47,50,45]],
  'coworker-f':[[54,52,44],[50,52,44],[47,52,44],[52,50,44],[47,50,44]],
  'coworker-m':[[52,52,44],[46,53,44],[54,50,44],[50,50,44],[46,50,44]],
  'coworker-female':legacyFrames,'coworker-male':legacyFrames,
  'classmate-female':legacyFrames,'classmate-male':legacyFrames
 };
 function fitPortrait(img,id){
  if(!id)return;
  const split=id.lastIndexOf('-');
  const frame=id==='regular-americano'?[49,51,45]:id==='regular-oat'?[49,52,46]:
   portraitFrames[id.slice(0,split)]?.[Number(id.slice(split+1))-1];
  if(!frame)return;
  const [x,y,r]=frame;
  // Clip the image alone so the directory flowers can extend outside the gold ring.
  img.style.clipPath='circle('+r+'% at '+x+'% '+y+'%)';
  img.style.transform='scale('+(50/r)+') translate('+(50-x)+'%,'+(50-y)+'%)';
 }
 function avatar(p,large=false,nurseFile=false){const e=node('span',null,'relationship-avatar'+(large?' large':''));e.setAttribute('aria-hidden','true');const portrait=R.isSchoolDirector(p)?{file:'assets/relationships/school-director/avatar.webp'}:window.RelationshipAvatars?.portrait(p);if(portrait){const img=node('img');img.src=portrait.file;img.alt='';img.width=550;img.height=550;fitPortrait(img,portrait.id);e.classList.add('bound-avatar');e.append(img);}else if(p.gender==='female'||p.gender==='女'){
   if(nurseFile){
    // Approved crop in the 852 × 1846 contact artwork, centered at x = 424.5.
    const width=265/1.05/1.05;
    slice(e,'contact-detail',424.5-width/2,365,width,226);
   }else slice(e,'contact-detail',285,370,280,220);
  }else{e.append(node('span',(p.name||'友').slice(0,1)));e.classList.add('initial-avatar')}return e;}
 function meter(p){const e=node('div',null,'relationship-meter'),track=node('span',null,'relationship-track'),fill=node('i');fill.style.width=Math.max(0,Math.min(100,p.relation||0))+'%';track.append(fill);e.append(track,node('span','亲密度 '+Math.round(p.relation||0)+'/100'));return e;}
 const person=id=>state.people?.find(p=>R.identity(p)===id);
 const nurseSupervisorTitle=p=>R.nurseSupervisorTitle(state,p);
 // Use the original job so promotions and career changes keep the mentor's title.
 function attending(p){
  if(R.role(p)!=='经理')return false;
  const job=p.sourceJob||Object.keys(state.relationshipHome?.managers||{}).find(k=>state.relationshipHome.managers[k]===p.id);
  const stage=window.HospitalCareers?.stageFor({job});
  return stage?.id==='doctor'&&stage.current===stage.stages[0];
 }
 const supervisorTitle=p=>attending(p)?'带教医师':nurseSupervisorTitle(p)||R.contactTitle(p);
 const formerRole=p=>R.formerWorkRole(state,p);
 // Keep the stored coworker role and interaction history across promotions.
 const rehabReport=p=>p.educationSource==='rehab-coworker-dpt'&&R.role(p)==='同事'&&
  (state.job==='康复组长'||state.job==='康复科负责人');
 const displayTitle=p=>formerRole(p)||(rehabReport(p)?'下属':supervisorTitle(p));
 const label=p=>displayTitle(p)+' · '+R.stage(p);
 const schoolLayout=()=>!!R.schoolSupervisorTitle(state.job);
 function schoolPaper(ctx,back,label){
  ctx.paper.classList.add('school-relationship-c');
  const header=ctx.paper.querySelector('header');
  const button=ctx.button('‹ '+label,back,'school-relationship-back');
  header.replaceChildren(button);
  button.focus({preventScroll:true});
 }
 const relationshipDate=()=>'第'+(Math.floor(state.month/12)+1)+'年 · 第'+(state.month%12+1)+'月';
 function needsProfile(p){return window.TeacherRelationships?.needsMentor?.(state,p)||window.RelationshipLifeCards?.classmateTarget?.(state,p);}
 function albumIdentity(p){
   const role=R.role(p),badge=formerRole(p)||(rehabReport(p)?'下属':role==='经理'?'上司':p.teacherLabel||role);
   const job=role==='经理'?supervisorTitle(p):p.job;
   const tag=node('span',badge,'album-tag');
   if(role==='同学')tag.classList.add('peer');
   const value=Math.round(Math.max(0,Math.min(100,p.relation||0)));
   const bar=node('span',null,'album-meter'),track=node('i'),fill=node('span');
   fill.style.width=value+'%';
   track.append(fill);
   bar.append(node('b','♥'),track,node('span',value+'/100'));
   return {badge,job,tag,value,bar};
 }
 function albumFrame({stage,paper}){
  stage.classList.add('rehab-directory');
  paper.className='rehab-album';
  const closeButton=paper.querySelector('.relationship-close');
  closeButton.className='album-close';
  paper.replaceChildren(closeButton,paper.querySelector('h1'));
  closeButton.focus({preventScroll:true});
 }
 function rehabAlbum(ctx){
  albumFrame(ctx);
  const {paper,button}=ctx,people=state.people||[];
  const meta=node('div',null,'album-meta'),art=node('img',null,'album-scene');
  meta.append(node('span',relationshipDate()),node('span',people.length+' 位联系人'));
  art.src='assets/confirmed-20261128/relationship-directory.webp';
  art.alt='';
  const grid=node('div',null,'album-grid');
  grid.setAttribute('role','region');
  grid.setAttribute('aria-label','联系人');
  for(const p of people){
   const id=R.identity(p),card=button('',()=>detail(id),'album-card');
   const {badge,job,tag,value,bar}=albumIdentity(p);
   card.setAttribute('aria-label','联系 '+p.name+'，'+badge+'，'+R.stage(p)+'，亲密度 '+value+'/100');
   card.append(avatar(p),tag,node('span',R.stage(p),'album-stage'),node('strong',p.name),
    node('span',job||'未记录','album-job'),bar,node('span','联系 ›','album-link'));
   grid.append(card);
  }
  if(!people.length)grid.append(node('p','还没有认识的人'));
  const back=button('返回房屋',home,'album-back');
  paper.append(meta,art,grid,back);
 }
 const serverLayout=()=>['餐厅服务员','资深服务员','领班','前厅主管'].includes(state.job);
 const chefLayout=()=>['备料厨工','厨师','副主厨','主厨'].includes(state.job);
 function agentBook(ctx,p=null){
  const {paper,button}=ctx;
  ctx.stage.classList.add('agent-social');
  paper.className='agent-book';
  const make=(tag,cls,text)=>node(tag,text,cls);
  const manager=x=>x.id!=null&&x.id===state.relationshipHome?.currentManagerId;
  const work=x=>manager(x)||(R.role(x)==='同事'&&(!x.sourceJob||x.sourceJob===state.job));
  const title=x=>manager(x)?'门店经理':work(x)?'门店同事':displayTitle(x);
  const banner=make('div','ab-art');
  banner.append(make('small','',relationshipDate()),make('h1','',p?'联系人':'关系簿'),make('span','',p?'个人档案':state.job));
  const body=make('div','ab-body');
  paper.replaceChildren(banner,body);
  const card=x=>{
   const line=make('span','ab-line'),meter=make('span','ab-meter'),track=make('span','ab-track'),fill=make('i','');
   const n=Math.min(100,Math.max(0,Math.round(x.relation||0)));
   fill.style.width=n+'%';track.append(fill);
   line.append(make('b','',x.name),make('small',work(x)?'ab-job':'ab-life',title(x)));
   meter.append(make('span','','♥ '+n),track,make('span','',R.stage(x)));
   const text=make('span','ab-text');text.append(line,meter);
   const row=p?make('div','ab-card'):button('',()=>detail(R.identity(x)),'ab-card');
   row.append(avatar(x),text);
   if(!p)row.append(make('span','ab-go','›'));
   row.setAttribute('aria-label',x.name+'，'+title(x)+'，亲密度 '+n+'，'+R.stage(x));
   return row;
  };
  if(!p){
   const people=[...(state.people||[])].sort((a,b)=>Number(manager(b))-Number(manager(a)));
   const nav=make('div','ab-tabs'),list=make('div','ab-list');
   const groups=[people,people.filter(work),people.filter(x=>!work(x))];
   function select(i){
    [...nav.children].forEach((el,j)=>el.setAttribute('aria-pressed',i===j));
    list.replaceChildren(...groups[i].map(card));
    if(!groups[i].length)list.append(make('p','ab-empty',i===1?'还没有认识门店同事。':'认识新朋友后，就能在这里找到他们。'));
   }
   ['全部','门店','生活'].forEach((label,i)=>nav.append(button(label+' '+groups[i].length,()=>select(i),'ab-tab')));
   body.append(nav,list);
   select(0);
   if(people.length===1)body.append(make('p','ab-empty','点开联系人，聊聊近况或约一次散步。'));
  }else{
   const id=R.identity(p),info=make('div','ab-info');
   info.append(card(p));profile(p,info);body.append(info);
   const head=make('div','ab-head');head.append(make('b','','相处方式'),make('span','','自由时间 '+currentCareerTime().free+' 小时'));body.append(head);
   const options=p.relationshipRole==='teacher'?[['teacherChat','聊聊近况']]:[['chat','聊天'],['walk','散步交流'],['meal','一起吃饭'],['visit','邀请做客']];
   for(const [kind,name] of options){
    const q=R.quote(state,kind,[id],{free:freeFor(kind),recovery:recovery()});
    const reason=q.reason==='亲密度暂不足'?'亲密度 '+R.plans[kind].min+' 解锁':q.reason;
    const b=button('',()=>kind==='visit'?visit([id]):confirmInteraction(kind,id,name),'ab-choice',!q.ok);
    b.append(make('b','',name),make('span','',q.ok?q.hours+' 小时 · 能量 −'+q.energy+(q.cost?' · $'+q.cost:''):reason),make('i','',q.ok?'›':''));
    body.append(b);
   }
  }
  const back=button(p?'返回关系簿':'返回房屋',p?contacts:home,'ab-back');
  body.append(back);
  paper.querySelector('button')?.focus({preventScroll:true});
 }
 function contacts(){if(!state)return;if(window.RelationshipAvatars?.needsSync(state)||state.people?.some(needsProfile))save();const ctx=panel('我的关系网',home);
  if(['房产经纪人助理','持牌房产经纪人','资深房产经纪人','经纪团队负责人','房地产经纪公司负责人'].includes(state.job))return agentBook(ctx);
  if(chefLayout()||serverLayout())ctx.stage.classList.add('chef-book');
  if(serverLayout())ctx.stage.classList.add('server-book');
  const career=window.HospitalCareers?.roleFor(state.job),journal=career==='nurse';
  if(career==='rehab-therapist')return rehabAlbum(ctx);
  const garden=career==='doctor';
  if(garden){
   ctx.stage.classList.add('doctor-garden');
   ctx.paper.className='garden-page';
   ctx.paper.dataset.count=Math.min(4,state.people?.length||0);
  }else if(journal){
   ctx.stage.classList.add('nurse-journal');
   ctx.paper.className='nurse-journal-page';
   ctx.paper.classList.toggle('multiple',state.people?.length>1);
  }else ctx.paper.classList.add('relationship-interaction','relationship-directory','relationship-directory-paper');
  const school=schoolLayout();
  if(school){
   ctx.paper.classList.add('school-relationship-directory','school-c-board');
   ctx.paper.querySelector('header').remove();
  }else if(garden){
   const scene=node('div',null,'garden-scene'),art=node('img',null,'relationship-directory-art');
   art.alt='';art.src='assets/career/hospital/doctor/directory.webp';
   scene.append(art);ctx.paper.append(scene);
  }else{
   const art=node('img',null,journal?'journal-art':'relationship-directory-art');art.alt='';art.src=journal?'assets/career/hospital/nurse/directory.png':'assets/confirmed-20261128/relationship-directory.webp';ctx.paper.append(art);
  }
  const date=node('p',relationshipDate(),'relationship-subtitle');
  if(school){
   if(state.month===0)date.classList.add('school-c-printed-date');
   ctx.paper.append(date);
  }
  else if(garden)ctx.paper.querySelector('.garden-scene').append(date);
  else ctx.paper.querySelector('h1').after(date);
  const directoryBody=school?node('div',null,'school-c-scroll'):ctx.paper;
  if(school)ctx.paper.append(directoryBody);
  const currentSupervisor=school&&state.people?.find(p=>p.id===state.relationshipHome?.currentManagerId);
  const contactsList=currentSupervisor?[currentSupervisor,...state.people.filter(p=>p!==currentSupervisor)]:state.people;
  if(!contactsList?.length){const empty=node('div',null,'relationship-empty');empty.append(node('h2','还没有认识的人'),node('p','在生活中慢慢相遇，把新的故事写进这里。'));directoryBody.append(empty);}else{const list=node('div',null,'relationship-list');list.setAttribute('role','region');list.setAttribute('aria-label','联系人');for(const p of contactsList){const id=R.identity(p),b=ctx.button('',()=>detail(id),'relationship-contact'),body=node('span',null,'relationship-contact-text');body.append(node('strong',p.name),node('span',label(p)),meter(p));b.append(avatar(p),body,node('span',garden?'联系':'联系 ›','relationship-contact-link'));b.setAttribute('aria-label','联系 '+p.name);list.append(b);}directoryBody.append(list);}const task=window.RelationshipLifeCards?.directorLesson(state);
  if(task){
   const taskBox=node('div',null,'relationship-list');
   const label=task.hours?'准备公开课（1 小时）':'参加公开课听课';
   const status=node('p',task.month>state.month?'公开课活动下月可完成。':'完成活动后获得教学设计 +'+task.xp+' XP。');
   const action=ctx.button(label,()=>{
    const result=RelationshipLifeCards.completeDirectorLesson(state,task.id,{free:currentCareerTime().free,save});
    if(result.ok){render();contacts();return;}
    status.textContent=result.reason==='time'?'自由时间不足。':'活动尚未保存，请重试。';
   },'relationship-secondary',task.month>state.month||recovery());
   status.setAttribute('role','status');taskBox.append(status,action);directoryBody.append(taskBox);
  }
  const back=ctx.button('返回房屋',home,'relationship-secondary');
  ctx.paper.append(back);
  if(school)back.focus({preventScroll:true});
 }
 function profileData(p){const gender=({female:'女',male:'男','女':'女','男':'男'})[p.gender]||'未记录';const education=p.education||p.educationLevel,degree=p.educationSource==='rehab-supervisor-dpt'&&education==='professional'?'物理治疗博士（DPT）':p.nurseMentor&&education==='doctorate'?'护理学博士':attending(p)?'医学专业博士（MD/DO）':nurseSupervisorTitle(p)&&education==='master'?'护理学硕士（MSN）':R.nurseCoworker(p)&&education==='bachelor'?'护理学本科（BSN）':typeof education==='string'?((typeof EDU==='undefined'?null:EDU[education]?.name)||education):'未记录';const role=R.role(p),rel=role==='房东'?'房东（你是房客）':role==='经理'?(supervisorTitle(p)||'经理')+(formerRole(p)?'（前上司）':'（你的上司）'):rehabReport(p)?displayTitle(p):formerRole(p)||p.teacherLabel||role;
  const credentials=p.educationSource==='rehab-director-dpt-mha'
   ? [['执照','物理治疗师（PT）'],['临床学历','物理治疗博士（DPT）'],['管理学历','医疗管理硕士（MHA）']]
   : p.educationSource==='rehab-coworker-dpt'
   ? [['学历','物理治疗博士（DPT）'],['执照','物理治疗师（PT）']]
   : p.mhaProfessor ? [['学历','医疗管理博士（PhD）']]
   : p.educationSource==='mha-classmate-bsn' ? [['学历','护理学本科（BSN）'],['执照','注册护士（RN）']]
   : p.mhaClassmate ? [['学历','医疗管理学士']]
   : [['学历',p.educationSource==='hospital-operations-vp-mha'?'医疗管理硕士（MHA）':degree]];
  if(p.mhaClassmate&&p.studyProjectId&&p.studyProjectId===(state.study?.id||state.study?.receipt?.id))
   credentials.push(['在读学历','医疗管理硕士（MHA）']);
  return {gender,rel,role,credentials};
 }
 function profile(p,paper,compact=false){
  const grid=node('dl',null,'relationship-profile'),{gender,rel,role,credentials}=profileData(p);
  for(const [k,v]of [['性别',gender],['与你的关系',rel],['职业',attending(p)?'带教医师':nurseSupervisorTitle(p)||(role==='经理'&&R.schoolSupervisorTitle(p.sourceJob||p.job))||(serverLayout()&&role==='经理'&&p.supervisorTitle)||p.job||'未记录'],...credentials,['兴趣爱好','待补充']]){if(compact&&k!=='职业'&&k!=='兴趣爱好')continue;const row=node('div');if(k==='兴趣爱好')row.className='relationship-interest';const value=node('dd',v);if(k==='兴趣爱好'&&window.HobbyLearning){const rows=HobbyLearning.interestRows(p);if(rows.length){value.textContent='';for(const item of rows)value.append(node('span',item.name+(item.level==null?'':' · Lv.'+item.level)+(item.xp==null?' · 经验未记录':' · '+item.xp+' XP'),'contact-interest'));}}row.append(node('dt',k),value);grid.append(row);}paper.append(grid);
 }
 function outcome(p){state.socialSequence=(state.socialSequence||0)+1;const i=state.people.indexOf(p),scene=SOCIAL_SCENES[(state.month+i*2+state.socialSequence)%SOCIAL_SCENES.length],success=Math.random()<Math.max(.2,Math.min(.98,.8+attributeModifier()+(roleTrait().socialBonus||0)*.025));return {scene:scene.title,success,gain:success?scene.gain+(roleTrait().socialBonus||0):-(1+Math.floor(Math.random()*3)),happiness:success?scene.happiness:-2};}
 const actionArt={meal:'moving-meal-20261113',chat:'coworker-chat-20261113',walk:'landlord-plants-20261113',teacherChat:'teacher-01-after-class-question-20261113',visit:'moving-meal-20261113'};
 const sceneArt={
  '聊聊近况':'coworker-chat-20261113','共同爱好':'/assets/hobbies/events/drawing-invite-painted-20261118.webp',
  '意见分歧':'classmate-presentation-20261113','互相鼓励':'classmate-plan-20261113',
  '一起筹划周末':'coworker-snack-20261113','老照片与回忆':'/assets/map-life/photo.webp',
  '与老师聊聊':actionArt.teacherChat,'与导师聊聊':actionArt.teacherChat
 };
 function illustration(file){
  const frame=node('div',null,'relationship-illustration'),img=node('img');
  img.alt='';
  img.src=file.startsWith('/')?file.slice(1):'assets/relationships/cards/'+file+'.webp';
  frame.append(img);
  return frame;
 }
 const forestActivities=new Set(['chat','walk','meal','visit']);
 function everydayArt(kind,people,result=false){
  const showDirector=schoolLayout()&&forestActivities.has(kind)&&people.length===1&&people[0]&&R.isSchoolDirector(people[0]);
  if(!showDirector){
   if(schoolLayout()&&people.length&&people.every(Boolean)){
    const frame=node('div',null,'relationship-illustration school-activity-portraits');
    for(const p of people){
     const contact=node('div',null,'school-activity-portrait');
     contact.append(avatar(p,true),node('span',p.name),node('small',displayTitle(p)));
     frame.append(contact);
    }
    return frame;
   }
   return illustration('/assets/relationships/contact-everyday-'+kind+'-c.webp');
  }
  const dog=result&&kind==='visit'&&state.pets?.some(p=>petCareSpecies(p)==='dog');
  const scene=dog?'visit-dog':kind==='chat'&&!result?'chat-board':kind;
  return illustration('/assets/relationships/school-director/'+scene+(result?'-result':'-activity')+'.webp');
 }
 const forestStats={'自由时间':'◷','能量':'ϟ','亲密度':'♡','幸福度':'☼','本次幸福度':'☼','花费':'$'};
 function statIcon(symbol,label){
  const icon=node('span',symbol,'relationship-stat-icon');
  icon.dataset.stat=label;
  icon.setAttribute('aria-hidden','true');
  return icon;
 }
 function forestAction(ctx,label,kind,handler,disabled){
  const button=ctx.button(label,handler,'relationship-primary activity-'+kind,disabled);
  button.setAttribute('aria-label',label);
  return button;
 }
 function stats(items,forest=false){
  const list=node('dl',null,'relationship-stats');
  for(const [label,value] of items){
   const pair=node('div');
   const term=node('dt',label);
   if(forest&&forestStats[label])term.prepend(statIcon(forestStats[label],label));
   pair.append(term,node('dd',value));
   list.append(pair);
  }
  return list;
 }
 function resources(r,forest=false){
  return stats([...(r.cost?[['花费',priceText(r.cost)]]:[]),['自由时间','−'+r.hours+' 小时'],['能量','−'+r.energy]],forest);
 }
 const signed=n=>n<0?'−'+Math.abs(n):'+'+n;
 function freeFor(kind){
  const reserve=kind==='teacherChat'&&typeof necessaryPetCareHours==='function'?necessaryPetCareHours():0;
  return Math.max(0,currentCareerTime().free-reserve);
 }
 const journalSheets={
  chat:{hours:1,energy:2,cost:0},
  walk:{hours:1,energy:2,cost:0},
  visit:{hours:3,energy:4,cost:60},
  meal:{hours:2,energy:2,cost:45}
 };
 function journalAction(ctx,kind,title,ids,q,token,back,guestList){
  const visiting=kind==='visit';
  ctx.stage.classList.add('nurse-journal');
  ctx.paper.className='nurse-journal-page nurse-action journal-'+kind;
  const art=node('img',null,'journal-art');
  const sheet=journalSheets[kind];
  ctx.paper.classList.toggle('journal-illustrated',!!sheet);
  art.src='assets/career/hospital/nurse/'+(sheet?kind:'chat')+'.png';
  art.alt='';
  ctx.paper.append(art,node('p',relationshipDate(),'relationship-subtitle'));
  if(!sheet){
   const scene=node('img',null,'journal-scene');
   scene.src='assets/relationships/contact-everyday-'+kind+'-c.webp';
   scene.alt='';
   ctx.paper.append(scene);
  }
  if(visiting){
   ctx.paper.append(node('p','邀请 1–5 位亲密度达到 51 的联系人','journal-invite'),guestList);
  }else{
   const p=person(ids[0]);
   ctx.paper.append(node('p',p.name+' · '+label(p),'journal-person'));
  }
  const confirm=ctx.button('',()=>execute(ctx,kind,ids,token),'journal-accept',!q.ok);
  // Leave the original button visible only when the live quote matches its printed costs.
  confirm.classList.toggle('printed-quote',!!sheet&&(!visiting||ids.length===2)&&q.ok&&q.hours===sheet.hours&&q.energy===sheet.energy&&q.cost===sheet.cost);
  const costs=node('span',null,'journal-costs');
  if(kind==='meal'||visiting)costs.append(node('span','💰 '+priceText(q.cost)));
  costs.append(node('span','⏰ '+(visiting?'整场 ':'自由时间 −')+q.hours+'小时'),
   node('span','🔋 能量 −'+q.energy));
  confirm.append(node('strong',visiting?'确认邀请（'+ids.length+'人）':'确认'+title),costs);
  if(!q.ok)confirm.append(node('span',q.reason,'journal-warning'));
  ctx.paper.append(confirm,ctx.button(visiting?'返回关系网':'返回联系人',back,'relationship-secondary'));
 }
 const illustratedAttending=p=>attending(p)&&p.relationshipAvatarId==='manager-female-04';
 function gardenActivity(ctx,kind,name,ids,q,token,back,list){
  const p=list?null:person(ids[0]);
  ctx.stage.classList.add('doctor-contact');
  ctx.paper.className=kind==='chat'?'garden-action':'garden-action activity-sheet';
  const scene=node('div',null,'garden-scene '+kind);
  scene.classList.toggle('with-mentor',!!p&&illustratedAttending(p));
  const subtitle=list?'邀请 1–5 位亲密度达到 51 的联系人':p.name+' · '+label(p);
  ctx.paper.append(node('p',subtitle,'garden-caption'),scene);
  if(kind==='chat'){
   // Keep the original lettering only where it agrees with the live contact and quote.
   const sheet=new Image();
   sheet.alt='';
   sheet.className='chat-sheet';
   sheet.onload=()=>ctx.paper.classList.add('chat-ready');
   ctx.paper.classList.toggle('printed-contact',subtitle==='Alex · 带教医师 · 认识');
   ctx.paper.classList.toggle('printed-cost',q.hours===1&&q.energy===2&&!q.cost);
   ctx.paper.prepend(sheet);
   sheet.src='assets/career/hospital/doctor/chat.webp';
  }
  if(list)ctx.paper.append(list);
  ctx.paper.append(resources(q,true));
  if(!q.ok)ctx.paper.append(node('p',q.reason,'relationship-reason'));
  const title=list?'确认邀请（'+ids.length+'人）':'确认'+name;
  ctx.paper.append(ctx.button(title,()=>execute(ctx,kind,ids,token),'relationship-primary',!q.ok),
   ctx.button(list?'返回关系网':'返回联系人',back,'relationship-secondary'));
 }
 function bindChefNotebook(ctx,count){
   ctx.paper.lastElementChild.append(node('i',null,'chef-leaf'),node('i',null,'chef-leaf'));
   const rings=node('div',null,'chef-rings');
   rings.setAttribute('aria-hidden','true');
   for(let i=0;i<count;i++)rings.append(node('i'));
   ctx.paper.append(rings);
 }
 function agentPostcard(ctx,p,q,back,confirm,r,guests){
  const {paper,stage,button}=ctx,o=r?.outcomes[0];
  stage.classList.add('agent-social');
  const meal=(q||r).kind==='meal';
  const visiting=(q||r).kind==='visit';
  paper.className=visiting?'walk-card meal-card visit-card':meal?'walk-card meal-card':'walk-card';
  paper.innerHTML=`<article><section>
<header><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 22S4 14 4 9a8 8 0 1116 0c0 5-8 13-8 13Z"/><circle cx="12" cy="9" r="3"/></svg><span class="where">小镇街角</span></span><time></time></header>
<figure><div class="art"></div></figure>
<h1>散步交流</h1><p>沿着街边的树荫，一起走到河边吧。</p>
<div class="person"><div><b></b><small></small></div><div class="heart"><svg viewBox="0 0 24 24"><path d="M12 22C10 20 1 14 1 7.6A6 6 0 0112 4a6 6 0 0111 3.6C23 14 14 20 12 22Z"/></svg><span></span></div></div>
<div class="divider"><i></i></div>
<div class="stats cost"><div><img src="assets/approved-skills/crayon-b/time.webp" alt="">自由时间<b></b></div><div><img src="assets/approved-skills/crayon-b/energy.webp" alt="">能量<b></b></div></div>
<div class="stats gain"><div><svg viewBox="0 0 24 24" fill="#f2a289" stroke="#c65e47"><path d="M12 22C10 20 1 14 1 7.6A6 6 0 0112 4a6 6 0 0111 3.6C23 14 14 20 12 22Z"/></svg>亲密度<b></b></div><div><svg viewBox="0 0 24 24" stroke="#bf8626" stroke-width="1.5" stroke-linecap="round"><circle cx="12" cy="12" r="7" fill="#ffdb79"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M20 4l-1.5 1.5m-13 13L4 20" /></svg>幸福度<b></b></div></div>
<footer></footer></section></article>`;
  const find=sel=>paper.querySelector(sel);
  find('time').textContent=relationshipDate();
  const ids=visiting?(q||r).people:[R.identity(p)];
  const group=ids.length>1;
  const pair=!group&&p&&window.RelationshipAvatars?.portrait(p)?.id==='manager-female-01';
  if(pair)find('article').classList.add('pair');
  const template=find('.person');
  for(const id of ids){
   const guest=visiting?person(id):p;
   if(!guest)continue;
   const row=template.cloneNode(true),portrait=avatar(guest);
   portrait.classList.add('face');
   row.prepend(portrait);
   row.querySelector('b').textContent=guest.name;
   const title=guest.id!=null&&state.relationshipHome?.currentManagerId===guest.id?'门店经理':displayTitle(guest);
   const result=group&&r?.outcomes.find(x=>x.person===id);
   row.querySelector('small').textContent=result?result.scene+' · 亲密度 '+signed(result.appliedGain):title+' · '+R.stage(guest);
   row.querySelector('.heart span').textContent=Math.round(guest.relation||0);
   template.before(row);
  }
  template.remove();
  if(visiting){
   const home={family:'父母家',shared:'合租屋',studio:'租住的小屋',rent1:'租住的公寓'};
   if(!pair){
    const room=Object.hasOwn(home,state.housing)?state.housing:'studio';
    find('.art').style.background='url(assets/career/real-estate/'+room+'.webp) center 30% / cover';
   }
   find('.where').textContent=(home[state.housing]||'当前住处')+(o?' · 傍晚':'');
   find('h1').textContent=o?'小聚时光':'邀请做客';
   find('p').textContent=o?(group?'小聚结束，看看大家聊了些什么。':pair&&o.success?'橘子剥完了，你们还在笑着聊门店的趣事。':o.scene):'泡壶热茶，请朋友来家里坐坐吧。';
   if(guests){
    const picker=node('details',null,'visit-picker');
    picker.open=guests.open||!ids.length;
    picker.append(node('summary','选择来客 · '+ids.length+' / 5'),node('small','可邀请亲密度达到 51 的朋友'),guests.list);
    find('.divider').before(picker);
    guests.list.scrollTop=guests.scrollTop;
   }
  }
  find(o?'.cost':'.gain').remove();
  const [a,b]=paper.querySelectorAll('.stats b'),footer=find('footer');
  if(o){
   find('article').classList.add('end');
   if(!visiting){
   find('.where').textContent=meal?'饭后小叙':'河畔长椅';
   const scene=SOCIAL_SCENES.find(item=>item.title===o.scene);
   find('h1').textContent=o.scene;
   find('p').textContent=o.success&&scene?scene.desc:'这次你们聊得不太顺。';
   }
   if(group)a.parentElement.remove();
   a.textContent=signed(o.appliedGain);b.textContent=signed(r.happinessChange);
   if(r.agentMoment)footer.before(node('div',r.agentMoment,'agent-moment'));
   footer.append(button('返回关系簿',contacts));
  }else{
   if(meal){
    find('.where').textContent='河畔餐馆';
    find('h1').textContent='一起吃饭';
    find('p').textContent='窗边还有空位，坐下来一起挑几道菜吧。';
   }
   if(meal||visiting){
    const fee=node('div'),icon=node('img');
    icon.src='assets/approved-skills/crayon-b/cost.webp';icon.alt='';
    fee.append(icon,visiting?'招待费':'餐费',node('b','$'+q.cost));
    find('.cost').prepend(fee);
   }
   a.textContent='−'+q.hours+' 小时';b.textContent='−'+q.energy;
   if(!q.ok)footer.before(node('p',q.reason));
   footer.append(button('返回联系人',back),button(visiting?'确认邀请':meal?'确认用餐':'确认散步',confirm,'',!q.ok));
  }
  footer.querySelector('button:enabled').focus({preventScroll:true});
 }
 function agentChat(ctx,p,q,back,confirm,r){
  const {stage,paper,button}=ctx,o=r?.outcomes[0];
  stage.classList.add('agent-social');
  paper.className='agent-book ac-page';
  const banner=node('div',null,'ac-art'+(o?' ac-sunset':''));
  const body=node('div',null,'ab-body'),who=node('div',null,'ac-who');
  const identity=node('div'),role=p.id!=null&&p.id===state.relationshipHome?.currentManagerId?'门店经理':displayTitle(p);
  identity.append(node('b',p.name),node('small',role+' · '+R.stage(p)));
  who.append(avatar(p),identity,node('strong','♥ '+Math.round(p.relation||0)));
  const heading=node('div',null,'ac-heading');
  heading.append(node('h1',o?o.scene:'聊聊近况'),node('span',o?'通话结束':relationshipDate()));
  const scene=o&&SOCIAL_SCENES.find(s=>s.title===o.scene);
  const desc=o?(o.success&&scene?scene.desc:'这次聊得不太顺，你们决定改天再聊。'):'收好手边的房源资料，给对方打个电话吧。';
  const stats=node('div',null,'ac-stats');
  const pairs=o?[['亲密度',signed(o.appliedGain)],['幸福度',signed(r.happinessChange)]]:[['自由时间','−'+q.hours+' 小时'],['能量','−'+q.energy]];
  for(const [key,value] of pairs){
   const cell=node('div');cell.append(node('span',key),node('b',value));stats.append(cell);
  }
  body.append(who,heading,node('p',desc),stats);
  if(r?.agentMoment)body.append(node('div',r.agentMoment,'agent-moment'));
  if(!o&&!q.ok)body.append(node('p',q.reason,'ac-error'));
  const primary=button(o?'返回关系簿':'确认聊天',o?contacts:confirm,'ab-back',!o&&!q.ok);
  body.append(primary);
  if(!o)body.append(button('返回联系人',back,'ac-cancel'));
  paper.replaceChildren(banner,body);
  (primary.disabled?body.lastElementChild:primary).focus({preventScroll:true});
 }
 function confirmInteraction(kind,id,name){
  const p=person(id);
  if(!p)return contacts();
  const ids=[id],back=()=>detail(id),ctx=panel(name,back);
  const q=R.quote(state,kind,ids,{free:freeFor(kind),recovery:recovery()});
  const token=R.token(state,kind,ids);
  if(['房产经纪人助理','持牌房产经纪人','资深房产经纪人','经纪团队负责人','房地产经纪公司负责人'].includes(state.job)&&['walk','meal'].includes(kind))return agentPostcard(ctx,p,q,back,()=>execute(ctx,kind,ids,token));
  if(['房产经纪人助理','持牌房产经纪人','资深房产经纪人','经纪团队负责人','房地产经纪公司负责人'].includes(state.job)&&kind==='chat')return agentChat(ctx,p,q,back,()=>execute(ctx,kind,ids,token));
  if(['chat','meal','walk','teacherChat'].includes(kind)&&window.HospitalCareers?.roleFor(state.job)==='rehab-therapist')
   return rehabActivity(ctx,p,name,q,back,()=>execute(ctx,kind,ids,token));
  if(window.HospitalCareers?.roleFor(state.job)==='doctor'&&['chat','meal','walk'].includes(kind))
   return gardenActivity(ctx,kind,name,ids,q,token,back);
  if(window.HospitalCareers?.roleFor(state.job)==='nurse'&&['chat','meal','walk'].includes(kind))
   return journalAction(ctx,kind,name,ids,q,token,back);
  const forest=forestActivities.has(kind);
  ctx.paper.classList.add('relationship-interaction','relationship-confirm');
  if(forest)ctx.paper.classList.add('relationship-forest-activity');
  const everyday=['meal','chat','walk','teacherChat'].includes(kind);
  const schoolBoard=forest&&schoolLayout();
  const chefActivity=everyday&&chefLayout()&&!schoolBoard;
  const serverActivity=['chat','walk','meal'].includes(kind)&&serverLayout();
  const art=serverActivity?illustration('/server-'+kind+'.webp'):chefActivity?illustration(kind==='teacherChat'?chefTeacherArt(name):'/chef-'+kind+'.webp'):everyday?everydayArt(kind,[p]):illustration(actionArt[kind]);
  const subtitle=node('p',p.name+' · '+label(p),'relationship-subtitle');
  ctx.paper.classList.add('relationship-activity-paper');
  if(everyday){
   ctx.paper.classList.add('relationship-everyday-confirm');
   if(schoolLayout()){
    schoolPaper(ctx,back,'返回联系人');
    if(schoolBoard)ctx.paper.classList.add('school-activity-board');
    ctx.paper.append(subtitle,art);
   }
   else ctx.paper.append(subtitle,art,ctx.paper.querySelector('h1'));
  }else{
   ctx.paper.append(subtitle,art);
  }
  ctx.paper.append(resources(q,true));
  if(!q.ok)ctx.paper.append(node('p',q.reason,'relationship-reason'));
  const confirm=()=>execute(ctx,kind,ids,token);
  ctx.paper.append(forest?forestAction(ctx,'确认'+name,kind,confirm,!q.ok):ctx.button('确认'+name,confirm,'relationship-primary',!q.ok));
  if(!schoolBoard)ctx.paper.append(ctx.button('返回联系人',back,'relationship-secondary'));
  if(chefActivity||serverActivity){
   ctx.stage.classList.add('chef-file');
   bindChefNotebook(ctx,9);
  }
 }
 const nurseChatSheets=new Map([
  ['共同爱好',{file:'chat-common.png',printedGain:10,printedHappiness:4}],
  ['聊聊近况',{file:'chat-recent.png',printedGain:8,printedHappiness:3}],
  ['意见分歧',{file:'chat-disagreement.png',printedGain:4,printedHappiness:-1}],
  ['互相鼓励',{file:'chat-encourage.png',printedGain:9,printedHappiness:3}],
  ['一起筹划周末',{file:'chat-weekend.png',printedGain:7,printedHappiness:4,wideNote:true}],
  ['老照片与回忆',{file:'chat-memories.png',printedGain:11,printedHappiness:4}]
 ]);
 const nurseMealSheets=new Map([
  ['共同爱好',{file:'meal-common.png',printedGain:10,printedHappiness:4}],
  ['聊聊近况',{file:'meal-recent.png',printedGain:8,printedHappiness:3}],
  ['意见分歧',{file:'meal-disagreement.png',printedGain:4,printedHappiness:-1}],
  ['互相鼓励',{file:'meal-encourage.png',printedGain:9,printedHappiness:3}],
  ['一起筹划周末',{file:'meal-weekend.png',printedGain:7,printedHappiness:4,wideNote:true}],
  ['老照片与回忆',{file:'meal-memories.png',printedGain:11,printedHappiness:4}]
 ]);
 const nurseWalkSheets=new Map([
  ['聊聊近况',{file:'walk-recent.png',printedGain:8,printedHappiness:3}],
  ['共同爱好',{file:'walk-common.png',printedGain:10,printedHappiness:4}],
  ['意见分歧',{file:'walk-disagreement.png',printedGain:4,printedHappiness:-1}],
  ['互相鼓励',{file:'walk-encourage.png',printedGain:9,printedHappiness:3}],
  ['一起筹划周末',{file:'walk-weekend.png',printedGain:7,printedHappiness:4,wideNote:true}],
  ['老照片与回忆',{file:'walk-memories.png',printedGain:11,printedHappiness:4}]
 ]);
 const nurseReceipts={
  chat:{sheets:nurseChatSheets,endLabel:'聊天结束'},
  meal:{sheets:nurseMealSheets,endLabel:'用餐结束'},
  walk:{sheets:nurseWalkSheets,endLabel:'散步结束'}
 };
 function nurseJournalReceipt(pane,p,o,happiness,sheet,endLabel){
  pane.stage.classList.add('nurse-journal');
  pane.paper.className='nurse-journal-page journal-common';
  const art=node('img',null,'journal-art');
  art.src='assets/career/hospital/nurse/'+sheet.file;
  art.alt=o.scene;
  const title=displayTitle(p);
  const who=node('div',null,'common-who');
  who.append(avatar(p),node('strong',o.name+' · '+title));
  const status=node('span',!o.success?endLabel:o.happiness<0?'有不同看法':'互动已完成','common-status');
  const note=node('div',o.success?SOCIAL_SCENES.find(s=>s.title===o.scene)?.desc:'互动不太顺利','common-note');
  pane.paper.classList.toggle('unsuccessful',!o.success);
  if(sheet.wideNote)note.classList.add('wide-note');
  pane.paper.append(art,node('p',relationshipDate(),'relationship-subtitle'),who,status,note);
  // Keep the printed numbers visible when they match the actual, capped changes.
  for(const [key,name,value,printed] of [['gain','亲密度',o.appliedGain,sheet.printedGain],['happy','幸福度',happiness,sheet.printedHappiness]]){
   const field=node('span',signed(value),'common-value '+key);
   field.setAttribute('aria-label',name+' '+signed(value));
   if(value===printed)field.classList.add('as-printed');
   if(sheet.printedHappiness<0&&value<0)field.classList.add('negative');
   pane.paper.append(field);
  }
  pane.paper.append(pane.button('返回关系网',contacts,'relationship-secondary'));
 }
 const directorActivityScenes=new Map([
  ['聊聊近况','catch-up'],
  ['共同爱好','shared-interests'],
  ['意见分歧','disagreement'],
  ['互相鼓励','encouragement'],
  ['一起筹划周末','weekend'],
  ['老照片与回忆','photos']
 ]);
 const rehabChatArt=new Map([
  ['共同爱好','chat-common.png'],
  ['聊聊近况','chat-recent.png'],
  ['意见分歧','chat-disagreement.png'],
  ['互相鼓励','chat-encourage.png'],
  ['一起筹划周末','chat-weekend.png'],
  ['老照片与回忆','chat-memories.png']
 ]);
 const rehabMealArt=new Map([
  ['共同爱好','meal-common.png'],
  ['聊聊近况','meal-recent.png'],
  ['意见分歧','meal-disagreement.png'],
  ['互相鼓励','meal-encourage.png'],
  ['一起筹划周末','meal-weekend.png'],
  ['老照片与回忆','meal-memories.png']
 ]);
 const rehabWalkArt=new Map([
  ['共同爱好','walk-common.png'],
  ['聊聊近况','walk-recent.png'],
  ['意见分歧','walk-disagreement.png'],
  ['互相鼓励','walk-encourage.png'],
  ['一起筹划周末','walk-weekend.png'],
  ['老照片与回忆','walk-memories.png']
 ]);
 const rehabActivityArt={chat:rehabChatArt,meal:rehabMealArt,walk:rehabWalkArt};
 function rehabActivityReceipt(ctx,p,o,{kind,happinessChange:happiness}){
  albumFrame(ctx);
  const {paper}=ctx,record=rehabRecord(p,profileData(p).gender);
  paper.classList.add('rehab-file','rehab-activity','rehab-activity-result');
  const art=node('img',null,'moment');
  art.alt='';
  const sceneArtFile=o.success&&rehabActivityArt[kind]?.get(o.scene);
  art.src=sceneArtFile
   ? 'assets/career/hospital/rehab-therapist/'+sceneArtFile
   : 'assets/relationships/contact-everyday-'+kind+'-c.webp';
  record.append(art);
  const story=kind==='teacherChat'
   ? '本月已与这位'+(p.teacherLabel==='导师'?'导师':'老师')+'聊过，下月可再聊。'
   : o.success?SOCIAL_SCENES.find(s=>s.title===o.scene)?.desc:'互动不太顺利';
  if(story)record.append(node('div',story,'story'));
  paper.append(record);
  rehabReceiptFooter(ctx,[['亲密度','♥',o.appliedGain],['幸福度','☀',happiness]]);
 }
 function rehabReceiptFooter({paper,button},changes){
  const scores=node('div',null,'scores');
  for(const [label,icon,change] of changes){
   if(!change)continue;
   const item=node('div');
   item.append(node('strong',icon,icon==='☀'?'sun':''),label,node('b',signed(change)));
   scores.append(item);
  }
  if(scores.childElementCount)paper.append(scores);
  paper.append(button('返回关系网',contacts,'album-back'));
 }
 function rehabGroupReceipt(ctx,r,guests){
  albumFrame(ctx);
  const {paper}=ctx;
  paper.classList.add('rehab-file','rehab-activity','rehab-visit','rehab-activity-result');
  const art=node('img',null,'moment'),heading=node('div',null,'vis-label');
  art.alt='';
  art.src='assets/relationships/contact-everyday-visit-c.webp';
  heading.append(node('strong','互动详情'),node('b',guests.length+' 位客人'));
  const list=node('div',null,'guests-summary');
  list.tabIndex=0;
  list.setAttribute('aria-label','客人互动详情');
  r.outcomes.forEach((o,i)=>{
   const p=guests[i],{badge,bar}=albumIdentity(p);
   const line=node('div',null,'guest-line'),info=node('div'),who=node('div',o.name,'who');
   who.append(node('small',badge,badge==='上司'?'boss':''));
   info.append(who,node('div',o.scene,'topic'));
   const gain=node('div','♥ 亲密度 ','gain');
   if(o.appliedGain)gain.append(node('b',signed(o.appliedGain)));
   bar.querySelector('b').remove();
   gain.append(bar);
   line.append(avatar(p),info,gain);
   const story=o.success?SOCIAL_SCENES.find(s=>s.title===o.scene)?.desc:'互动不太顺利';
   if(story)line.append(node('div',story,'explain'));
   list.append(line);
  });
  paper.append(art,heading,list);
  rehabReceiptFooter(ctx,[['本次幸福度','☀',r.happinessChange]]);
 }
 const chefScenes=new Map([
  ['共同爱好','common'],['聊聊近况','recent'],['意见分歧','different'],
  ['互相鼓励','encourage'],['一起筹划周末','weekend'],['老照片与回忆','photos']
 ]);
 function chefTeacherArt(scene,result=false){
  const file=scene==='与导师聊聊'?'mentor':'teacher';
  return '/chef-'+file+(result?'-result':'')+'.webp';
 }
 function chefReceiptArt({kind,outcomes}){
  if(kind==='teacherChat')return chefTeacherArt(outcomes[0].scene,true);
  if(!['visit','chat','meal','walk'].includes(kind))return null;
  if(outcomes.length>1)return kind==='visit'?'/chef-visit-group.webp':null;
  const result=outcomes[0];
  const key=result.success?chefScenes.get(result.scene):'quiet';
  return key?'/chef-'+kind+'-'+key+'.webp':null;
 }
 // Each row of each activity sheet is a separate panoramic illustration.
 function serverReceiptArt({kind,outcomes}){
  const result=outcomes[0];
  const key=outcomes.length>1?'group':result.success?chefScenes.get(result.scene):'quiet';
  const rows=['recent','common','encourage','weekend'];
  const other=['photos','different','quiet'];
  if(kind==='visit')other.push('group');
  const sheet=rows.includes(key)?rows:other;
  const row=sheet.indexOf(key);
  const suffix=row<0?'':sheet===rows?'-days':'-evenings';
  const art=illustration('/server-'+kind+suffix+'.webp');
  if(row>=0)art.querySelector('img').style.objectPosition='center '+(100*row/(sheet.length-1))+'%';
  return art;
 }
 function receiptView(r){
  const pane=panel(r.outcomes.length===1?r.outcomes[0].scene:'做客记录',contacts);
  if(['房产经纪人助理','持牌房产经纪人','资深房产经纪人','经纪团队负责人','房地产经纪公司负责人'].includes(state.job)&&r.kind==='visit')return agentPostcard(pane,person(r.people[0]),null,null,null,r);
  if(['房产经纪人助理','持牌房产经纪人','资深房产经纪人','经纪团队负责人','房地产经纪公司负责人'].includes(state.job)&&['walk','meal'].includes(r.kind)&&r.outcomes.length===1){
   const p=person(r.outcomes[0].person);
   if(p)return agentPostcard(pane,p,null,null,null,r);
  }
  if(['房产经纪人助理','持牌房产经纪人','资深房产经纪人','经纪团队负责人','房地产经纪公司负责人'].includes(state.job)&&r.kind==='chat'&&r.outcomes.length===1){
   const p=person(r.outcomes[0].person);
   if(p)return agentChat(pane,p,null,null,null,r);
  }
  if(r.kind==='visit'&&r.outcomes.length>1&&window.HospitalCareers?.roleFor(state.job)==='rehab-therapist'){
   const guests=r.outcomes.map(o=>person(o.person));
   if(guests.every(Boolean))return rehabGroupReceipt(pane,r,guests);
  }
  if(['chat','meal','walk','visit','teacherChat'].includes(r.kind)&&r.outcomes.length===1&&window.HospitalCareers?.roleFor(state.job)==='rehab-therapist'){
   const o=r.outcomes[0],p=person(o.person);
   if(p)return rehabActivityReceipt(pane,p,o,r);
  }
  const {sheets,endLabel}=nurseReceipts[r.kind]||{};
  if(sheets&&r.outcomes.length===1&&window.HospitalCareers?.roleFor(state.job)==='nurse'){
   const o=r.outcomes[0],sheet=sheets.get(o.scene),p=person(o.person);
   if(sheet&&p)return nurseJournalReceipt(pane,p,o,r.happinessChange,sheet,endLabel);
  }
  const forest=forestActivities.has(r.kind);
  pane.paper.classList.add('relationship-interaction','relationship-receipt','relationship-activity-paper');
  if(forest)pane.paper.classList.add('relationship-forest-activity');
  const teacherChat=r.kind==='teacherChat';
  const everyday=forest||teacherChat;
  const schoolResult=schoolLayout()&&forest;
  const singleSchoolResult=schoolResult&&r.outcomes.length===1;
  const serverResult=serverLayout()&&['chat','walk','meal','visit'].includes(r.kind);
  const chefArt=chefLayout()&&!schoolResult&&chefReceiptArt(r);
  if(everyday){
   pane.paper.classList.add('relationship-everyday-confirm');
   const groupVisit=r.kind==='visit'&&r.outcomes.length>1;
   if(groupVisit)pane.paper.classList.add('relationship-group-receipt');
   if(groupVisit&&serverResult)pane.paper.classList.add('server-party');
   const people=r.outcomes.map(o=>person(o.person));
   const first=r.outcomes[0];
   const directorResult=singleSchoolResult&&people[0]&&R.isSchoolDirector(people[0]);
   const scene=directorResult&&(first.success?directorActivityScenes.get(first.scene):'awkward');
   const dogPhoto=r.kind==='visit'&&scene==='photos'&&state.pets?.some(p=>petCareSpecies(p)==='dog');
   const file=schoolResult&&groupVisit?'visit-group-result':dogPhoto?'visit-dog-result':
    scene?r.kind+'-'+scene+'-result':null;
   const art=serverResult?serverReceiptArt(r):chefArt?illustration(chefArt):
    file?illustration('/assets/relationships/school-director/'+file+'.webp'):everydayArt(r.kind,people,true);
   if(schoolLayout()){
    if(schoolResult){
     pane.paper.classList.add('school-relationship-c','school-activity-board');
     if(singleSchoolResult)pane.paper.classList.add('school-single-result');
     pane.paper.querySelector('header').remove();
    }else schoolPaper(pane,contacts,'返回关系网');
    if(singleSchoolResult){
     const o=r.outcomes[0],p=person(o.person);
     pane.paper.append(node('p',o.name+(p?' · '+displayTitle(p):''),'relationship-subtitle'));
    }
    pane.paper.append(art);
   }else pane.paper.querySelector('h1').before(art);
  }
  for(const o of r.outcomes){
   const box=node('article',null,'relationship-outcome');
   box.dataset.tone=!o.success?'quiet':o.happiness<0?'mixed':'warm';
   if(!everyday)box.append(illustration(sceneArt[o.scene]||actionArt[r.kind]||actionArt.chat));
   const content=node('div',null,'relationship-outcome-content'),p=person(o.person);
   const who=node('div',null,'relationship-outcome-person');
   if(p)who.append(avatar(p));
   const identity=node('div');
   identity.append(node(r.outcomes.length===1?'p':'h2',r.outcomes.length===1?((schoolLayout()||serverResult)&&p?o.name+' · '+displayTitle(p):o.name):o.name+' · '+o.scene),
    node('small',!o.success?'互动不太顺利':o.happiness<0?'有不同看法':'互动已完成'));
   who.append(identity);
   if(!singleSchoolResult)content.append(who);
   else if(!o.success)content.append(node('p','互动不太顺利','relationship-scene-note'));
   const scene=SOCIAL_SCENES.find(item=>item.title===o.scene);
   if(o.success&&scene)content.append(node('p',scene.desc,'relationship-scene-note'));
   content.append(stats([['亲密度',signed(o.appliedGain)],
    ...(r.outcomes.length===1&&(!teacherChat||r.happinessChange!==0)?[['幸福度',signed(r.happinessChange)]]:[])],true));
   if(chefArt&&teacherChat)content.querySelector('.relationship-stats').style.setProperty('grid-template-columns','1fr','important');
   box.append(content);
   pane.paper.append(box);
  }
  if(r.outcomes.length>1)pane.paper.append(stats([['本次幸福度',signed(r.happinessChange)]],forest));
  if(!forest)pane.paper.append(resources(r,true));
  const done=pane.button('返回关系网',contacts,'relationship-secondary');
  pane.paper.append(done);
  if(chefArt||serverResult){
   pane.stage.classList.add('chef-file');
   pane.paper.classList.add('relationship-confirm');
   bindChefNotebook(pane,9);
  }
  if(schoolResult)done.focus({preventScroll:true});
 }
 function execute(ctx,kind,ids,token){if(!ctx.valid())return;const result=R.confirm(state,kind,ids,token,{free:freeFor(kind),recovery:recovery(),outcome,save});if(!result.ok){let message=ctx.paper.querySelector('[role=status]');if(!message){message=node('p',null,'relationship-message');message.setAttribute('role','status');ctx.paper.append(message)}message.textContent=result.reason;return;}
  receiptView(result.receipt);
  render();
 }
 function rehabRecord(p,gender){
  const {job,tag,bar}=albumIdentity(p);
  const record=node('div',null,'record'),intro=node('div',null,'intro'),bio=node('div',null,'bio');
  const name=node('div',p.name,'name'),title=node('div',job||'未记录','job'),bond=node('div','亲密度','bond');
  name.append(node('span',gender));
  title.append(node('span',' · '+R.stage(p)));
  bond.append(bar);
  bio.append(name,title,bond);
  intro.append(avatar(p),bio);
  record.append(tag,intro);
  return record;
 }
 function rehabActivity(ctx,p,name,q,back,confirm){
  albumFrame(ctx);
  const {paper,button}=ctx,record=rehabRecord(p,profileData(p).gender);
  paper.classList.add('rehab-file','rehab-activity','rehab-'+q.kind);
  const scene=node('img',null,'moment');
  scene.alt='';
  scene.src='assets/relationships/contact-everyday-'+q.kind+'-c.webp';
  record.append(scene);
  const action=button('确认'+name,confirm,q.kind+'-confirm',!q.ok);
  paper.append(record);
  let gain=0;
  if(q.kind==='teacherChat'){
   const title=p.teacherLabel==='导师'?'导师':'老师';
   paper.append(node('div','每月可与这位'+title+'聊 1 次','teacher-quota'));
   if(q.ok)gain=Math.min(R.teacherChatGain,Math.round((100-p.relation)*100)/100);
  }
  appendRehabCosts(action,q,gain);
  paper.append(action,button('返回联系人',back,'album-back'));
 }
 function appendRehabCosts(action,q,gain=0){
  const spend=node('span',null,'spend');
  if(q.cost){
   const cash=node('span','花费','cash');
   cash.append(node('b',priceText(q.cost)));
   spend.append(cash);
  }
  for(const [label,value,icon] of [[q.kind==='visit'?'整场时间':'自由时间',q.hours,'clock'],['能量',q.energy,'bolt']]){
   if(!value)continue;
   const item=node('span',label,icon);
   item.append(node('b','−'+value+(icon==='clock'?' 小时':'')));
   spend.append(item);
  }
  if(gain>0){
   const item=node('span','亲密度','gain');
   item.append(node('b','+'+gain));
   spend.append(item);
  }
  if(spend.childElementCount)action.append(spend);
  if(!q.ok)action.append(node('span',q.reason,'activity-reason'));
 }
 function rehabDetail(ctx,p,id){
  albumFrame(ctx);
  const {paper,button}=ctx,{gender,credentials}=profileData(p);
  paper.classList.add('rehab-file');
  paper.querySelector('h1').textContent='联系人档案';
  const record=rehabRecord(p,gender);
  const facts=node('div',null,'facts');
  if(p.licenses?.includes('PT')&&!credentials.some(([k])=>k==='执照'))
   credentials.push(['执照','物理治疗师（PT）']);
  const hobbies=node('div'),rows=window.HobbyLearning?.interestRows(p)||[];
  for(const row of rows)hobbies.append(node('div',row.name+(row.level==null?'':' · Lv.'+row.level)+(row.xp==null?'':' · '+row.xp+' XP')));
  for(const [key,value] of [...credentials,['兴趣爱好',rows.length?hobbies:'待补充']]){
   const line=node('div');
   line.append(node('span',key),value);
   facts.append(line);
  }
  record.append(facts);
  const choose=node('div','选择相处方式','choose'),choices=node('div',null,'choices');
  choose.append(node('span','剩余自由时间 '+currentCareerTime().free+' 小时'));
  const actions=p.relationshipRole==='teacher'
   ? [['teacherChat',p.teacherLabel==='导师'?'与导师聊聊':'与老师聊聊',1]]
   : [['meal','一起吃饭',0],['chat','聊天',1],['walk','散步交流',2],['visit','邀请做客',3]];
  for(const [kind,label,index] of actions){
   const q=R.quote(state,kind,[id],{free:freeFor(kind),recovery:recovery()});
   const invite=kind==='visit';
   // Guest selection precedes the resource check for the full group.
   const reason=invite?(p.relation<R.plans.visit.min?'亲密度暂不足':''):q.reason;
   const action=button('',()=>invite?visit([id]):confirmInteraction(kind,id,label),'opt '+kind,!!reason);
   const icon=node('span',null,'icon'),art=node('img');
   art.alt='';
   art.src='assets/relationships/contact-options-crayon.webp';
   art.style.transform='translateX('+(-25*index)+'%)';
   icon.append(art);
   const cost=[q.cost&&(invite?'每人 ':'')+'$'+q.cost,q.hours&&q.hours+'小时',q.energy&&'能量−'+q.energy].filter(Boolean);
   action.append(icon,node('strong',label),node('span',cost.join(' · '),'cost'));
   if(reason){
    action.classList.add('locked');
    action.append(node('span',reason==='亲密度暂不足'?'亲密度 '+R.plans[kind].min+' 解锁':reason,'lock'));
   }else action.append(node('span','›','go'));
   choices.append(action);
  }
  paper.append(record,choose,choices,button('返回关系网',contacts,'album-back'));
 }
 function detail(id){if(needsProfile(person(id)||{}))save();const p=person(id);if(!p)return contacts();const ctx=panel(p.name,contacts);
  if(['房产经纪人助理','持牌房产经纪人','资深房产经纪人','经纪团队负责人','房地产经纪公司负责人'].includes(state.job))return agentBook(ctx,p);
  const career=window.HospitalCareers?.roleFor(state.job);
  if(career==='rehab-therapist')return rehabDetail(ctx,p,id);
  const journal=career==='nurse',garden=career==='doctor';
  if(garden){
   ctx.stage.classList.add('doctor-contact');
   ctx.paper.className='relationship-detail garden-file';
  }else if(journal){
   ctx.stage.classList.add('nurse-journal');
   ctx.paper.className='nurse-journal-page nurse-file';
   if(p.nurseMentor)ctx.paper.classList.add('nurse-mentor');
   ctx.paper.dataset.gender=({male:"♂",female:"♀","男":"♂","女":"♀"})[p.gender]||"◇";
   const art=node('img',null,'journal-art');
   art.src='assets/career/hospital/nurse/contact.png';
   art.alt='联系人档案';
   ctx.paper.append(art,node('p',relationshipDate(),'relationship-subtitle'));
  }else ctx.paper.classList.add('relationship-detail','relationship-interaction','relationship-crayon','relationship-forest-detail','relationship-paper-detail','relationship-contact-grid');
  const school=schoolLayout();
  if(school){
   schoolPaper(ctx,contacts,'返回关系网');
   ctx.paper.classList.add('school-detail-board');
  }
  if(p.relationshipRole==='teacher'&&p.name==='周老师')ctx.paper.classList.add('relationship-zhou-redraw');
  const heading=ctx.paper.querySelector('h1'),hero=node('div',null,'relationship-detail-hero');
  const identity=node('div',null,'relationship-detail-identity');
  heading.before(hero);
  identity.append(heading,node('p',label(p),'relationship-ribbon'));
  const portrait=avatar(p,true,journal);
  if(school&&R.isSchoolDirector(p))portrait.querySelector('img').src='assets/relationships/school-director/contact-morgan.webp';
  hero.append(portrait,identity);
  if(school)identity.append(meter(p));
  profile(p,ctx.paper,school);
  if(journal){
   const interests=ctx.paper.querySelectorAll('.contact-interest');
   const icons={'园艺':'🪴','绘画':'🎨','健身':'🏋️','瑜伽':'🧘','烘焙':'🥐','个人阅读':'📚','厨艺':'🍳','烹饪':'🍳','摄影':'📷','咖啡品鉴':'☕'};
   for(const row of interests)row.dataset.icon=icons[row.textContent.split(' · ')[0]]||'✦';
  }
  const actionsHeading=node('div',null,'relationship-detail-actions-heading');
  actionsHeading.append(node('h2','选择相处方式'),node('p','剩余自由时间 '+currentCareerTime().free+'小时','relationship-note'));
  if(!school)ctx.paper.append(meter(p));
  ctx.paper.append(actionsHeading);
  const options=node('div',null,'relationship-contact-options');
  const teacher=p.relationshipRole==='teacher';
  const activities=teacher?[['teacherChat',p.teacherLabel==='导师'?'与导师聊聊':'与老师聊聊']]:[['meal','一起吃饭'],['chat','聊天'],['walk','散步交流']];
  if(school&&!teacher)activities.push(activities.shift());
  function addOption(kind,name,handler,disabled,summary,reason){
   const item=node('div',null,'relationship-contact-option');
   const button=ctx.button('',handler,'relationship-option '+kind,disabled);
   const art=node('span',null,'relationship-option-art'),text=node('span'),arrow=node('span','›');
   art.setAttribute('aria-hidden','true');
   arrow.setAttribute('aria-hidden','true');
   text.append(node('strong',name));
   if(school){
    if(disabled){
     const lock=node('span',null,'school-option-lock');
     lock.setAttribute('aria-hidden','true');
     text.prepend(lock);
    }
    button.append(text,node('small',reason||summary,'school-option-summary'));
    if(!disabled)button.append(arrow);
   }else{
    if(summary)text.append(node('small',summary));
    button.append(art,text,arrow);
   }
   item.append(button);
   if(journal||garden){
   if(reason)button.append(node('span',reason,'file-reason'));
  }else if(reason&&!school)item.append(node('p',reason,'relationship-reason'));
   options.append(item);
  }
  for(const [kind,name] of activities){
   const quote=R.quote(state,kind,[id],{free:freeFor(kind),recovery:recovery()});
   const summary=school?quote.hours+' 小时':(quote.cost?priceText(quote.cost)+' · ':'')+quote.hours+'小时 · 能量−'+quote.energy;
   const reason=quote.reason==='亲密度暂不足'&&(school||serverLayout())?'亲密度达到 '+R.plans[kind].min+' 解锁':quote.reason;
   addOption(kind,name,()=>confirmInteraction(kind,id,name),!quote.ok,summary,quote.ok?null:reason);
  }
  if(!teacher)addOption('visit','邀请做客',()=>visit([id]),p.relation<51,school?'整场 '+R.plans.visit.hours+' 小时':serverLayout()?'每人 $'+R.plans.visit.cost+' · 共'+R.plans.visit.hours+'小时':null,(school||serverLayout())&&p.relation<R.plans.visit.min?'亲密度达到 '+R.plans.visit.min+' 解锁':(journal||garden)&&p.relation<51?'亲密度暂不足':null);
  ctx.paper.append(options);
  if(!school)ctx.paper.append(ctx.button('返回关系网',contacts,'relationship-secondary'));
  if((chefLayout()||serverLayout())&&!school){
   if(serverLayout())ctx.stage.classList.add('server-file');
   ctx.stage.classList.add('chef-file');
   hero.append(node('span',null,'chef-snapshot'));
   bindChefNotebook(ctx,10);
  }
  if(garden){
   const back=ctx.paper.lastElementChild;
   back.setAttribute('aria-label','返回关系网');
   const body=node('div',null,'garden-file-body');
   body.setAttribute('role','region');
   body.setAttribute('aria-label','联系人资料与互动');
   body.append(hero,ctx.paper.querySelector('.relationship-profile'),ctx.paper.querySelector('.relationship-meter'),actionsHeading,options);
   back.before(body);
  }
 }
 function rehabVisit(ctx,selected){
  albumFrame(ctx);
  const {paper,button}=ctx,plan=R.plans.visit,limit=5;
  paper.classList.add('rehab-file','rehab-activity','rehab-visit');
  paper.querySelector('h1').textContent='邀请做客';
  const scene=node('img',null,'moment');
  scene.src='assets/relationships/contact-everyday-visit-c.webp';
  scene.alt='';
  const heading=node('div',null,'vis-label'),count=node('b'),grid=node('div',null,'guest-grid');
  count.setAttribute('aria-live','polite');
  heading.append(node('strong','选择客人'),node('span','亲密度 ≥ '+plan.min),count);
  const cards=[];
  for(const p of state.people.filter(p=>p.relation>=plan.min)){
   const id=R.identity(p),{badge,tag,job,bar,value}=albumIdentity(p);
   const card=button('',()=>{
    if(selected.includes(id))selected=selected.filter(x=>x!==id);
    else if(selected.length<limit)selected=[...selected,id];
    refresh();
   },'album-card');
   const tick=node('span',null,'tick');
   tick.setAttribute('aria-hidden','true');
   const teacher=p.relationshipRole==='teacher';
   card.append(avatar(p),tag,node('strong',p.name),node('span',job||'未记录','album-job'),bar,tick);
   if(teacher)card.append(node('span','仅限教师聊天','album-job'));
   card.setAttribute('aria-label',p.name+'，'+badge+'，亲密度 '+value+(teacher?'，仅限教师聊天':''));
   grid.append(card);
   cards.push({id,card,tick,teacher});
  }
  const note=node('div','每人 $'+plan.cost+'、能量 −2，整场共用 '+plan.hours+' 小时','visit-note');
  let token;
  const action=button('',()=>execute(ctx,'visit',selected,token),'visit-confirm');
  function refresh(){
   paper.querySelector('[role=status]')?.remove();
   for(const {id,card,tick,teacher} of cards){
    const checked=selected.includes(id);
    card.classList.toggle('selected',checked);
    card.setAttribute('aria-pressed',String(checked));
    card.disabled=!checked&&(teacher||selected.length>=limit);
    tick.textContent=checked?'✓':'';
   }
   count.textContent='已选 '+selected.length+' / '+limit+' 人';
   const quote=R.quote(state,'visit',selected,{free:freeFor('visit'),recovery:recovery()});
   token=R.token(state,'visit',selected);
   action.disabled=!quote.ok;
   action.textContent=selected.length?'确认邀请（'+selected.length+'人）':'请选择客人';
   if(selected.length)appendRehabCosts(action,quote);
  }
  paper.append(scene,heading,grid,note,action,button('返回关系网',contacts,'album-back'));
  refresh();
 }
 function visit(ids=[],origin=ids[0]){
  const serverVisit=serverLayout();
  const previous=overlay?.querySelector(':is(.visit-card,.journal-visit,.garden-action,.chef-file .relationship-visit) .relationship-guests');
  const scrollTop=previous?.scrollTop||0;
  const selected=ids.filter(id=>person(id)?.relation>=51),ctx=panel('邀请来家做客',contacts);
  if(window.HospitalCareers?.roleFor(state.job)==='rehab-therapist')return rehabVisit(ctx,selected);
  const list=node('div',null,'relationship-guests');
  for(const p of state.people.filter(p=>p.relation>=51&&(!serverVisit||p.relationshipRole!=='teacher'))){
   const id=R.identity(p),labelRow=node('label'),input=node('input');
   input.type='checkbox';input.checked=selected.includes(id);input.disabled=!input.checked&&selected.length>=5;
   input.onchange=()=>{if(ctx.valid())visit(input.checked?[...selected,id]:selected.filter(x=>x!==id),origin);};
   const identity=node('span',null,'relationship-guest-name');
   identity.append(node('strong',p.name),node('span',label(p)));
   labelRow.append(avatar(p),identity,input);
   list.append(labelRow);
  }
  const q=R.quote(state,'visit',selected,{free:currentCareerTime().free,recovery:recovery()}),token=R.token(state,'visit',selected);
  if(['房产经纪人助理','持牌房产经纪人','资深房产经纪人','经纪团队负责人','房地产经纪公司负责人'].includes(state.job)){
   const back=origin!=null?()=>detail(origin):contacts;
   const guests=list.childElementCount>1||!selected.length?{list,open:!!previous,scrollTop}:null;
   return agentPostcard(ctx,person(selected[0]),q,back,()=>execute(ctx,'visit',selected,token),null,guests);
  }
  if(window.HospitalCareers?.roleFor(state.job)==='doctor'){
   gardenActivity(ctx,'visit','邀请来家做客',selected,q,token,contacts,list);
   list.scrollTop=scrollTop;
   return;
  }
  if(window.HospitalCareers?.roleFor(state.job)==='nurse'){
   journalAction(ctx,'visit','邀请来家做客',selected,q,token,contacts,list);
   list.scrollTop=scrollTop;
   return;
  }
  ctx.paper.classList.add('relationship-interaction','relationship-visit','relationship-forest-activity','relationship-activity-paper','relationship-everyday-confirm','relationship-visit-directory');
  const school=schoolLayout();
  const date=node('p',relationshipDate(),'relationship-activity-date');
  const chefVisit=chefLayout()&&!school;
  const art=serverVisit?illustration('/server-visit.webp'):chefVisit?illustration('/chef-visit.webp'):everydayArt('visit',selected.map(person));
  const guide=node('p','邀请 1–5 位亲密度达到 51 的联系人。','relationship-subtitle game-rule-tip');
  if(school){
   schoolPaper(ctx,contacts,'返回关系网');
   ctx.paper.classList.add('school-activity-board');
   ctx.paper.append(art,guide);
  }else ctx.paper.append(date,art,ctx.paper.querySelector('h1'),guide);
  const summary=node('p',null,'relationship-ribbon relationship-visit-summary');
  for(const [symbol,text] of [['♧','已选'+selected.length+'人'],['$',priceText(q.cost)],['◷','整场'+q.hours+'小时'],['ϟ','能量−'+q.energy]]){
   const item=node('span'),icon=node('i',symbol);icon.setAttribute('aria-hidden','true');item.append(icon,text);summary.append(item);
  }
  ctx.paper.append(list,summary);
  if(!q.ok)ctx.paper.append(node('p',q.reason,'relationship-reason'));
  ctx.paper.append(forestAction(ctx,'确认邀请','visit',()=>execute(ctx,'visit',selected,token),!q.ok));
  if(!school)ctx.paper.append(ctx.button('返回关系网',contacts,'relationship-secondary'));
  if(chefVisit||serverVisit){
   ctx.stage.classList.add('chef-file');
   ctx.paper.classList.add('relationship-confirm');
   bindChefNotebook(ctx,10);
   list.scrollTop=scrollTop;
  }
 }
 $('networkBtn').onclick=function(...args){return inHouse()?contacts():previousNetwork?.apply(this,args)};openSocialPerson=function(i){return inHouse()?state.people?.[i]?detail(R.identity(state.people[i])):contacts():previousPerson(i)};doSocial=function(...args){return inHouse()?false:previousSocial.apply(this,args)};
 const previousClear=clearModals;clearModals=function(){close();return previousClear.apply(this,arguments)};
 window.RelationshipPages={open:contacts,detail,visit,close};
})();
