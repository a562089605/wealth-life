(function(){
 'use strict';
 const card=$('eventTitle').closest('.event');
 const art='./assets/bank-loans/';
 function place(node,x,y,w,h){
  node.classList.add('bank-approved-slot');
  for(const [name,value] of Object.entries({x,y,w,h}))node.style.setProperty('--bank-'+name,value+'%');
 }
 function frame(kind,filename=kind+'-approved.webp'){
  card.dataset.bankApproved=kind;
  const image=document.createElement('img');
  image.src=art+filename;image.className='bank-approved-frame';image.alt='';
  card.prepend(image);
 }
 function action(index,...box){place($('actions').children[index],...box);}
 const previous=showEvent;
 showEvent=function(...args){
  if(['repayment','restructure-list'].includes(card.dataset.bankApproved)){
   $('eventData').removeAttribute('tabindex');
   $('eventData').removeAttribute('aria-label');
  }
  delete card.dataset.bankApproved;
  delete card.dataset.bankFunding;
  delete card.dataset.bankEarly;
  card.querySelector('.bank-early-scene')?.remove();
  card.querySelector('.bank-repayment-summary')?.remove();
  card.querySelector('.bank-approved-frame')?.remove();
  return previous.apply(this,args);
 };
 window.ApprovedBankCards={
  form(){
   frame('form');
   const form=$('wlLoanAmount').closest('.wl-loan-form');
   place($('wlLoanAmount').parentElement,60.5,38.2,29,4.8);
   place($('wlLoanRange'),20,44.5,60,4.3);
   place($('wlLoanYears'),61.5,53.3,28,4.3);
   for(const [i,id] of ['wlLoanApr','wlLoanPayment','wlLoanInterest'].entries())place($(id),65,62+5.7*i,25,4.8);
   for(const [direction,left,label] of [[-1,10,'減少貸款金額'],[1,82,'增加貸款金額']]){
    const button=document.createElement('button');
    button.type='button';button.className='bank-art-button';button.setAttribute('aria-label',label);
    button.onclick=()=>{
     const range=$('wlLoanRange');
     range.value=Math.max(0,Math.min(Number(range.max),Number(range.value)+direction*100));
     range.dispatchEvent(new Event('input'));
    };
    place(button,left,44,9,5.2);form.append(button);
   }
   form.querySelector('.wl-loan-rules').append($('wlLoanTiming'));
   action(0,16,81,68,8.4);
   action(1,20,90.6,60,7.4);
  },
  receipt(){
   frame('receipt');
   const fields=$('eventData').querySelectorAll('.stat .value');
   [[66,40,27,5.4],[66,51.4,26,4.7],[66,57.6,26,4.7],[66,64.1,26,4.7],[66,70.4,26,4.7]]
    .forEach((box,index)=>place(fields[index],...box));
   action(0,15,80.9,70,8.5);
   action(1,20,90.6,60,7.4);
  },
  earlyPayment(){
   card.dataset.bankEarly='confirm';
   const scene=document.createElement('img');
   scene.className='bank-early-scene';
   scene.src=art+'early-confirm-scene.webp';
   scene.alt='';
   $('eventData').prepend(scene);
  },
  repayment(cash,remaining){
   frame('repayment','repayment-20261209.png');
   const scene=document.createElement('img');
   scene.className='bank-early-scene';
   scene.src=art+'early-detail-scene.webp';
   scene.alt='';
   card.append(scene);
   const data=$('eventData');
   data.querySelector('.bank-repayment-fallback-summary')?.remove();
   data.tabIndex=0;
   data.setAttribute('aria-label','还款明细');
   const summary=document.createElement('div');
   summary.className='bank-repayment-summary';
   for(const [label,value,x] of [['可用现金',cash,14.4],['本月待付',remaining,58]]){
    const amount=document.createElement('span');
    amount.textContent=priceText(value);
    amount.setAttribute('aria-label',label+' '+amount.textContent);
    place(amount,x,41.6,31.4,4.4);
    summary.append(amount);
   }
   card.append(summary);
   const buttons=$('actions').children;
   const back=buttons[buttons.length-1];
   place(back,17.3,91.8,65.5,6);
   if(back.textContent!=='返回银行贷款与债务')back.classList.add('bank-repayment-alternate');
   if(buttons.length>1){
    card.dataset.bankFunding='true';
    place(buttons[0],69,48.4,24,3.9);
    buttons[0].classList.add('bank-repayment-funding');
   }
  },
  restructureList(){
   frame('restructure-list','restructure-list-20261209.png');
   const data=$('eventData');
   const buttons=[...$('actions').children];
   const back=buttons.pop();
   data.tabIndex=0;
   data.setAttribute('aria-label','可选贷款');
   if(buttons.length)data.append(...buttons);
   else data.textContent='暂无可调整的贷款。';
   place(back,19.5,91.2,61,6.9);
  },
  restructurePreview(title,notice){
   frame('restructure-preview','restructure-preview-20261209.png');
   const data=$('eventData');
   data.querySelector('.confirmed-finance-illustration')?.remove();
   const name=document.createElement('span');
   name.className='bank-restructure-title';
   name.textContent=title;
   place(name,18,35.9,64,4.5);
   data.append(name);
   const values=data.querySelectorAll('.stat .value');
   values.forEach((value,i)=>place(value,59,43+i*5.18,33,4));
   if(notice){
    const status=document.createElement('p');
    status.className='bank-restructure-notice';
    status.textContent=notice;
    status.setAttribute('role','alert');
    place(status,8,81.2,84,3.4);
    data.append(status);
   }
   action(0,18.5,85,63,6.1);
   action(1,19.5,92,61,5.8);
  },
  repaymentExtension(button){
   if(card.dataset.bankApproved!=='repayment')return;
   place(button,17,84.4,66,6.4);
  }
 };
})();
