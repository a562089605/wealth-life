(function(){
 'use strict';
 const art='./assets/insurance-approved/';
 const exactTitles={
  medical:'医疗保障选择',pet:'宠物保险',auto:'车险',home:'房险',
  enroll:'投保预览',premium:'支付本月保费',stop:'确认下月停保',claim:'房屋维修结算'
 };
 const month=()=> '第'+(Math.floor(state.month/12)+1)+'年 · 第'+(state.month%12+1)+'月';
 function frame(card,kind,title){
  const image=document.createElement('img');
  image.className='insurance-approved-frame';image.src=art+kind+'.webp';image.alt='';
  card.prepend(image);
  const date=document.createElement('p');
  date.className='insurance-approved-month';date.textContent=month();card.append(date);
  if(title!==exactTitles[kind]){
   const heading=document.createElement('p');
   heading.className='insurance-approved-title';heading.textContent=title;
   card.append(heading);
  }
 }
 function body(card){
  const content=document.createElement('div');
  content.className='insurance-approved-body';
  content.tabIndex=0;content.setAttribute('aria-label','保险明细，可上下滚动');
  card.append(content);
  return content;
 }
 function eventKind(type,title){
  if(title==='支付本月保费')return 'premium';
  if(type==='保险'&&title==='保险与保障')return 'enroll';
  if(title.startsWith('房屋维修结算'))return 'claim';
  if(!['医疗保险','车险','房险'].includes(type))return null;
  if(/停保|停止续保/.test(title))return 'stop';
  if(/预览|确认投保|确认下月切换|保费不足|未保存/.test(title))return 'enroll';
  return {医疗保险:'medical',车险:'auto',房险:'home'}[type];
 }
 function enrollmentLayout(card) {
  const date = document.createElement('p');
  date.className = 'insurance-enrollment-date';
  date.textContent = month();
  const scene = document.createElement('div');
  scene.className = 'insurance-enrollment-scene';
  scene.setAttribute('aria-hidden','true');
  const details = document.createElement('section');
  details.className = 'insurance-enrollment-details';
  const description = $('eventDesc'), data = $('eventData'), actions = $('actions');
  const back = actions.lastElementChild;
  const moved = [description,data,actions].map(node => {
   const marker = document.createComment('insurance enrollment');
   node.before(marker);
   details.append(node);
   return [node,marker];
  });
  $('eventTitle').after(date,scene,details,back);
  card.classList.add('insurance-enrollment');
  back.classList.add('insurance-enrollment-back');
  card.scrollTop = 0;
  return () => {
   actions.append(back);
   back.classList.remove('insurance-enrollment-back');
   moved.forEach(([node,marker]) => marker.replaceWith(node));
   details.remove();
   date.remove();
   scene.remove();
   card.classList.remove('insurance-enrollment');
  };
 }
 function reviewedPremium(rows){
  const data=$('eventData');
  const marker=document.createComment('premium artwork');
  data.append(marker);
  const buttons=[...$('actions').children];
  const image=new Image();
  image.alt='';
  image.src=art+'premium-reviewed.webp';
  const frame=document.createElement('section');
  frame.className='cd-approved premium-reviewed';
  frame.setAttribute('aria-label','支付本月保费');
  frame.append(image);
  function place(node,box){
   node.classList.add('cd-approved-slot');
   const [left,top,width,height]=box;
   Object.assign(node.style,{left:left+'%',top:top+'%',width:width+'%',height:height+'%'});
   frame.append(node);
  }
  const date=document.createElement('span');
  date.className='cd-approved-date';
  date.textContent=month();
  place(date,[34,12,32,4.1]);
  const table=document.createElement('dl');
  table.className='premium-reviewed-rows';
  rows.forEach(([label,value])=>{
   const row=document.createElement('div');
   const key=document.createElement('dt');
   const amount=document.createElement('dd');
   key.textContent=label;
   amount.textContent=value;
   row.append(key,amount);
   table.append(row);
  });
  place(table,[4.2,68,91.4,14.6]);
  image.decode().then(()=>{
   if(!marker.isConnected||!data.closest('.event-active'))return;
  const payment=buttons.length>1?buttons[0]:null;
  if(payment?.textContent.startsWith('确认支付')){
   payment.classList.add('cd-approved-hit');
   place(payment,[4.5,84.5,45.5,11.5]);
  }else{
   const replacement=payment||document.createElement('span');
   replacement.classList.add('premium-reviewed-alternate');
   if(!payment)replacement.textContent='本月无待付保费';
   place(replacement,[4.5,84.5,45.5,11.5]);
  }
  const back=buttons.at(-1);
  back.classList.add('cd-approved-hit');
  place(back,[52,84.5,44,11.5]);
  const close=document.createElement('button');
  close.type='button';
  close.textContent='关闭';
  close.className='cd-approved-hit';
  close.onclick=()=>$('eventClose').click();
  place(close,[87,3.2,9.7,10]);
   data.replaceChildren(frame);
  },()=>marker.remove());
  return ()=>{if(frame.isConnected)frame.remove()};
 }
 let restore=null;
 const previous=showEvent;
 showEvent=function(type,title,...args){
  restore?.();restore=null;
  const result=previous.call(this,type,title,...args);
  const kind=eventKind(type,title);
  if($('eventTitle').textContent!==title)return result;
  const card=$('eventTitle').closest('.event');
  if(type==='医疗保险'){
   restore=globalThis.renderMedicalCardArt?.(card,title,args[1],args[2]);
   if(restore)return result;
  }
  if(!kind)return result;
  if(kind==='premium'){restore=reviewedPremium(args[1]);return result;}
  if(type==='车险'&&title==='汽车保险投保预览'&&window.FinancePages?.illustratedAutoQuote)return result;
  if((type==='房险'&&title==='确认投保')||(type==='车险'&&title==='汽车保险投保预览')){
   restore=enrollmentLayout(card);
   return result;
  }
  card.classList.add('insurance-approved-card');
  const medicalPlan = type==='医疗保险' && {'基础医疗险投保预览':'basic','全额医疗险投保预览':'full'}[title];
  frame(card,medicalPlan?'medical':kind,title);
  const content=body(card);
  const moved=[$('eventDesc'),$('eventData'),$('actions')].map(node=>{
   const marker=document.createComment('insurance layout');
   node.before(marker);content.append(node);
   return [node,marker];
  });
  const last=$('actions').lastElementChild;
  const back=last?.textContent.startsWith('返回')?last:null;
  const backLabel=back?.textContent;
  if(medicalPlan){
   card.dataset.insurancePicker='uninsured';
   card.dataset.medicalPreview=medicalPlan;
   card.querySelector('.insurance-approved-title').textContent=title.replace(/投保预览$/,'');
   const hospital=document.createElement('img');
   hospital.src='./assets/confirmed-redraws/medical-'+medicalPlan+'.webp';
   hospital.alt='';
   $('eventData').prepend(hospital);
   if(back)back.textContent='返回';
  }else if(back){
   card.classList.add('insurance-approved-fixed-back');
   back.classList.add('insurance-approved-back');
   card.append(back);
  }
  if(card.dataset.insurancePicker){
   content.removeAttribute('tabindex');
   content.removeAttribute('aria-label');
   card.scrollTop=0;
  }
  restore=()=>{
   if(medicalPlan){
    delete card.dataset.insurancePicker;
    delete card.dataset.medicalPreview;
    if(back)back.textContent=backLabel;
   }else if(back){
    $('actions').append(back);
    back.classList.remove('insurance-approved-back');
   }
   moved.forEach(([node,marker])=>marker.replaceWith(node));
   card.classList.remove('insurance-approved-card','insurance-approved-fixed-back');
   card.querySelectorAll('.insurance-approved-frame,.insurance-approved-month,.insurance-approved-title').forEach(node=>node.remove());
   content.remove();
  };
  return result;
 };
 const previousClear=clearModals;
 clearModals=function(...args){
  restore?.();restore=null;
  return previousClear.apply(this,args);
 };
 window.InsuranceApproved={
  petBack(content,button){
   button.classList.add('insurance-approved-back');
   content.parentElement.classList.add('insurance-approved-fixed-back');
   content.parentElement.append(button);
  },
  pet(node,kind,title){
   const card=document.createElement('div');
   card.className='insurance-approved-card insurance-approved-pet';
   node.append(card);
   frame(card,kind,title);
   return body(card);
  }
 };
})();
