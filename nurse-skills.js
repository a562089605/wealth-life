// Keep the approved artwork intact. Dynamic fields are rendered above it.
window.NurseSkills = (() => {
 'use strict';
 const skills = {
  observation: {name:'病情观察', lesson:'生命体征评估练习', cost:2, event:'病情突发变化时', effect:n=>'压力少增 '+n+' 点', promotion:'晋升资深护士'},
  handoff: {name:'护理交接', lesson:'模拟护理交接', cost:1, event:'护理交接类事件', effect:n=>'节省 '+n+' 小时', promotion:'晋升当班组长'},
  coordination: {name:'当班协调', lesson:'模拟排班与任务分配', cost:2, event:'班内协作与调配', effect:n=>'少耗 '+n+' 点能量', promotion:'竞聘护士长'}
 };
 const keys = Object.keys(skills);
 const practiced = key => state.nurseSkills?.[key]?.lastPracticeMonth === state.month;
 const beforePractice = currentCareerTime;
 currentCareerTime = function(){
  const t=beforePractice();
  if(!state?.nurseSkills)return t;
  const hours=keys.reduce((sum,key)=>sum+(practiced(key)?skills[key].cost:0),0);
  return hours ? {...t,free:Math.max(0,t.free-hours)} : t;
 };
 function observationBonus(level){
  return {prevent:Math.min(level,4),relief:level===5?2:0};
 }
 function observationEffect({prevent,relief}){
  return '观察选项抵消最多'+prevent+'点压力，再减'+relief+'点';
 }
 function handoffBonus(level){
  return {hours:Math.min(2,Math.ceil(level/2)),happiness:level===5?2:0};
 }
 function handoffEffect(level){
  const {hours,happiness}=handoffBonus(level);
  return '最多省'+hours+'小时'+(happiness?'，幸福度+'+happiness:'');
 }
 function progress(key){
  const xp=Math.min(100,Math.max(0,state.nurseSkills?.[key]?.xp||0));
  const level=Math.floor(xp/20);
  const benefit=key==='handoff'?handoffBonus(level):key==='observation'?observationBonus(level):null;
  const skill=skills[key];
  let effect=level?skill.event+' '+skill.effect(level):'升至 Lv.1 后，'+skill.effect(1);
  if(key==='handoff'&&level)effect='交接选项'+handoffEffect(level);
  if(key==='observation'&&benefit.relief)effect=observationEffect(benefit);
  return {xp,level,gain:Math.min(5,100-xp),effect,benefit};
 }
 function summary(key){
  const {level,xp}=progress(key);
  return skills[key].name+'  Lv.'+level+' · '+xp+' / 100 XP';
 }
 function blocked(key){
  if(HospitalCareers.roleFor(state.job)!=='nurse'||state.retired||state.unemployedMonths)return '当前岗位无法练习';
  if(progress(key).xp>=100)return '已满级 Lv.5';
  if(practiced(key))return '本月已练习';
  if(timeReturnPending())return '请先完成强制回家结算';
  if(isRecoveryMonth(state))return '康复期间暂停练习';
  const cost=skills[key].cost;
  if(!(currentCareerTime().free-necessaryPetCareHours()>=cost))return '可用自由时间不足';
  if(!(state.energy>=cost))return '能量不足';
  return '';
 }
 function practice(key){
  const reason=blocked(key);
  if(reason)return reason;
  const {xp,gain}=progress(key);
  const result=CareerLearningRules.atomic(state,()=>{
   const records=state.nurseSkills??={};
   records[key]={...records[key],xp:xp+gain,lastPracticeMonth:state.month};
   state.energy-=skills[key].cost;
   return {gain};
  },save);
  if(!result.ok)return result.reason;
  render();
  return '练习完成 · +'+result.gain+' XP';
 }
 function add(parent,tag,cls,text){
  const el=document.createElement(tag);
  el.className=cls;
  if(text!=null)el.textContent=text;
  parent.append(el);
  return el;
 }
 function page(key,back){
  const p=CareerPages.panel(skills[key]?.name||'职业技能','career',back,state.month,true);
  p.section.className='career-overlay nurse-overlay';
  const card=document.createElement('div');
  card.className='ns-card ns-'+key;
  p.section.replaceChildren(card);
  const img=add(card,'img','ns-art');
  img.alt='';
  const art=skills[key]?key+'-compact.webp':key+'.png';
  img.src='assets/career/hospital/nurse/'+art;
  const button=(label,cls,fn)=>{
   const b=p.button(label,fn,{parent:card});
   b.className=cls;
   return b;
  };
  return {card,button};
 }
 function meter(parent,xp){
  const bar=add(parent,'span','ns-meter');
  bar.setAttribute('aria-hidden','true');
  add(bar,'span','ns-fill').style.width=xp+'%';
 }
 function overview(back){
  const {button}=page('skills',back);
  keys.forEach((key,i)=>{
   const {level,xp,effect}=progress(key);
   const row=button('','ns-row',()=>detail(key,()=>overview(back),'职业技能'));
   row.style.top=(31.15+i*17.15)+'%';
   const info=add(row,'span','ns-info');
   const title=add(info,'span','ns-title',skills[key].name);
   add(title,'b','ns-level','Lv.'+level);
   add(info,'span','ns-xp',xp+' / 100 XP');
   meter(info,xp);
   add(info,'span','ns-effect',effect);
   if(!i)row.focus({preventScroll:true});
  });
  button('← 返回学习','ns-return',back);
 }
 function detail(key,back,label,notice=''){
  const {card,button}=page(key,back);
  const compact=!!skills[key];
  if(compact){
   card.parentElement.classList.add('nurse-skill-floating');
   window.showRoomBehindPanel?.();
  }
  const skill=skills[key], {level,xp,gain,effect}=progress(key);
  const reason=blocked(key);
  button('← '+label,'ns-back',back).focus({preventScroll:true});
  const box=add(card,'div','ns-progress');
  const line=add(box,'div','ns-line');
  add(line,'b','ns-level','Lv.'+level);
  add(line,'strong','',''+xp+' / 100 XP');
  meter(box,xp);
  const count=Math.ceil((20-xp%20)/5);
  add(box,'div','ns-next',xp===100?'已达到最高等级':'再练 '+count+' 次，共 '+count*skill.cost+' 小时，升至 Lv.'+(level+1));
  add(card,'div','ns-current',effect);
  const maxEffect=key==='handoff'?'耗时交接选项'+handoffEffect(5):key==='observation'?observationEffect(observationBonus(5)):skill.effect(5);
  if(key!=='coordination')add(card,'div','ns-'+key+'-max',maxEffect).setAttribute('aria-hidden','true');
  add(card,'span','ns-sr','满级后，'+maxEffect+'，'+skill.promotion+'可提前6个月。'+(key==='coordination'?'可与学历叠加，最短12个月。':'')+skill.lesson+'，每月限1次，免费，压力不变。');
  const action=button('','ns-action',()=>{
   const msg=practice(key);
   detail(key,back,label,msg);
  });
  action.disabled=!!reason;
  if(compact){
   action.textContent=reason?(xp===100?'已满级':reason):'开始练习';
   action.setAttribute('aria-label',reason||'开始'+skill.lesson+'，消耗'+skill.cost+'小时、'+skill.cost+'点能量，获得'+gain+' XP');
   const feedback=notice&&practiced(key)?notice+' · 下月可再练':notice||(xp<100?reason:'');
   if(feedback)add(card,'span','ns-notice',feedback).setAttribute('role','status');
   else if(!reason)add(card,'span','ns-observation-caption','自由时间 −'+skill.cost+' 小时 · 能量 −'+skill.cost+' · +'+gain+' XP');
   return;
  }
  const title=add(action,'span',reason?'ns-caption':'ns-sr',reason||'开始练习');
  title.setAttribute('role','status');
  if(notice)add(card,'span','ns-notice',notice).setAttribute('role','status');
  if(reason)add(action,'span','ns-cost').textContent=xp===100?'无需继续练习':practiced(key)?'下月可再次练习':'需要 '+skill.cost+' 小时 · 能量 '+skill.cost;
  else{
   action.setAttribute('aria-label','开始'+skill.lesson+'，消耗'+skill.cost+'小时、'+skill.cost+'点能量，获得'+gain+' XP');
   if(gain!==5)add(action,'span','ns-gain','+'+gain+' XP');
  }
 }
 return {skills,summary,overview,detail,progress};
})();
