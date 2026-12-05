// Existing life landings own the draw; there is no new home activity or paid interaction.
(function(){'use strict';
 const P=PetMapEvents;let active=null;
 const el=(tag,text,cls='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=text;return e;};
 const current=()=>state?.town?.movement;
 const record=()=>current()&&state.petMapEvents?.records[P.key(state,current())];
 function close(){active?.remove();active=null;document.body.classList.remove('pet-pages-open');}
 function persist(){const k=key(slot),raw=localStorage.getItem(k);for(const suffix of ['_before_pet_events_20261105','_before_pet35_20261106']){const bk=k+suffix;if(raw&&!localStorage.getItem(bk))localStorage.setItem(bk,raw);}return save();}
 function show(){close();const r=record();if(!r||r.status!=='pending')return false;
  if(window.townHousingBlocked?.())return true;
  clearModals();window.PetPages?.close();window.PetAdoptionEntry?.close();const owner=state,chosenSlot=slot,k=r.key,q=r.quote;
  const node=el('section','','pet-pages-overlay pet-map-overlay');node.setAttribute('role','dialog');node.setAttribute('aria-modal','true');node.setAttribute('aria-label',q.title);document.body.append(node);active=node;document.body.classList.add('pet-pages-open');
  const valid=()=>active===node&&node.isConnected&&state===owner&&slot===chosenSlot&&record()?.key===k&&record()?.status==='pending'&&state.month===r.month;
  const wrap=el('div','','pet-map-wrap');node.append(wrap);wrap.append(el('p',q.petName,'pet-map-name'));
  const card=el('div','','pet-map-card');wrap.append(card);const picture=el('img','','pet-map-art');picture.alt=q.title;
  const art=P.cardForRecord(r),medical=q.medical??['unwell','injury'].includes(r.id);
  const gift=art?.id==='dog-surprise';
  const dogClinic=art?.id==='dog-unwell';
  const illustrated=!!art&&!gift&&!dogClinic;
  const inlineMedical=illustrated&&medical&&r.id==='unwell'&&r.forced;
  if(inlineMedical){card.classList.add('pet-map-inline-medical');card.style.setProperty('--pet-art-height',(art.buttonBox[1]*1.5)+'cqw');}
  if(dogClinic){
   card.classList.add('pet-map-dog-clinic');
   card.dataset.card=art.id;
   picture.src='assets/pets/events/dog-unwell-clinic.webp';picture.alt='';
   card.append(el('p','生活事件卡 · 宠物','pet-map-clinic-category'),el('h2',q.title),picture,
    el('p','你发现家里的柯基精神不太好，食欲也比平时差。带它去看看医生，确认一下状况吧。','pet-map-clinic-story'));
  }else if(gift){
   card.classList.add('pet-map-generic','storybook-card');
   const hero=el('div','','storybook-event-art');
   picture.src='assets/confirmed-20261128/dog-surprise.webp';picture.alt='';hero.append(picture);
   card.append(el('p','生活事件卡 · 宠物','pet-map-category'),el('h2',q.title),hero,
    el('p','刚回到家，柯基就叼来了最喜欢的玩具。它轻轻放在你脚边，抬头望着你。','storybook-event-copy'));
  }else if(art){picture.src=art.art;card.dataset.card=art.id;card.append(picture);}else{
   card.classList.add('pet-map-generic','storybook-card');card.append(el('p','生活事件卡·宠物','pet-map-category'),el('h2',q.title));const hero=el('div','','pet-map-portrait');picture.src='assets/pets/success-'+q.species+'-20261104.webp';hero.append(picture);card.append(hero,el('p',q.petName+(r.id==='unwell'?'有些不舒服，带它去看看医生吧。':r.id==='injury'?'玩耍时受伤了，带它去处理伤口吧。':'不小心弄坏了家里的东西，需要收拾和更换。')));
  }
  const status=el('p','','pet-message');status.setAttribute('role','status');
  const controls=illustrated?card:el('div','','pet-map-summary');if(controls!==card)card.append(controls);
  if(dogClinic){
   controls.append(el('h3','本次看诊预计消耗'));
   const stats=el('dl','','pet-map-clinic-stats');
   const signed=n=>(n<0?'−':'+')+Math.abs(n);
   const rows=[['预计自付',priceText(q.cost)],['自由时间','减少'+q.hours+'小时'],['能量',signed(q.energy||0)],['压力',signed(q.stress||0)]];
   for(const [label,value] of rows){
    const row=el('div','');
    row.append(el('dt',label),el('dd',value));stats.append(row);
   }
   controls.append(stats,el('p','本次保险承担 '+priceText(q.gross-q.cost)+' · 自付 '+priceText(q.cost),'pet-map-clinic-coverage'));
  }else if(!illustrated){
   if(['unwell','injury'].includes(r.id)&&q.coverage!==null)controls.append(el('p','宠物保险已生效','pet-map-insurance'));
   const stats=el('dl','','storybook-values'),rows=[];
   if(q.cost)rows.push([medical?'预计自付':'本次费用',priceText(q.cost)]);
   const signed=n=>(n<0?'−':'+')+Math.abs(n);
   for(const [label,value] of [['幸福度',q.happiness],['压力',q.stress],['能量',q.energy]]){
    if(value)rows.push([label,signed(value)]);
   }
   if(q.hours)rows.push(['自由时间',signed(-q.hours)+' 小时']);
   for(const [label,value] of rows){
    const row=el('div','');row.setAttribute('data-stat',label);
    row.append(el('dt',label),el('dd',value));stats.append(row);
   }
   if(rows.length)controls.append(stats);
   if(q.contact){const c=q.contact;controls.append(el('p','新朋友：'+c.name+' · '+(c.gender==='female'?'女':'男')+' · '+c.age+'岁 · '+c.job),el('p','初始亲密度 10'));}
  }
  if(illustrated){
   const summary=[['自由时间',q.hours+'小时'],['能量',q.energy||0],['幸福度',q.happiness||0],['压力',q.stress||0]];
   if(q.gross)summary.unshift([medical?'预计自付':'本次费用',priceText(q.cost)]);
   card.append(el('p',summary.map(([k,v])=>k+' '+v).join('；'),'pet-map-accessible'));
   if(medical&&(inlineMedical||q.cost!==(art.printedCost??art.cost))){const display=inlineMedical||art.printedCost===undefined?priceText(q.cost):priceText(q.cost).replace(/\.00$/,'');const amount=el('span',display,'pet-map-medical-price');const box=art.priceBox;['left','top','width','height'].forEach((k,i)=>amount.style[k]=box[i]+'%');if(inlineMedical){amount.style.setProperty('--pet-price-top',(box[1]*1.5)+'cqw');amount.style.height=(box[3]*1.5)+'cqw';}if(r.id==='injury'||r.id==='accident')amount.classList.add('pet-map-injury-price');card.append(amount);}
  }
  const pay=el('button',q.button,illustrated?'pet-hit pet-map-confirm':'pet-solid-button');pay.type='button';controls.append(pay);
  if(illustrated)['left','top','width','height'].forEach((k,i)=>pay.style[k]=art.buttonBox[i]+'%');
  if(illustrated&&q.contact){const c=q.contact;wrap.append(el('p','新朋友：'+c.name+' · '+(c.gender==='female'?'女':'男')+' · '+c.age+'岁 · '+c.job,'pet-map-contact'));}
  if(inlineMedical){
   pay.className='pet-solid-button pet-map-inline-pay';
   pay.removeAttribute('style');
   card.insertBefore(el('p','本次保险承担 '+priceText(q.gross-q.cost)+' · 自付 '+priceText(q.cost),'pet-map-coverage'),pay);
  }else if(!dogClinic&&art&&medical&&q.cost!==q.gross)wrap.append(el('p','本次保险承担 '+priceText(q.gross-q.cost)+' · 自付 '+priceText(q.cost),'pet-map-coverage'));
  function refresh(){const now=record()?.quote;pay.disabled=!valid()||!now||state.cash<now.cost||!r.forced&&currentCareerTime().free<now.hours;}
  pay.onclick=()=>{if(!valid()||pay.disabled)return;pay.disabled=true;const free=currentCareerTime().free;
   const ok=P.atomic(state,()=>P.execute(state,k,{free,forcedTime:x=>recordForcedEventTime(state,x), keepMoveOpen:!!window.mapLifeAppointmentDue?.(current())}),persist);
   if(!ok){status.textContent='暂未完成，请重试。';refresh();return;}
   close();render();if(window.mapLifeAppointmentDue?.(current()))window.openMapLife(current(),true);else finish();
  };
  wrap.append(status);
  let funding;
  if(state.cash<q.cost){funding=el('button','查看资金处理','pet-solid-button');funding.onclick=()=>{if(!valid())return;close();showFundingOptions(q.cost,()=>{if(state===owner&&slot===chosenSlot&&record()?.key===k)show();});};wrap.append(funding);}
  if(!r.forced&&currentCareerTime().free<q.hours)status.textContent='自由时间不足。';
  refresh();
  node.tabIndex=-1;
  (pay.disabled?(funding||node):pay).focus({preventScroll:true});
  return true;
 }
 const timeBefore=currentCareerTime;currentCareerTime=function(){const t=timeBefore();return state?{...t,free:Math.max(0,t.free-(state.petMapEvents?.hours[state.month]||0))}:t;};
 const pick=pool=>pool[Math.floor(Math.random()*pool.length)];
 const landingBefore=openTownLanding;openTownLanding=function(){
  const move=current();
  if(!townEnabled()||!move||move.resolved||townMoveType(move)!=='life')return landingBefore();
  if(move.relationshipLifeCard)return window.RelationshipLifePages.open();
  if(move.sharedInterestCard)return window.SharedInterestPages.open();
  if(move.mapLife)return window.openMapLife(move);
  const existing=record();
  if(existing?.status==='pending')return show();
  if(window.mapLifeAppointmentDue?.(move))return window.openMapLife(move,true);
  if(existing?.status==='resolved')return resolveTownMove();
  if(existing||move.opened)return window.openMapLife(move);

  const petOpts={free:currentCareerTime().free,names:NPC_NAMES,jobs:NPC_JOBS,selected:true};
  const relationships=window.RelationshipLifeCards;
  const interests=window.SharedInterestSelection;
  const contacts=window.RelationshipLifePages?.canOpen()?relationships.mapCandidates(state):[];
  const categories=[
   [window.hasMapLifeCard(),()=>window.openMapLife(move)],
   [P.canDraw(state,petOpts),()=>attemptPet()],
   [contacts.length,()=>{const card=pick(contacts);return saveSelection(
    ()=>relationships.saveCard(state,card.kind,card.personId,move.id,{save}),
    ()=>window.RelationshipLifePages.open());}],
   [interests.groups(state).length,()=>{const {card,personId}=interests.choose(state);return saveSelection(
    ()=>window.SharedInterestCards.saveCard(state,card.id,personId,move.id,{save}).ok,
    ()=>window.SharedInterestPages.open());}]
  ].filter(([available])=>available);
  if(!categories.length)return resolveTownMove();
  const owner=state;
  function saveSelection(prepare,open){
   if(state!==owner||current()?.id!==move.id||current().opened||current().resolved)return;
   if(prepare())return open();
   return showEvent('生活事件','暂未保存','请重试。',[],[['重新打开',()=>saveSelection(prepare,open),true]]);
  }
  function attemptPet(){
   return saveSelection(()=>P.atomic(state,()=>{
    const target=current();
    if(P.draw(state,target,petOpts).status!=='pending')return false;
    target.opened=true;
   },persist),show);
  }
  return pick(categories)[1]();
 };
 // Resolve a drawn mandatory medical/property event before a zero-time return or another finish action.
 const waitingForcedPet=()=>{const r=record(),m=current();return townEnabled()&&!state.gameOver?.final&&!state.financialCrisis?.finalConfirmed&&!isRecoveryMonth(state)&&!(state.crisis&&state.crisis.ackMonth!==state.month)&&m&&!m.resolved&&r?.status==='pending'&&r.forced&&r.month===state.month&&!state.requiredIncident&&!unfinishedTreatment()&&!healthTreatmentKind(state.health);};
 const markReturnBefore=markExplorationReturn;markExplorationReturn=function(){if(waitingForcedPet())return false;return markReturnBefore.apply(this,arguments);};
 const forcedReturnBefore=openForcedTimeReturn;openForcedTimeReturn=function(){if(waitingForcedPet())return show();return forcedReturnBefore.apply(this,arguments);};
 const forcedFinishBefore=finish;finish=function(){if(waitingForcedPet())return show();return forcedFinishBefore.apply(this,arguments);};
 for(const name of ['home','openGame','openRoom']){const before=window[name];window[name]=function(...args){close();return before.apply(this,args);};}
 const rollBefore=rollTown;rollTown=function(){if(active?.isConnected)return;return rollBefore();};
 const showBefore=showEvent;showEvent=function(type,...args){if(type==='读档成功'&&townEnabled()&&record()?.status==='pending'&&!state.gameOver?.final&&!state.financialCrisis?.finalConfirmed&&!state.requiredIncident&&!unfinishedTreatment()&&!healthTreatmentKind(state.health)&&!timeReturnPending())return show();return showBefore(type,...args);};
 document.addEventListener('keydown',e=>{if(!active)return;if(e.key==='Escape'){e.preventDefault();close();render();}if(e.key==='Tab'){const list=[...active.querySelectorAll('button:not(:disabled)')],first=list[0],last=list.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}}});
 window.PetMapEventUI={show,close};
})();
