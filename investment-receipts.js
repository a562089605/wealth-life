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
  if(kind==='黄金'&&(title==='黄金买入成功'||title==='持有份额')){
   GoldApproved.investment(title==='持有份额'?'position':'buy-receipt',value,rows);
  }
 }

 function buy(item,amount,price,shares,manage,back,renderReceipt,renderPosition=show){
  const kind=item.kind;
  const unit=kind==='股票'?'股':'份';
  const title=kind+'买入成功';
  const readLots=()=>state.assets.filter(lot=>lot.instrument===item.id&&lot.shares>0);
  const held=lots=>lots.reduce((sum,lot)=>sum+lot.shares,0);
  const receipt=()=>renderReceipt?renderReceipt(position,back):show({kind,title,name:item.name,label:'本次买入',value:quantity(shares,unit),
   rows:[['买入金额',priceText(amount)],[kind==='基金'?'成交净值':'成交价',priceText(price)+'／'+unit],
    ['买入后累计持有',quantity(held(readLots()),unit)]],
   actions:[['查看持有份额',position,true],['返回',back,false]],back});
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

 window.InvestmentReceipts={show,buy};
})();
