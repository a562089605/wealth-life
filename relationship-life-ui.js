// Approved images and real accessible controls for explicitly saved cards, never an automatic selector.
(function(){'use strict';const C=RelationshipLifeCards;let active=null;
 const current=()=>state?.town?.movement?.relationshipLifeCard;
 const waiting=()=>{const r=current();return r&&['pending','followup'].includes(r.status)&&r.month===state.month&&!state.town.movement.resolved;};
 const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e;};
 const redraws={
  'manager-care':'经理察觉你最近有些疲惫，问你要不要聊聊。',
  'manager-experience':'午休时，经理和同事们聊起刚入行时的趣事和经验。',
  'manager-tasting':'店里正在试做新饮品，经理请你试喝并提点意见。',
  'manager-bonus':'经理把奖金递给你，感谢你最近的努力。',
  'manager-pickup':'店里临时缺货，经理问你能不能去附近取货。全程算额外工作。',
  'manager-extra-shifts':'店里最近人手紧，经理问你能不能多上5天班，其中3天是周末、2天是平日。',
  'moving-meal':'搬完家后，同事请你一起吃顿饭，感谢你来帮忙。',
 };
 const managerArtBoxes={
  'manager-care':[[3,51.8,94,20.4],[3,73,94,23]],
  'manager-experience':[[3,52,94,20],[3,73,94,24]],
  'manager-tasting':[[3,59,94,22.6],[3,82.4,94,16.8]],
  'manager-bonus':[[3,89,94,10]],
  'manager-pickup':[[3,53,94,32],[3,87,94,9]],
  'manager-extra-shifts':[[3,51,94,38],[3,90,94,8]]
 };
 const managerEffects=['hours','energy','intimacy','happiness','stress','cash'];
 const coworkerArtBoxes={
  'coworker-chat':[[2.2,55.2,95.6,34],[2.4,90.4,95.2,7.7]],
  'coworker-snack':[[2.2,64,95.6,33.5]],
  'coworker-bookshelf':[[2.2,61,95.6,26.5],[2.4,88.8,95.2,8.3]],
  'coworker-order':[[2.2,60.2,95.6,27.4],[2.4,89,95.2,8]],
  'coworker-job':[[2.2,58.7,95.6,29.1],[2.4,89,95.2,8.2]]
 };
 const petfriendArtBoxes={
  'petfriend-chat':[[2.2,53.7,95.6,25.2],[2.4,80.2,95.2,17.5]],
  'petfriend-organizer':[[2.2,60,95.6,37.7]],
  'petfriend-shop':[[2.2,53.7,95.6,25.2],[2.4,80.2,95.2,17.5]],
  'petfriend-late':[[2.2,53.7,95.6,25.2],[2.4,80.2,95.2,17.5]],
  'petfriend-job':[[2.2,53.7,95.6,25.2],[2.4,80.2,95.2,17.5]]
 };
 const regularArtBoxes={
  'regular-oat-meet':[[2.2,62.5,95.6,24.2],[2.4,87.9,95.2,9.6]],
  'regular-oat-taste':[[2.2,62.5,95.6,24.2],[2.4,87.9,95.2,9.6]],
  'regular-americano-meet':[[2.2,62.5,95.6,24.2],[2.4,87.9,95.2,9.6]],
  'regular-americano-peach':[[2.2,65.8,95.6,20.9],[2.4,87.9,95.2,9.6]],
  'regular-americano-bread':[[2.2,74,95.6,23.7]]
 };
 const mentorStories={
  'teacher-01-after-class-question':'下课后，你对学校管理案例还有一点疑问。导师正在收讲义，你想趁这会儿问清楚。',
  'teacher-02-assignment-encouragement':'导师把批改后的课程报告递给你。页边写着：「这次的分析比之前清楚多了，继续保持。」',
  'teacher-03-revise-assignment':'导师在研究初稿上圈出了几处论据不足的地方，请你修改后再交给她看看。',
  'teacher-04-campus-lecture':'导师转来一场教育研究讲座，正好和你最近读的内容有关。她也会去，散场后可以一起聊聊。',
  'school-recommendation':'导师得知一所小学正在招聘，觉得你的教学经验合适，主动写了一封推荐信。',
  'school-hired':'你收到了新学校的录取通知。下个月起，你将在新学校担任同级岗位，基础工资提高 10%。',
 };
 const teacherStories={
  "teacher-01-after-class-question":"下课后，你对刚才讲的一处内容还有些疑惑。老师正在整理讲义，还没有离开。",
  "teacher-02-assignment-encouragement":"你拿回批改后的作业，看到老师在旁边写了一句：“这次的思路比之前清楚了，继续保持。”",
  "teacher-03-revise-assignment":"作业发回来了，老师圈出了几处问题，还留了句话：“这部分再想想，改好后可以再交给我看看。”",
  "teacher-04-campus-lecture":"老师转发了一场校园公开讲座，主题让你有些兴趣。老师也会到场，你看看时间，正好可以安排。",
  "teacher-05-manager-introduction":"老师联系你：“你的一位师兄开了家咖啡店，正在找店长。你有兴趣的话，我帮你介绍，你们先聊聊。”"
 };
 const metricArt={
  hours:'assets/hobby-review/stat-time.webp',
  cash:'assets/hobby-review/stat-cost.webp',
  energy:'assets/hobby-review/stat-energy.webp',
  intimacy:'assets/approved-skills/leaf.webp',
  happiness:'assets/hobby-review/stat-happiness.webp',
  stress:'assets/hobby-review/stat-stress.webp'
 };
 function drawOption(button,q,def,teacherStyle){
  button.append(el('span',q.label,'relationship-redraw-label'));
  const fields=[
   ['hours','◷','自由时间','小时'],['cash','🪙',def.payMode==='pickup'?'额外工资':def.payMode==='shifts'?'工资＋小费':def.incomeKind==='bonus'?'奖金':q.cash>0?'报酬':'现金',''],
   ['energy','⚡','能量',''],['intimacy','🌿',def.role==='教师'?'亲密度':def.role+'亲密度',''],['happiness','♥','幸福度',''],
   ['stress','☁','压力',''],['careCoupons','🎟','护理券','张']
  ].filter(([key])=>q[key]);
  if(fields.length){
   const effects=el('span',null,'relationship-redraw-effects');
   effects.dataset.count=fields.length;
   for(const [key,icon,label,unit] of fields){
    const value=key==='hours'?-q[key]:q[key];
    const metric=el('span',null,'relationship-redraw-metric'),mark=el('span',icon,'relationship-redraw-icon '+key),copy=el('span',null,'relationship-redraw-effect-text');
    mark.setAttribute('aria-hidden','true');
    const iconArt=teacherStyle?'assets/relationships/teacher-icons/'+key+'.svg':metricArt[key];
    if(iconArt){
     const iconImage=el('img');
     iconImage.src=iconArt;iconImage.alt='';mark.replaceChildren(iconImage);
    }
    const amount=el('strong',(value<0?'−':'+')+(key==='cash'?priceText(Math.abs(value)):Math.abs(value)));
    if(unit)amount.append(el('small',unit));
    copy.append(el('span',label),amount);metric.append(mark,copy);effects.append(metric);
   }
   button.append(effects);
  }
  if(q.newRegular)button.append(el('span','熟客加入关系网','relationship-redraw-note'));
  if(q.followup==='moving-meal')button.append(el('span','后续 · 搬完家，一起吃顿饭','relationship-redraw-note'));
 }
 function close(){active?.remove();active=null;document.body.classList.remove('relationship-card-open');}
 const canOpen=()=>!!state&&!state.requiredIncident&&!state.gameOver?.final&&!unfinishedTreatment()&&!healthTreatmentKind(state.health)&&!isRecoveryMonth(state);
 const repairCost=250,repairMonths=12;
 function repairQuote(){
  const premiums=Object.values(state.insurance||{}).reduce((sum,policy)=>sum+(policy.active?policy.monthly||0:0),0);
  const basics=roundCash(livingBaseAmount()+(state.housingCost||0)+petMonthly()+premiums+(state.carRunningCost||0));
  const emergency=state.cash<basics;
  const available=roundCash(Math.max(0,state.emergencyFund||0));
  const used=emergency?Math.min(available,repairCost):0;
  const cash=emergency?0:Math.min(repairCost,Math.max(0,state.cash));
  const principal=roundCash(repairCost-used-cash);
  const apr=currentBankAPR();
  const installment=paymentFor(principal,apr,repairMonths);
  let balance=principal,total=0;
  for(let month=1;month<=repairMonths&&balance>0;month++){
   const interest=roundCash(balance*apr/12);
   const due=month===repairMonths?roundCash(balance+interest):roundCash(Math.min(installment,balance+interest));
   balance=roundCash(balance-(due-interest));
   total=roundCash(total+due);
  }
  return {basics,emergency,available,used,cash,principal,apr,installment,total,interest:roundCash(total-principal)};
 }
 function payRepair(q,id){
  state.cash=roundCash(state.cash-q.cash);
  state.emergencyFund=roundCash(q.available-q.used);
  if(q.principal){
   let number=state.nextLoanId||0;
   while(state.loans.some(loan=>loan.id==='bank-'+(number+1)))number++;
   state.nextLoanId=number+1;
   state.loans.push({id:'bank-'+(number+1),type:'银行贷款',originMonth:state.month,principal:q.principal,balance:q.principal,apr:q.apr,monthsLeft:repairMonths,payment:q.installment,latePolicy:'fee5cap35',lateFeeCap:roundCash(35*(state.cpiIndex||100)/100)});
  }
  (state.financeLedger??=[]).push({kind:'relationshipExpense',source:'relationshipLife',eventId:id,month:state.month,instant:true,amount:q.cash,emergencyFund:q.used,financed:q.principal});
  return {cost:repairCost,cash:q.cash,emergencyFund:q.used,principal:q.principal,interest:q.interest,total:q.total};
 }
 function showRepair(wrap,valid,id){
  if(!valid()||window.townHousingBlocked?.())return;
  const q=repairQuote(),shownCash=state.cash;
  const panel=el('div',null,'relationship-aircon-payment');
  const art=el('div',null,'aircon-payment-art');
  art.setAttribute('aria-hidden','true');
  const pair=(label,value,cls)=>{const row=el('div',null,cls);row.append(el('span',label),el('strong',priceText(value)));return row;};
  const back=el('button','返回事件','aircon-payment-back');
  back.onclick=()=>{if(valid())open();};
  const confirm=el('button',q.principal?'确认借款并支付':q.emergency?'确认使用应急金':'确认支付','aircon-payment-confirm');
  const action=el('div',null,'aircon-payment-loan');
  const msg=el('p',null,'aircon-payment-error');msg.setAttribute('role','status');
  const context=el('div',null,'aircon-payment-cash');
  context.append(pair('当前现金',shownCash),pair('每月基本开支',q.basics));
  panel.append(art,el('h2','空调维修付款'),pair('维修费',repairCost,'aircon-payment-price'),context);
  if(q.emergency){
   const fund=el('div',null,'aircon-payment-fund aircon-payment-grid');
   fund.append(pair('应急金可用',q.available),pair('本次使用',q.used));
   panel.append(el('p','现金低于每月基本开支，留作日常开销。'),fund);
  }
  if(q.principal){
   const heading=el('div',null,'aircon-payment-loan-title');
   heading.append(el('strong','借款明细'),el('span',repairMonths+' 期 · 固定年利率 '+(q.apr*100).toFixed(2)+'%'));
   const details=el('div',null,'aircon-payment-grid');
   details.append(pair('借款本金',q.principal),pair('利息',q.interest),pair('应还总额',q.total));
   action.append(heading,details);
  }
  confirm.onclick=()=>{
   if(!valid()||window.townHousingBlocked?.())return;
   const fresh=repairQuote();
   if(state.cash!==shownCash||JSON.stringify(fresh)!==JSON.stringify(q)){showRepair(wrap,valid,id);return;}
   confirm.disabled=true;
   const result=C.confirmFollowup(state,id,{save,payAirconRepair:()=>payRepair(q,id)},1);
   if(!result.ok){msg.textContent='本次未保存，请重试。';confirm.disabled=false;return;}
   close();render();finish();
  };
  action.append(confirm);
  panel.append(action,back,msg);
  wrap.replaceChildren(panel);
  active.scrollTop=0;
  confirm.focus({preventScroll:true});
 }
 function open(){const r=current();if(!waiting()||!canOpen())return false;
  if(window.townHousingBlocked?.())return true;
  close();clearModals();window.PetPages?.close();window.RelationshipPages?.close();const owner=state,chosen=slot,id=r.id,phase=r.status,def=C.cards[r.kind];if(!def)return false;
  const f=phase==='followup'?r.followup:null,options=f?f.options:r.quotes,boxes=f?f.boxes:r.boxes||(r.version===1?[[3,52,94,20],[3,72.5,94,23]]:def.boxes),title=f?f.title:r.title||def.title;
  const node=el('section',null,'relationship-life-overlay');active=node;node.setAttribute('role','dialog');node.setAttribute('aria-modal','true');node.setAttribute('aria-label',title);document.body.append(node);document.body.classList.add('relationship-card-open');
  const redrawKey=f?.key||r.kind;
  const coworkerBoxes=!f&&coworkerArtBoxes[r.kind];
  const petfriendBoxes=!f&&petfriendArtBoxes[r.kind];
  const regularBoxes=!f&&regularArtBoxes[r.kind];
  const managerBoxes=!f&&managerArtBoxes[r.kind];
  const useManagerArt=managerBoxes&&options.length===def.options.length&&options.every((option,i)=>{
   const approved=def.options[i];
   return option.label===approved.label&&managerEffects.every(key=>
    (key==='cash'&&def.payMode)||(option[key]||0)===(approved[key]||0));
  });
  const illustratedBoxes=coworkerBoxes||petfriendBoxes||regularBoxes||(useManagerArt&&managerBoxes);
  const mentorScene=r.schoolMentor&&mentorStories[redrawKey];
  const teacherStory=mentorScene||(f?.key==='teacher-manager-offer'
   ? '当月按原岗位结算，下月到新店担任店长。小费和奖金按店长原规则计算。'
   : !f&&teacherStories[r.kind]);
  const redraw=!illustratedBoxes&&((!f&&r.story)||redraws[redrawKey]);
  const cardArtFolder='assets/relationships/cards/';
  const art=useManagerArt?cardArtFolder+r.kind+'-archived.webp':illustratedBoxes?cardArtFolder+r.kind+(regularBoxes?'-confirmed.webp':petfriendBoxes?'-style-a.webp':'-style-c.webp'):f?f.art:def.introduction?def.art:r.art;
  const outcomeArt={
   [cardArtFolder+'success-20261113.webp']:{file:'success-20261113-art.webp',bottom:56.5},
   [cardArtFolder+'failure-20261113.webp']:{file:'failure-20261113-art.webp',bottom:54.5}
  }[art];
  const visualBoxes=illustratedBoxes||(def.introduction?def.boxes:boxes);
  if(useManagerArt)node.classList.add('relationship-manager-original');
  const wrap=el('div',null,'relationship-life-wrap'),canvas=el('div',null,'relationship-life-canvas'),img=el('img');img.src=art;img.alt=title+'。'+(regularBoxes?(r.story||def.story||''):'')+(def.introduction?'我认识另一家咖啡店的合伙人，可以介绍你们认识。认识咖啡店合伙人，初始亲密度'+r.newIndustryContact?.relation+'。':'')+options.map(q=>q.label+'：'+(q.newRegular?'熟客加入关系网，初始亲密度10。':'')+(q.followup==='moving-meal'?'后续：搬完家，一起吃顿饭。':'')+[['hours','自由时间−'],['cash','金钱'],['energy','能量'],['stress','压力'],['happiness','幸福'],['intimacy','亲密度'],['studyMonths','学习剩余时间−'],['careCoupons','免费外出护理次数＋']].filter(([k])=>q[k]).map(([k,label])=>label+(q[k]>0&&!['hours','studyMonths'].includes(k)?'+':'')+q[k]+(k==='hours'?'小时':k==='studyMonths'?'个月':'')).join('，')).join('；');if(teacherStory){
   wrap.classList.add('relationship-teacher-wrap');
   canvas.classList.add('relationship-redraw','relationship-teacher-card');
   if(!f)canvas.classList.add('relationship-teacher-map');
   const scene=el('div',null,'relationship-teacher-scene');
   img.src=mentorScene?'assets/school-career/mentor/'+redrawKey+'.webp':'assets/relationships/teacher-scenes/'+(f?'':'warm/')+r.kind+'.webp';img.alt='';scene.append(img);
   if(def.managerOffer)scene.classList.add('relationship-teacher-offer-scene');
   const heading=el('header',null,'relationship-teacher-heading'),stationery=el('img');
   stationery.src='assets/relationships/teacher-icons/header.svg';stationery.alt='';
   heading.append(el('h2',title),stationery);
   canvas.append(heading,scene,el('p',teacherStory,'relationship-redraw-story'));
   if(f?.key==='school-hired')canvas.append(el('p','基础工资 +10%','relationship-teacher-offer-pay'));
  }else if(redraw){
   canvas.classList.add('relationship-redraw');
   if(def.role==='经理')canvas.classList.add('relationship-manager-card');
   if(!r.story||f)img.src='assets/relationships/redraw/'+redrawKey+'.webp';
   img.alt='';
   canvas.append(el('p',def.regular?'熟客关系卡':'关系生活卡 · '+def.role,'relationship-redraw-tag'),el('h2',title),img);
   if(!f&&!r.story){
    const conditions=[def.minIntimacy&&'亲密度 ≥'+def.minIntimacy,def.coffeeOnly&&'咖啡店限定'].filter(Boolean);
    if(conditions.length)canvas.append(el('p',conditions.join(' · '),'relationship-redraw-note'));
   }
   canvas.append(el('p',redraw,'relationship-redraw-story'));
  }else canvas.append(img);
  if(outcomeArt){
   // Show the approved scene while keeping the original settlement figures visible.
   const scene=el('img');
   scene.src=cardArtFolder+outcomeArt.file;
   scene.alt='';
   Object.assign(scene.style,{position:'absolute',inset:'0',width:'100%',height:'100%',clipPath:'inset(0 0 '+(100-outcomeArt.bottom)+'% 0)',pointerEvents:'none'});
   canvas.append(scene);
  }
  if(!redraw&&!f&&def.payMode&&(!useManagerArt||options[0].cash!==def.options[0].cash)){
   const live=el('div',null,'relationship-live-pay '+def.payMode),q=options[0];
   if(!useManagerArt)live.append(el('span',def.payMode==='pickup'?'额外工资':'工资＋小费'));
   const caption=useManagerArt&&def.payMode==='pickup'?'额外工资':'';
   live.append(el('strong',caption+'+'+priceText(q.cash)));
   canvas.append(live);
  }
  if(!['房东','同事','经理','宠友','同学','熟客','教师'].includes(def.role))wrap.append(el('p',(r.role||def.role)+'：'+r.personName,'relationship-life-person'));
  if(def.role==='同学')wrap.classList.add('relationship-classmate-card');
  wrap.append(canvas);
  if(!f&&options[0]?.studyMonths&&EducationPlans.current(state.study))wrap.append(el('p','接受帮助前，需先付清剩余学费 '+EducationPlans.balance(state.study).toLocaleString('en-US',{style:'currency',currency:'USD'})+'；结清与帮助效果一并保存。','relationship-life-person'));
  const msg=el('p',null,'relationship-life-message');msg.setAttribute('role','status');
  const valid=()=>active===node&&node.isConnected&&state===owner&&slot===chosen&&current()?.id===id&&current()?.status===phase&&state.month===r.month;
  options.forEach((q,i)=>{const b=el('button',null,(redraw||teacherStory)?'relationship-redraw-option':'relationship-life-hit');b.type='button';if(redraw||teacherStory){drawOption(b,mentorScene?{...q,label:q.label.replace('和老师聊聊','和导师聊聊')}:q,def,teacherStory);
   if(def.managerOffer&&i===0&&r.managerOffer){
    const pay=el('span',null,'relationship-teacher-offer-pay');
    pay.append(el('span','新店长基础年薪'),el('strong',priceText(r.managerOffer.annual)));
    b.append(pay);
   }}else{b.setAttribute('aria-label',q.label);b.append(el('span',q.label,'relationship-sr'));const box=visualBoxes[i];['left','top','width','height'].forEach((k,j)=>b.style[k]=box[j]+'%');}b.onclick=()=>{if(!valid())return;b.disabled=true;const free=currentCareerTime().free;const opts={free:def.introduction?Math.max(0,free-necessaryPetCareHours()):free,forcedTime:x=>recordForcedEventTime(state,x),graduate:()=>completeEducation(state,state.month,{},true),save};const result=f?C.confirmFollowup(state,id,opts,i):C.confirm(state,id,i,opts);if(!result.ok){msg.textContent=({funds:'现金不足，请先筹措费用。',time:'自由时间不足，无法完成这个选项。',energy:'能量不足，暂不能接受。',job:'当前工作或上司已变化，不能结算这张工作卡。',pet:'当前没有适用的外出宠物。',study:'学习计划已变化，当前卡片暂不能结算。',lease:'当前租约已变化，当前卡片暂不能结算。'})[result.reason]||'本次未保存，结算已恢复，请重试。';b.disabled=false;if(result.reason==='funds'&&!wrap.querySelector('.relationship-funding')){const fund=el('button','筹措本次费用','relationship-funding');fund.onclick=()=>{if(!valid())return;close();showFundingOptions(Math.max(-q.cash,q.studyMonths&&EducationPlans.current(state.study)?EducationPlans.balance(state.study):0),()=>{if(state===owner&&slot===chosen)open();});};wrap.append(fund);}return;}close();if(result.followup){open();return;}render();if(result.receipt?.resultText){
   const resultCard=el('section',null,'relationship-life-overlay');active=resultCard;resultCard.setAttribute('role','dialog');resultCard.setAttribute('aria-modal','true');resultCard.setAttribute('aria-label',title);
   const panel=el('div',null,'relationship-life-wrap relationship-redraw');
   const next=el('button','继续','relationship-redraw-option');next.type='button';next.onclick=()=>{close();finish();};
   panel.append(el('h2',title),el('p',result.receipt.resultText,'relationship-redraw-story'),next);resultCard.append(panel);document.body.append(resultCard);document.body.classList.add('relationship-card-open');next.focus();
  }else finish();};canvas.append(b);});
  if(r.kind==='landlord-aircon'&&f?.key==='failure'){
   const repair=el('button','自费维修','aircon-payment-entry');
   repair.onclick=()=>showRepair(wrap,valid,id);
   wrap.append(repair);
  }
  wrap.append(msg);node.append(wrap);
  node.onkeydown=e=>{if(e.key==='Tab'){const buttons=[...wrap.querySelectorAll('button:not(:disabled)')];const first=buttons[0],last=buttons.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}};wrap.querySelector('button')?.focus({preventScroll:true});return true;
 }
 const beforeTime=currentCareerTime;currentCareerTime=function(){const t=beforeTime();return !state?t:{...t,free:Math.max(0,t.free-(state.relationshipLife?.hours?.[state.month]||0))};};
 const beforeClear=clearModals;clearModals=function(){close();return beforeClear.apply(this,arguments);};
 const beforeResume=resumeTownMove;resumeTownMove=function(){if(waiting()&&open())return;return beforeResume.apply(this,arguments);};
 const beforeFinish=finish;finish=function(){if(waiting()&&open())return;return beforeFinish.apply(this,arguments);};
 const beforeReturn=openForcedTimeReturn;openForcedTimeReturn=function(){if(waiting()&&open())return;return beforeReturn.apply(this,arguments);};
 const beforeRoll=rollTown;rollTown=function(){if(waiting()){open();return;}return beforeRoll.apply(this,arguments);};
 const beforeShow=showEvent;showEvent=function(type,...args){if(type==='读档成功'&&waiting()&&open())return;return beforeShow(type,...args);};
 window.RelationshipLifePages={open,close,waiting,canOpen};
})();
