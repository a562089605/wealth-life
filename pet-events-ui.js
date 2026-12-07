// Existing life landings own the draw; there is no new home activity or paid interaction.
(function(){'use strict';
 const P=PetMapEvents;let active=null;
 const el=(tag,text,cls='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=text;return e;};
 const current=()=>state?.town?.movement;
 const record=()=>current()&&state.petMapEvents?.records[P.key(state,current())];
 function close(){active?.remove();active=null;document.body.classList.remove('pet-pages-open');}
 function persist(){const k=key(slot),raw=localStorage.getItem(k);for(const suffix of ['_before_pet_events_20261105','_before_pet35_20261106']){const bk=k+suffix;if(raw&&!localStorage.getItem(bk))localStorage.setItem(bk,raw);}return save();}
 // Height through the story, as a percentage of each existing painted card.
 const approvedCards={
  dog:{folder:'corgi-events',
   companion:{story:52,ratio:1.502,button:[16,89.8,68,8.4]},
   unwell:{story:63,ratio:1.417,button:[16,87.4,68,10]},
   social:{story:62,ratio:1.417,button:[16,87.4,68,10]},
   surprise:{story:68,ratio:1.466,button:[15,87,70,10]},
   accident:{story:65,ratio:1.466,button:[15,87,70,10]}
  },
  cat:{folder:'silver-events',
   companion:{story:69,ratio:1.502,button:[16,89,68,9]},
   unwell:{story:64,ratio:1.333,button:[15,86,70,11]},
   social:{story:62,ratio:1.333,button:[15,86,70,11]},
   surprise:{story:75,ratio:1.46,button:[15,88,70,10]},
   accident:{story:63,ratio:1.333,button:[15,86,70,11]}
  }
 };
 const storyBottom={
  dog:{companion:70,social:65,surprise:74.5,accident:65.5},
  cat:{companion:68,social:66,surprise:74.5,accident:61.5},
  crocodile:{companion:67,social:65,surprise:74.5,accident:64.5},
  gecko:{companion:68.5,social:67,surprise:74.5,accident:67},
  spider:{companion:67.5,social:65.5,surprise:73.5,accident:65.5},
  tortoise:{companion:67,social:65,surprise:74.5,accident:66},
  chameleon:{companion:66.5,social:67,surprise:75,accident:66.5}
 };
 function effectTile(icon,label,value,good){
  const tile=el('div','','pet-map-effect '+(good?'pet-map-effect-good':'pet-map-effect-cost'));
  const picture=el('img','','pet-map-effect-icon');
  picture.src='assets/pets/event-icons/'+icon+'.webp';picture.alt='';
  tile.append(picture,el('dt',label),el('dd',value));return tile;
 }
 function show(){close();const r=record();if(!r||r.status!=='pending')return false;
  if(window.townHousingBlocked?.())return true;
  clearModals();window.PetPages?.close();window.PetAdoptionEntry?.close();const owner=state,chosenSlot=slot,k=r.key,q=r.quote;
  const node=el('section','','pet-pages-overlay pet-map-overlay');node.setAttribute('role','dialog');node.setAttribute('aria-modal','true');node.setAttribute('aria-label',q.title);document.body.append(node);active=node;document.body.classList.add('pet-pages-open');
  const valid=()=>active===node&&node.isConnected&&state===owner&&slot===chosenSlot&&record()?.key===k&&record()?.status==='pending'&&state.month===r.month;
  const wrap=el('div','','pet-map-wrap');node.append(wrap);
  const card=el('div','','pet-map-card');wrap.append(card);
  const picture=el('img','','pet-map-art');picture.alt='';
  const art=P.cardForRecord(r),medical=q.medical??['unwell','injury'].includes(r.id);
  const clinic=art?.kind==='unwell';
  const approved=approvedCards[art?.species],paint=approved?.[art?.kind];
  // Existing saved quotes and insurance can differ from the printed reference.
  const exact=paint&&q.title===art.title&&q.button===art.button&&
   ['cost','hours','energy','happiness','stress'].every(field=>(q[field]??0)===(art[field]??0))&&
   !(medical&&q.gross>q.cost)&&(art.kind!=='social'||q.contact&&(q.contact.relation??10)===10);
  if(art)card.dataset.card=art.id;
  if(paint){
   picture.src='assets/pets/'+approved.folder+'/'+art.kind+'.webp';picture.alt=q.title;
   card.classList.add('pet-map-approved');
   if(exact){
    card.classList.add('pet-map-approved-exact');
    card.append(picture);
   }else{
    const crop=el('div','','pet-map-approved-crop');
    crop.style.setProperty('--approved-story',paint.story+'cqw');
    // Convert the printed story cutoff to container width for each source aspect.
    crop.style.setProperty('--approved-ratio',paint.ratio);
    crop.append(picture);card.append(crop);
   }
  }else if(art&&!clinic){
   const painted=el('div','','pet-map-painted');
   painted.style.setProperty('--pet-story-bottom',storyBottom[art.species][art.kind]*1.5+'cqw');
   picture.src=art.art;picture.alt=q.title;
   painted.append(picture);card.append(painted);
  }else{
   card.append(el('p','生活事件卡 · 宠物','pet-map-category'),el('h2',q.title));
   if(clinic){
    picture.src=q.species==='dog'?'assets/pets/events/dog-unwell-clinic.webp':'assets/pets/clinic/'+q.species+'.webp';
    card.append(picture);
    if(q.species==='dog')card.append(el('p','你发现家里的柯基精神不太好，食欲也比平时差。带它去看看医生，确认一下状况吧。','pet-map-story'));
   }else{
    const hero=el('div','','pet-map-portrait');
    picture.src='assets/pets/success-'+q.species+'-20261104.webp';hero.append(picture);
    card.append(hero,el('p',q.petName+(r.id==='unwell'?'有些不舒服，带它去看看医生吧。':r.id==='injury'?'玩耍时受伤了，带它去处理伤口吧。':'不小心弄坏了家里的东西，需要收拾和更换。'),'pet-map-story'));
   }
  }
  if(clinic&&!paint)card.append(el('h3','本次看诊预计消耗'));
  const effects=el('dl','','pet-map-effects');
  const signed=n=>(n<0?'−':'+')+Math.abs(n);
  if(q.gross||q.cost||clinic)effects.append(effectTile('cash',medical?'预计自付':'现金',medical?priceText(q.cost):'−'+priceText(q.cost).replace(/\.00$/,''),q.cost===0));
  if(q.hours)effects.append(effectTile('time','自由时间','−'+q.hours+'h',false));
  if(q.energy)effects.append(effectTile('energy','能量',signed(q.energy),q.energy>0));
  if(q.happiness)effects.append(effectTile('happiness','幸福度',signed(q.happiness),q.happiness>0));
  if(q.stress)effects.append(effectTile('stress','压力',signed(q.stress),q.stress<0));
  if(q.contact)effects.append(effectTile('relation','亲密度',signed(q.contact.relation??10),true));
  if(exact)effects.classList.add('pet-map-screen-reader');
  if(effects.childElementCount)card.append(effects);
  if(q.contact&&!paint){
   const c=q.contact,contact=el('p','','pet-map-note');
   contact.append(el('strong','新增联系人'),el('span',c.name+' · '+(c.gender==='female'?'女':'男')+' · '+c.age+'岁 · '+c.job));
   card.append(contact);
  }
  if(medical&&q.gross>q.cost)card.append(el('p','保险承担 '+priceText(q.gross-q.cost),'pet-map-note'));
  const status=el('p','','pet-message');status.setAttribute('role','status');
  const pay=el('button',q.button,'pet-solid-button pet-map-pay');pay.type='button';card.append(pay);
  if(exact){
   for(const [index,property] of ['left','top','width','height'].entries())pay.style[property]=paint.button[index]+'%';
  }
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
  const standardAirConditionedRental=['shared','studio','rent1'].includes(state.housing);
  const lease=state.housingLease;
  const hasAirConditioner=standardAirConditionedRental&&
   (lease?.key!==state.housing||lease.hasAirConditioner!==false);
  const relationshipOpts={save,hasAirConditioner};
  const contacts=window.RelationshipLifePages?.canOpen()?relationships.mapCandidates(state,relationshipOpts):[];
  const categories=[
   [window.hasMapLifeCard(),()=>window.openMapLife(move)],
   [P.canDraw(state,petOpts),()=>attemptPet()],
   [contacts.length,()=>{
    const card=pick(contacts);
    const opts=card.kind==='landlord-aircon'
     ? {...relationshipOpts,airconOutcome:Math.random()<.5?'success':'failure'}
     : relationshipOpts;
    return saveSelection(
     ()=>relationships.saveCard(state,card.kind,card.personId,move.id,opts),
     ()=>window.RelationshipLifePages.open());
   }],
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
