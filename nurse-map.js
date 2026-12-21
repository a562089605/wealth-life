// Separate stage pools share one monthly nurse draw and settlement.
window.NurseMapCards=(()=>{
 'use strict';
 const registered=[
  {id:'rn-01',title:'起身时的眩晕',story:'患者刚坐起就说头晕。你已扶她靠稳，现在需要再次评估她的情况。',
   A:['留在床旁，复测血压',{observation:10,stress:2}],B:['请同事一起复评',{observation:5,coordination:5}]},
  {id:'rn-02',title:'床旁交接',story:'床旁交接已经完成。带教护士问你，要不要一起回顾这次交接的重点？',
   A:['留下来和带教护士复盘',{hours:1,handoff:10}],B:['按时下班，回家休息',{energy:2,handoff:5}]},
  {id:'rn-03',coordinationChoice:'A',title:'两盏呼叫灯',story:'两个病房的呼叫灯同时亮了。你和同事都在护士站，怎么配合？',
   A:['和同事分头去查看',{energy:-2,coordination:10}],B:['用对讲机询问，请同事先去查看',{observation:5,coordination:5}]},
  {id:'rn-04',title:'夜班加班邀请',story:'快下班了，夜班临时缺人。护士长问你，今晚能多留 4 小时吗？',
   A:['留下来支援夜班',{cash:160,hours:4,energy:-6,stress:3}],B:['婉拒加班，按时回家',{energy:3,stress:-2}]},
  {id:'rn-05',title:'出院前的叮嘱',story:'快出院了，患者担心回家后记混服药时间。你会怎么帮她？',
   A:['画出早晚标记，请她复述',{hours:1,handoff:10,happiness:2}],B:['请药师一起核对用药表',{handoff:5,coordination:5}]}
 ];
 const senior=[
  {id:'senior-01',title:'第一次带教',story:'新护士练习交班时，把患者血压骤降的情况留到了最后。你会怎么教她？',
   A:['示范怎么讲，再陪她练一遍',{hours:1,handoff:10}],B:['一起圈出最关键的病情变化',{observation:5,handoff:5}]},
  {id:'senior-02',coordinationChoice:'A',title:'转科前的交接',story:'患者即将转科，还有一项化验没出结果。你怎么确认由谁跟进？',
   A:['召集两科护士，当面分好工',{energy:-2,coordination:10}],B:['在交接单上写明，请对方确认',{handoff:5,coordination:5}]},
  {id:'senior-03',title:'监护仪突然报警',story:'监护仪提示心率骤升。你已赶到床旁，患者清醒，能正常应答。',
   A:['复测脉搏，对照心率变化趋势',{observation:10,stress:3}],B:['复测脉搏，请同事检查导联',{observation:5,coordination:5}]},
  {id:'senior-04',title:'周末带教邀请',story:'护士长邀请你周六带新护士做一次团队急救演练，预计需要 4 小时。',
   A:['接受邀请，带队演练',{cash:200,hours:4,energy:-5,coordination:5}],B:['婉拒邀请，周末休息',{energy:3,stress:-2}]},
  {id:'senior-05',title:'用药记录有疑问',story:'交班时说药已给，系统里却没记录。你已暂停给药，下一步怎么核实？',
   A:['联系上一班护士，逐项核对',{handoff:15,stress:2}],B:['请当班组长协助核实',{handoff:5,coordination:5}]}
 ];
 const charge=[
  {id:'charge-01',coordinationChoice:'A',title:'临时有人请假',story:'早班刚开始，一名护士突然请病假。病区人手不足，你会怎么安排？',
   A:['重新分配患者，调整当班任务',{energy:-3,coordination:10}],B:['联系护理调度，申请机动护士支援',{handoff:5,coordination:5}]},
  {id:'charge-02',title:'病区突然满床',story:'病区已满床，急诊还有患者等待转入。床位管理部门来电，你会怎么安排？',
   A:['协调出院进度，及时腾出床位',{stress:2,coordination:15}],B:['联系床位管理，协调其他病区接收',{handoff:5,coordination:5}]},
  {id:'charge-03',title:'患者家属情绪激动',story:'患者家属因等待检查时间过长，在护士站情绪激动。你会怎么处理？',
   A:['亲自安抚家属，协调检查进度',{stress:3,coordination:15}],B:['请同事查询进度，自己陪同解释',{handoff:5,coordination:5}]},
  {id:'charge-04',title:'夜班临时带班邀请',story:'今晚的当班组长临时请假，护士长询问你能否额外带班4小时。',
   A:['接受邀请，留下来带班',{cash:240,hours:4,energy:-6,coordination:5}],B:['婉拒邀请，按时回家',{energy:3,stress:-2}]},
  {id:'charge-05',coordinationChoice:'B',title:'突发抢救协调',story:'一名患者病情突然恶化，抢救团队正在赶来。你会如何配合现场抢救？',
   A:['留在床旁，协助评估病情变化',{stress:4,observation:15}],B:['协调人员分工，安排抢救支援',{energy:-4,coordination:10,handoff:5}]}
 ];
 const manager=[
  {id:'manager-01',title:'下月排班难题',story:'下月有三名护士申请同一周休假，现有排班难以满足病区需求。你会怎么处理？',
   A:['逐一沟通，协调错峰休假',{hours:1,coordination:15}],B:['申请跨病区人员支援',{handoff:5,coordination:5}]},
  {id:'manager-02',title:'病区跌倒事件复盘',story:'本月病区发生两起患者跌倒事件。医院要求你提出护理改进方案。',
   A:['组织团队复盘，完善风险评估',{hours:2,observation:10,coordination:10}],B:['加强交班提醒，落实重点巡查',{handoff:10,coordination:5}]},
  {id:'manager-03',coordinationChoice:'A',title:'护理设备采购',story:'病区部分输液泵使用年限较长，医院已批准更新预算。你会如何安排？',
   A:['组织试用评估，统一更换设备',{energy:-6,observation:5,coordination:15}],B:['分批更新，优先保障高需求病房',{handoff:5,coordination:10}]},
  {id:'manager-04',title:'护理人员招聘',story:'病区获批新增两个护士岗位，人力资源部邀请你参与招聘面试。',
   A:['亲自参与面试，评估候选人',{hours:2,observation:10,coordination:15}],B:['制定岗位要求，委托团队初筛',{handoff:5,coordination:10}]},
  {id:'manager-05',title:'院级护理成果分享',story:'你所在病区的护理工作获得认可，护理部邀请你在全院会议上分享经验。',
   A:['亲自登台，分享管理经验',{hours:2,coordination:15,handoff:10,happiness:5}],B:['推荐团队成员共同展示',{coordination:10,handoff:5,happiness:3}]}
 ];
 const allCards=registered.concat(senior,charge,manager);
 function pool(){
  if(state.job==='护士长')return manager;
  if(state.job==='当班组长')return charge;
  if(state.job==='资深护士')return senior;
  // Match both the current RN title and its legacy alias without rewriting saves.
  return HospitalCareers.byId('nurse').jobs.includes(state.job)?registered:null;
 }
 const before=currentCareerTime;
 currentCareerTime=function(){
  const time=before(),draw=state?.nurseMapDraw;
  return draw&&draw.cycle===state.month&&draw.hours?{...time,free:Math.max(0,time.free-draw.hours)}:time;
 };
 const skills=['observation','handoff','coordination'];
 function quote(card,choice){
  const base=card[choice][1],effects={...base};
  const level=k=>NurseSkills.progress(k).level;
  if(base.observation){
   const {prevent,relief}=NurseSkills.progress('observation').benefit;
   if(base.stress>0)effects.stress=Math.max(0,base.stress-prevent);
   if(relief)effects.stress=(effects.stress||0)-relief;
  }
  if(base.hours&&base.handoff){
   const bonus=NurseSkills.progress('handoff').benefit;
   effects.hours=Math.max(0,base.hours-bonus.hours);
   if(bonus.happiness)effects.happiness=(effects.happiness||0)+bonus.happiness;
  }
  if(card.coordinationChoice===choice&&base.energy<0)effects.energy=Math.min(0,base.energy+level('coordination'));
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
   !!pool()&&canDrawTownCareer()&&!isRecoveryMonth(state)&&!timeReturnPending()&&
   !move.relationshipLifeCard&&!move.careerDrawExhausted;
 }
 const attempts=new WeakMap();
 function drawCard(move,cards){
  if(state.nurseMapDraw?.cycle===state.month)return state.nurseMapDraw;
  if(move.opened||state.town.history?.some(e=>e.month===state.month&&allCards.some(c=>c.id===e.offerId)))return null;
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
     draw.eventId!==card.id||!pool().includes(card)||q.reason)return false;
  const e=q.effects;
  for(const k of skills)if(e[k]){
   const xp=NurseSkills.progress(k).xp;
   ((state.nurseSkills??={})[k]??={}).xp=xp+e[k];
  }
  for(const k of ['energy','stress','happiness','cash'])if(e[k])state[k]+=e[k];
  // Cash was paid above. Record it in the same transaction as the resolved draw.
  if(e.cash>0)(state.financeLedger??=[]).push({
   kind:'careerExtraIncome',month:state.month,source:'nurseMap',eventId:card.id,
   title:card.title,amount:e.cash
  });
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
  const cards=pool(),draw=drawCard(move,cards);
  if(draw?.failed)return true;
  if(draw?.status!=='pending'||draw.moveId!==move.id)return false;
  const card=cards.find(c=>c.id===draw.eventId);
  if(!card)return false;
  const owner=state,chosen=slot,cycle=state.month;
  const dialog=document.createElement('dialog');
  dialog.className='resident-handoff rn-event';
  dialog.dataset.card=card.id;
  dialog.setAttribute('aria-label',(cards===registered?'注册护士':state.job)+' · '+card.title);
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
