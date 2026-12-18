(() => {
 const art = {
  '基金':'savings.webp', '股票':'bill-desk.webp', 'ETF':'etf-buy-success-scene.webp',
  '黄金':'gold-buy.webp', 'CD':'cd-scene.webp', '债券':'bond-market-scene.webp'
 };
 const quantity = (shares,unit) => shares.toLocaleString('en-US',{maximumFractionDigits:6})+' '+unit;

 function show({kind,title,name,label,value,rows,actions,back,face,description,date}){
  showEvent(kind,title,'',[],actions);
  if($('eventTitle').textContent!==title)return;
  window.modalReturn=back;
  const data=$('eventData');
  const cdFace=face|| (kind==='CD'&&title==='CD 存入成功'?'success':
   kind==='CD'&&title==='定期存款详情'?'details':'');
  const scene=cdFace?'cd-'+cdFace+'-scene.webp':art[kind];
  if(date)$('eventMonth').textContent=date;
  data.innerHTML=`<section class="investment-receipt-content"${cdFace?` data-cd-face="${cdFace}"`:''}>
   <img class="investment-receipt-art" src="assets/finance/${scene}" alt="">
   ${description?`<p class="cd-description">${batchEscape(description)}</p>`:''}
   ${name?`<p class="investment-receipt-name">${batchEscape(name)}</p>`:''}
   ${label?`<p class="investment-receipt-total">${batchEscape(label)} <strong>${batchEscape(value)}</strong></p>`:''}
   <dl>${rows.map(([key,amount])=>`<div><dt>${batchEscape(key)}</dt><dd>${batchEscape(amount)}</dd></div>`).join('')}</dl>
  </section>`;
  data.style.display='block';
  if(cdFace)mountCD(cdFace,{name,value,rows});
  if(kind==='黄金'&&(title==='黄金买入成功'||title==='持有份额')){
   GoldApproved.investment(title==='持有份额'?'position':'buy-receipt',value,rows);
  }
 }

 const termSamples={
  6:['4.00%','$20.00','$1,020.00','第2年·第11月末'],
  12:['4.30%','$43.00','$1,043.00','第3年·第5月末'],
  24:['4.60%','$92.00','$1,092.00','第4年·第5月末']
 };
 const cdBoxes={
  confirm:[[20,40.7,27,4.8],[64,40.7,23,4.8],[20,52.2,30,4.4],[64,52.2,24,4.5],[46,61.2,38,6.1]],
  success:[[20,62,21,4.7],[61,62,23,4.7],[56,74.7,36,5.6],[8.5,74.7,41,5.4]],
  details:[[60,58.1,23,4.7],[60,67.1,23,4.7],[47,75.8,45,5.8]],
  withdrawal:[[51,49.8,42,4.7],[67,56.2,26,4.6],[75,62.7,18,4.5],[75,69.2,18,4.5],[60,75,33,5.7]],
  maturity:[[58,50.7,35,5.6],[66,59.9,27,5.4],[50,70.2,43,7.3]]
 };
 const compactCD=text=>String(text??'').replace(/\s+/g,'');
 function placeCD(frame,node,[left,top,width,height],style){
  node.classList.add('cd-approved-slot',style);
  Object.assign(node.style,{left:left+'%',top:top+'%',width:width+'%',height:height+'%'});
  frame.append(node);
 }
 function mountCD(face,{name,value,rows,months,ledger,holdings,principal}){
  months??=Number(name?.match(/^\d+/)?.[0]);
  const sample=termSamples[months];
  const termCard=['confirm','success','details'].includes(face);
  if(termCard&&!sample)return;
  const card=$('eventData');
  const marker=document.createElement('span');
  marker.hidden=true;
  card.append(marker);
  const buttons=[...$('actions').children];
  const date=$('eventMonth').textContent;
  const image=new Image();
  image.alt='';
  image.src='assets/finance/cd-approved/'+face+(termCard?'-'+months:'')+'.webp';
  image.decode().then(()=>{
   if(!marker.isConnected||!card.closest('.event-active'))return;
   const frame=document.createElement('section');
   frame.className='cd-approved cd-approved-'+face;
   frame.dataset.cdApproved=face;
   frame.setAttribute('aria-label',$('eventTitle').textContent);
   frame.append(image);
   function field(label,actual,printed,bounds,style='cd-approved-value'){
    const node=document.createElement('span');
    node.textContent=actual;
    node.setAttribute('aria-label',label+' '+actual);
    placeCD(frame,node,bounds,style);
    if(/^[\d$]/.test(actual))node.classList.add('cd-approved-number');
    if(compactCD(actual)===compactCD(printed))node.classList.add('cd-approved-printed');
   }
   field('日期',date,face==='maturity'?'第2年·第11月末':'第2年·第6月',
    face==='maturity'?[27,13.6,46,3.7]:[28.5,12,42,3.65],'cd-approved-date');
   if(face==='holdings'){
    field('持有','持有 '+holdings.length+' 笔','持有1笔',[6.3,39.7,28,4.4],'cd-approved-summary');
    field('总本金','总本金 '+priceText(principal),'总本金$1,000.00',[51,39.7,42,4.4],'cd-approved-summary');
    const entries=[...ledger.querySelectorAll('.cd-ledger-row,.cd-ledger-empty')];
    const asset=holdings[0];
    const printed=holdings.length===1&&asset.name==='6 个月 CD'&&asset.cost===1000&&
     compactCD(cdMaturityLabel(asset.maturesAt))==='第2年·第11月末'&&asset.rate===.04&&!(asset.interestAccrued||0);
    if(printed)placeCD(frame,entries[0],[5.8,56.4,89,25], 'cd-approved-hit');
    else{
     const list=document.createElement('div');
     list.tabIndex=0;
     list.setAttribute('role','region');
     list.setAttribute('aria-label','当前持仓');
     list.append(...entries);
     placeCD(frame,list,[5.7,56.6,88.6,24.5],'cd-approved-list');
    }
   }else{
    const printed={confirm:['$1,000.00',sample?.[0],sample?.[3],sample?.[1],sample?.[2]],
     success:[sample?.[0],sample?.[1],sample?.[2],sample?.[3]],
     details:[sample?.[0],'$0.00',sample?.[3]],
     withdrawal:['第2年·第11月末','$1,000.00','$0.00','$0.00','$1,000.00'],
     maturity:['$1,000.00','$20.00','$1,020.00']}[face];
    rows.forEach(([label,amount],index)=>{
     const style=face==='withdrawal'&&index===4||face==='maturity'&&index===2?'cd-approved-payout':'cd-approved-value';
     field(label,amount,printed[index],cdBoxes[face][index],style);
    });
    if(value)field('存入本金',value,'$1,000.00',[49.5,45.3,40,6.4]);
   }
   const actionBoxes=face==='confirm'?[[9.7,86,51,9],[62,86,28,9]]:
    face==='maturity'?[[21.5,84,57,12]]:face==='holdings'?[[10,85.5,80,10]]:
    [[9.7,85.6,41,9.8],[53,85.6,37,9.8]];
   buttons.forEach((button,index)=>placeCD(frame,button,actionBoxes[index],'cd-approved-hit'));
   const close=document.createElement('button');
   close.type='button';
   close.textContent='关闭';
   close.onclick=()=>$('eventClose').click();
   placeCD(frame,close,[87.7,2.9,8.8,6.3],'cd-approved-hit');
   card.replaceChildren(frame);
   card.style.display='block';
  },()=>marker.remove());
 }
 function buy(item,amount,price,shares,manage,back,renderReceipt,renderPosition=show,decorateReceipt){
  const kind=item.kind;
  const unit=kind==='股票'?'股':'份';
  const title=kind+'买入成功';
  const readLots=()=>state.assets.filter(lot=>lot.instrument===item.id&&lot.shares>0);
  const held=lots=>lots.reduce((sum,lot)=>sum+lot.shares,0);
  const receipt=()=>{
   if(renderReceipt)return renderReceipt(position,back);
   show({kind,title,name:item.name,label:'本次买入',value:quantity(shares,unit),
   rows:[['买入金额',priceText(amount)],[kind==='基金'?'成交净值':'成交价',priceText(price)+'／'+unit],
    ['买入后累计持有',quantity(held(readLots()),unit)]],
   actions:[['查看持有份额',position,true],['返回',back,false]],back});
   if($('eventTitle').textContent===title)decorateReceipt?.();
  };
  function position(){
   const lots=readLots();
   const shares=held(lots);
   const cost=lots.reduce((sum,lot)=>sum+lot.cost,0);
   const livePrice=quoteFor(item.id).price;
   const value=lots.reduce((sum,lot)=>sum+holdingValue(lot),0);
   renderPosition({kind,title:'持有份额',name:item.name,label:'当前持有',value:quantity(shares,unit),
    rows:[['平均买入成本',shares?priceText(cost/shares)+'／'+unit:'—'],
     ['当前价格',priceText(livePrice)+'／'+unit],['当前市值',priceText(value)]],
    actions:[['管理持仓',manage,true],['返回',receipt,false]],back:receipt});
  }
  receipt();
 }

 window.InvestmentReceipts={mountCD,show,buy};
})();
