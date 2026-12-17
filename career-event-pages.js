// All changing text and controls are real DOM; approved artwork is reused only for the illustration header.
(function(){'use strict';const E=CareerEventRules,D=CareerEventData.cards;let msg=null;
 function message(text){if(msg?.isConnected)msg.textContent=text;}
 function rows(e){const result=[],signedMoney=n=>(n>0?'+':'−')+money(Math.abs(n));for(const [k,label,unit]of [['wages','加班工资','$'],['tips','额外小费','$'],['bonus','奖金','$'],['hours','工作时间','h'],['energy','能量',''],['stress','压力',''],['happiness','幸福度',''],['service','服务经验',' XP'],['management','管理经验',' XP'],['latte','拉花经验',' XP'],['pourOver','手冲咖啡经验',' XP'],['trust','上司认可度',''],['sales','门店营业额','%'],['storeNet','门店经营收益','$'],['monthlySaving','次月起每月减支','$'],['retain','本月最多留存','$']]){let n=e?.[k];if(!n)continue;if((k==='latte'||k==='pourOver')&&!e.actualReceipt){n=Math.max(0,Math.min(n,800-HobbyLearning.xp(state,k)));if(!n)continue;}const displayLabel=n<0&&e.hours<0?(k==='wages'?'工资扣减':k==='tips'?'小费扣减':label):label;result.push([displayLabel,unit==='$'?signedMoney(n):(n>0?'+':'−')+Math.abs(unit==='%'?Math.round(n*100):n)+unit]);if(k==='hours')result.push(['自由时间',(n>0?'−':'+')+Math.abs(n)+'h']);}return result;}
 function effects(e,hideWorkHours=false,serviceXpAtMonthEnd=false){
  if(serviceXpAtMonthEnd&&e?.service){
   const leaveHours=currentCareerTime().familyLeaveHours||0;
   const regularHours=CareerLearningRules.roles.barista.weekly*4-leaveHours;
   const xp=state.coffee?.skills?.service?.xp||0;
   const monthEndXp=hours=>Math.min(400,xp+Math.max(0,hours)/8);
   e={...e,service:monthEndXp(regularHours+e.hours)-monthEndXp(regularHours)};
  }
  const box=document.createElement('div');box.className='career-event-effects';for(const [label,value]of rows(e)){if(hideWorkHours&&label==='工作时间')continue;const row=document.createElement('div'),l=document.createElement('span'),v=document.createElement('strong');l.textContent=serviceXpAtMonthEnd&&label==='服务经验'?'顾客服务（月底结算）':label;v.textContent=value;row.append(l,v);box.append(row);}if(e?.storeCost&&(isPartner()||CareerLearningRules.role(state.job)==='manager')){const row=document.createElement('div'),label=document.createElement('span'),value=document.createElement('strong');label.textContent='门店支出';value.textContent='−'+money(e.storeCost);row.append(label,value);box.append(row);}for(const [key,label,format] of [
  ['machineWarrantyMonths','免故障维修',n=>n+' 个月'],
  ['machineLoanRevenueRate','本月营业收入',n=>'减少 '+Math.round(n*100)+'%，下月须修或换']
 ]){if(!e?.[key])continue;const row=document.createElement('div'),name=document.createElement('span'),value=document.createElement('strong');name.textContent=label;value.textContent=format(e[key]);row.append(name,value);box.append(row);}if(!box.children.length)box.textContent='无变化';return box;}
 const shiftCardArt = {
  'shift-schedule':'schedule', 'shift-complaint':'complaint',
  'shift-acting':'acting', 'shift-praise':'praise'
 };
 const shiftCardIcons = {
  能量:'energy', 压力:'stress', 管理经验:'management', 上司认可度:'trust',
  服务经验:'service', 幸福度:'happy', 加班工资:'coin', 额外小费:'tips',
  自由时间:'time', 奖金:'coin'
 };
 const shiftCardsWithoutDefer=['training','schedule','complaint','acting','praise'];
 const shiftCardNotes = {
  schedule:{B:'交给两位同事先商量，之后查看协调结果。'},
  complaint:{B:'让员工先尝试解决，之后查看处理结果。',C:'退款由门店承担。'}
 };
 const managerCardArt = {
  'manager-departure':'departure', 'manager-equipment':'equipment',
  'manager-decline':'decline', 'manager-research':'research', 'manager-excellent':'excellent'
 };
 function styleManagerCard(box,id){
  const art=managerCardArt[id],modal=box.closest('.event'),hero=box.querySelector('.career-event-hero');
  modal.classList.add('manager-map-painted');
  hero.querySelector('img').src='assets/manager-map-20261208/'+art+'.webp';
  const heading=document.createElement('div');
  heading.className='manager-map-story';
  if(art!=='excellent')heading.classList.add('manager-map-title-in-art');
  heading.append($('eventTitle'),$('eventDesc'));
  hero.after(heading);
  const options=box.querySelectorAll('.career-event-option');
  options.forEach((button,index)=>{
   const label=button.firstChild,header=document.createElement('span');
   header.className='manager-map-label';
   button.dataset.managerOption=index;
   if(options.length>1){
    const badge=document.createElement('span');
    badge.className='manager-map-letter';
    badge.setAttribute('aria-hidden','true');
    badge.textContent=String.fromCharCode(65+index);
    header.append(badge);
    label.textContent=label.textContent.slice(3);
   }
   label.replaceWith(header);
   header.append(label);
  });
  for(const row of box.querySelectorAll('.career-event-effects > div')){
   const label=row.firstElementChild.textContent;
   const icon=label==='门店支出'?'coin':shiftCardIcons[label];
   if(!icon)continue;
   const img=document.createElement('img');
   img.alt='';
   img.src='assets/shift-map-20261208/'+icon+'.webp';
   row.prepend(img);
  }
 }
 function styleShiftCard() {
  const box=$('eventData'), story=box.querySelector('.shift-map-story');
  if(!story)return;
  const id=story.dataset.shiftCard;
  for(const button of box.querySelectorAll('.career-event-option')){
   const text=button.firstChild;
   const match=/^([A-D])\s+(.+)$/.exec(text.textContent);
   const letter=match?.[1]||(id==='praise'&&text.textContent==='开心接受'?'A':null);
   if(!letter)continue;
   const header=document.createElement('span'),badge=document.createElement('span'),copy=document.createElement('span');
   header.className='shift-map-option-header';badge.className='shift-map-letter';
   badge.setAttribute('aria-hidden','true');badge.textContent=letter;
   copy.textContent=match?.[2]||text.textContent;
   const note=shiftCardNotes[id]?.[letter];
   if(note){const detail=document.createElement('small');detail.textContent=note;copy.append(detail);}
   header.append(badge,copy);
   text.replaceWith(header);
   button.dataset.shiftOption=letter;
   if(id==='praise'){
    const receipt=box.querySelector(':scope > .career-event-effects');
    if(receipt)button.after(receipt);
   }
  }
  for(const row of box.querySelectorAll('.career-event-effects > div')){
   const label=row.firstElementChild.textContent,value=row.lastElementChild.textContent;
   const icon=shiftCardIcons[label];
   if(icon){
    const img=document.createElement('img');img.alt='';img.src='assets/shift-map-20261208/'+icon+'.webp';
    row.prepend(img);
   }
   row.classList.toggle('shift-map-cost',label==='压力'?value.startsWith('+'):value.startsWith('−'));
   if(['加班工资','额外小费'].includes(label))row.classList.add('shift-map-pay');
  }
 }
 function screen(artId,title,story){
  const partner=artId?.startsWith('partner-');
  showEvent(partner?'合伙人事件':'职业事件',title,story,[],[]);
  const box=$('eventData'),modal=$('eventTitle').closest('.event');
  box.replaceChildren();
  box.style.display='block';
  box.insertAdjacentHTML('afterbegin',careerHero(artId));
  if(artId==='shift-training'||Object.hasOwn(shiftCardArt,artId)){
   const hero=box.querySelector('.career-event-hero');
   const scene=shiftCardArt[artId];
   if(scene)hero.querySelector('img').src='assets/shift-map-20261208/'+scene+'-scene.webp';
   const heading=document.createElement('div');heading.className='shift-map-story';
   heading.dataset.shiftCard=artId.slice('shift-'.length);
   heading.append($('eventTitle'),$('eventDesc'));hero.after(heading);
   modal.classList.add('shift-map-card');
   if(artId==='shift-training')$('actions').replaceChildren();
  }
  if(referenceCards.includes(artId)){
   box.querySelector('.career-event-hero img').src='assets/career-events-20261116/'+artId.slice('partner-'.length)+'-reference-header.webp';
  }
  modal.classList.add('coffee-painted-event','career-event-live');
  if(artId?.startsWith('manager-')){
   modal.classList.add('manager-career-card');
   $('actions').replaceChildren();
  }
  if(partner){
   modal.classList.add('partner-painted-card');
   modal.dataset.partnerEvent=artId;
   box.append($('eventType').parentElement,$('eventTitle'),$('eventDesc'));
  }
  msg=document.createElement('p');
  msg.className='career-event-message';
  msg.setAttribute('role','status');
  box.append(msg);
  return box;
 }
 function button(box,label,fn,disabled=false){const b=document.createElement('button');b.type='button';b.className='career-event-option';b.disabled=disabled;b.textContent=label;const owner=state,chosen=slot,month=state.month;b.onclick=()=>{if(state!==owner||slot!==chosen||state.month!==month||!b.isConnected)return;b.disabled=true;try{fn();}finally{if(b.isConnected)b.disabled=disabled;}};box.append(b);return b;}
 function exit(box){button(box,'继续',finish);}
 function normalWork(){return false;}
 const baristaIcons={
  ...shiftCardIcons, 工资扣减:'coin', 小费扣减:'tips', '顾客服务（月底结算）':'service', 工作时间:'time'
 };
 function baristaEffects(e,hideHours,monthlyService){
  const panel=effects(e,hideHours,monthlyService);
  for(const row of panel.children){
   const label=row.firstElementChild.textContent;
   const value=row.lastElementChild.textContent;
   const icon=baristaIcons[label];
   if(icon){
    const img=document.createElement('img');
    img.src='assets/shift-map-20261208/'+icon+'.webp';
    img.alt='';
    row.prepend(img);
   }
   row.classList.toggle('barista-effect-cost',label==='压力'?value.startsWith('+'):value.startsWith('−'));
  }
  return panel;
 }
 const paintedBarista = {
  tip:{size:[1024,1536],header:812,buttons:[[44,1318,936,177]],labels:['开心接受']},
  busy:{size:[1024,1536],header:709,buttons:[[41,1247,942,125],[41,1376,942,129]],labels:['加班帮忙','不加班']},
  departure:{size:[1024,1536],header:690,buttons:[[42,1293,939,113],[42,1406,939,113]],labels:['接受临时加班','不接受加班']},
  staff:{size:[1024,1536],header:748,buttons:[[42,1292,939,112],[42,1405,939,113]],labels:['去顶班','婉拒']},
  cut:{size:[1028,1488],header:802,buttons:[[39,1186,947,134],[20,1338,986,120]],labels:['接受调整','先与经理商量']},
  'cut-followup':{size:[1024,1416],header:809,buttons:[[43,1186,937,190]],labels:['确认结果']}
 };
 function baristaArt(node,id,[x,y,w,h]){
  const [width,height]=paintedBarista[id].size;
  node.style.setProperty('--barista-art','url("assets/barista-painted/'+id+'.webp")');
  node.style.setProperty('--barista-ratio',w+'/'+h);
  node.style.setProperty('--barista-size',(width/w*100)+'% '+(height/h*100)+'%');
  node.style.setProperty('--barista-position',(x/(width-w||1)*100)+'% '+(y/(height-h||1)*100)+'%');
 }
 function paintBarista(box,id){
  const art=paintedBarista[id];
  const modal=box.closest('.event');
  modal.classList.add('barista-approved-card');
  modal.dataset.baristaArt=id;
  const hero=box.querySelector('.career-event-hero');
  hero.classList.add('barista-approved-hero');
  hero.replaceChildren();
  hero.setAttribute('aria-hidden','true');
  baristaArt(hero,id,[0,0,art.size[0],art.header]);
  hero.after($('eventTitle'),$('eventDesc'));
  const choices=box.querySelectorAll('.career-event-option');
  choices.forEach((choice,index)=>{
   const label=choice.querySelector('.barista-option-label');
   if(!label){const text=document.createElement('span');text.className='barista-option-label';text.textContent=choice.textContent;choice.replaceChildren(text);}
   const caption=choice.querySelector('.barista-option-label');
   caption.querySelector('.barista-option-letter')?.remove();
   const panel=choice.querySelector('.career-event-effects');
   if(panel)formatBaristaEffects(panel,id);
   if(caption.textContent.trim()===art.labels[index]){
    caption.classList.add('barista-approved-button');
    baristaArt(caption,id,art.buttons[index]);
   }
  });
  for(const panel of box.querySelectorAll(':scope > .career-event-effects'))formatBaristaEffects(panel,id);
 }
 const fullBaristaFaces={
  busy:{height:450,values:[[87,259,94,24],[191,259,94,24],[76,301,56,18],[203,301,51,18],[73,339,51,24],[198,345.5,68,17,"+1 XP"]],buttons:[[365,36],[403,36]]},
  staff:{height:450,values:[[89,260,95,20],[199,260,81,20],[75,295,54,20],[213,298,51,16],[77,329.5,44,17],[199,332,61,16],[163,352,54,23]],buttons:[[379,33],[412,33]]},
  departure:{height:450,values:[[90,258,96,22],[195,260,85,18,"+$75.00"],[76,297,57,14,"−32h"],[203,298,58,16],[73,328,46,19],[198,332,65,15,"+4 XP"],[163,352,55,22]],buttons:[[379,33],[412,33]]},
  cut:{height:434,values:[[87,275,95,22,null,5.6],[193,275,90,22,null,5.6],[55,315,49,23],[151,315,36,19,"+3"],[241,314,44,23]],buttons:[[346,41],[391,34]]}
 };
 function useFullBaristaFace(box,id){
  const layout=fullBaristaFaces[id];
  if(!layout)return;
  const options=[...box.querySelectorAll('.career-event-option')];
  const amounts=[...box.querySelectorAll('.career-event-option .career-event-effects strong')];
  if(amounts.length!==layout.values.length||options.length!==layout.buttons.length||
    options.some(option=>option.disabled||!option.querySelector('.barista-approved-button')))return;
  const art=document.createElement('div');
  art.className='c-artboard';
  art.style.aspectRatio='300/'+layout.height;
  art.style.setProperty('--c-original-art','url("assets/barista-painted/'+id+'.webp")');
  const percent=(value,total)=>100*value/total+'%';
  amounts.forEach((amount,index)=>{
   const [x,y,w,h,paintedValue,maxFontSize=6.05]=layout.values[index],value=amount.textContent.trim();
   if(value===paintedValue)return;
   const label=document.createElement('span');
   label.className='c-value';label.textContent=value;label.setAttribute('aria-hidden','true');
   if(id==='cut'&&index<2)label.style.borderRadius='18% / 25%';
   Object.assign(label.style,{left:percent(x,300),top:percent(y,layout.height),width:percent(w,300),
    height:percent(h,layout.height),fontSize:Math.min(maxFontSize,w/Math.max(4,value.length)*.49)+'cqw'});
   art.append(label);
  });
  options.forEach((option,index)=>{
   const [y,height]=layout.buttons[index];
   option.style.top=percent(y,layout.height);
   option.style.height=percent(height,layout.height);
   for(const child of option.children)child.classList.add('c-hidden');
   art.append(option);
  });
  box.querySelector('.career-event-hero').classList.add('c-hidden');
  $('eventDesc').classList.add('c-hidden');
  box.closest('.event').classList.add('c-source-face');
  box.prepend(art);
 }
 function baristaPaperFilter(){
  if(document.getElementById('tip-paper-key'))return;
  const filter=document.createElement('div');
  filter.style.cssText='position:absolute;width:0;height:0;overflow:hidden';
  filter.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" aria-hidden="true"><filter id="tip-paper-key" color-interpolation-filters="sRGB"><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 -5.4 0 4.05" result="paperKey"/><feComposite in="SourceGraphic" in2="paperKey" operator="in"/></filter><filter id="shift-icon-paper-key" color-interpolation-filters="sRGB"><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 -2.5 -5.5 0 6.45" result="iconMask"/><feComposite in="SourceGraphic" in2="iconMask" operator="in"/></filter></svg>';
  document.body.append(filter);
 }
 function styleBaristaFollowup(box){
  const option=box.querySelector('.career-event-option'),effects=box.querySelector(':scope > .career-event-effects');
  if(!option?.querySelector('.barista-approved-button')||!effects)return;
  option.classList.add('cut-option-redraw');
  option.prepend(effects);
  const crops=[
   ['tip',[87,978,210,154]],['busy',[72,982,163,114]],
   ['busy',[534,982,146,114]],['busy',[55,1109,173,136]]
  ];
  const icons=effects.querySelectorAll('i');
  if(icons.length!==crops.length)return;
  icons.forEach((icon,index)=>baristaArt(icon,...crops[index]));
  baristaPaperFilter();
 }
 const paintedIcons={
  coin:[61,847,195,114],time:[77,974,158,92],energy:[544,975,133,94],
  stress:[73,1084,152,101],service:[485,1083,161,102],trust:[111,1195,178,95]
 };
 const tipIcons={coin:[87,978,210,154],happy:[85,1155,211,143]};
 function formatBaristaEffects(panel,id){
  const moneyRows=[];
  for(const row of panel.children){
   const label=row.querySelector('span')?.textContent;
   const kind=baristaIcons[label];
   const iconId=['tips','coin'].includes(kind)?'coin':kind;
   const tipCrop=id==='tip'&&tipIcons[iconId];
   const crop=tipCrop||paintedIcons[iconId];
   if(crop){
    const icon=document.createElement('i');
    icon.className='barista-approved-icon';
    icon.setAttribute('aria-hidden','true');
    baristaArt(icon,tipCrop?'tip':'departure',crop);
    row.querySelector('img')?.remove();
    row.prepend(icon);
   }
   if(iconId==='coin')moneyRows.push(row);
  }
  if(moneyRows.length===2){
   const group=document.createElement('div');
   group.className='barista-approved-pay';
   moneyRows[0].before(group);
   group.append(moneyRows[0].querySelector('i'));
   moneyRows[1].querySelector('i')?.remove();
   group.append(...moneyRows);
  }
 }
 function barista(){
  const r=ensureCoffeeMonth();
  if(r.saveFailed){
   const box=screen(null,'暂未保存','本次职业安排尚未保存，请重试。');
   button(box,'重试',barista);
   return true;
  }
  if(!r.eventId)return normalWork();
  if(r.eventId==='cut'&&r.follow){
   const d=D[r.follow.artId],box=screen(d.id,d.title,d.story);
   box.append(baristaEffects(r.follow.settled?{...r.resolvedEffects,actualReceipt:true}:r.follow.effects,true));
   if(r.follow.settled)exit(box);
   else {
    requireEventChoice(box);
    button(box,'确认结果',()=>settleCoffeeCutFollow(r.cycle));
   }
   paintBarista(box,'cut-followup');
   if(!r.follow.settled)styleBaristaFollowup(box);
   return true;
  }
  const d=D['barista-'+r.eventId],box=screen(d.id,d.title,d.story||COFFEE_EVENTS[r.eventId].desc);
  const hero=box.querySelector('.career-event-hero'),modal=box.closest('.event');
  modal.classList.add('barista-map-card');
  hero.querySelector('img').src='assets/barista-map-20261208/'+r.eventId+'.webp';
  hero.after($('eventTitle'),$('eventDesc'));
  $('actions').replaceChildren();
  const hideHours=['staff','busy','cut'].includes(r.eventId)||r.eventId==='departure'&&r.serviceXpAtMonthEnd;
  if(r.status!=='pending'){
   box.append(baristaEffects({...r.resolvedEffects,actualReceipt:true},hideHours,r.serviceXpAtMonthEnd));
   exit(box);
   if(paintedBarista[r.eventId])paintBarista(box,r.eventId);
   return true;
  }
  requireEventChoice(box);
  d.options.forEach((option,index)=>{
   const quote=r.quotes[index],miss=E.guard(state,quote,CareerEventRuntime.options());
   const choice=button(box,quote.label||option.label,()=>resolveCoffeeEvent(r.cycle,r.eventId,index),!!miss);
   choice.dataset.baristaOption=index;
   const label=document.createElement('span'),badge=document.createElement('span');
   label.className='barista-option-label';
   badge.className='barista-option-letter';
   badge.textContent=String.fromCharCode(65+index);
   badge.setAttribute('aria-hidden','true');
   const copy=choice.firstChild;
   copy.replaceWith(label);
   label.append(badge,copy);
   if(!(r.eventId==='cut'&&index===1&&r.cutFlowVersion)&&Object.keys(quote).some(k=>k!=='label'&&quote[k])){
    choice.append(baristaEffects(quote,hideHours,r.serviceXpAtMonthEnd));
   }
   if(miss){
    const note=document.createElement('small');
    note.textContent=miss;
    choice.append(note);
   }
  });
  if(paintedBarista[r.eventId])paintBarista(box,r.eventId);
  if(r.eventId==='tip')baristaPaperFilter();
  else useFullBaristaFace(box,r.eventId);
  if(r.eventId==='busy')box.querySelector('.career-event-option:not(:disabled)')?.focus({preventScroll:true});
  return true;
 }
 function renderShift(){const r=ensureShiftMonth();if(r.saveFailed){const b=screen(null,'暂未保存','本次职业安排尚未保存，请重试。');button(b,'重试',shift);return true;}if(!r.eventId)return normalWork();const d=D['shift-'+r.eventId];if(r.followGenerated){const f=r.follow,id=f.artId||'shift-'+r.eventId+'-'+(f.success?'success':'failure'),fd=D[id],b=screen(id,fd.title,fd.story||f.desc),receipt=r.receipts?.find(x=>x.phase==='follow');b.append(effects(receipt?{...receipt.effects,actualReceipt:true}:f.effects,id==='shift-schedule-failure'));
  if(r.eventId==='acting'&&r.choiceIndex===0){
   const main=r.receipts?.find(entry=>entry.phase==='main')?.effects;
   const pay=effects({wages:main?.wages??r.extraWages,tips:main?.tips??r.extraTips});
   if(pay.childElementCount){
    for(const row of pay.children){
     row.classList.add('shift-acting-income');
     const icon=document.createElement('img');
     icon.alt='';
     icon.src='assets/shift-map-20261208/'+shiftCardIcons[row.firstElementChild.textContent]+'.webp';
     row.prepend(icon);
    }
    pay.classList.add('shift-acting-result-pay');
    b.append(pay);
   }
  }
  if(f.settled)exit(b);else button(b,'确认结果',()=>settleShiftFollow(r.cycle,r.eventId));return true;}const b=screen(d.id,d.title,d.story||SHIFT_EVENTS[r.eventId].desc);if(r.status!=='pending'){
  const overtimeResult=r.eventId==='schedule'&&r.choiceIndex===2;
  if(overtimeResult){
   b.closest('.event').classList.add('shift-overtime-result');
   $('eventTitle').textContent='自己加班补上';
   $('eventDesc').textContent='以下收入计入本月结算。';
   $('actions').replaceChildren();
  }
  const e=(r.receipts||[]).reduce((a,x)=>{for(const [k,v]of Object.entries(x.effects))if(typeof v==='number')a[k]=(a[k]||0)+v;return a;},{});b.append(effects({...e,actualReceipt:true},r.eventId==='schedule'||r.eventId==='acting'));button(b,r.eventId==='praise'?'开心接受':overtimeResult?'确认结果':'继续',()=>{const result=E.transaction(state,()=>{r.presented=true;return {};},save);if(result.ok)finish();else message(result.reason);});return true;}for(let i=0;i<d.options.length;i++){const e=r.quotes?.[i]||{},miss=E.guard(state,e,CareerEventRuntime.options()),bn=button(b,(d.options.length>1?String.fromCharCode(65+i)+'  ':'')+(e.label||d.options[i].label),()=>resolveShiftEvent(r.cycle,r.eventId,i),!!miss);if((!e.label||e.label===d.options[i].label)&&d.options[i].description){const p=document.createElement('p');p.textContent=d.options[i].description;bn.append(p);}const scheduleOvertime=r.eventId==='schedule'&&i===2;
  if(Object.keys(e).length){
   const displayedEffects=scheduleOvertime||r.eventId==='acting'&&i===0?{...e,wages:0,tips:0}:e;
   bn.append(effects(displayedEffects,scheduleOvertime||r.eventId==='acting'&&i===0));
  }if(miss){const n=document.createElement('small');n.textContent=miss;bn.append(n);}}
  if(!shiftCardsWithoutDefer.includes(r.eventId))button(b,'稍后决定',finish);
  return true;
 }
 function showApprovedTrainingFace(box,record){
  const options=[...box.querySelectorAll('[data-shift-option]')];
  const approved=D['shift-training'].options;
  const fields=['energy','stress','management','trust','hours'];
  if(options.length!==approved.length||options.some((option,index)=>{
   const quote=record.quotes?.[index];
   return !quote||quote.label&&quote.label!==approved[index].label||
    fields.some(field=>(quote[field]||0)!==(approved[index].effects[field]||0));
  }))return;
  const art=document.createElement('div');
  art.className='c-artboard shift-training-face';
  art.style.setProperty('--c-original-art','url("assets/shift-map-20261208/training-confirmed.png")');
  const bounds=[[868,331],[1210,271]];
  options.forEach((option,index)=>{
   const [top,height]=bounds[index];
   option.style.top=(top-16)/1484*100+'%';
   option.style.height=height/1484*100+'%';
   for(const child of option.children)child.classList.add('c-hidden');
   art.append(option);
  });
  box.querySelector('.career-event-hero').classList.add('c-hidden');
  box.querySelector('.shift-map-story').classList.add('c-hidden');
  box.closest('.event').classList.add('c-source-face');
  box.prepend(art);
 }
 const approvedShiftBounds={
  schedule:[[65,750,895,188],[65,944,895,126],[65,1076,895,252],[65,1334,895,154]],
  complaint:[[65,768,895,264],[65,1038,895,169],[65,1213,895,260]],
  acting:[[65,775,895,440],[65,1222,895,264]],
  praise:[[205,1351,614,126]],
  'schedule-success':[[205,1311,612,155]],
  'schedule-failure':[[176,1349,673,145]],
  'complaint-success':[[260,1311,498,152]],
  'complaint-failure':[[237,1325,548,144]],
  'acting-success':[[236,1312,553,149]],
  'acting-failure':[[238,1287,548,142]]
 };
 const shiftEffectFields=['energy','stress','management','service','trust','happiness','hours','bonus'];
 function matchesShiftEffects(actual,expected){
  return !!actual&&shiftEffectFields.every(field=>(actual[field]||0)===(expected[field]||0));
 }
 function showApprovedShiftFace(box,record){
  const follow=record.followGenerated?record.follow:null;
  const face=follow?(follow.artId||'shift-'+record.eventId+'-'+(follow.success?'success':'failure')).slice(6):record.eventId;
  const bounds=approvedShiftBounds[face];
  if(!bounds)return;
  const trim=['schedule','schedule-success','schedule-failure','complaint','praise'].includes(face);
  const compactActing=face==='acting';
  const actingPay=follow&&record.eventId==='acting'?box.querySelector('.shift-acting-result-pay'):null;
  const payHeight=actingPay?(follow.success?156:116):0;
  const cropOuter=trim||!!actingPay;
  const removedStoryHeight=face==='schedule-failure'?124:0;
  const artHeight=(cropOuter?1484:compactActing?1348:1536)+payHeight-removedStoryHeight;
  const definition=D['shift-'+face];
  const buttons=[...box.querySelectorAll(':scope > .career-event-option')];
  let quotes;
  if(follow){
   if(follow.settled||!matchesShiftEffects(follow.effects,definition.effects))return;
   quotes=[follow.effects];
  }else if(face==='praise'&&record.status!=='pending'){
   quotes=[record.receipts?.find(receipt=>receipt.phase==='main')?.effects];
   if(!matchesShiftEffects(quotes[0],definition.options[0].effects))return;
  }else{
   if(record.status!=='pending'||buttons.length!==definition.options.length+(shiftCardsWithoutDefer.includes(face)?0:1))return;
   quotes=record.quotes;
   if(!quotes||definition.options.some((option,index)=>{
    const quote=quotes[index];
    return !matchesShiftEffects(quote,option.effects)||quote.label&&quote.label!==option.label;
   }))return;
  }
  if(buttons.length<bounds.length)return;
  const art=document.createElement('div');
  art.className='c-artboard shift-approved-face';
  art.dataset.shiftFace=face;
  if(trim)art.classList.add('shift-trimmed-face');
  art.style.setProperty('--c-original-art','url("assets/shift-map-20261208/'+face+'-confirmed.png")');
  if(actingPay){
   baristaPaperFilter();
   art.classList.add('shift-acting-result-face');
   art.style.setProperty('--shift-result-pay-top',follow.success?1244:1166);
   art.style.setProperty('--shift-result-pay-height',payHeight);
   art.style.setProperty('--shift-result-height',artHeight);
   art.style.setProperty('--shift-result-table-top',follow.success?895:996);
   const outcomeEffects=box.querySelector(':scope > .career-event-effects:not(.shift-acting-result-pay)');
   if(outcomeEffects){
    for(const row of [...outcomeEffects.children]){
     const label=row.querySelector('span')?.textContent;
     const iconName=shiftCardIcons[label];
     if(iconName&&!row.querySelector('img')){
      const icon=document.createElement('img');
      icon.alt='';
      icon.src='assets/shift-map-20261208/'+iconName+'.webp';
      row.prepend(icon);
     }
     row.classList.toggle('shift-map-cost',label==='压力'
      ?row.querySelector('strong').textContent.startsWith('+')
      :row.querySelector('strong').textContent.startsWith('−'));
    }
    const outcomeRows=[...outcomeEffects.children];
    const bonus=outcomeRows.find(row=>row.querySelector('span')?.textContent==='奖金');
    actingPay.prepend(...outcomeRows.filter(row=>row!==bonus),...(bonus?[bonus]:[]));
   }
   art.append(actingPay);
  }
  const details=document.createElement('div');
  details.className='shift-approved-details';
  bounds.forEach(([x,y,width,height],index)=>{
   const button=buttons[index],quote=quotes[index];
   const note=button.querySelector(':scope > small');
   if(face==='schedule-failure'){
    const payTable=effects({wages:quote.wages,tips:quote.tips});
    payTable.classList.add('shift-schedule-failure-pay');
    art.append(payTable);
   }
   const payInResult=face==='schedule-failure'||face==='schedule'&&index===2||face==='acting'&&index===0;
   const pay=payInResult?[]:rows(quote).filter(([label])=>label==='加班工资'||label==='额外小费');
   if(note||pay.length){
    const line=document.createElement('p');
    const prefix=bounds.length>1?String.fromCharCode(65+index)+'　':'';
    line.textContent=prefix+[...pay.map(([label,value])=>label+' '+value),note?.textContent].filter(Boolean).join(' · ');
    details.append(line);
   }
   const artWidth=cropOuter?960:1024;
   const top=y+payHeight-removedStoryHeight-(cropOuter?16:compactActing&&index===1?156:0);
   const optionHeight=height-(compactActing?(index===0?156:32):0);
   Object.assign(button.style,{left:(x-(cropOuter?32:0))/artWidth*100+'%',top:top/artHeight*100+'%',width:width/artWidth*100+'%',height:optionHeight/artHeight*100+'%'});
   for(const child of button.children)child.classList.add('c-hidden');
   if(follow||face==='praise'&&record.status!=='pending'){
    button.setAttribute('aria-label',button.textContent);
    const label=document.createElement('span');
    label.className='c-hidden';
    label.textContent=button.textContent;
    button.replaceChildren(label);
   }
   art.append(button);
  });
  box.querySelector('.career-event-hero')?.classList.add('c-hidden');
  box.querySelector('.shift-map-story')?.classList.add('c-hidden');
  box.querySelector(':scope > .career-event-effects')?.classList.add('c-hidden');
  $('eventTitle').classList.add('c-hidden');
  $('eventDesc').classList.add('c-hidden');
  $('actions').replaceChildren();
  box.closest('.event').classList.add('c-source-face');
  box.prepend(art);
  if(details.childElementCount)art.after(details);
 }
 function shift(){
  const shown=renderShift();
  if(shown){
   styleShiftCard();
   const record=shiftRecord();
   if(record?.eventId==='training'&&record.status==='pending')showApprovedTrainingFace($('eventData'),record);
   else if(record?.eventId)showApprovedShiftFace($('eventData'),record);
  }
  return shown;
 }
 const partnerNotes={
  'manager-departure':'亲自交接会占用自由时间。额外工资由门店支付，计入本月经营成本。',
  'manager-equipment':'维修费由门店承担，会从本月利润中扣除。',
  'manager-decline':'改善成功会提高门店营业额，之后的分红仍按可分配利润计算。',
  'manager-research':'试做费用计入门店成本，新品成功后可提高营业额。',
  'manager-excellent':'门店支付本次奖金，并在计算本月可分配利润时计入成本。'
 };
 const isPartner=()=>CareerLearningRules.role(state.job)==='partner';
 function storeScreen(record,card){
  const note=record.cardId==='partner-machine'&&record.status==='pending'&&E.machineLoanDue(state)
   ? '备用机该归还了。请临时维修或更换机器。临时维修费可从本月营业款支付。'
   : isPartner()&&partnerNotes[record.cardId];
  const story=record.cardId==='partner-machine'&&note?note:[card.story,note].filter(Boolean).join(' ');
  return screen(card.id,card.title,story);
 }
 function requireEventChoice(box){
  $('actions').replaceChildren();
  box.closest('.event').classList.add('career-choice-required');
  $('eventClose').hidden=true;
 }
 const approvedPartnerCards=['partner-reserve','partner-machine','partner-beans','partner-bakery'];
 const referenceCards=['partner-order','partner-reserve','partner-bakery'];
 const approvedManagerBounds={
  departure:[[750,298],[1054,225],[1284,201]],
  equipment:[[861,227],[1093,188],[1285,198]],
  decline:[[752,239],[996,238],[1240,246]],
  research:[[898,258],[1163,287]],
  excellent:[[1341,140]],
  'decline-a-success':[[1355,122]],
  'decline-a-failure':[[1329,131]],
  'decline-b-success':[[1335,139]],
  'decline-b-failure':[[1306,141]],
  'decline-c-followup':[[1300,180]],
  'research-a-success':[[1354,140]],
  'research-a-failure':[[1329,152]],
  'research-b-success':[[1302,162]],
  'research-b-failure':[[1285,173]]
 };
 function showApprovedManagerFace(box,definition,options){
  if(!definition.id.startsWith('manager-'))return false;
  const face=definition.id.slice('manager-'.length);
  const bounds=approvedManagerBounds[face];
  const buttons=[...box.querySelectorAll(':scope > .career-event-option')];
  const expected=definition.options.length?definition.options:[{effects:definition.effects}];
  const fields=[...shiftEffectFields,'sales','latte','pourOver','storeCost'];
  if(!bounds||buttons.length!==bounds.length||options.length!==expected.length||
   options.some((option,index)=>option.label!==expected[index].label||
    fields.some(field=>(option.effects[field]||0)!==(expected[index].effects[field]||0))))return false;
  // Keep the real quote visible when skill caps reduce the amount shown on the artwork.
  if(options.some(({effects:quote})=>['latte','pourOver'].some(skill=>
   quote[skill]&&HobbyLearning.xp(state,skill)+quote[skill]>800)))return false;
  const art=document.createElement('div');
  art.className='c-artboard manager-approved-face';
  art.dataset.managerFace=face;
  art.style.setProperty('--c-original-art','url("assets/manager-map-20261208/'+face+'-confirmed.png")');
  const details=document.createElement('div');
  details.className='shift-approved-details';
  bounds.forEach(([top,height],index)=>{
   const button=buttons[index];
   const note=button.querySelector(':scope > small');
   const wages=options[index].effects.wages;
   if(note||wages){
    const line=document.createElement('p');
    line.textContent=(bounds.length>1?String.fromCharCode(65+index)+'　':'')+
     [wages?'加班工资 '+priceText(wages):'',note?.textContent].filter(Boolean).join(' · ');
    details.append(line);
   }
   button.style.top=top/1536*100+'%';
   button.style.height=height/1536*100+'%';
   if(bounds.length===1){
    button.style.left='22%';
    button.style.width='56%';
   }
   button.setAttribute('aria-label',options[index].label||definition.confirmLabel||'确认结果');
   for(const child of button.children)child.classList.add('c-hidden');
   art.append(button);
  });
  box.querySelector('.career-event-hero')?.classList.add('c-hidden');
  box.querySelector(':scope > .career-event-effects')?.classList.add('c-hidden');
  $('eventTitle').classList.add('c-hidden');
  $('eventDesc').classList.add('c-hidden');
  box.closest('.event').classList.add('c-source-face');
  box.prepend(art);
  if(details.childElementCount)art.after(details);
  return true;
 }
 const partnerFaceBounds={
  'partner-beans':[[908,210],[1123,388]],
  'partner-reserve':[[960,220],[1188,328]],
  'partner-machine':[[908,229],[1143,370]],
  'partner-order':[[896,224],[1121,207],[1332,183]],
  'partner-bakery':[[909,208],[1120,202],[1324,189]]
 };
 function showApprovedPartnerFace(box,record,options){
  const cardId=record.cardId,bounds=partnerFaceBounds[cardId];
  if(!bounds||options.length!==bounds.length)return;
  const expected=D[cardId].options;
  const matches=options.every((option,index)=>{
   const original=expected[index];
   const effects=E.quote(state,original.effects,record.quoteContext);
   return option.label===original.label&&
    [...new Set([...Object.keys(effects),...Object.keys(option.effects)])].every(key=>
     JSON.stringify(effects[key])===JSON.stringify(option.effects[key]));
  });
  if(!matches)return;
  const art=document.createElement('div');
  art.className='c-artboard partner-full-face '+cardId+'-face';
  art.style.setProperty('--c-original-art','url("assets/confirmed-20261128/'+cardId+'-full.png")');
  const extra=[];
  if(cardId==='partner-machine'&&E.machineLoanDue(state))extra.push($('eventDesc').textContent);
  if(cardId==='partner-order'){
   const {wages,storeNet}=options[0].effects;
   extra.push('自己加班接单 · 加班费 '+money(wages)+' · 门店净增 '+money(roundCash(storeNet-wages)));
  }
  const notes=[];
  box.querySelectorAll(':scope > .career-event-option').forEach((button,index)=>{
   const [top,height]=bounds[index];
   const note=button.querySelector(':scope > small');
   if(note)notes.push(note);
   button.className='career-event-option';
   button.style.top=top/1536*100+'%';
   button.style.height=height/1536*100+'%';
   for(const child of button.children)child.classList.add('c-hidden');
   art.append(button);
  });
  box.querySelector('.career-event-hero').classList.add('c-hidden');
  box.querySelector('.partner-approved-story')?.classList.add('c-hidden');
  $('eventTitle').classList.add('c-hidden');
  $('eventDesc').classList.add('c-hidden');
  box.closest('.event').classList.add('c-source-face');
  box.prepend(art);
  if(notes.length||extra.length){
   const details=document.createElement('div');
   details.className='shift-approved-details';
   for(const text of extra){const line=document.createElement('p');line.textContent=text;details.append(line);}
   details.append(...notes);
   art.after(details);
  }
 }
 function manager(){const r=E.pending(state);if(!r)return false;const follow=r.status==='followup',d=D[follow?r.follow.cardId:r.cardId],b=storeScreen(r,d);if(follow){b.append(effects(r.follow.effects));button(b,d.confirmLabel||'确认结果',()=>{const out=E.settleFollow(state,r.id,CareerEventRuntime.options());if(!out.ok)return message(out.reason);if(d.confirmLabel)finish();else result(out.record,d);});showApprovedManagerFace(b,d,[{effects:r.follow.effects}]);return true;}const requiresChoice=r.cardId.startsWith('manager-')||['partner-machine','partner-order','partner-beans','partner-bakery','partner-reserve'].includes(r.cardId);if(requiresChoice)requireEventChoice(b);
 if(approvedPartnerCards.includes(r.cardId)){
  const modal=b.closest('.event'),story=document.createElement('div');
  modal.classList.add('partner-approved-card');
  story.className='partner-approved-story';
  story.append($('eventTitle'),$('eventDesc'));
  b.querySelector('.career-event-hero').after(story);
 }else if(r.cardId==='partner-order'){
  b.closest('.event').classList.add('partner-reference-card','order-reference-card');
 }const options=E.eventOptions(state,r);for(let i=0;i<options.length;i++){const o=options[i],miss=E.optionGuard(state,r.cardId,o.effects,CareerEventRuntime.options()),bn=button(b,(options.length>1?String.fromCharCode(65+i)+'  ':'')+o.label,()=>{const out=E.choose(state,r.id,i,CareerEventRuntime.options());if(!out.ok)return message(out.reason);if(out.record.status==='followup')manager();else result(out.record,d);},!!miss);if(r.cardId.startsWith('partner-'))partnerOption(bn,o,i,r.cardId);else if(o.description){const p=document.createElement('p');p.textContent=o.description;bn.append(p);}if(Object.values(o.effects).some(Boolean)&&!r.cardId.startsWith('partner-'))bn.append(effects(o.effects,r.cardId==='manager-departure'&&i===0));if(miss){const n=document.createElement('small');n.textContent=miss;bn.append(n);}}if(!showApprovedManagerFace(b,d,options)&&Object.hasOwn(managerCardArt,r.cardId))styleManagerCard(b,r.cardId);showApprovedPartnerFace(b,r,options);if(!requiresChoice)button(b,'稍后决定',finish);return true;}
 function partnerOption(button,option,index,cardId){
  const letter=document.createElement('span'),copy=document.createElement('span');
  letter.className='partner-option-letter';
  letter.textContent=String.fromCharCode(65+index);
  letter.setAttribute('aria-hidden','true');
  copy.className='partner-option-copy';
  const label=document.createElement('strong'),description=document.createElement('span');
  label.textContent=option.label;
  description.textContent=option.description||'';
  copy.append(label,description);
  button.classList.add('partner-painted-option');
  button.dataset.tone=index;
  button.replaceChildren(letter,copy);
  const approved=approvedPartnerCards.includes(cardId);
  if(!approved&&!referenceCards.includes(cardId))return;
  button.classList.add('illustrated-partner-option');
  let lines=description.textContent.replace(/。$/,'').split(cardId==='partner-beans'?/(?<=[。，])/:/，/);
  if(cardId==='partner-order'&&index===0){
   const {hours,energy,stress,wages,storeNet}=option.effects;
   lines=['自由时间 −'+hours+' 小时',
    '能量 −'+Math.abs(energy)+' · 压力 +'+stress,
    '加班费 '+money(wages),
    '门店净增 '+money(storeNet-wages)];
  }
  description.replaceChildren();
  for(const piece of lines){
   const line=document.createElement('span');
   for(const text of piece.split(/(\$[\d,]+(?:\.\d+)?|\d+%)/)){
    if(/^\$|%$/.test(text)){
     const amount=document.createElement('b');
     amount.textContent=text;
     if(cardId==='partner-order'&&piece.includes('门店')&&piece.includes('净增'))amount.classList.add('order-net-gain');
     line.append(amount);
    }else line.append(text);
   }
   description.append(line);
  }
  const art=document.createElement('img');
  art.className='partner-option-art';
  art.src='assets/career-events-20261116/'+cardId.slice('partner-'.length)+'-option-'+String.fromCharCode(97+index)+'.webp';
  if(approved)art.src='assets/partner-map-20261208/'+cardId.slice('partner-'.length)+'-icon-'+index+'.webp';
  if(cardId==='partner-order'&&index===0)art.src='assets/career-events-20261116/order-a-clock.webp';
  art.alt='';
  button.append(art);

 }
 function bakeryResult(r){
  const {storeNet,storeCost}=r.receipts.at(-1).effects;
  const net=roundCash(storeNet-storeCost);
  const stories=r.choice===0
   ? ['少量试卖没达到预期。','几位熟客试了试，刚好收回成本。','套餐很受熟客欢迎，还有人问下周能不能再买到。']
   : ['宣传做了，销量却没跟上。','推广带来了一些订单，刚好收回成本。','推出套餐后，多了不少顾客来店里吃早餐。'];
  const story=stories[Math.sign(net)+1];
  const box=screen('partner-bakery','早餐套餐卖得怎么样？',story);
  const modal=box.closest('.event');
  modal.classList.add('c-source-face');
  const face=document.createElement('div');
  face.className='c-artboard partner-full-face partner-bakery-result-face';
  face.style.setProperty('--c-original-art','url("assets/confirmed-20261128/partner-bakery-result-full.png")');
  const summary=document.createElement('div');
  summary.className='partner-bakery-result-outcome';
  summary.dataset.sign=Math.sign(net);
  summary.textContent=net===0?'收支打平':(net>0?'门店净赚 ':'门店净亏 ')+money(Math.abs(net));
  const description=document.createElement('p');
  description.className='partner-bakery-result-description';
  description.textContent=story;
  face.append(description,summary);
  box.prepend(face);
  box.querySelector('.career-event-hero').classList.add('c-hidden');
  $('eventTitle').classList.add('c-hidden');
  $('eventDesc').classList.add('c-hidden');
  requireEventChoice(box);
  const next=button(face,'继续',()=>{
   const out=E.acknowledgeBakeryResult(state,r.id,save);
   if(!out.ok)return message(out.reason);
   clearModals();
   settleMonth();
  });
  next.classList.add('partner-bakery-result-next');
 }
 function result(r,d){
  const receipt={...r.receipts.at(-1).effects,actualReceipt:true};
  if(d.id==='partner-bakery'){finish();return;}
  if(d.id==='partner-reserve'){
   const b=receipt.deferDividend
    ? screen(d.id,'已安排延後領取','8 月先領本應分紅的 2/3。餘下的 1/3 在 9 月補發，並加發延後部分的 10%。')
    : screen(d.id,'照常領取分紅','本月按原有月結規則領取分紅。');
   exit(b);
   return;
  }
  const b=storeScreen(r,d);
  if(d.id==='partner-order'&&r.choice===0)receipt.storeNet=roundCash(receipt.storeNet-(receipt.wages||0));
  b.append(effects(receipt,(d.id==='manager-departure'||d.id==='partner-order')&&r.choice===0));
  exit(b);
 }
 for(const id of ['eventBackdrop','eventClose']){
  $(id).addEventListener('click',event=>{
   if(document.querySelector('.event-active.career-choice-required'))event.stopImmediatePropagation();
  },true);
 }
 function restoreEventHeader(){
  $('eventTitle').closest('.event').classList.remove('c-source-face');
  $('eventTitle').classList.remove('c-hidden');
  $('eventDesc').classList.remove('c-hidden');
  const title=$('eventTitle'),modal=title.closest('.event');
  if(modal.classList.contains('manager-map-painted')){
   $('eventData').before(title,$('eventDesc'));
   modal.classList.remove('manager-map-painted');
  }
  if(modal.matches('.barista-map-card,.barista-approved-card')){
   $('eventData').before(title,$('eventDesc'));
   modal.classList.remove('barista-map-card','barista-approved-card');
   delete modal.dataset.baristaArt;
  }
  if(modal.classList.contains('shift-map-card')){
   $('eventData').before(title,$('eventDesc'));
   modal.classList.remove('shift-map-card');
  }
  if(modal.matches('.career-weekend-rush,.career-choice-required'))$('eventClose').hidden=false;
  if(modal.classList.contains('partner-painted-card')){
   $('eventData').before($('eventType').parentElement,title,$('eventDesc'));
   modal.classList.remove('partner-painted-card','partner-reference-card','order-reference-card','partner-approved-card','bakery-result-card','career-choice-required');
   delete modal.dataset.partnerEvent;
  }
  modal.classList.remove('career-event-live','career-weekend-rush','career-choice-required','manager-career-card','shift-overtime-result');
 }
 const previousShow=showEvent;
 showEvent=function(...args){restoreEventHeader();return previousShow(...args);};
 const previousClear=clearModals;
 clearModals=function(...args){restoreEventHeader();return previousClear(...args);};
 window.CareerEventPages={barista,shift,manager,bakeryResult,message,rows};openShiftEvent=shift;openShiftFollow=shift;const previous=openCoffeeCareerEvent;openCoffeeCareerEvent=function(){return shiftWorking()?shift():coffeeWorking()?barista():state&&E.runsStore(state)?manager():previous();};
})();
