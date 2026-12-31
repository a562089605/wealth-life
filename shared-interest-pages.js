// Render shared-interest events saved by the town movement.
(function(){'use strict';const C=SharedInterestCards;let active=null;
 const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n;};
 const restoredHobbies={tasting:'☕',baking:'🧁',photography:'📷',drawing:'🎨'};
 const current=()=>C.current(state),waiting=()=>{const r=current();return !!r&&r.month===state.month&&!state.town.movement.resolved&&['pending','followup'].includes(r.status);};
 const blocked=()=>!state||state.requiredIncident||state.gameOver?.final||unfinishedTreatment()||healthTreatmentKind(state.health)||isRecoveryMonth(state);
 const opts=()=>({free:currentCareerTime().free,reserve:typeof necessaryPetCareHours==='function'?necessaryPetCareHours():0,recovery:isRecoveryMonth(state),save});
 function close(){active?.remove();active=null;document.body.classList.remove('shared-interest-open');}
 const text={'trial-used':'你已经上过这家健身房的免费体验课。',funds:'现金不足，请先筹措费用。',time:'自由时间不足，或需预留宠物照护时间。',energy:'能量不足，请先休息。',recovery:'请先处理当前健康或必要事项。',stale:'页面已过期，请重新打开。',save:'本次未保存，所有变化已撤回，请重试。'};
 const effectIcons={cash:'cost',hours:'time',energy:'energy',xp:'xp',happiness:'happiness',stress:'stress',intimacy:'happiness'};
 function stats(e,hobby,reviewed=false,skill,note,requested){const d=el('dl',null,'interest-stats');
  for(const [k,label]of [['cash',note||'金钱'],['hours','自由时间'],['energy','能量'],['xp',hobby==='tasting'?'品鉴经验':HobbyLearning.activities[hobby].name+'经验'],['skillXP',skill?HobbyLearning.cookingSkillName(skill)+'经验':''],['happiness','幸福度'],['stress','压力'],['intimacy','亲密度']]){
   const limit=requested?.[k]&&!e[k]&&({happiness:'已满',stress:'已最低',intimacy:'已满',xp:'已满级'})[k];
   if(!e[k]&&!limit)continue;const v=e[k],row=el('div');row.append(el('dt',label),el('dd',limit?limit:k==='cash'?(v>0?'+':'−')+money(Math.abs(v)):k==='hours'?'−'+v+'小时':(v>0?'+':'−')+Math.abs(v)+(k==='xp'?' XP':'')));if(!requested&&effectIcons[k]){
    if(k==='xp'&&hobby==='gardening'){
     const icon=el('span','🌱','interest-effect-icon interest-garden-sprout');
     icon.setAttribute('aria-hidden','true');row.prepend(icon);d.append(row);continue;
    }
    const icon=el('img',null,'interest-effect-icon');
    const reviewedIcon=k==='xp'?'reading-xp':k==='hours'?'time':k;
    icon.src=reviewed?'assets/hobbies/events/reviewed/icon-'+reviewedIcon+'.webp':'assets/hobby-review/stat-'+effectIcons[k]+'.webp';icon.alt='';
    row.prepend(icon);
   }
   d.append(row);
  }return d;
 }
 const inviteArt='assets/hobbies/events/fitness-invite/';
 function fitnessSummary(e){
  const row=el('span',null,'interest-fitness-effects');
  for(const [key,label,icon] of [
   ['hours','自由时间','🕒'],['cash','费用','🪙'],['energy','能量','⚡'],['stress','压力','🍃'],
   ['intimacy','亲密度','♥'],['health','健康','✚'],['xp','健身经验','🏋']
  ]){
   const v=e[key];if(!v)continue;
   const value=key==='cash'?money(Math.abs(v)):Math.abs(v)+(key==='hours'?' 小时':key==='xp'?' XP':'');
   const stat=el('span',null,'interest-fitness-stat'),mark=el('span',icon,'interest-fitness-icon is-'+key);
   mark.setAttribute('aria-hidden','true');
   stat.append(mark,el('span',label+' '+(v>0&&key!=='hours'?'+':'−')+value));
   row.append(stat);
  }
  return row;
 }
 function showNailInvite(section,paper,body,story,def,valid){
  const tide=def.id==='nail-tide',flower=def.id==='nail-blue',ring=def.id==='nail-veil',glow=def.id==='nail-light';
  const frame=el('div',null,'interest-invite-art'),image=el('img');
  image.src=def.art;
  image.alt='';
  frame.append(image);
  image.decode().then(()=>{
   if(!valid())return;
   // Skip the blank strip above the friends icon and the excess paper below B.
   const cut=1164, gap=ring||glow||flower||tide?0:48, height=flower||tide?1576:glow?1584:(ring?1516:1504)-gap;
   frame.style.aspectRatio='1024 / '+height;
   if(gap){
    const bottom=image.cloneNode();
   bottom.style.top=-gap/height*100+'%';
   bottom.style.clipPath='inset('+((cut+gap)/1536*100)+'% 0 0)';
    frame.append(bottom);
   }
   function label(value,x,y,size){
    const span=el('span',value,'interest-invite-value');
    span.setAttribute('aria-hidden','true');
    span.style.left=x/1024*100+'%';
    span.style.top=(y>cut?y-gap:y)/height*100+'%';
    span.style.fontSize=size+'cqw';
    frame.append(span);
    return span;
   }
   const shift=glow?48:0;
   label('兴趣生活卡',289,514+shift,4.7);
   label('美甲',713,514+shift,5.4);
   label(def.title,512,623+shift,tide?8:flower?8.4:ring?8.6:9.3);
   const buttons=body.querySelectorAll('.interest-action');
   const stats=[...body.querySelectorAll('.interest-option')].map(option=>
    [...option.querySelectorAll('.interest-stats>div')].map(row=>
     [row.querySelector('dt').textContent,row.querySelector('dd').textContent.replace(/\.00$/,'')].join(' ')));
   const [a,b]=stats;
   if(flower||tide){
    frame.classList.add(tide?'seaside-invite':'flower-invite');
    const lower=image.cloneNode();
    lower.style.top=40/height*100+'%';
    lower.style.clipPath='inset(48% 0 0)';
    frame.insertBefore(lower,image.nextSibling);
    const text=el('span',story,'flower-story');
    text.setAttribute('aria-hidden','true');
    frame.append(text);
    function stat(row,name,x,y){
     const value=row.find(v=>v.startsWith(name))||name+(name==='美甲经验'?' 已满级':' 已满');
     label(value.replace(' ','\n'),x,y,4.15);
    }
    // Widen the painted headers, retaining the original hit areas.
    function ribbon(index,y){
     const title=label(buttons[index].textContent,512,y,index&&tide?4.18:4.8);
     title.classList.add('nail-ribbon');
     title.dataset.letter=buttons[index].dataset.choiceLetter;
    }
    ribbon(0,917);
    ribbon(1,tide?1320:1189);
    if(tide){
     stat(a,'金钱',245,1048);
     stat(a,'自由时间',562,1048);
     stat(a,'能量',885,1048);
     stat(a,'美甲经验',332,1177);
     label(a.find(v=>v.startsWith('亲密度'))||'亲密度 已满',835,1177,4.6);
     label(b[0]||'亲密度 已满',570,1457,5.4);
    }else{
     label(buttons[2].textContent,600,1494,5);
     stat(a,'自由时间',248,1051);
     stat(a,'美甲经验',566,1051);
     stat(a,'亲密度',910,1051);
     stat(b,'金钱',248,1330);
     stat(b,'幸福度',566,1330);
     stat(b,'亲密度',910,1330);
    }
   }else if(glow){
    frame.classList.add('glow-invite');
    // Extend the cream band for three lines while keeping the illustration at full scale.
    const lower=image.cloneNode();
    lower.style.top=80/height*100+'%';
    lower.style.clipPath='inset(49% 0 0)';
    frame.insertBefore(lower,image.nextSibling);
    const text=el('span',story,'glow-story');
    text.setAttribute('aria-hidden','true');
    frame.append(text);
    label(buttons[0].textContent,553,955,5);
    label(a[0].replace(' ',''),321,1084,3.9);
    label(a[1],790,1084,5);
    label(a.find(v=>v.startsWith('美甲经验'))?.replace(' ','\n')||'美甲经验\n已满级',320,1275,4.8);
    label(a.find(v=>v.startsWith('亲密度'))||'亲密度 已满',832,1275,4.5);
    label(buttons[1].textContent,614,1498,4.5);
   }else if(ring){
    frame.classList.add('ring-invite');
    const text=el('span',story.replace('消息：','消息：\n').replace('上手照。','上手照。\n'),'ring-story');
    text.setAttribute('aria-hidden','true');
    frame.append(text);
    label(buttons[0].textContent,534,906,5.1);
    label(a[0].replace(' ',''),338,1024,3.85);
    label(a[1],802,1024,4.9);
    label(a[2]||'亲密度 已满',607,1165,5.4);
    label(buttons[1].textContent,586,1308,4.9);
    label(b[0]||'亲密度 已满',607,1423,5.4);
   }else{
    const split=story.indexOf('“');
    label(story.slice(0,split),512,715,4.05);
    label(story.slice(split).replace('优惠，','优惠，\n'),512,787,4.05);
    label(a[0],322,963,4.8);
    label(a[1],800,963,4.15);
    label(a[2],322,1084,4.8);
    label(a[3],796,1084,4.8);
    label(a[4]||'亲密度 已满',620,1266,5.4);
    label(buttons[0].textContent,555,873,5.8);
    label(buttons[1].textContent,608,1418,6.1);
   }
   const focused=document.activeElement;
   for(const button of buttons){
    const option=button.parentElement;
    button.setAttribute('aria-label',[button.textContent,option.querySelector('.interest-stats').textContent].join(' '));
    const hint=option.querySelector('.interest-hint');
    if(hint)body.append(hint);
    frame.append(button);
    option.remove();
   }
   paper.prepend(frame);
   section.classList.add('interest-invite-approved','salon-invite');
   if(frame.contains(focused))focused.focus({preventScroll:true});
  }).catch(()=>{}); // Keep the interactive text layout if the painting is unavailable.
 }
 function showApprovedFitnessCard(section,paper,body,kind,effects,valid){
  const invite=kind==='fitness-invite';
  const trial=kind==='fitness-news';
  const classCard=kind==='fitness-class';
  const train=classCard||kind==='fitness-visit-train'||kind==='fitness-visit-alternate';
  const frame=el('div',null,'interest-invite-art'),image=el('img');
  image.src=invite?inviteArt+'approved.png':'assets/hobbies/events/'+(trial?'fitness-news-trial':kind)+'-approved.webp';
  image.alt='';
  frame.append(image);
  image.decode().then(()=>{
   if(!valid())return;
   const display=invite?[
    ['category','兴趣生活卡'],['hobby','健身'],['title','一起去健身房'],
    ['sender','联系人发来消息：'],['dialogue','“今天要不要一起去健身房？”'],
    ['accept','好呀，一起去'],['decline','这次先不去了'],
    ['cash','金钱 −'+money(Math.abs(effects.cash)).replace(/\.00$/,'')],
    ['hours','自由时间 −'+effects.hours+'小时'],
    ['energy','能量 −'+Math.abs(effects.energy)],
    ['health','健康 +'+effects.health],
    ['xp',effects.xp?'健身经验 +'+effects.xp+' XP':'健身经验 已满级'],
    ['stress','压力 −'+Math.abs(effects.stress)],
    ['intimacy','亲密度 +'+effects.intimacy]
   ]:[];
   if(trial&&effects.xp!==10)display.push(['xp',effects.xp?'健身 +'+effects.xp+' XP':'健身已满级']);
   if(train){
    if(effects.energy!==-4)display.push(['energy','能量 −'+Math.abs(effects.energy)]);
    if(effects.health!==1)display.push(['health','健康 +'+effects.health]);
    if(effects.xp!==10)display.push(['xp',effects.xp?'健身经验 +'+effects.xp+' XP':'健身已满级']);
   }
   for(const [kind,value] of display){
    const amount=el('span',value,'interest-invite-value is-'+kind);
    amount.setAttribute('aria-hidden','true');
    frame.append(amount);
   }
   const focused=document.activeElement;
   for(const button of body.querySelectorAll('.interest-option .interest-action'))frame.append(button);
   paper.prepend(frame);
   section.classList.add('interest-invite-approved');
   if(!invite)section.classList.add('interest-notes-approved');
   if(trial)section.classList.add('interest-trial-approved');
   if(classCard||kind.startsWith('fitness-visit'))section.classList.add('interest-'+kind+'-approved');
   if(frame.contains(focused))focused.focus({preventScroll:true});
  }).catch(()=>{}); // The fully interactive text layout remains available if art fails to load.
 }
 function showApprovedTastingInvite(section,paper,body,xp,valid){
  const frame=el('div',null,'interest-garden-card interest-tasting-card'),image=el('img');
  image.src='assets/hobbies/events/tasting-invite-approved.webp';
  image.alt='';
  frame.append(image);
  image.decode().then(()=>{
   if(!valid())return;
   if(xp!==10){
    const value=el('span','+'+xp+' XP','interest-tasting-xp');
    value.setAttribute('aria-hidden','true');
    frame.append(value);
   }
   const focused=document.activeElement;
   for(const hint of body.querySelectorAll('.interest-option .interest-hint'))body.append(hint);
   for(const button of body.querySelectorAll('.interest-option .interest-action')){
    button.classList.add('interest-garden-action');
    frame.append(button);
   }
   paper.prepend(frame);
   section.classList.add('interest-garden-approved','interest-tasting-approved');
   if(frame.contains(focused))focused.focus({preventScroll:true});
  }).catch(()=>{}); // Keep the text card usable if the image cannot load.
 }
 const gardenBPositions={
  'garden-seeds':{intimacy:79},
  'garden-cutting':{happiness:55},
  'garden-water':{intimacy:57},
  'garden-strawberries':{happiness:34,intimacy:78},
  'garden-pots':{intimacy:58}
 };
 function showApprovedGardenCard(section,paper,body,def,effects,valid){
  const frame=el('div',null,'interest-garden-card'),image=el('img');
  image.src='assets/hobbies/events/gardening-approved/'+def.id+'.webp';
  image.alt='';
  frame.append(image);
  image.decode().then(()=>{
   if(!valid())return;
   if(def.id==='garden-pots')frame.classList.add('interest-garden-pots');
   const xp=effects[0].xp||0,printedXP=def.options[0].effects.xp;
   if(xp!==printedXP){
    const amount=el('span',xp?('+'+xp+' XP'):'','interest-garden-xp');
    if(!xp)amount.classList.add('interest-garden-xp-empty');
    amount.setAttribute('aria-hidden','true');frame.append(amount);
   }
   effects.forEach((shown,index)=>{
    const positions=index?gardenBPositions[def.id]:{intimacy:89};
    for(const [kind,left] of Object.entries(positions)){
     const amount=shown[kind]||0;
     if(amount===(def.options[index].effects[kind]||0))continue;
     const value=el('span','+'+amount,'interest-garden-capped');
     const top=index?(def.id==='garden-pots'?94.1:94):(def.id==='garden-pots'?73.7:71.1);
     value.style.left=left+'%';value.style.top=top+'%';
     value.setAttribute('aria-hidden','true');frame.append(value);
    }
   });
   const focused=document.activeElement;
   for(const button of body.querySelectorAll('.interest-option .interest-action')){
    button.classList.add('interest-garden-action');
    frame.append(button);
   }
   paper.prepend(frame);section.classList.add('interest-garden-approved');
   if(frame.contains(focused))focused.focus({preventScroll:true});
  }).catch(()=>{}); // The original accessible card stays usable if the art cannot load.
 }
 // Only replace values that differ from the confirmed illustrations.
 function yogaValues(scene,art,effects){
  const layouts={
   'yoga-trial':[10,87,88.6,17,3.7], 'yoga-contact01':[10,88,71.1,16,4.4],
   'yoga-contact02':[5,42.5,83,13,4.3], 'yoga-contact03':[5,89,69.5,14,4.4],
   'yoga-contact04':[15,88,68.7,18,4.6], 'yoga-contact05':[10,88,68,16,4.4],
   outcome01:[10,19,83,27,6.6],outcome03:[15,27,85,32,6.6]
  };
  function patch(text,x,y,width,height){
   const value=el('span',text,'yoga-value');
   Object.assign(value.style,{left:x+'%',top:y+'%',width:width+'%',height:height+'%',fontSize:Math.min(height, width/text.length*.96)+'cqw'});
   scene.append(value);
  }
  const layout=layouts[art.id];
  if(layout&&effects.xp!==layout[0])patch(effects.xp?'+'+effects.xp+' XP':'已满级',...layout.slice(1));
  if(art.options?.[0]?.yogaLesson){
   const gift=art.id==='yoga-contact05';
   if(effects.stress!==-6)patch('−'+Math.abs(effects.stress),34,gift?74:77,9,4.6);
   if(effects.happiness!==3)patch('+'+effects.happiness,gift?82:81,gift?74:77,10,4.6);
  }
 }
 function open(){if(!waiting()||blocked())return false;if(window.townHousingBlocked?.())return true;close();clearModals();window.RelationshipPages?.close();window.HobbyPages?.close();window.hideRoom?.();
  const r=current(),def=C.cards[r.kind];if(!def)return false;
  const owner=state,chosen=slot,id=r.id,phase=r.status,follow=phase==='followup',art=follow?r.lockedOutcome:def.legacy&&!r.readingRedraw?def.legacy:def;
  const title=art.title,section=el('section',null,'interest-overlay');active=section;section.setAttribute('role','dialog');section.setAttribute('aria-modal','true');section.setAttribute('aria-label',title);document.body.append(section);document.body.classList.add('shared-interest-open');
  const paper=el('div',null,'interest-paper'),scene=el('div',null,'interest-scene'),img=el('img');
  const artId=follow?def.id+'-'+art.id:def.id;
  const fitness=r.hobby==='fitness',cooking=r.hobby==='cooking',invite=def.id==='fitness-invite';
  const nails=r.hobby==='nailArt';
  const reviewed=def.reviewed;
  if(nails){
   section.classList.add('interest-nails');
   scene.hidden=true;
  }
  const yoga=r.hobby==='yoga';
  if(!nails)img.src=yoga||cooking||reviewed||fitness||r.hobby==='personalReading'?art.art:artId==='drawing-invite'?'assets/confirmed-20261128/drawing-invite.webp':def.id==='baking-burnt'?'assets/hobbies/events/baking-earring-crayon.webp':'assets/hobbies/events/crayon/'+artId+'.webp';
  img.alt='';scene.append(img);paper.append(scene);section.append(paper);
  const body=el('div',null,'interest-content'),heading=el('h1',title);
  const category=el('p','共同兴趣事件卡 · '+HobbyLearning.activities[r.hobby].name,'interest-person');
  category.title=r.personName||'';
  section.classList.add('interest-illustrated-event');
  paper.prepend(category,heading);
  paper.append(body);
  const previousScene=def.previousScene&&r.options[0]?.effects.hours!==1;
  const story=(previousScene?def.previousScene:art.scene).replaceAll('{person}',()=>r.personName||'书友');
  const restored=Object.hasOwn(restoredHobbies,r.hobby)&&artId!=='tasting-invite';
  if(restored){
   section.classList.add('interest-shared-confirmed');
   if(artId!=='drawing-invite')img.src='assets/hobbies/events/confirmed-scenes/'+artId+'.webp';
   category.replaceChildren(el('span',restoredHobbies[r.hobby]+' 兴趣生活卡'),el('span',HobbyLearning.activities[r.hobby].name));
   paper.replaceChildren(scene,category,heading,body);
  }
  const reading=r.hobby==='personalReading';
  const readingRedraw=reading&&art.readingRedraw;
  if(reviewed){section.classList.add('interest-reviewed');category.textContent=('兴趣生活卡 · ')+HobbyLearning.activities[r.hobby].name;paper.replaceChildren(scene,category,heading,body);}
  else if(reading)section.classList.add('interest-reading');
  if(readingRedraw){
   section.classList.add('interest-reading-confirmed');
   category.replaceChildren(el('span','📖 兴趣生活卡'),el('span','个人阅读'));
  }
  if(fitness){section.classList.add('interest-fitness');paper.replaceChildren(scene,category,heading,body);}
  if(cooking||yoga){
   section.classList.add('interest-cooking');
   if(yoga)section.classList.add('interest-yoga');
   scene.setAttribute('role','group');
   scene.setAttribute('aria-label',story);
  }
  if(!cooking&&!yoga)body.append(el('p',story,'interest-story'));
  const valid=()=>active===section&&section.isConnected&&state===owner&&slot===chosen&&state.month===r.month&&current()?.id===id&&current()?.status===phase;
  const message=el('p',null,'interest-message');message.setAttribute('role','status');
  const garden=def.hobby==='gardening'&&!follow&&def.reviewed;
  const gardenEffects=[];
  let firstFitnessEffects,tastingXP;
  const visit=def.id==='fitness-visit';
  const waitTraining=visit&&follow&&art.id==='wait-train';
  const trainingAvailable=waitTraining&&C.quote(state,r,0,opts()).ok;
  const choices=trainingAvailable?art.options.slice(0,1):follow?(art.options||[{label:art.label,effects:art.effects}]):r.options;
  if(waitTraining&&!trainingAvailable)img.src=def.art;
  choices.forEach((q,index)=>{
   const quote=C.quote(state,r,index,opts()),baseEffects=quote.ok?quote.effects:{...C.optionEffects(state,q)};
   const effects=garden?C.gardenDisplayEffects(state,r,baseEffects):baseEffects;
   if(effects.xp)effects.xp=cooking?HobbyLearning.cookingMapGain(state,effects.xp):Math.min(effects.xp,Math.max(0,HobbyLearning.maxXP(r.hobby)-HobbyLearning.xp(state,r.hobby)));
   if(garden)gardenEffects.push(effects);
   if(def.id==='tasting-invite'&&!follow&&!index)tastingXP=effects.xp||0;
   const label=garden||def.id==='fitness-news'&&!previousScene?def.options[index].label:q.label;
   const box=el('div',null,'interest-option '+(index===1?'interest-option-b':'')),b=el('button',label,'interest-action');b.type='button';
   if(choices.length>1)b.dataset.choiceLetter='ABC'[index];
   if(cooking||yoga){
    if(yoga&&!index)yogaValues(scene,art,effects);
    const [top,bottom]=art.optionRows[index];
    b.style.top=top+'%';
    b.style.height=(bottom-top)+'%';
    const details=[...stats(effects,r.hobby,false,q.skill,q.note).children].map(row=>
     [...row.querySelectorAll('dt,dd')].map(part=>part.textContent).join(' '));
    if(yoga&&!index&&def.id==='yoga-contact05')details.push('节省 $20');
    b.setAttribute('aria-label',[b.dataset.choiceLetter,q.label,...details].join('，'));
    scene.append(b);
   }else if(readingRedraw){
    box.append(b);
    const summary=stats(effects,r.hobby,true);
    if(def.installments){
     const row=el('div'),icon=el('img',null,'interest-effect-icon');icon.src='assets/hobbies/events/reviewed/icon-cash.webp';icon.alt='';
     row.append(icon,el('dt','录制报酬'),el('dd',money(def.installments.amount)+'/月 × '+def.installments.months+'个月'));
     summary.append(row);
    }
    if(summary.childElementCount)box.append(summary);
   }else if(restored){
    const summary=stats(effects,r.hobby);
    if(choices.length===1)box.classList.add('interest-confirmed-single');
    box.append(b);
    if(summary.childElementCount)box.append(summary);
   }else if(nails){
    b.disabled=!quote.ok;
    const contact=state.people.find(p=>p.id===r.personId);
    // Preview the actual change without modifying the saved option or settlement.
    const preview={...effects,intimacy:Math.min(effects.intimacy||0,Math.max(0,100-(contact?.relation||0)))};
    for(const key of ['happiness','stress']){
     if(effects[key])preview[key]=Math.max(0,Math.min(100,state[key]+effects[key]))-state[key];
    }
    const summary=stats(preview,r.hobby,false,null,null,effects);
    box.append(b,summary);
    if(!summary.childElementCount)box.append(el('p','无属性变化','interest-reviewed-note'));
   }else if(reviewed){
    if(def.installments)box.append(el('p','次月起每月 +'+money(def.installments.amount)+'，持续 '+def.installments.months+' 个月','interest-installments'));
    box.append(stats(effects,r.hobby,true));
    if(q.note)box.append(el('p',q.note,'interest-reviewed-note'));
    box.append(b);
   }else if(fitness){
    const summary=fitnessSummary(effects);
    if(!index)firstFitnessEffects=effects;
    b.replaceChildren(el('span',q.label,'interest-fitness-label'));
    if(summary.childElementCount)b.append(summary);
    box.append(b);
   }else if(reading){
    const summary=stats(effects,r.hobby);
    const rows=[...summary.children].map(row=>[...row.querySelectorAll('dt,dd')].map(n=>n.textContent).join(' '));
    b.append(el('span',rows.join(' · '),'interest-reading-effects'));
    if(q.note)b.append(el('span',q.note,'interest-reading-effects'));
    box.append(b);
   }else box.append(b,stats(effects,r.hobby));
   if(!cooking&&!yoga)body.append(box);
   const timeWarning=quote.ok&&effects.hours+(quote.followup?(r.lockedOutcome.effects?.hours||0):0)>quote.available;
   const hint=!quote.ok?(text[quote.reason]||'暂不能结算'):timeWarning?
    (quote.followup?'完成后续事件后将结束本月探索，':'本次确认后将结束本月探索，')+'超出的时间从下月扣除。':'';
   if(yoga&&hint){message.textContent=quote.reason==='trial-used'?'你已完成瑜伽馆免费体验。':hint;b.disabled=!quote.ok;}else if(garden&&hint){
    b.classList.add('interest-garden-action-notice');
    b.append(el('span',hint,'interest-garden-action-detail'));
    if(!quote.ok)b.disabled=true;
   }else if(hint&&!cooking)box.append(el('p',hint,'interest-hint'));
   b.onclick=()=>{if(!valid())return;for(const btn of section.querySelectorAll('button'))btn.disabled=true;
    const result=C.confirm(state,id,index,phase,opts());
    if(!result.ok){
     message.textContent=text[result.reason]||text.save;
     for(const [i,btn] of [...section.querySelectorAll('.interest-action')].entries())
      btn.disabled=(garden||yoga||nails)&&!C.quote(state,yoga||nails?current():r,i,opts()).ok;

     if(result.reason==='funds'&&!body.querySelector('.interest-funding')){const fund=el('button','筹措本次费用','interest-funding');fund.type='button';fund.onclick=()=>{if(!valid())return;const required=Math.max(0,-(effects.cash||0)-(index===def.followup?.choice?(r.lockedOutcome?.effects?.cash||0):0));close();showFundingOptions(required,()=>{if(state===owner&&slot===chosen)open();});};body.append(fund);}return;
    }
    close();if(result.followup){open();return;}render();finish();
   };
  });body.append(message);
  if(yoga){
   img.onerror=()=>{
    if(!valid())return;
    section.classList.remove('interest-cooking','interest-yoga');
    body.prepend(el('p',story,'interest-story'));
    for(const button of scene.querySelectorAll('button')){
     button.textContent=button.getAttribute('aria-label');
     body.insertBefore(button,message);
    }
    scene.remove();
   };
  }
  if(firstFitnessEffects&&(invite||def.id==='fitness-notes'||def.id==='fitness-class'||(def.id==='fitness-news'&&!previousScene)||visit&&!follow))
   showApprovedFitnessCard(section,paper,body,def.id,firstFitnessEffects,valid);
  if(trainingAvailable||visit&&follow&&['wait-leave','alternate-gym'].includes(art.id)){
   const followupKind=trainingAvailable?'fitness-visit-train':art.id==='alternate-gym'?'fitness-visit-alternate':'fitness-visit-leave';
   showApprovedFitnessCard(section,paper,body,followupKind,firstFitnessEffects,valid);
  }
  if(nails)showNailInvite(section,paper,body,story,def,valid);
  if(tastingXP!==undefined)showApprovedTastingInvite(section,paper,body,tastingXP,valid);
  if(garden)showApprovedGardenCard(section,paper,body,def,gardenEffects,valid);
  section.onkeydown=e=>{if(e.key==='Tab'){const all=[...section.querySelectorAll('button')].filter(b=>!b.disabled),first=all[0],last=all.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}}};section.querySelector('button:not(:disabled)')?.focus({preventScroll:true});return true;
 }
 const priorSave=save;save=function(){if(!state)return priorSave();const before=JSON.parse(JSON.stringify(state));try{const k=key(slot),raw=localStorage.getItem(k),backup=k+'_before_shared_interest_20261114';if(raw&&localStorage.getItem(backup)===null)localStorage.setItem(backup,raw);if(priorSave()===false)throw Error('save');return true;}catch(e){for(const k of Object.keys(state))delete state[k];Object.assign(state,before);return false;}};
 const priorTime=currentCareerTime;currentCareerTime=function(){const t=priorTime();return !state?t:{...t,free:Math.max(0,t.free-C.hours(state)),sharedInterestHours:C.hours(state)};};
 const priorClear=clearModals;clearModals=function(){close();return priorClear.apply(this,arguments);};
 for(const name of ['resumeTownMove','finish','openForcedTimeReturn']){const prior=window[name];window[name]=function(){if(waiting()&&open())return;return prior.apply(this,arguments);};}
 const priorRoll=rollTown;rollTown=function(){if(waiting()){open();return;}return priorRoll.apply(this,arguments);};
 const priorSettlement=settleMonth;settleMonth=function(){if(waiting()){open();return false;}return priorSettlement.apply(this,arguments);};
 const priorGame=openGame;openGame=function(){const result=priorGame.apply(this,arguments);if(waiting())open();return result;};
 const priorShow=showEvent;showEvent=function(type,...args){if(type==='读档成功'&&waiting()&&open())return;return priorShow(type,...args);};
 window.SharedInterestPages={open,close,waiting};
})();
