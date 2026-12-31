const BondApproved=(()=>{
 const dateSample='第2年·第6月';
 const nameSample='6个月政府债券';
 const amountSample='$1,000.00';
 const layouts={
  bought:{actions:[[3,79,94,8.5],[3,88.5,94,8.2]],close:[88,1.5,8.5,6.2]},
  manage:{actions:[[18,87,65,10]],close:[88,1,10,8]},
  details:{actions:[[28,87,43,10]]},
  sell:{actions:[[23,76,54,10],[23,87,54,10]]},
  sold:{actions:[[35,86,31,10]]},
  maturity:{actions:[[30,85,40,12]]}
 };
 const compact=value=>String(value??'').replace(/\s/g,'');
 function mount(face,{name,date,rows=[],holdings=[],term}={}){
  const card=$('eventData');
  const marker=document.createElement('span');
  marker.hidden=true;
  card.append(marker);
  const buttons=[...$('actions').children];
  const title=$('eventTitle').textContent;
  date??=$('eventMonth').textContent;
  const image=new Image();
  image.alt='';
  image.src='assets/finance/bond-approved/'+face+(face==='bought'?'-'+term:'')+'.webp';
  image.decode().then(()=>{
   if(!marker.isConnected||!card.closest('.event-active')||$('eventTitle').textContent!==title)return;
   const frame=document.createElement('section');
   frame.className='cd-approved bond-approved';
   frame.dataset.bondApproved=face;
   frame.setAttribute('aria-label',title);
   frame.append(image);
   function place(node,[left,top,width,height],style){
    node.classList.add('cd-approved-slot',style);
    Object.assign(node.style,{left:left+'%',top:top+'%',width:width+'%',height:height+'%'});
    frame.append(node);
   }
   function field(label,actual,sample,box,style='cd-approved-value'){
    const node=document.createElement('span');
    node.textContent=actual;
    node.setAttribute('aria-label',label+' '+actual);
    place(node,box,style);
    if(compact(actual)===compact(sample))node.classList.add('cd-approved-printed');
   }
   function values(samples,boxes){
    rows.forEach(([label,actual],index)=>{
     const [left,top,width,height,highlight]=boxes[index];
     field(label,actual,samples[index],[left,top,width,height],highlight?'cd-approved-payout':'cd-approved-value');
    });
   }
   if(face==='bought'){
    field('日期',date,'第1年·第1月',[66.3,3.1,20.8,2.9],'bond-bought-date');
    const sampleCoupons={6:['5.50%','$4.58'],12:['5.50%','$4.58'],36:['5.90%','$4.92'],60:['6.30%','$5.25']};
    values([amountSample,amountSample,...sampleCoupons[term],term+' 个月','$9,000.00'],
     Array.from({length:6},(_,index)=>[57,46.9+index*4.49,23,3.6]));
   }else if(face==='manage'){
    field('日期',date,dateSample,[27.4,11.35,44.6,4.5],'bond-manage-date');
    const summary=document.createElement('dl');
    for(const [label,amount] of rows){
     const item=document.createElement('div');
     const term=document.createElement('dt');
     const value=document.createElement('dd');
     term.textContent=label;
     value.textContent=amount;
     item.append(term,value);
     summary.append(item);
    }
    place(summary,[5.45,32.9,89.1,6.95],'bond-holding-summary');
    const bond=holdings[0];
    const sample=holdings.length===1&&compact(bond.name)===nameSample&&
     bond.face===1000&&bond.coupon===.055&&compact(bondMaturityText(bond))==='第2年第11月末';
    if(sample){
     buttons[0].setAttribute('aria-label',bond.name+' 查看详情');
     place(buttons[0],[6,54.5,88,9.5],'cd-approved-hit');
    }else{
     const list=document.createElement('div');
     list.className='cd-approved-list';
     list.tabIndex=0;
     list.setAttribute('aria-label','持仓明细');
     holdings.forEach((holding,index)=>{
      const button=buttons[index];
      button.classList.add('bond-holding-row');
      const heading=document.createElement('span');
      heading.className='bond-holding-heading';
      const name=document.createElement('span');
      const amount=document.createElement('strong');
      name.textContent=holding.name;
      amount.textContent=priceText(holding.face);
      heading.append(name,amount);
      button.replaceChildren(heading);
      const note=document.createElement('small');
      note.textContent='年票息 '+(holding.coupon*100).toFixed(2)+'% · '+bondMaturityText(holding)+'到期 · 查看详情';
      button.append(note);
      list.append(button);
     });
     if(!holdings.length)list.textContent='暂无政府债券持仓';
     place(list,[5.6,54.4,88.7,30.7],'bond-holding-list');
    }
   }else if(face==='details'){
    field('债券名称',name,nameSample,[21,5,58,7.8],'bond-approved-title');
    field('日期','持有中 · '+date,'持有中·'+dateSample,[30.7,14.3,38.6,4.2],'cd-approved-date');
    values([amountSample,amountSample,'5.50%','$4.58','第2年第11月末','$1,004.58','$1,027.48'],
     [[30,54.1,18,4],[75.5,54.1,19,4],[31,59,17,4],[76,59,18.5,4],[66,65.2,29,4.3],[68,71.8,27,5,true],[68,80.4,27,4.8,true]]);
   }else{
    field('日期',date,face==='maturity'?'第2年·第11月末':dateSample,[31.5,14.8,37,4.3],'cd-approved-date');
    field('债券名称',name,nameSample,[26,face==='sell'?50:49,48,7],'bond-approved-title');
    if(face==='maturity')values([amountSample,'$4.58','$1,004.58'],[[69,63.2,24,4.7],[69,69.7,24,4.6],[66,77.3,28,5.4,true]]);
    else values([amountSample],[[65,66.7,29,6.3,true]]);
   }
   const layout=layouts[face];
   buttons.slice(buttons.length-layout.actions.length).forEach((button,index)=>{
    place(button,layout.actions[index],'cd-approved-hit');
   });
   const close=document.createElement('button');
   close.type='button';
   close.textContent='关闭';
   close.onclick=()=>$('eventClose').click();
   place(close,layout.close||[90.6,2,7,7],'cd-approved-hit');
   card.replaceChildren(frame);
   card.style.display='block';
  },()=>marker.remove());
 }

 function showMaturities(settlement,after){
  const entries=settlement.bondMaturities||[];
  function next(index){
   const entry=entries[index];
   if(!entry)return after();
   const dismiss=()=>{
    clearModals();
    next(index+1);
   };
   const rows=[['返还本金',priceText(entry.principal)],['最后一期票息',priceText(entry.interest)],['本次到账',priceText(roundCash(entry.principal+entry.interest))]];
   const date=bondMaturityText({maturesAt:settlement.month});
   InvestmentReceipts.show({kind:'债券',title:'政府债券到期到账',name:entry.name,date,
    description:'款项已自动转入现金。',rows,actions:[['知道了',dismiss,true]],back:dismiss});
   if(window.modalReturn===dismiss){
    window.modalReturnDirect=true;
    mount('maturity',{name:entry.name,date,rows});
   }
  }
  next(0);
 }
 return {mount,showMaturities};
})();
