// Approved artwork headers with live values and real, guarded controls.
(function(){'use strict';const H=HobbyLearning;let overlay=null;
 const node=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n;};
 const blockedText={max:'已满级',recovery:'当前需先安心疗养',funds:'现金不足',time:'可安排的自由时间不足',energy:'能量不足',stale:'页面已过期，请重新打开',save:'保存失败，本次练习已全部撤回，请重试。'};
 function close(){overlay?.remove();overlay=null;document.body.classList.remove('hobby-pages-open');}
 const priorClear=clearModals;clearModals=function(){close();return priorClear.apply(this,arguments)};
 const priorTime=currentCareerTime;currentCareerTime=function(){const t=priorTime();return !state?t:{...t,free:Math.max(0,t.free-H.hours(state)),hobbyActivityHours:H.hours(state)};};
 function options(){return {free:currentCareerTime().free,reserve:typeof necessaryPetCareHours==='function'?necessaryPetCareHours():0,recovery:isRecoveryMonth(state),save};}
 function panel(title,art,back){close();clearModals();window.EducationPages?.close();window.RelationshipPages?.close();window.PetPages?.close();window.hideRoom?.();
  const owner=state,chosen=slot,month=state.month,section=node('section',null,'hobby-overlay');overlay=section;if(isBarista())section.classList.add('barista-practice');section.setAttribute('role','dialog');section.setAttribute('aria-modal','true');section.setAttribute('aria-label',title);document.body.append(section);document.body.classList.add('hobby-pages-open');
  const valid=()=>state===owner&&slot===chosen&&state.month===month&&overlay===section&&section.isConnected;
  const paper=node('div',null,'hobby-paper'),scene=node('div',null,'hobby-scene'),img=node('img');img.src=art.endsWith('.webp')||art.endsWith('.png')?art:'assets/hobbies/'+art+'.webp';img.alt='';scene.append(img);paper.append(scene);section.append(paper);
  const content=node('div',null,'hobby-content');paper.append(content);const head=node('header'),returnButton=node('button','返回');returnButton.type='button';returnButton.onclick=()=>{if(valid())back();};head.append(returnButton);content.append(head,node('h1',title));
  section.onkeydown=e=>{if(e.key==='Escape'&&valid()){e.preventDefault();back();}if(e.key==='Tab'){const all=[...section.querySelectorAll('button')].filter(b=>!b.disabled),first=all[0],last=all.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}}};returnButton.focus({preventScroll:true});
  function button(text,fn,primary=false,disabled=false,parent=content){const b=node('button',text,primary?'hobby-primary':'');b.type='button';b.disabled=disabled;b.onclick=()=>{if(valid())fn(b);};parent.append(b);return b;}
  return {content,valid,button};
 }
 function room(){close();openRoom();}
 function menu(kind='hobby'){if(!state)return;if(window.CareerPages)return kind==='specialist'?CareerPages.skills():CareerPages.hobbies();const skills=kind==='specialist',ctx=panel(skills?'饮品制作专项':'兴趣爱好',skills?'latte-art-confirmed':'coffee-tasting-10xp-confirmed',room);
  const list=node('div',null,'hobby-list');ctx.content.append(list);
  for(const id of Object.keys(H.activities)){const a=H.practice(state,id);if(a.kind!==kind)continue;const n=H.xp(state,id),b=ctx.button('',()=>detail(id),false,false,list);b.className='hobby-choice';b.append(node('strong',a.name),node('span','Lv.'+H.level(n,id)+(n>=H.maxXP(id)?' · 已满级':' · '+n+' XP')),node('small',money(a.cost)+' · '+a.hours+'小时 · 能量−'+(id==='fitness'?H.fitnessEffects(H.level(n)).energy:a.energy)));}
  if(!skills){ctx.button('厨艺',()=>cooking(()=>menu()));const old=[...new Set([...Object.keys(state.hobbies||{}),...Object.keys(state.hobbyXP||{})])];if(old.length){const history=node('details',null,'hobby-legacy');history.append(node('summary','原有兴趣记录'));for(const name of old)history.append(node('p',name+(Number.isFinite(state.hobbies?.[name])?' · Lv.'+state.hobbies[name]:'')+(Number.isFinite(state.hobbyXP?.[name])?' · '+state.hobbyXP[name]+' XP':' · 经验未记录')));ctx.content.append(history);}}
  ctx.button(skills?'返回房屋':'饮品制作专项',skills?room:()=>menu('specialist'));if(!skills)ctx.button('返回房屋',room);
 }
 function skill({id,art,title,back,backLabel,level,xp,max,progressText,stats=[],note,notice='',action,disabled=false,confirm}){
  const ctx=panel(title,art||'assets/approved-skills/'+(id==='service'?'crayon-b/service':id)+'.webp',back);
  const {content}=ctx,section=content.closest('.hobby-overlay');
  section.classList.add('approved-skill-card');
  if(['instruction','communication','administration'].includes(id))section.classList.add('school-skill-detail');
  const experienceIcon={latte:'xp-latte',pourOver:'xp-pour',management:'xp-management',instruction:'xp-management',communication:'xp-management',administration:'xp-management'}[id];
  if(experienceIcon||id==='service')section.classList.add('career-texture');
  if(id==='service')section.classList.add('career-service-detail');
  window.showRoomBehindPanel?.();
  const header=content.querySelector('header');
  header.querySelector('button').textContent='← '+backLabel;
  header.append(content.querySelector('h1'));
  content.parentElement.prepend(header);

  const progress=node('div',null,'approved-skill-progress');
  const caption=node('div',null,'approved-skill-caption');
  caption.append(node('strong','Lv.'+level),node('span',progressText||xp+' / '+max+' XP'));
  const track=node('progress');
  track.max=max;track.value=xp;track.setAttribute('aria-label',title+'经验');
  progress.append(caption,track);content.append(progress);
  if(stats.length){
   const grid=node('dl',null,'approved-skill-stats');
   stats.forEach(([label,value,iconPath],index)=>{
    const cell=node('div'),icon=node('img');
    const icons=experienceIcon?['cost','time','energy',experienceIcon]:['cost','time','energy','xp'];
    icon.src=iconPath??'assets/approved-skills/'+(experienceIcon?'crayon-b/':'')+icons[index]+'.webp';icon.alt='';
    cell.append(node('dt',label),icon,node('dd',value));grid.append(cell);
   });
   content.append(grid);
  }
  for(const text of [note].flat())if(text)content.append(node('p',text,'approved-skill-note'));
  const status=node('p',notice,'approved-skill-status');
  status.setAttribute('role','status');content.append(status);
  if(action)ctx.button(action,b=>{
   b.disabled=true;
   const error=confirm();
   if(error){status.textContent=error;b.disabled=false;}
  },true,disabled);
  content.tabIndex=0;
  content.setAttribute('aria-label',title+'，可上下滑动');
  const role=CareerLearningRules.role(state.job);
  if(!['latte','pourOver','management','service'].includes(id)||role){
   const roleLabel=role&&role!=='barista'?CareerLearningRules.roles[role].name.split(' ')[0]:null;
   SkillCardArt.detail(ctx,id,header,{level,xp,max,progressText,roleLabel});
  }
  return ctx;
 }
 function yogaDetail(back,notice=''){
  const id='yoga',xp=H.xp(state,id),lv=H.level(xp),max=lv===5;
  const q=H.quote(state,id,options()),expected=H.token(state,id);
  const teacher=window.SchoolCareer?.working(state);
  const doctor=window.HospitalCareers?.roleFor(state.job)==='doctor';
  const nurse=window.HospitalCareers?.roleFor(state.job)==='nurse';
  const rehab=window.HospitalCareers?.roleFor(state.job)==='rehab-therapist';
  const chef=CHEF_STAGES.some(stage=>stage.job===state.job);
  const separateFeedback=teacher||doctor||nurse||rehab||chef;
  const art=chef?'yoga-chef.webp':nurse?'yoga-nurse.webp':doctor?'yoga-doctor.webp':teacher?'yoga-teacher.webp':'training.png';
  const ctx=panel('瑜伽',rehab?'assets/career/hospital/rehab-therapist/yoga.png':'assets/hobbies/yoga/'+art,back);
  overlay.classList.add('yoga-training');
  if(doctor)overlay.classList.add('doctor-yoga');
  if(nurse)overlay.classList.add('nurse-yoga');
  if(rehab)overlay.classList.add('rehab-yoga');
  if(chef)overlay.classList.add('chef-yoga');
  if(teacher)overlay.classList.add('teacher-yoga');
  window.showRoomBehindPanel?.();
  const paper=ctx.content.parentElement;
  const image=paper.querySelector('img'),returnButton=ctx.content.querySelector('button');
  image.alt='瑜伽 · 每次 $20，自由时间 −2 小时，能量 −2';
  returnButton.textContent='返回个人爱好';
  paper.replaceChildren(ctx.content);
  ctx.content.replaceChildren(image,returnButton);
  const field=(cls,text)=>ctx.content.append(node('span',text,'yoga-'+cls));
  const current=xp-H.thresholds[lv],target=H.thresholds[lv+1]-H.thresholds[lv];
  field('level','Lv.'+lv);
  field('xp',max?'800 XP · 已满级':current+' / '+target+' XP');
  const bar=node('i');
  bar.style.width=(max?100:100*current/target)+'%';
  const track=node('div',null,'yoga-track');
  track.append(bar);ctx.content.append(track);
  const e=H.yogaEffects(lv);
  field('gain',max?'已满级':'+'+Math.min(10,800-xp)+' XP');
  field('happy','+'+e.happiness);
  field('stress','−'+Math.abs(e.stress));
  const next=max?null:H.yogaEffects(lv+1);
  const tip=max?'已满级，仍可参加训练':'Lv.'+(lv+1)+' 起，'+(next.stress!==e.stress?'每次压力减少 '+(-next.stress)+' 点':'每次幸福度增加 '+next.happiness+' 点');
  const warning=!q.ok&&blockedText[q.reason];
  const status=node('span',separateFeedback?warning||notice||'':warning||notice||tip,separateFeedback?'yoga-feedback':'yoga-tip');
  if(separateFeedback)ctx.content.append(node('span',tip,'yoga-tip'));
  status.setAttribute('role','status');ctx.content.append(status);
  ctx.button('去瑜伽馆',button=>{
   button.disabled=true;
   const result=H.confirm(state,id,expected,options());
   if(!result.ok){status.textContent=blockedText[result.reason];button.disabled=false;return;}
   render();yogaDetail(back,'本次训练已保存');
  },true,!q.ok);
  returnButton.focus({preventScroll:true});
 }
 function fitnessDetail(back,notice=''){
  const id='fitness',a=H.activities[id],xp=H.xp(state,id),lv=H.level(xp),maxed=lv===5;
  const effects=H.fitnessEffects(lv),expected=H.token(state,id),q=H.quote(state,id,options());
  const ctx=panel(a.name,'assets/hobby-review/fitness-detail.webp',back);
  const overlay=ctx.content.closest('.hobby-overlay'),paper=ctx.content.parentElement;
  overlay.classList.add('fitness-illustrated','fitness-floating');
  window.showRoomBehindPanel?.();
  paper.querySelector('.hobby-scene img').alt='';
  const backButton=ctx.content.querySelector('button');
  backButton.textContent='返回兴趣爱好';
  backButton.className='fitness-back';
  ctx.content.replaceChildren(backButton);
  const add=(label,text,cls)=>{
   const field=node('p',text,'fitness-field '+cls);
   if(label)field.setAttribute('aria-label',label+'：'+text);
   ctx.content.append(field);
  };
  add('当前等级','Lv.'+lv,'fitness-level');
  const start=H.thresholds[lv],end=H.thresholds[lv+1];
  add('当前经验',maxed?'800 XP · 已满级':(xp-start)+' / '+(end-start)+' XP','fitness-xp');
  const bar=node('progress',null,'fitness-progress');
  bar.max=maxed?1:end-start;bar.value=maxed?1:xp-start;
  bar.setAttribute('aria-label','当前等级经验');ctx.content.append(bar);
  add(null,maxed?'已满级':'下一级 Lv.'+(lv+1),'fitness-next');
  add('费用与消耗','$'+a.cost+' · '+a.hours+' 小时 · 能量 −'+effects.energy,'fitness-cost');
  add('训练效果','压力 −'+Math.abs(a.stress)+' · 健康 +'+effects.health+' · '+(maxed?'经验已满':'经验 +'+Math.min(a.xp,H.thresholds[5]-xp)+' XP'),'fitness-effect');
  if(maxed){
   add(null,'满级训练收益已生效','fitness-next-effect');
   add(null,'每次训练消耗 2 点能量，健康 +2','fitness-milestone');
  }else{
   const target=[2,4,5].find(level=>level>lv),future=H.fitnessEffects(target);
   const benefit=future.energy!==effects.energy?'每次能量消耗降为 '+future.energy+' 点':'每次训练健康 +'+future.health;
   add(null,'Lv.'+(lv+1)+(target===lv+1?' 可获得新收益':' 训练效果不变'),'fitness-next-effect');
   add(null,'Lv.'+target+' 起，'+benefit,'fitness-milestone');
  }
  const status=node('p',notice||(!q.ok?blockedText[q.reason]:''),'fitness-status');
  status.setAttribute('role','status');ctx.content.append(status);
  const train=ctx.button(a.action,button=>{
   button.disabled=true;
   const result=H.confirm(state,id,expected,options());
   if(!result.ok){status.textContent=blockedText[result.reason]||'本次未完成';button.disabled=false;return;}
   render();fitnessDetail(back,'本次训练已保存。');
  },true,!q.ok);
  train.classList.add('fitness-train');
  SkillCardArt.hobbyDetail(ctx,id,{level:lv,progress:maxed?'800 XP · 已满级':(xp-start)+' / '+(end-start)+' XP',
   xp:maxed?'已满级':'+'+Math.min(a.xp,H.thresholds[5]-xp)+' XP',energy:effects.energy,health:effects.health,action:a.action});
 }
 const cookingArt='assets/hobbies/cooking/';
 function isBarista(){return window.CareerLearningRules?.role(state.job)==='barista';}
 function baristaCookingCard(title,asset,description,back){
  const ctx=panel(title,asset.endsWith('.png')?asset:cookingArt+asset+'.webp',back);
  const section=ctx.content.closest('.hobby-overlay');
  section.classList.add('barista-cooking-card');
  section.querySelector('img').alt=description;
  ctx.content.replaceChildren();
  window.showRoomBehindPanel?.();
  return ctx;
 }
 // Both notebook pages share one illustrated spread. Coordinates are in artwork pixels.
 function chefNotebook(back,book=false){
  const recipes=H.recipes,done=H.cookingCollection(state);
  const level=H.cookingLevel(state),progress=H.cookingXP(state)%100;
  const title=book?'我的菜谱':'厨艺',ctx=panel(title,cookingArt+'chef-kitchen.webp',back);
  window.showRoomBehindPanel?.();
  overlay.className='hobby-overlay chef-kitchen';
  const page=node('div',null,'chef-spread'+(book?' chef-book-page':''));
  overlay.replaceChildren(page);
  const open=()=>cooking(back);
  function place(e,x,y,w,h){
   Object.assign(e.style,{left:x/714*100+'%',top:y/1068*100+'%',width:w/714*100+'%',height:h/1068*100+'%'});
   page.append(e);
   return e;
  }
  function field(label,x,y,w,h,size,cls=''){
   const e=place(node('span',label,'ck-field '+cls),x,y,w,h);
   e.style.fontSize=size/7.14+'cqw';
   return e;
  }
  function hit(label,fn,x,y,w,h){
   const b=place(ctx.button('',fn,false,false,page),x,y,w,h);
   b.setAttribute('aria-label',label);
   return b;
  }
  // Preserve the hand lettering for the printed values. Only replace differing fields.
  const count=done.length;
  if(book){
   page.setAttribute('role','group');
   page.setAttribute('aria-label','已收录 '+count+' / 5');
   if(count!==2)field(count,376,367,40,43,35,'ck-olive ck-count');
   const tops=[422,515,610,705,797];
   recipes.forEach((r,i)=>{
    const got=done.includes(r),y=tops[i];
    if(got!==(i<2)){
     field(r.name,201,y+12,291,65,42,got?'ck-name':'ck-name ck-muted');
     if(got)field('再做  〉',504,y+14,151,59,36);
     else field('',504,y+14,151,59,0,'ck-lock');
     place(node('i',null,got?'ck-ready':'ck-missing'),37,y,635,86);
    }
    if(got)hit('再做'+r.name,()=>cookingConfirm(r,()=>cookbook(back)),35,y,641,89);
    else page.append(node('span',r.name+' 未收录','cooking-sr'));
   });
   hit('返回厨艺',back,177,936,354,92);
  }else{
   const r=recipes[level],first=progress>=80,action=(first?'完成':'练习')+r.name;
   hit('返回兴趣爱好',back,51,45,276,70);
   page.append(node('span','Lv.'+level+' · '+progress+' / 100 XP','cooking-sr'));
   if(level!==2)field('Lv.'+level,81,419,126,63,51,'ck-level');
   if(progress!==30){
    field(progress+' / 100 XP',333,419,225,33,33,'ck-xp');
    const bar=field('',242,458,395,23,0,'ck-bar');
    bar.append(node('i'));
    bar.firstChild.style.width=progress+'%';
   }
   if(level!==2){
    const dish=field('',75,552,208,124,0,'ck-dish');
    const icon=node('i');
    icon.style.backgroundPosition='-165cqw -'+([430,521,619,712,802][level]/7.14*1.5)+'cqw';
    dish.append(icon);
    field(r.name,291,555,299,51,42,'ck-name');
   }
   if(first){
    const xp=Math.max(0,Math.min(500,Math.floor(Number(state.chefCareer?.xp?.[r.skill])||0)));
    const gain=Math.min(10,500-xp);
    field('首次做成 · 厨艺 +'+(100-progress)+' XP'+(gain?'、'+H.cookingSkillName(r.skill)+' +'+gain+' XP':''),286,606,377,42,21);
   }else page.append(node('span','本次练习 · 厨艺 +10 XP','cooking-sr'));
   if(first||level!==2)field(action,184,695,345,50,41,'ck-gold');
   hit(action,()=>cookingConfirm(r,open),140,680,434,85);
   recipes.slice(1).forEach((item,i)=>{
    const label=i+1<level?'已收录':i+1===level?'当前练习':'Lv.'+(i+1)+' 可练';
    if(label!==['已收录','当前练习','Lv.3 可练','Lv.4 可练'][i])
     field(label,[58,215,378,538][i],890,127,31,22,i+1<=level?'ck-olive':'ck-level');
    page.append(node('span',item.name+' '+label,'cooking-sr'));
   });
   if(count!==2)field(count,401,958,40,49,42,'ck-gold');
   hit('我的菜谱 '+count+' / 5',()=>cookbook(open),170,940,366,92);
  }
  page.querySelector('button').focus({preventScroll:true});
 }
 function cooking(back=()=>CareerPages.hobbies()){
  const teacher=window.SchoolCareer?.working(state);
  const barista=isBarista();
  const doctor=window.HospitalCareers?.roleFor(state.job)==='doctor';
  const nurse=window.HospitalCareers?.roleFor(state.job)==='nurse';
  const rehab=window.HospitalCareers?.roleFor(state.job)==='rehab-therapist';
  const chef=CHEF_STAGES.some(stage=>stage.job===state.job);
  if((barista||teacher||doctor||nurse||rehab||chef)&&H.cookingLevel(state)===5&&H.cookingCollection(state).length===H.recipes.length){
   const ctx=baristaCookingCard('厨艺',chef?'chef-mastered':rehab?'assets/career/hospital/rehab-therapist/cooking-mastered.png':nurse?'nurse-mastered':doctor?'doctor-mastered':teacher?'teacher-mastered':'barista-mastered',
    '当前进度 Lv.5，500 / 500 XP。五道菜均已收录：'+H.recipes.map(recipe=>recipe.name).join('、'),back);
   if(rehab)ctx.content.closest('.hobby-overlay').classList.add('pt-cooking-mastered');
   ctx.button(rehab?'返回个人爱好':'返回兴趣爱好',back).className='barista-cooking-back';
   ctx.button('我的菜谱 5 / 5',()=>cookbook(()=>cooking(back)),true).focus({preventScroll:true});
   return;
  }
  if(chef&&H.cookingLevel(state)<5)return chefNotebook(back);
  const detailArt=rehab?'assets/career/hospital/rehab-therapist/cooking.png':cookingArt+(barista?'barista-detail.webp':teacher?'cooking-teacher.webp':'detail.webp');
  const ctx=panel('厨艺',detailArt,back);
  const {content}=ctx,section=content.closest('.hobby-overlay');
  const xp=H.cookingXP(state),lv=H.cookingLevel(state),recipe=H.recipes[lv],collected=H.cookingCollection(state).length;
  section.classList.add('cooking-art-page','cooking-detail');
  if(teacher)section.classList.add('cooking-teacher-overview');
  if(rehab)section.classList.add('pt-cooking-overview');
  if(barista||teacher||rehab){
   if(barista)section.classList.add('cooking-barista-overview');
   window.showRoomBehindPanel?.();
  }
  section.querySelector('.hobby-scene').remove();
  const art=node('img');
  art.src=detailArt;
  art.width=rehab?1024:barista?853:941;
  art.height=rehab?1536:barista?1506:1672;
  art.alt='';
  content.replaceChildren(art);
  const open=()=>cooking(back);
  function hotspot(label,fn,cls){
   const b=ctx.button('',fn);
   b.className=cls;
   b.setAttribute('aria-label',label);
   return b;
  }
  const backButton=hotspot(rehab?'返回个人爱好':'返回兴趣爱好',back,'cooking-back');
  if(xp){
   const level=node('span','Lv.'+lv,'cooking-live-level');
   const value=node('span',lv===5?'500 XP · 已满级':xp%100+' / 100 XP','cooking-live-xp');
   if(teacher&&lv===5)value.classList.add('cooking-teacher-max-xp');
   const bar=node('progress',null,'cooking-live-progress');
   bar.max=100;
   bar.value=lv===5?100:xp%100;
   bar.setAttribute('aria-label','厨艺当前等级经验');
   content.append(level,value,bar);
  }else{
   content.append(node('span','Lv.0 · 0 / 100 XP','cooking-sr'));
  }
  const first=xp%100>=80;
  if(lv===0&&!first){
   hotspot('练习蒸水蛋',()=>cookingConfirm(recipe,open),'cooking-practice');
   content.append(node('span','本次练习 · 厨艺 +10 XP。首次做成 · 爱好 +20 XP、烹饪技法 +10 XP，计入升厨师进度。','cooking-sr'));
  }else{
   const card=node('div',null,'cooking-live-action');
   content.append(card);
   if(recipe){
    const skill=H.cookingSkillName(recipe.skill);
    const skillXP=Math.max(0,Math.min(500,Math.floor(Number(state.chefCareer?.xp?.[recipe.skill])||0)));
    card.append(node('strong',recipe.name),
     node('p',first?'首次做成 · 厨艺 +'+(100-xp%100)+' XP、'+skill+' +'+Math.min(10,500-skillXP)+' XP':'本次练习 · 厨艺 +10 XP'),
     node('small','首次做成的职业经验计入对应晋升技能。'));
    ctx.button((first?'完成':'练习')+recipe.name,()=>cookingConfirm(recipe,open),true,false,card);
   }else card.append(node('strong','厨艺已满级'),node('p','五道菜均已收录，可从「我的菜谱」再做。'));
  }
  if(lv>0){
   const list=node('div',null,'cooking-live-recipes');
   H.recipes.slice(1).forEach((entry,i)=>{
    const row=node('div');
    row.append(node('strong',entry.name),node('span',i+1<lv?'已收录':i+1===lv?'当前练习':'Lv.'+(i+1)+' 可练'));
    list.append(row);
   });
   content.append(list);
  }
  const book=hotspot('我的菜谱 '+collected+' / 5',()=>cookbook(open),'cooking-book');
  if(collected)book.append(node('span','我的菜谱 '+collected+' / 5'));
  backButton.focus({preventScroll:true});
 }
 const cookingPracticeValues={
  egg:[4,1,2],loofah:[5,1,2],beef:[9,2,3],fish:[12,2,3],chicken:[14,3,4]
 };
 const baristaRecipeArtwork={
  loofah:{
   'confirm':[0.6932367149758454,"87.94% 23.19% 3.52% 34.78%","1.51% 55.80% 89.45% 5.80%"],
   'receipt':[0.9654605263157895,"79.45% 24.82% 7.53% 26.24%"],
   'first-confirm':[0.7909836065573771,"81.82% 25.18% 6.25% 25.90%","92.61% 30.22% 0.57% 30.94%"],
   'first-receipt':[0.8027777777777778,"84.39% 25.90% 3.47% 25.90%"],
   'repeat-confirm':[0.7841530054644809,"79.55% 23.91% 8.52% 25.36%","89.77% 30.43% 0.57% 29.71%"],
   'repeat-receipt':[0.8072625698324022,"83.72% 19.42% 2.91% 19.42%"],
  },
  beef:{
   'confirm':[0.6899038461538461,"88.00% 23.19% 3.50% 34.78%","1.50% 55.80% 89.00% 5.80%"],
   'receipt':[0.9654605263157895,"79.45% 24.82% 6.16% 26.24%"],
   'first-confirm':[0.7866847826086957,"81.92% 25.18% 6.21% 25.90%","91.53% 29.50% 0.00% 30.22%"],
   'first-receipt':[0.8117977528089888,"84.80% 25.90% 2.34% 25.90%"],
   'repeat-confirm':[0.7884615384615384,"80.00% 23.91% 8.00% 25.36%","90.29% 30.43% 0.00% 29.71%"],
   'repeat-receipt':[0.8117977528089888,"84.21% 19.42% 1.75% 19.42%"],
  },
  fish:{
   'confirm':[0.6899038461538461,"87.50% 23.19% 3.00% 34.78%","1.00% 55.80% 89.50% 5.80%"],
   'receipt':[0.9670510708401977,"79.45% 24.82% 6.16% 26.24%"],
   'first-confirm':[0.7997237569060773,"82.18% 25.18% 5.75% 25.90%","91.95% 29.50% 0.00% 30.22%"],
   'first-receipt':[0.8027777777777778,"84.39% 25.18% 3.47% 25.18%"],
   'repeat-confirm':[0.779891304347826,"80.23% 23.91% 7.91% 25.36%","89.83% 30.43% 0.56% 29.71%"],
   'repeat-receipt':[0.8083916083916084,"84.30% 19.42% 2.33% 19.42%"],
  },
  chicken:{
   'confirm':[0.6899038461538461,"88.00% 23.19% 3.00% 34.78%","1.50% 55.80% 89.00% 5.80%"],
   'receipt':[0.952922077922078,"79.05% 24.82% 5.41% 26.24%"],
   'first-confirm':[0.7866847826086957,"81.92% 25.18% 6.21% 25.90%","92.09% 29.50% 0.00% 30.22%"],
   'first-receipt':[0.7983425414364641,"84.48% 25.18% 3.45% 25.18%"],
   'repeat-confirm':[0.779891304347826,"79.66% 23.91% 8.47% 25.36%","89.83% 30.43% 0.56% 29.71%"],
   'repeat-receipt':[0.7983425414364641,"83.91% 19.42% 2.87% 19.42%"],
  },
 };
 function baristaRecipeCard(title,recipe,kind,back){
  const ctx=baristaCookingCard(title,'barista-'+recipe+'-'+kind,title,back);
  const section=ctx.content.closest('.hobby-overlay');
  section.classList.add('barista-egg-'+kind);
  const layout=baristaRecipeArtwork[recipe]?.[kind];
  if(layout){
   const [ratio,action,returnButton]=layout;
   section.classList.add('barista-recipe-illustrations');
   section.style.setProperty('--egg-ratio',ratio);
   section.style.setProperty('--egg-cta',action);
   if(returnButton)section.style.setProperty('--egg-back',returnButton);
  }
  return ctx;
 }
 function cookingPracticeCard(title,recipe,kind,back){
  if(isBarista())return baristaRecipeCard(title,recipe.id,kind,back);
  const chefArt={
   egg:['confirm','receipt','first-confirm','repeat-confirm','repeat-receipt'],
   loofah:['confirm','receipt','first-confirm','repeat-confirm','repeat-receipt'],
   beef:['confirm','receipt','first-confirm','repeat-confirm','repeat-receipt'],
   fish:['confirm','receipt','first-confirm','repeat-confirm','repeat-receipt'],
   chicken:['confirm','receipt','first-confirm','repeat-confirm','repeat-receipt']
  };
  const chefCard=chefArt[recipe.id]?.includes(kind)&&CHEF_STAGES.some(stage=>stage.job===state.job);
  const key=recipe.id+'-'+kind;
  const ptArt=['egg','loofah','beef','fish','chicken'].includes(recipe.id)&&['confirm','receipt','first-confirm','repeat-confirm','repeat-receipt'].includes(kind)&&window.HospitalCareers?.roleFor(state.job)==='rehab-therapist';
  const ctx=panel(title,ptArt?'assets/career/hospital/rehab-therapist/'+key+'.png':cookingArt+(chefCard?'chef-':'practice/')+key+'.webp',back);
  if(chefCard)overlay.classList.add('chef-kitchen','chef-'+key);
  const section=ctx.content.closest('.hobby-overlay');
  if(ptArt)section.classList.add('pt-'+key);
  section.classList.add('cooking-practice-card','cooking-practice-'+kind);
  if(recipe.id==='egg')section.classList.add('cooking-practice-egg');
  if(recipe.id==='chicken')section.classList.add('cooking-practice-chicken');
  section.querySelector('.hobby-scene img').alt=title;
  ctx.content.replaceChildren();
  window.showRoomBehindPanel?.();
  return ctx;
 }
 function teacherRecipeCard(title,recipe,back){
  const ctx=panel(title,cookingArt+'teacher-'+recipe+'.webp',back);
  const section=ctx.content.closest('.hobby-overlay');
  section.classList.add('teacher-recipe-card');
  ctx.content.querySelector('header').remove();
  section.querySelector('.hobby-paper').prepend(ctx.content.querySelector('h1'));
  window.showRoomBehindPanel?.();
  return ctx;
 }
 function teacherRecipeReceipt(title,recipe,summary,action,back){
  const ctx=teacherRecipeCard(title,recipe,back);
  ctx.content.append(node('p',summary,'teacher-recipe-result'));
  ctx.button(action,back,true).focus({preventScroll:true});
 }
 function cookingConfirm(recipe,back){
  const opts=()=>({...options(),recipe:recipe.id});
  const quote=H.quote(state,'cooking',opts());
  const expected=H.token(state,'cooking',recipe.id);
  const repeat=H.recipes.indexOf(recipe)<H.cookingLevel(state);
  const firstBlocked=!repeat&&H.cookingXP(state)%100>=80&&CHEF_STAGES.some(stage=>stage.job===state.job)&&
   recipe.stress===-3&&(
    recipe.hours===1&&recipe.energy===2&&['funds','energy','time','recovery'].includes(quote.reason)&&(
     recipe.id==='egg'&&recipe.cost===4||recipe.id==='loofah'&&recipe.cost===5&&H.cookingLevel(state)===1)||
    recipe.id==='beef'&&recipe.cost===9&&recipe.hours===2&&recipe.energy===3&&H.cookingLevel(state)===2&&['funds','energy','time','recovery'].includes(quote.reason));
  const first=quote.first||firstBlocked;
  const title=(first?'完成':repeat?'再做':'练习')+recipe.name;
  const backLabel=repeat?'返回菜谱':'返回厨艺';
  const kind=first?'first-confirm':repeat?'repeat-confirm':'confirm';
  const printed=cookingPracticeValues[recipe.id];
  const eggBlocked=['funds','energy','time','recovery'].includes(quote.reason)&&recipe.id==='egg'&&!repeat&&H.cookingXP(state)<80&&
   CHEF_STAGES.some(stage=>stage.job===state.job)&&recipe.cost===4&&recipe.hours===1&&recipe.energy===2&&recipe.stress===-3;
  const repeatBlocked=repeat&&CHEF_STAGES.some(stage=>stage.job===state.job)&&
   recipe.stress===-3&&(
    recipe.hours===1&&recipe.energy===2&&['funds','energy','time','recovery'].includes(quote.reason)&&(
     recipe.id==='egg'&&recipe.cost===4||recipe.id==='loofah'&&recipe.cost===5)||
    recipe.id==='beef'&&recipe.cost===9&&recipe.hours===2&&recipe.energy===3&&['funds','energy','time','recovery'].includes(quote.reason));
  const loofahBlocked=['funds','energy','time','recovery'].includes(quote.reason)&&recipe.id==='loofah'&&!repeat&&H.cookingLevel(state)===1&&H.cookingXP(state)%100<80&&
   CHEF_STAGES.some(stage=>stage.job===state.job)&&recipe.cost===5&&recipe.hours===1&&recipe.energy===2&&recipe.stress===-3;
  const beefBlocked=['funds','energy','time','recovery'].includes(quote.reason)&&recipe.id==='beef'&&!repeat&&H.cookingLevel(state)===2&&H.cookingXP(state)%100<80&&
   CHEF_STAGES.some(stage=>stage.job===state.job)&&recipe.cost===9&&recipe.hours===2&&recipe.energy===3&&recipe.stress===-3;
  const illustrated=beefBlocked||loofahBlocked||repeatBlocked||firstBlocked||eggBlocked||quote.ok&&quote.stress===-3&&
   printed?.[0]===quote.cost&&printed[1]===quote.hours&&printed[2]===quote.energy;
  const teacher=window.SchoolCareer?.working(state);
  const ctx=teacher?teacherRecipeCard(title,recipe.id,back):
   illustrated?cookingPracticeCard(title,recipe,kind,back):panel(title,cookingArt+recipe.id+'.webp',back);
  const status=node('p',quote.ok?'':blockedText[quote.reason]||'当前无法练习。');
  status.setAttribute('role','status');
  if((eggBlocked||firstBlocked||repeatBlocked||loofahBlocked||beefBlocked)&&quote.reason==='recovery'){
   overlay.classList.add('chef-egg-funds','chef-egg-recovery');
   status.replaceChildren(node('span',status.textContent));
   ctx.content.append(node('p','食材费 '+money(recipe.cost)+'，自由时间 −'+recipe.hours+' 小时，能量 −'+recipe.energy+'，压力 −3，'+(repeatBlocked?'本次不增加厨艺经验。':firstBlocked?'首次做成会收录菜谱。':'练习后厨艺 +10 XP。'),'cooking-sr'));
  }else if(eggBlocked||firstBlocked||repeatBlocked||loofahBlocked||beefBlocked){
   const lowEnergy=quote.reason==='energy',lowTime=quote.reason==='time';
   overlay.classList.add('chef-egg-funds');
   status.replaceChildren(node('span',lowTime?'自由时间不足':status.textContent));
   const fee=node('div',null,'chef-egg-fee');
   if(lowTime){
    const {free,reserve}=opts();
    const gap=recipe.hours-Math.max(0,free-reserve);
    fee.classList.add('chef-egg-time');
    fee.append(node('span','自由时间 −'+recipe.hours+'小时'),node('strong','还差 '+gap+' 小时'));
    overlay.classList.add('chef-egg-time-block');
   }else if(lowEnergy){
    fee.classList.add('chef-egg-energy');
    fee.append(node('span','能量 −'+recipe.energy),node('strong','还差 '+(recipe.energy-state.energy)+' 点'));
   }else fee.append(node('span','食材费 '+money(recipe.cost)),node('strong','还差 '+money(recipe.cost-state.cash)));
   ctx.content.append(fee,node('p',(lowTime?'食材费 '+money(recipe.cost)+'，能量 −'+recipe.energy:lowEnergy?'食材费 '+money(recipe.cost)+'，自由时间 −'+recipe.hours+' 小时':'自由时间 −'+recipe.hours+' 小时，能量 −'+recipe.energy)+(repeatBlocked?'，压力 −3，本次不增加厨艺经验。':firstBlocked?'，压力 −3，首次做成会收录菜谱。':'，压力 −3，练习后厨艺 +10 XP。'),'cooking-sr'));
  }else if(teacher){
   const costs=node('div',null,'teacher-recipe-costs');
   for(const line of ['食材费 '+money(recipe.cost),'自由时间 −'+recipe.hours+' 小时','能量 −'+recipe.energy,'压力 '+recipe.stress]){
    costs.append(node('span',line));
   }
   ctx.content.append(costs);
   if(quote.ok){
    const outcome=repeat?'本次不增加厨艺经验':quote.first
     ?'收录菜谱 · 厨艺 +'+quote.gain+' XP · '+H.cookingSkillName(quote.skill)+' +'+quote.skillGain+' XP'
     :'厨艺 +'+quote.gain+' XP';
    ctx.content.append(node('p',outcome,'teacher-recipe-result'));
   }
  }else if(!illustrated){
   ctx.content.closest('.hobby-overlay').classList.add('cooking-confirm');
   ctx.content.append(node('p','食材与消耗数值暂定'));
   const lines=[
    '食材费 '+money(recipe.cost),'自由时间 −'+recipe.hours+' 小时',
    '能量 −'+recipe.energy,'压力 '+recipe.stress
   ];
   if(quote.ok){
    if(quote.gain)lines.push('厨艺 +'+quote.gain+' XP');
    if(quote.first)lines.push('首次做成 · 收录菜谱',H.cookingSkillName(quote.skill)+' +'+quote.skillGain+' XP');
   }
   for(const line of lines)ctx.content.append(node('p',line));
  }else{
   ctx.content.append(node('p','食材费 '+money(quote.cost)+'，自由时间 −'+quote.hours+
    ' 小时，能量 −'+quote.energy+'，压力 '+quote.stress+(repeat?'，本次不增加厨艺经验。':quote.first?'，首次做成会收录菜谱。':'，厨艺 +10 XP。'),'cooking-sr'));
  }
  if(illustrated&&isBarista()&&kind==='confirm'){
   const xp=H.cookingXP(state)%100;
   if(xp){
    ctx.content.append(node('span',xp+' / 100 XP','barista-egg-progress-value'));
    const fill=node('span',null,'barista-egg-progress-fill');
    fill.style.setProperty('--egg-progress',xp*0.522+'%');
    fill.setAttribute('aria-hidden','true');
    ctx.content.append(fill);
   }
  }
  if(illustrated&&!teacher&&first){
   const gain=firstBlocked?100-H.cookingXP(state)%100:quote.gain;
   const skill=firstBlocked?recipe.skill:quote.skill;
   const skillGain=firstBlocked?Math.min(10,500-Math.max(0,Math.floor(Number(state.chefCareer?.xp?.[skill])||0))):quote.skillGain;
   const rewards=!skillGain&&ctx.content.closest('.pt-egg-first-confirm,.pt-loofah-first-confirm,.pt-beef-first-confirm,.pt-fish-first-confirm,.pt-chicken-first-confirm')?'厨艺 +'+gain+' XP':'厨艺 +'+gain+' XP · '+H.cookingSkillName(skill)+' +'+skillGain+' XP';
   const usePrintedRewards=gain===20&&skillGain===10;
   ctx.content.append(node('p',rewards,usePrintedRewards?'cooking-sr':'cooking-first-live-rewards'));
  }
  ctx.content.append(status);
  const confirm=ctx.button((illustrated||teacher)?(first?'确认烹饪':repeat?'确认再做':'确认练习'):'确认',button=>{
   button.disabled=true;
   const result=H.confirm(state,'cooking',expected,opts());
   if(!result.ok){
    status.textContent=blockedText[result.reason]||'当前无法练习。';
    if(result.reason==='save')button.disabled=false;
    return;
   }
   render();
   if(result.receipt.first){
    cookingResult(result.receipt,back);
   }else if(teacher){
    teacherRecipeReceipt((repeat?'再次烹饪 · ':'练习完成 · ')+recipe.name,recipe.id,
     repeat?'已完成烹饪':'厨艺 +'+result.receipt.xp+' XP',backLabel,back);
   }else if(repeat&&result.receipt.xp===0&&printed){
    const done=cookingPracticeCard('再次烹饪 · '+recipe.name,recipe,'repeat-receipt',back);
    done.content.append(node('p','已完成烹饪','cooking-sr'));
    done.button(backLabel,back,true).focus({preventScroll:true});
   }else if(isBarista()&&result.receipt.xp===10){
    const done=baristaRecipeCard('练习完成 · '+recipe.name,recipe.id,'receipt',back);
    done.content.append(node('p','厨艺 +10 XP','cooking-sr'));
    done.button('返回厨艺',back,true).focus({preventScroll:true});
   }else if(result.receipt.xp===10&&printed){
    const done=cookingPracticeCard('练习完成 · '+recipe.name,recipe,'receipt',back);
    done.content.append(node('p','厨艺 +'+result.receipt.xp+' XP','cooking-sr'));
    done.button('返回厨艺',back,true).focus({preventScroll:true});
   }else{
    const done=panel(recipe.name,cookingArt+'detail.webp',back);
    done.content.closest('.hobby-overlay').classList.add('cooking-confirm');
    done.content.append(node('p',result.receipt.xp?'厨艺 +'+result.receipt.xp+' XP':'已完成烹饪。'));
    done.button('返回',back,true);
   }
  },true,!quote.ok);
  if(illustrated||teacher){
   const returnButton=ctx.button(backLabel,back);
   (quote.ok?confirm:returnButton).focus({preventScroll:true});
  }
 }
 function cookingResult(receipt,back){
  const title='首次做成 · '+receipt.dish;
  if(window.SchoolCareer?.working(state)){
   const skill=H.cookingSkillName(receipt.skill);
   teacherRecipeReceipt(title,receipt.recipe,'已收录菜谱 · 厨艺 +'+receipt.xp+' XP · '+skill+' +'+receipt.skillGain+' XP','继续',back);
   return;
  }
  if(isBarista()){
   const ctx=baristaRecipeCard(title,receipt.recipe,'first-receipt',back);
   const skill=H.cookingSkillName(receipt.skill);
   const rewards=node('p','厨艺 +'+receipt.xp+' XP，'+skill+' +'+receipt.skillGain+' XP。','cooking-sr');
   ctx.content.append(rewards);
   if(receipt.xp!==20)ctx.content.append(node('span','厨艺 +'+receipt.xp+' XP','barista-egg-receipt-xp'));
   if(receipt.skillGain!==10)ctx.content.append(node('span',skill+' +'+receipt.skillGain+' XP','barista-egg-receipt-skill'));
   ctx.button('继续',back,true).focus({preventScroll:true});
   return;
  }
  const ptArt=['egg','loofah','beef','fish','chicken'].includes(receipt.recipe)&&window.HospitalCareers?.roleFor(state.job)==='rehab-therapist';
  const chefDone=['egg','loofah','beef','fish','chicken'].includes(receipt.recipe)&&CHEF_STAGES.some(stage=>stage.job===state.job);
  const file=chefDone?'chef-'+receipt.recipe+'-done':receipt.recipe;
  const ctx=panel(title,ptArt?'assets/career/hospital/rehab-therapist/'+receipt.recipe+'-first-receipt.png':cookingArt+file+'.webp',back);
  if(chefDone)overlay.classList.add('chef-kitchen',receipt.recipe==='egg'?'chef-first-done':file);
  if(ptArt)ctx.content.closest('.hobby-overlay').classList.add('pt-first-receipt','pt-'+receipt.recipe+'-first-receipt');
  const section=ctx.content.closest('.hobby-overlay');
  section.classList.add('cooking-result');
  window.showRoomBehindPanel?.();
  const roomArt=document.querySelector('#roomView:not([hidden]) .room-canvas > img');
  if(roomArt)section.style.setProperty('--cooking-room-art','url("'+roomArt.src+'")');
  const art=section.querySelector('.hobby-scene img');
  art.width=1122;
  art.height=1402;
  art.alt='';
  const skill=H.cookingSkillName(receipt.skill);
  const skillText=ptArt&&!receipt.skillGain?'':'，'+skill+' +'+receipt.skillGain+' XP';
  ctx.content.replaceChildren(node('p','恭喜解锁新菜谱！厨艺 +'+receipt.xp+' XP'+skillText+'。','cooking-sr'));
  if(ptArt&&!receipt.skillGain){
   ctx.content.append(node('span','厨艺 +'+receipt.xp+' XP','pt-cooking-only-xp'));
  }else{
   if(receipt.xp!==20)ctx.content.append(node('span','厨艺 +'+receipt.xp+' XP','cooking-result-xp'));
   if(receipt.skillGain!==10)ctx.content.append(node('span',skill+' +'+receipt.skillGain+' XP','cooking-result-skill-xp'));
  }
  const next=ctx.button('',back);
  next.setAttribute('aria-label','继续');
  next.className='cooking-result-next';
  next.focus({preventScroll:true});
 }
 function cookbook(back){
  const completed=H.cookingCollection(state);
  const rehab=window.HospitalCareers?.roleFor(state.job)==='rehab-therapist';
  const chef=CHEF_STAGES.some(stage=>stage.job===state.job);
  if(chef)return chefNotebook(back,true);
  if(isBarista()||window.SchoolCareer?.working(state)||rehab){
   const ctx=baristaCookingCard('我的菜谱',rehab?'assets/career/hospital/rehab-therapist/cookbook.png':'barista-cookbook-a','我的菜谱',back);
   const section=ctx.content.closest('.hobby-overlay');
   section.classList.add('barista-cookbook-a');
   if(rehab)section.classList.add('pt-cookbook');
   const progress='已收录 '+completed.length+' / '+H.recipes.length;
   ctx.content.append(node('p',progress,completed.length===H.recipes.length?'cooking-sr':'barista-cookbook-count'));
   const list=node('div',null,'barista-cookbook-list');
   ctx.content.append(list);
   for(const recipe of H.recipes){
    if(completed.includes(recipe)){
     ctx.button(recipe.name,()=>cookingConfirm(recipe,()=>cookbook(back)),false,false,list);
    }else if(rehab){
     const locked=node('div',null,'pt-recipe-locked');
     locked.append(node('span',recipe.name+'，未收录','cooking-sr'));
     list.append(locked);
    }else{
     list.append(node('div',null,'barista-cookbook-empty-row'));
    }
   }
   if(!completed.length)ctx.content.append(rehab
    ?node('p','首次做成后即可收录','pt-cookbook-hint')
    :node('p','首次做成后，菜谱会收录到这里。','barista-cookbook-empty'));
   const returnButton=ctx.button('返回厨艺',back,true);
   (list.querySelector('button')||returnButton).focus({preventScroll:true});
   return;
  }
  const ctx=panel('我的菜谱',cookingArt+'practice/cookbook.webp',back);
  const section=ctx.content.closest('.hobby-overlay');
  const exact=completed.length===1&&completed[0].id==='egg';
  section.classList.add('cookbook-card',exact?'cookbook-original':'cookbook-live');
  section.querySelector('.hobby-scene img').alt='';
  window.showRoomBehindPanel?.();
  ctx.content.replaceChildren(node('h1','我的菜谱','cooking-sr'));
  const progress='已收录 '+completed.length+' / '+H.recipes.length;
  ctx.content.append(node('p',progress,exact?'cooking-sr':'cookbook-progress'));
  const list=node('div',null,'cookbook-recipes');
  ctx.content.append(list);
  if(!completed.length)list.append(node('p','首次做成后，菜谱会收录到这里。'));
  for(const entry of completed){
   const button=ctx.button(entry.name,()=>cookingConfirm(entry,()=>cookbook(back)),false,false,list);
   if(!exact){
    const thumb=node('span',null,'cookbook-thumbnail');
    const thumbnail='practice/'+entry.id+'-repeat-receipt.webp';
    thumb.style.backgroundImage='url("'+cookingArt+thumbnail+'")';
    button.prepend(thumb);
    button.append(node('span','›'));
   }
  }
  const returnButton=ctx.button('返回厨艺',back,true);
  (list.querySelector('button')||returnButton).focus({preventScroll:true});
 }
 function detail(id,notice='',returnToCareer=null){
  if(id==='cooking')return cooking();
  if(!state||!H.activities[id])return;
  const a=H.practice(state,id),levels=H.levelsFor(id),cap=H.maxXP(id),back=returnToCareer||(()=>menu(a.kind));
  if(id==='yoga')return yogaDetail(back,notice);
  if(id==='fitness')return fitnessDetail(back,notice);
  const n=H.xp(state,id),lv=H.level(n,id),expected=H.token(state,id),q=H.quote(state,id,options());
  const resourcesText='现金 '+money(state.cash)+' · 自由时间 '+currentCareerTime().free+'小时 · 能量 '+Math.round(state.energy);
  const cost=H.practiceCost(state,id),buyKit=a.kit&&cost>0;
  const stats=[[buyKit?'工具套装':'费用',cost?money(cost):'免费'],['自由时间','−'+a.hours+'小时'],['能量','−'+a.energy],[a.name==='咖啡品鉴'?'品鉴经验':a.name==='手冲咖啡'?'手冲经验':a.name+'经验',n>=cap?'已满级':'+'+Math.min(a.xp,cap-n)+' XP']];
  if(id==='latte'||id==='pourOver'){
   const start=levels[lv],end=levels[lv+1];
   return skill({id,title:a.name,back,backLabel:returnToCareer?'返回我的职业':'返回职业技能',
    level:lv,xp:n>=cap?1:n-start,max:n>=cap?1:end-start,progressText:n>=cap?'已满级':'',
    stats,note:resourcesText,notice:notice||(!q.ok&&q.reason!=='max'?blockedText[q.reason]:''),
    action:n>=cap?'已满级':a.action,disabled:!q.ok,confirm(){
     const result=H.confirm(state,id,expected,options());
     if(!result.ok)return blockedText[result.reason]||'本次未完成';
     render();detail(id,'本次练习已保存。',returnToCareer);
    }});
  }
  const art=id==='nailArt'?a.practiceArt:a.kind==='hobby'?'assets/hobby-review/'+id+'.webp':a.practiceArt||'assets/practice-crayon/'+id+'.webp';
  const ctx=panel(a.name,art,back);
  ctx.content.closest('.hobby-overlay').classList.add('hobby-latte-card','hobby-crayon-card');
  if(a.kind==='hobby')ctx.content.closest('.hobby-overlay').classList.add('personal-hobby-card');
  const progress=node('div',null,'hobby-level');progress.append(node('strong','Lv.'+lv+(n>=cap?' · 已满级':'')));
  if(n<cap){const start=levels[lv],end=levels[lv+1],bar=node('progress');bar.max=end-start;bar.value=n-start;bar.setAttribute('aria-label','当前等级经验');progress.append(bar,node('span',(n-start)+' / '+(end-start)+' XP'));}ctx.content.append(progress);
  const grid=node('dl',null,'hobby-stats');
  if(a.kind==='hobby')stats.push(['幸福度','+4'],['压力','−4']);
  for(const [label,value]of stats){const box=node('div');box.append(node('dt',label),node('dd',value));grid.append(box);}ctx.content.append(grid);
  const resources=node('p',resourcesText,'hobby-resources');ctx.content.append(resources);
  const blocked=!q.ok&&q.reason!=='max'?blockedText[q.reason]:'';
  const message=id==='nailArt'&&blocked?(q.reason==='energy'?'能量不足，请先休息':blocked):notice||blocked;
  const status=node('p',message,'hobby-message');status.setAttribute('role','status');ctx.content.append(status);
  ctx.button(n>=cap&&!a.repeatAtMax?'已满级':buyKit?'购买工具并开始练习':a.action,b=>{b.disabled=true;const r=H.confirm(state,id,expected,options());if(!r.ok){status.textContent=blockedText[r.reason]||'本次未完成';b.disabled=false;return;}render();detail(id,id==='nailArt'&&H.level(H.xp(state,id),id)>lv?'已解锁「'+H.practice(state,id).topic+'」':'本次练习已保存。',returnToCareer);},true,!q.ok);
  if(a.kind!=='hobby'||returnToCareer)ctx.button(returnToCareer?'返回我的职业':a.kind==='hobby'?'返回兴趣爱好':'返回职业技能',back);
  if(id==='nailArt'){
   const paper=ctx.content.parentElement,header=ctx.content.querySelector('header');
   paper.prepend(header);
   return SkillCardArt.hobbyDetail(ctx,id,{level:lv,
    progress:n>=cap?cap+' / '+cap+' XP':progress.querySelector('span').textContent,
    xp:stats[3][1],stats,topic:a.topic,buyKit,action:a.action});
  }
  if(a.kind==='hobby'){
   const header=ctx.content.querySelector('header'),title=ctx.content.querySelector('h1');
   header.querySelector('button').textContent='← 返回兴趣爱好';
   header.append(title);ctx.content.parentElement.prepend(header);
   const icons=['cost','time','energy','xp','happiness','stress'];
   [...grid.children].forEach((cell,i)=>{
    const icon=node('img',null,'personal-hobby-stat-icon');
    icon.src='assets/hobby-review/stat-'+icons[i]+'.webp';icon.alt='';
    cell.insertBefore(icon,cell.lastElementChild);
   });
   ctx.content.tabIndex=0;
   ctx.content.setAttribute('aria-label',a.name+'练习，可上下滑动');
   SkillCardArt.hobbyDetail(ctx,id,{level:lv,progress:n>=cap?'已满级':progress.querySelector('span').textContent,
    xp:stats[3][1],action:a.action});
  }else{const paper=ctx.content.parentElement,header=ctx.content.querySelector('header'),title=ctx.content.querySelector('h1');header.append(title,node('span','练习档案','hobby-file-label'));paper.prepend(header);
   const level=ctx.content.querySelector('.hobby-level');level.prepend(node('span','当前等级','hobby-level-label'));
   const grid=ctx.content.querySelector('.hobby-stats'),caption=node('h2','本次练习','hobby-practice-heading');grid.before(caption);
   const icons=['cost','time','energy','xp'],paths={cost:'<path d="M9 4h14l-3 7c10 8 12 19-4 19S2 19 12 11Z"/><path d="M11 11h10M19 16c-7-3-9 4-3 5s4 7-3 4m3-12v15"/>',time:'<circle cx="16" cy="17" r="12"/><path d="M16 9v9l6 3M12 2h8"/>',energy:'<path d="M12 3h8v4h6v23H6V7h6Z"/><path d="m18 11-7 10h6l-3 7 8-11h-6Z"/>',xp:'<path d="M16 9C10 4 4 6 3 7v21c5-3 9-2 13 1 4-3 8-4 13-1V7c-4-2-9-2-13 2Zm0 0v20M7 12l5 1M7 17l5 1M20 13l5-1M20 18l5-1"/>'};
   [...grid.children].forEach((cell,i)=>{const icon=node('span',null,'hobby-stat-icon');icon.setAttribute('aria-hidden','true');icon.innerHTML=i>=4?coffeeIcon(i===4?'happiness':'stress'):'<svg viewBox="0 0 32 34" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+paths[icons[i]]+'</svg>';cell.prepend(icon);});
   ctx.content.tabIndex=0;ctx.content.setAttribute('aria-label',a.name+'练习，可上下滑动');}
 }
 $('hobbyBtn').onclick=()=>menu();
 const originalCourses=openCoffeeCourses;openCoffeeCourses=function(){originalCourses();if(!state)return;const owner=state,chosen=slot,month=state.month,box=node('section',null,'wl-panel');box.append(node('h3','饮品制作专项'));const b=node('button','拉花与手冲咖啡');b.type='button';b.onclick=()=>{if(state===owner&&slot===chosen&&state.month===month&&box.isConnected)menu('specialist');};box.append(b);$('eventData').append(box);};
 // New annual selections use the same activity quote; preserve existing old plans.
 const prepareBefore=prepareAnnualMonth;prepareAnnualMonth=function(){if(!state||state.annualPlan?.hobbyVersion!==1)return prepareBefore();const before=JSON.parse(JSON.stringify(state));try{return prepareBefore();}catch(e){for(const k of Object.keys(state))delete state[k];Object.assign(state,before);throw e;}};
 window.HobbyPages={open:menu,detail,skill,close};
})();

