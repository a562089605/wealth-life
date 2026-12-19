// Registered nurse only. Keep the draw, time charge and XP independent of other careers.
window.NurseMapCards=(()=>{
 'use strict';
 const cards=[
  {id:'rn-01',title:'起身时的眩晕',story:'患者刚坐起就说头晕。你已扶她靠稳，现在需要再次评估她的情况。',
   A:['留在床旁，复测血压',{observation:10,stress:2}],B:['请同事一起复评',{observation:5,coordination:5}]},
  {id:'rn-02',title:'床旁交接',story:'床旁交接已经完成。带教护士问你，要不要一起回顾这次交接的重点？',
   A:['留下来和带教护士复盘',{hours:1,handoff:10}],B:['按时下班，回家休息',{energy:2,handoff:5}]},
  {id:'rn-03',title:'两盏呼叫灯',story:'两个病房的呼叫灯同时亮了。你和同事都在护士站，怎么配合？',
   A:['和同事分头去查看',{energy:-2,coordination:10}],B:['用对讲机询问，请同事先去查看',{observation:5,coordination:5}]},
  {id:'rn-04',title:'夜班加班邀请',story:'快下班了，夜班临时缺人。护士长问你，今晚能多留 4 小时吗？',
   A:['留下来支援夜班',{cash:160,hours:4,energy:-6,stress:3}],B:['婉拒加班，按时回家',{energy:3,stress:-2}]},
  {id:'rn-05',title:'出院前的叮嘱',story:'快出院了，患者担心回家后记混服药时间。你会怎么帮她？',
   A:['画出早晚标记，请她复述',{hours:1,handoff:10,happiness:2}],B:['请药师一起核对用药表',{handoff:5,coordination:5}]}
 ];
 const before=currentCareerTime;
 currentCareerTime=function(){
  const time=before(),draw=state?.nurseMapDraw;
  return draw&&draw.cycle===state.month&&draw.hours?{...time,free:Math.max(0,time.free-draw.hours)}:time;
 };
 const skills=['observation','handoff','coordination'];
 function quote(card,choice){
  const base=card[choice][1],effects={...base};
  const level=k=>NurseSkills.progress(k).level;
  if(card.id==='rn-01'&&choice==='A')effects.stress=Math.max(0,2-level('observation'));
  if(base.hours&&base.handoff)effects.hours=Math.max(0,base.hours-Math.ceil(level('handoff')/2));
  if(base.energy<0)effects.energy=Math.min(0,base.energy+level('coordination'));
  let overflow=0;
  for(const k of skills)if(base[k]){
   effects[k]=Math.min(base[k],100-NurseSkills.progress(k).xp);
   overflow+=base[k]-effects[k];
  }
  const total=(state.nurseEventXpRemainder||0)+overflow;
  if(total>=5)effects.happiness=(effects.happiness||0)+Math.floor(total/5);
  // Required energy is a cost, never reduce it to the remaining balance.
  for(const k of ['stress','energy','happiness']){
   if(!effects[k]||(k==='energy'&&effects.energy<0))continue;
   effects[k]=Math.min(100-state[k],Math.max(-state[k],effects[k]));
  }
  let reason='';
  if(effects.hours&&currentCareerTime().free-necessaryPetCareHours()<effects.hours)reason='可用自由时间不足 '+effects.hours+' 小时';
  if(effects.energy<0&&state.energy< -effects.energy)reason='能量不足 '+(-effects.energy)+' 点';
  return {effects,reason,remainder:total%5};
 }
 function eligible(move){
  return townEnabled()&&move===state.town?.movement&&isTownCareerLanding(move)&&
   state.job===JOBS.nurse[0]&&canDrawTownCareer()&&!isRecoveryMonth(state)&&!timeReturnPending()&&
   !move.relationshipLifeCard&&!move.careerDrawExhausted;
 }
 const attempts=new WeakMap();
 function drawCard(move){
  if(state.nurseMapDraw?.cycle===state.month)return state.nurseMapDraw;
  if(move.opened||state.town.history?.some(e=>e.month===state.month&&cards.some(c=>c.id===e.offerId)))return null;
  let record=attempts.get(move);
  if(!record){
   // Same monthly roll as resident events, after the map selects career.
   const card=Math.random()<.85?cards[Math.floor(Math.random()*cards.length)]:null;
   record={cycle:state.month,moveId:move.id,eventId:card?.id||null,status:card?'pending':'none'};
   attempts.set(move,record);
  }
  const saved=CareerLearningRules.atomic(state,()=>{
   state.nurseMapDraw=record;
   if(record.eventId)move.opened=true;
  },save);
  if(saved.ok)return record;
  const owner=state,chosen=slot,retry=state.town.movement;
  attempts.set(retry,record);
  showEvent('职业事件','暂未保存',saved.reason,[],[['重试',()=>{
   if(state===owner&&slot===chosen&&retry===state.town?.movement&&!retry.resolved){clearModals();resumeTownMove();}
  },true]]);
  return {failed:true};
 }
 function settle(move,card,choice,q){
  const draw=state.nurseMapDraw;
  if(!eligible(move)||draw?.cycle!==state.month||draw.status!=='pending'||draw.moveId!==move.id||
     draw.eventId!==card.id||q.reason)return false;
  const e=q.effects;
  for(const k of skills)if(e[k]){
   const xp=NurseSkills.progress(k).xp;
   ((state.nurseSkills??={})[k]??={}).xp=xp+e[k];
  }
  for(const k of ['energy','stress','happiness','cash'])if(e[k])state[k]+=e[k];
  state.nurseEventXpRemainder=q.remainder;
  Object.assign(draw,{status:'resolved',choice,hours:e.hours||0});
  Object.assign(move,{resolved:true,landingRecorded:true,completedMonth:state.month});
  (state.town.history??=[]).push({id:move.id,die:move.die,to:move.to,month:state.month,
   type:'career',offerId:card.id,outcome:choice});
 }
 const labels={hours:'自由时间',cash:'收入',energy:'能量',stress:'压力',happiness:'幸福度'};
 const icons={hours:'🕒',cash:'💵',energy:'🔋',stress:'☁',happiness:'❤️',observation:'📈',handoff:'📋',coordination:'👥'};
 function describe(k,v){
  if(k==='hours')return v?'−'+v+'小时':'不消耗';
  if(skills.includes(k)&&!v)return '已满级';
  if(!v)return '不变';
  return (v>0?'+':'')+(k==='cash'?'$':'')+v+(skills.includes(k)?' XP':'');
 }
 function paint(button,card,choice,q){
  const [title,base]=card[choice],changes=Object.entries(q.effects);
  const adjusted=changes.some(([k,v])=>base[k]!==v);
  const row=document.createElement('span');
  row.className='rn-effects';
  const text=[choice+' '+title];
  for(const [k,v] of changes){
   const label=labels[k]||NurseSkills.skills[k].name,value=describe(k,v);
   text.push(label+value);
   const item=document.createElement('span');
   item.innerHTML='<span>'+icons[k]+' '+label+'</span><strong>'+value+'</strong>';
   row.append(item);
  }
  button.replaceChildren(document.createTextNode(text.join('，')));
  button.setAttribute('aria-label',text.join('，'));
  if(adjusted)button.append(row);
  button.disabled=!!q.reason;
 }
 function open(move){
  if(!eligible(move))return false;
  const draw=drawCard(move);
  if(draw?.failed)return true;
  if(draw?.status!=='pending'||draw.moveId!==move.id)return false;
  const card=cards.find(c=>c.id===draw.eventId);
  if(!card)return false;
  const owner=state,chosen=slot,cycle=state.month;
  const dialog=document.createElement('dialog');
  dialog.className='resident-handoff rn-event';
  dialog.dataset.card=card.id;
  dialog.setAttribute('aria-label','注册护士 · '+card.title);
  dialog.innerHTML='<img><button type="button" data-choice="A"></button><button type="button" data-choice="B"></button><output role="status"></output>';
  const img=dialog.querySelector('img'),msg=dialog.querySelector('output');
  img.alt=card.title+'。'+card.story;
  img.onerror=()=>{
   dialog.classList.add('text-only');
   const p=document.createElement('p');
   p.textContent=img.alt;
   img.replaceWith(p);
  };
  img.src='assets/career/hospital/nurse/'+card.id+'.gif';
  const buttons=dialog.querySelectorAll('button');
  function refresh(){
   msg.textContent='';
   for(const b of buttons){
    const choice=b.dataset.choice,q=quote(card,choice);
    paint(b,card,choice,q);
    if(q.reason)msg.textContent=choice+' · '+q.reason;
   }
  }
  for(const b of buttons)b.onclick=()=>{
   if(!dialog.isConnected||state!==owner||slot!==chosen||state.month!==cycle||!eligible(move))return;
   const choice=b.dataset.choice,q=quote(card,choice);
   if(q.reason)return refresh();
   const result=CareerLearningRules.atomic(state,()=>settle(move,card,choice,q),save);
   if(!result.ok){
    move=state.town.movement;
    msg.textContent=result.reason;
    return;
   }
   dialog.close();dialog.remove();clearModals();finish();
  };
  dialog.oncancel=e=>e.preventDefault();
  document.querySelector('dialog.rn-event')?.remove();
  document.body.append(dialog);
  refresh();
  dialog.showModal();
  dialog.focus({preventScroll:true});
  return true;
 }
 return {open};
})();
