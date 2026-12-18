(function(){
 const stocks=()=>V26_INSTRUMENTS.filter(item=>item.kind==='股票');
 const unit=item=>item.kind==='基金'?'份':'股';
 const formatShares=(item,shares)=>shares.toLocaleString('en-US',{maximumFractionDigits:6})+' '+unit(item);
 const stockCardAssets='assets/finance/stock-buy-20261209/';
 const iconPositions=['42.8%','51.5%','59.9%','68.7%','77.4%'];
 const illustratedStocks=new Set(['nova','harbor','blue','orbit','care']);
 const openingSamples={
  nova:[91,94,92,97,103,96,93,98,104,102,98],
  harbor:[94,95,93,94,97,98,96,99,101,100,99],
  blue:[105,108,101,96,93,97,103,107,105,104,102],
  orbit:[94,90,92,96,100,96,92,94,98,99,97],
  care:[92,93,95,94,96,98,98,99,100,102,101]
 };

 function position(item){
  const lots=state.assets.filter(asset=>asset.instrument===item.id && asset.shares>0);
  const shares=lots.reduce((sum,lot)=>sum+lot.shares,0);
  const cost=roundCash(lots.reduce((sum,lot)=>sum+lot.cost,0));
  const value=roundCash(lots.reduce((sum,lot)=>sum+holdingValue(lot),0));
  return {lots,shares,cost,value,profit:roundCash(value-cost)};
 }

 function stockHistory(item){
  const history=quoteFor(item.id).history.slice(-12);
  // Extend short histories with illustrative pre-game prices, never used for trading.
  const first=history[0];
  const missing=12-history.length;
  const opening=(openingSamples[item.id]||openingSamples.nova).slice(11-missing).map((price,i)=>({
   month:first.month-missing+i,price:roundCash(first.price*price/100)
  }));
  return {prices:[...opening,...history],includesOpening:missing>0};
 }

 function stockChart(item){
  const {prices,includesOpening}=stockHistory(item);
  return '<div class="stock-chart">'+quoteChart({history:prices})+
   '<small>近 12 个月'+(includesOpening?' · 含开局前记录':'')+'</small></div>';
 }

 function page(title,description,rows,actions,back,item,chart=false,kind=item?.kind??'股票',stage=item?'position':'holdings'){
  $('eventMonth').classList.remove('stock-approved-buy-original-ink');
  showEvent(kind+'投资',title,description,rows,actions);
  if($('eventTitle').textContent!==title)return null;
  window.modalReturn=back;
  const data=$('eventData');
  if(kind==='基金'){
   if(item)window.FundPages.decorateManagement(item,stage);
   data.style.display='grid';
   return data;
  }
  const header=document.createElement('div');
  header.className='stock-header';
  header.innerHTML=item?'<span class="stock-icon" style="--stock-icon-y:'+iconPositions[stocks().indexOf(item)]+'"></span>':
   '<span class="stock-art"></span>';
  if(chart)header.insertAdjacentHTML('beforeend',stockChart(item));
  data.prepend(header);
  data.style.display='grid';
  return data;
 }

 function open(back=finish,extraActions=[]){
  const market=()=>open(back,extraActions);
  const holdings=()=>showHoldings(market);
  const items=stocks();
  if(!page('股票品种','股票行情',[],[
   ...items.map(item=>[item.name,()=>trade(item,market,holdings,'buy'),false]),
   ...extraActions,['我的股票',()=>FinancePages.assetLedger('股票',market,holdings),false],['返回储蓄与投资',back,true]
  ],back))return;
  const buttons=[...$('actions').children];
  items.forEach((item,index)=>{
   const quote=quoteFor(item.id);
   const button=buttons[index];
   button.classList.add('stock-market-row');
   const icon=document.createElement('span');
   icon.className='stock-icon';
   icon.style.setProperty('--stock-icon-y',iconPositions[index]);
   icon.setAttribute('aria-hidden','true');
   const values=document.createElement('small');
   values.textContent=priceText(quote.price)+' · '+signedPercent(quote.price/quote.previous-1);
   button.prepend(icon);
   button.append(values);
  });
  if(items.length===5&&!extraActions.length)illustrateMarket(items,buttons,market,holdings);
  else {buttons.at(-2).remove();window.FinancePages.assetFooter($('actions'),buttons.at(-1),'股票',market,holdings);}
 }

 function illustrateMarket(items,buttons,market,holdings){
  const actions=$('actions');
  if(buttons.length!==items.length+2)return;
  const picture=document.createElement('img');
  picture.width=1024;
  picture.height=1536;
  picture.alt='股票品种';
  picture.onload=()=>{
   if(buttons.some(button=>button.parentElement!==actions))return;
   const frame=document.createElement('div');
   frame.className='stock-market-art';
   frame.append(picture);
   buttons.forEach((button,index)=>{
    const item=items[index];
    const label=button.getAttribute('aria-label')||button.textContent;
    button.className=item?'stock-quote-hotspot':'stock-nav-hotspot';
    button.replaceChildren();
    if(item){
     const quote=quoteFor(item.id);
     const price=document.createElement('b');
     const change=document.createElement('small');
     price.textContent=priceText(quote.price);
     change.textContent=signedPercent(quote.price/quote.previous-1);
     button.setAttribute('aria-label',item.name+'，'+price.textContent+'，较上月 '+change.textContent);
     button.append(price,change);
    }else button.setAttribute('aria-label',label);
    frame.append(button);
   });
   buttons.at(-2).remove();
   window.FinancePages.assetFooter(frame,buttons.at(-1),'股票',market,holdings);
   $('eventData').replaceChildren(frame);
   $('eventData').style.display='block';
  };
  picture.src='assets/finance/stock-market-scene.webp';
 }

 function showHoldings(market,kind='股票'){
  const reopen=()=>showHoldings(market,kind);
  const held=V26_INSTRUMENTS.filter(item=>item.kind===kind).map(item=>({item,...position(item)})).filter(p=>p.shares>0);
  const data=page(kind==='基金'?'管理基金持仓':'管理投资持仓',held.length?kind+'持仓':'暂无'+kind+'持仓。',[
   ['持仓总市值',priceText(held.reduce((sum,p)=>sum+p.value,0))],
   ['浮动盈亏',priceText(held.reduce((sum,p)=>sum+p.profit,0))]
  ],[...held.map(p=>[
   p.item.name+' · 持有 '+formatShares(p.item,p.shares),()=>showPosition(p.item,market,reopen),false
  ]),['返回'+kind+'品种',market,true]],market,undefined,false,kind);
  if(!data)return;
  illustrateHoldings(data,held,kind);
 }

 function holdingsArt(part,width,height,fund=false){
  const image=document.createElement('img');
  image.className='finance-original-art';
  const directory=fund?'assets/finance/fund-approved/':stockCardAssets;
  image.src=directory+'holdings-'+part+'.webp';
  image.alt='';
  image.width=width;
  image.height=height;
  return image;
 }

 function illustrateHoldings(data,held,kind){
  const fund=kind==='基金';
  data.closest('.event').classList.add('finance-original');
  const positionButtons=[...$('actions').children];
  const marketButton=positionButtons.pop();
  const heading=document.createElement('div');
  heading.className='stock-holdings-header';
  const totals=document.createElement('div');
  totals.className='stock-holdings-totals';
  totals.append(...data.querySelectorAll(':scope > .stat'));
  heading.append(holdingsArt('header',1024,685,fund),totals);
  data.replaceChildren(heading);

  held.forEach((holding,index)=>{
   const {item,shares,value,cost,profit}=holding;
   const section=document.createElement('section');
   section.className='stock-holdings-position';
   const button=positionButtons[index];
   button.className='stock-holdings-position-link';
   const name=document.createElement('span');
   name.className='stock-holdings-position-name';
   name.textContent=item.name;
   const count=document.createElement('span');
   count.textContent='持有 '+formatShares(item,shares)+' ›';
   button.replaceChildren(name,count);
   const details=document.createElement('dl');
   details.className='stock-holdings-position-values';
   for(const [label,amount] of [
    ['当前价格',quoteFor(item.id).price],['持仓市值',value],
    ['持仓成本',cost],['浮动盈亏',profit]
   ]){
    const row=document.createElement('div');
    const term=document.createElement('dt');
    term.textContent=label;
    const value=document.createElement('dd');
    value.textContent=priceText(amount);
    row.append(term,value);
    details.append(row);
   }
   section.append(holdingsArt('position',1024,642),button,details);
   section.insertAdjacentHTML('beforeend',receiptChart(item));
   data.append(section);
  });
  if(!held.length){
   const empty=document.createElement('p');
   empty.className='stock-holdings-empty';
   empty.textContent='暂无'+kind+'持仓。';
   data.append(empty);
  }

  const footer=document.createElement('div');
  footer.className='stock-holdings-footer';
  marketButton.className='stock-holdings-market-link';
  footer.append(holdingsArt('footer',1024,209,fund),marketButton);
  data.append(footer);
  data.style.display='block';
 }

 function showPosition(item,market,holdings){
  const sharesText=shares=>formatShares(item,shares);
  const p=position(item);
  if(!p.shares)return holdings();
  const data=page(item.name+' · '+item.kind+'持仓','',[
   ['当前价格',priceText(quoteFor(item.id).price)],['当前持有',sharesText(p.shares)],
   ['持仓市值',priceText(p.value)],['持仓成本',priceText(p.cost)],
   ['浮动盈亏',priceText(p.profit)],['平均买入价',priceText(p.cost/p.shares)]
  ],[['增仓',()=>trade(item,market,holdings,'add'),true],
   ['减仓',()=>trade(item,market,holdings,'sell'),false],
   ['全部卖出',()=>trade(item,market,holdings,'all'),false],
   ['定投设置',()=>openInvestSettings(item.id,()=>showPosition(item,market,holdings)),false],
   ['返回持仓',holdings,false]],holdings,item,true);
  if(data&&(item.kind==='基金'||illustratedStocks.has(item.id)))illustratePositionDetail(data,item);
 }

 function illustratePositionDetail(data,item,mode='position'){
  const adding=mode==='add';
  const reducing=mode==='reduce';
  const sellAll=mode==='sell-all';
  data.closest('.event').classList.add('finance-original','finance-approved-tall');
  const frame=document.createElement('div');
  frame.className=sellAll?'stock-buy-receipt-art stock-add-receipt-art fund-sell-all-art':reducing?'fund-reduce-art':adding?'stock-add-art':'stock-position-detail-art';
  if(adding&&item.kind==='基金'&&item.desc.length>29)frame.classList.add('fund-add-long-description');
  const directory=item.kind==='基金'?'assets/finance/fund-approved/':stockCardAssets;
  const asset=directory+(item.kind==='基金'?mode+'-revised.webp':
   (adding?'add-approved.webp':'position-approved.webp'));
  const [width,height]=sellAll?[1076,1462]:[1024,1536];
  const headerLayout=sellAll?'addReceipt':adding?'add':'position';
  frame.innerHTML=`<img class="finance-original-art" width="${width}" height="${height}" alt="" src="${asset}">
   <svg class="stock-approved-buy-paper" viewBox="0 0 ${width} ${height}" aria-hidden="true">${stockCardHeader(item,headerLayout)}</svg>`;
  if(!reducing&&!sellAll)frame.insertAdjacentHTML('beforeend',receiptChart(item));
  const values=document.createElement('div');
  values.className=sellAll?'stock-buy-receipt-values':'stock-position-detail-values';
  values.append(...data.querySelectorAll(':scope > .stat'));
  frame.append(values);
  data.replaceChildren(frame);
  data.style.display='block';
  return frame;
 }

 function saleParts(lots,shares){
  const parts=[];
  for(const lot of lots){
   if(shares<=0)break;
   const sold=Math.min(shares,lot.shares);
   const full=sold===lot.shares||lot.shares-sold<1e-10;
   const cost=full?lot.cost:roundCash(lot.cost*sold/lot.shares);
   parts.push({lot,sold,cost,full});
   shares-=sold;
  }
  return parts;
 }

 function stockCardHeader(item,layout){
  if(item.kind==='基金'){
   if(item.id==='blend')return '';
   const source='assets/finance/fund-redraw-20261209/'+item.id+'.png';
   const receipt=layout==='addReceipt';
   const title=receipt?'x="179" y="100" width="660" height="85"':'x="197" y="98" width="614" height="79"';
   const banner=receipt?'x="48" y="191" width="980" height="256"':'x="57" y="180" width="910" height="235"';
   return `<svg ${title} viewBox="183 78 650 85" preserveAspectRatio="none">
     <image href="${source}" width="1024" height="1536"/>
    </svg>
    <svg ${banner} viewBox="55 214 922 252" preserveAspectRatio="none">
     <image href="${source}" width="1024" height="1536"/>
    </svg>`;
  }
  if(item.id==='nova')return '';
  const source=stockCardAssets+item.id+'.png';
  const geometry={
   add:['x="197" y="98" width="614" height="79"','x="70" y="194" width="885" height="226"'],
   position:['x="197" y="98" width="614" height="79"','x="57" y="180" width="910" height="235"'],
   addReceipt:['x="179" y="100" width="660" height="85"','x="48" y="191" width="980" height="256"']
  };
  const [title,banner]=geometry[layout]||['x="136" y="93" width="614" height="82"','x="40" y="183" width="958" height="261"'];
  return `<svg ${title} viewBox="165 98 700 89" preserveAspectRatio="none">
      <image href="${source}" width="1024" height="1536"/>
    </svg>
    <svg ${banner} viewBox="50 192 923 266" preserveAspectRatio="none">
      <image href="${source}" width="1024" height="1536"/>
    </svg>`;
 }

 function illustrateApprovedBuy(data,item){
  data.closest('.event').classList.add('finance-original','finance-approved-tall');
  const frame=document.createElement('div');
  frame.className='stock-approved-buy-approved';
  const art=document.createElement('img');
  art.className='finance-original-art';
  art.src=stockCardAssets+'nova-reference.png?v=20261213-market-buttons1';
  art.alt='';
  art.width=1038;
  art.height=1515;

  // Expose the clean paper only where live ink differs from the approved art.
  const paper=document.createElement('template');
  paper.innerHTML=`<svg class="stock-approved-buy-paper" viewBox="0 0 1038 1515" aria-hidden="true">
    ${stockCardHeader(item)}
    <clipPath id="stockApprovedBuyLiveInk">
      <rect x="330" y="541" width="380" height="109"/>
      <rect data-field="date" x="584" y="27" width="236" height="52"/>
      <rect data-field="price" x="264" y="461" width="194" height="49"/>
      <rect data-field="change" x="809" y="461" width="167" height="49"/>
      <rect data-field="shares" x="902" y="683" width="83" height="44"/>
      <rect data-field="cash" x="778" y="731" width="207" height="44"/>
      <rect data-field="value" x="850" y="779" width="135" height="44"/>
      <rect data-field="cost" x="850" y="828" width="135" height="44"/>
      <rect data-field="profit" x="850" y="878" width="135" height="44"/>
      <rect data-field="amount" x="420" y="1017" width="198" height="49"/>
      <rect data-field="estimate" x="274" y="1083" width="502" height="89"/>
    </clipPath>
    <image href="${stockCardAssets}nova-approved.webp?v=20261213-clean-paper1" width="1038" height="1515" clip-path="url(#stockApprovedBuyLiveInk)"/>
  </svg>`;
  const chart=data.querySelector('.stock-chart');
  chart.querySelector('svg').setAttribute('preserveAspectRatio','none');
  frame.append(art,paper.content,chart);

  const setLiveInk=(field,element,showLive)=>{
   frame.querySelector('[data-field="'+field+'"]').toggleAttribute('hidden',!showLive);
   element.classList.toggle('stock-approved-buy-original-ink',!showLive);
  };
  setLiveInk('date',$('eventMonth'),state.month>=1);
  const sampleRows=[
   ['price','$100.00'],['shares','0 股'],['cash','$10,000.00'],['change','+0.00%'],
   ['value','$0.00'],['cost','$0.00'],['profit','$0.00']
  ];
  data.querySelectorAll(':scope > .stat').forEach((row,index)=>{
   const [field,sample]=sampleRows[index];
   const value=row.querySelector('.value');
   row.classList.add('stock-approved-buy-value','stock-approved-buy-value-'+index);
   setLiveInk(field,value,value.textContent!==sample);
   frame.append(row);
  });
  data.replaceChildren(frame);
  data.style.display='block';
  return {frame,setLiveInk};
 }

 function illustrateNovaReduce(data,form,item,price,position){
  const frame=document.createElement('div');
  frame.className='nova-reduce-reviewed';
  frame.innerHTML=`<img class="finance-original-art" width="1024" height="1536" alt=""
   src="${stockCardAssets}nova-reduce-reviewed.webp">`;
  const rows=[
   ['当前价格',priceText(price),'$100.00',54.6],
   ['当前持有',formatShares(item,position.shares),'3.05 股',59.5],
   ['持仓成本',priceText(position.cost),'$305.00',64.5],
   ['预计到账','','$100.00',75.2],
   ['预计剩余持有','','2.05 股',80.4]
  ];
  const setters=rows.map(([label,value,sample,top])=>{
   const field=document.createElement('span');
   field.className='nova-reduce-value';
   field.style.top=top+'%';
   frame.append(field);
   const update=text=>{
    field.textContent=text;
    field.setAttribute('aria-label',label+' '+text);
    field.classList.toggle('nova-reduce-sample',text===sample);
   };
   update(value);
   return update;
  });
  frame.append(form);
  data.closest('.event').classList.add('finance-original','finance-approved-tall');
  data.replaceChildren(frame);
  data.style.display='block';
  return (amount,remaining)=>{
   setters[3](amount);
   setters[4](remaining);
  };
 }

 function trade(item,market,holdings,mode){
  const sharesText=shares=>formatShares(item,shares);
  const shareLabel=item.kind==='基金'?'份额':'股数';
  const all=mode==='all',selling=all||mode==='sell',adding=mode==='add';
  const back=mode==='buy'?market:()=>showPosition(item,market,holdings);
  const reopen=()=>trade(item,market,holdings,mode);
  const owner=state, month=state.month, quote=quoteFor(item.id), price=quote.price;
  const p=position(item);
  if(selling&&!p.shares)return back();
  const title=mode==='buy'?item.name:(all?'全部卖出':selling?'减仓':'增仓')+' · '+item.name;
  const rows=[['当前价格',priceText(price)],['当前持有',sharesText(p.shares)]];
  const proceeds=roundCash(p.shares*price);
  if(!selling)rows.push(['可用现金',priceText(state.cash)]);
  if(all)rows.push(['预计到账',priceText(proceeds)],['预计实现盈亏',priceText(roundCash(proceeds-p.cost))],
   ['卖出后持有',sharesText(0)],['卖出后现金',priceText(roundCash(state.cash+proceeds))]);
  if(all&&item.id==='nova')rows.push(['持仓成本',priceText(p.cost)]);
  if(mode==='buy')rows.push(['较上月',signedPercent(price/quote.previous-1)],
   ['持仓市值',priceText(p.value)],['持仓成本',priceText(p.cost)],['浮动盈亏',priceText(p.profit)]);
  const artwork=mode==='buy'&&illustratedStocks.has(item.id);
  const confirm=all?'确认全部卖出':selling?'确认减仓':adding?'确认增仓':'确认买入';
  let input,estimate,done=false;
  const data=page(title,all?'成交后，这只'+item.kind+'的持仓将清空。':selling?'按买入顺序扣减持仓。':artwork?'':item.desc,rows,[[confirm,()=>{
   if(done||state!==owner)return;
   const current=position(item);
   if(state.month!==month||quoteFor(item.id).price!==price||current.shares!==p.shares||
    current.cost!==p.cost||current.lots.length!==p.lots.length||current.lots.some((lot,index)=>lot!==p.lots[index]))return reopen();
   const transaction=all?{amount:proceeds,shares:p.shares,parts:p.lots.map(lot=>({lot,full:true})),cost:p.cost}:read();
   if(!transaction)return;
   const {amount,shares,parts,cost}=transaction;
   const previous=structuredClone(state);
   if(selling){
    for(const part of parts){
     if(part.full)state.assets.splice(state.assets.indexOf(part.lot),1);
     else{
      part.lot.shares-=part.sold;
      part.lot.cost=roundCash(part.lot.cost-part.cost);
      part.lot.value=roundCash(part.lot.shares*price);
     }
    }
    state.cash=roundCash(state.cash+amount);
    (state.financeLedger??=[]).push({kind:'assetSale',month,amount,instrument:item.id,shares,price,cost});
   }else if(!buyUnits(item.id,amount))return;
   try{
    if(save()===false)throw Error('save failed');
   }catch{
    state=previous;
    reopen();
    $('eventDesc').textContent='交易未保存，请重试。';
    const notice=$('eventData').querySelector('.nova-sell-all-error');
    if(notice)notice.textContent=$('eventDesc').textContent;
    return;
   }
   done=true;
   showReceipt(item,market,holdings,mode,transaction,price);
  },true,!all],[mode==='buy'?'返回股票品种':'返回持仓',back,false],
   ...(mode==='buy'?[['取消',finish,false],['定投设置',()=>openInvestSettings(item.id,reopen),false]]:[])],back,item,true,item.kind,mode==='sell'?'reduce':mode);
  if(!data)return;
  if(all){
   if(item.kind==='基金')illustratePositionDetail(data,item,'sell-all');
   else if(item.id==='nova')illustrateNovaSale(data,'preview');
   return;
  }
  const approved=artwork?illustrateApprovedBuy(data,item):null;
  if(approved){
   const actions=$('actions');
   actions.firstElementChild.after(actions.lastElementChild);
  }
  const form=document.createElement('div');
  form.className='stock-form';
  form.innerHTML='<label for="stockTradeAmount">'+(selling?'本次卖出'+shareLabel:'本次投入金额')+'</label>'+
   '<input id="stockTradeAmount" type="number" inputmode="decimal" min="'+(selling?'0.000001':'0.01')+
   '" step="'+(selling?'0.000001':'0.01')+'"><p role="status"></p>';
  const addCard=adding&&(item.kind==='基金'||illustratedStocks.has(item.id))?illustratePositionDetail(data,item,'add'):null;
  const reduceCard=selling&&item.kind==='基金'?illustratePositionDetail(data,item,'reduce'):null;
  const novaReduce=mode==='sell'&&item.id==='nova'?illustrateNovaReduce(data,form,item,price,p):null;
  if(!novaReduce)(approved?.frame||addCard||reduceCard||data).append(form);
  input=form.querySelector('input');
  estimate=form.querySelector('p');
  input.value=selling?(p.shares>1?1:Math.floor(p.shares*500000)/1000000).toFixed(6):Math.max(0,Math.min(adding?100:200,state.cash)).toFixed(2);
  input.addEventListener('input',update);
  if(approved){
   input.addEventListener('focus',update);
   input.addEventListener('blur',update);
  }
  update();

  function read(){
   const value=input.valueAsNumber;
   if(!input.checkValidity()||!Number.isFinite(value)||value<=0)return null;
   if(!selling)return value<=state.cash?{amount:value,shares:value/price}:null;
   if(p.shares-value<=0.0000005)return null;
   const shares=value;
   const amount=roundCash(shares*price);
   if(amount<=0)return null;
   const parts=saleParts(p.lots,shares);
   const cost=roundCash(parts.reduce((sum,part)=>sum+part.cost,0));
   return {shares,amount,parts,cost};
  }
  function update(){
   const result=read();
   $('actions').firstElementChild.disabled=!result;
   if(approved){
    approved.setLiveInk('amount',input,input.value!=='200.00'||document.activeElement===input);
    const matchesSample=result?.shares===2&&p.shares===0&&roundCash(state.cash-result.amount)===9800;
    approved.setLiveInk('estimate',estimate,!matchesSample);
   }
   if(novaReduce){
    novaReduce(result?priceText(result.amount):'—',result?sharesText(p.shares-result.shares):'—');
    input.classList.toggle('nova-reduce-sample',input.valueAsNumber===1);
    if(result){
     estimate.textContent='预计实现盈亏 '+priceText(roundCash(result.amount-result.cost));
     return;
    }
   }
   if(!result){
    estimate.textContent=selling?'请输入小于当前持仓的'+shareLabel+'。清仓请使用「全部卖出」。':'请输入可负担且最多两位小数的正金额。';
    return;
   }
   const {amount,shares,cost}=result;
   if(reduceCard){
    estimate.replaceChildren(...[
     ['预计到账',priceText(amount)],
     ['减仓后持有',sharesText(p.shares-shares)],
     ['预计实现盈亏',priceText(roundCash(amount-cost))]
    ].map(([label,value])=>{
     const row=document.createElement('span');
     const caption=document.createElement('span');
     caption.className='fund-reduce-estimate-label';
     caption.textContent=label+' ';
     row.append(caption,value);
     return row;
    }));
    return;
   }
   if(artwork||addCard){
    estimate.replaceChildren(
     '预计买入 '+sharesText(shares)+' · 买入后持有 '+sharesText(p.shares+shares),
     document.createElement('br'),
     '买入后现金 '+priceText(roundCash(state.cash-amount))
    );
    return;
   }
   estimate.textContent=selling?
    '预计到账 '+priceText(amount)+' · 减仓后持有 '+sharesText(p.shares-shares)+' · 预计实现盈亏 '+priceText(roundCash(amount-cost)):
    '预计买入 '+sharesText(shares)+' · 买入后持有 '+sharesText(p.shares+shares)+' · 买入后现金 '+priceText(roundCash(state.cash-amount));
  }
 }

 function receiptChart(item){
  const prices=item.kind==='基金'?quoteFor(item.id).history.slice(-12):stockHistory(item).prices;
  const quotes=prices.map(entry=>entry.price);
  const low=Math.min(...quotes),high=Math.max(...quotes);
  const padding=Math.max((high-low)*.15,Math.abs(high)*.015,.01);
  const bottom=Math.max(0,low-padding),top=high+padding;
  const y=price=>119-96*(price-bottom)/(top-bottom);
  const x=index=>12+435*index/Math.max(1,quotes.length-1);
  const points=quotes.map((price,index)=>x(index).toFixed(1)+','+y(price).toFixed(1));
  const ticks=[top,(top+bottom)/2,bottom];
  return `<div class="stock-receipt-chart">
   <svg viewBox="0 0 620 140" role="img" aria-label="游戏月度行情，最新价 ${priceText(quotes.at(-1))}">
     ${ticks.map(price=>`<path class="stock-receipt-grid" d="M12 ${y(price)}H447"/>
       <text x="616" y="${y(price)}" dominant-baseline="central" text-anchor="end">${priceText(price)}</text>`).join('')}
     <polyline points="${points.join(' ')}"/>
     <circle cx="${x(quotes.length-1)}" cy="${y(quotes.at(-1))}" r="6"/>
   </svg>
  </div>`;
 }

 function illustrateStockReceipt(data,item,mode){
  const adjusted=mode!=='buy';
  data.closest('.event').classList.add('finance-original','finance-approved-tall');
  const frame=document.createElement('div');
  frame.className=adjusted?'stock-buy-receipt-art stock-add-receipt-art':'stock-buy-receipt-art';
  const fund=item.kind==='基金';
  const directory=fund?'assets/finance/fund-approved/':stockCardAssets;
  const [asset,width,height]=adjusted?[fund?(mode==='sell'?'reduce':'add')+'-receipt-revised.webp':'add-receipt-approved.webp',1076,1462]:
   ['receipt-approved.webp?v=20261213-receipt-chart1',1038,1515];
  frame.innerHTML=`<img class="finance-original-art" width="${width}" height="${height}" alt="" src="${directory}${asset}">
    <svg class="stock-approved-buy-paper" viewBox="0 0 ${width} ${height}" aria-hidden="true">${stockCardHeader(item,adjusted?'addReceipt':undefined)}</svg>`;

  frame.insertAdjacentHTML('beforeend',receiptChart(item));
  const values=document.createElement('div');
  values.className='stock-buy-receipt-values';
  const rows=data.querySelectorAll(':scope > .stat');
  for(const row of rows)values.append(row);
  const shareRows=mode==='sell'?[1,4]:[1];
  for(const index of shareRows){
   const shares=values.children[index].querySelector('.value');
   const unitLabel=document.createElement('span');
   unitLabel.textContent=unit(item);
   shares.replaceChildren(shares.textContent.slice(0,-1),unitLabel);
  }
  frame.append(values);
  data.replaceChildren(frame);
  data.style.display='block';
 }

 function illustrateNovaSale(data,stage){
  const preview=stage==='preview';
  const fullReceipt=stage==='all';
  const frame=document.createElement('div');
  frame.className='nova-reduce-receipt-reviewed';
  if(preview)frame.classList.add('nova-sell-all-reviewed');
  if(fullReceipt)frame.classList.add('nova-sell-all-receipt-reviewed');
  const asset=preview?'nova-sell-all-reviewed.webp':
   fullReceipt?'nova-sell-all-receipt-reviewed.webp':'nova-reduce-receipt-reviewed.webp';
  frame.innerHTML=`<img class="finance-original-art" width="1024" height="1536" alt=""
    src="${stockCardAssets}${asset}">`;
  const rows=[...data.querySelectorAll(':scope > .stat')];
  const ink=preview?[
   [0,'$100.00',52.55],[1,'3.05 股',57.7],[6,'$305.00',62.75],
   [2,'$305.00',67.9],[4,'0 股',73.1],[3,'$0.00',78.55]
  ]:fullReceipt?[
   [0,'$100.00',52.2],[1,'3.05 股',57.55],[2,'$305.00',62.9],
   [3,'$10,000.00',68.2],[4,'0 股',73.6],[5,'$0.00',79]
  ]:[
   [0,'$100.00',50.7],[1,'1 股',56.4],[2,'$100.00',62.1],
   [3,'$9,795.00',67.7],[4,'2.05 股',73.3],[5,'$0.00',79.1]
  ];
  for(const [index,sample,top] of ink){
   const row=rows[index];
   const value=row.querySelector('.value').textContent;
   row.classList.add('nova-reduce-receipt-value');
   row.style.top=top+'%';
   row.classList.toggle('nova-reduce-sample',value===sample);
   frame.append(row);
  }
  if(preview){
   rows[5].classList.add('nova-sell-all-cash');
   frame.append(rows[5]);
   const notice=document.createElement('p');
   notice.className='nova-sell-all-error';
   notice.setAttribute('role','status');
   frame.append(notice);
  }
  data.closest('.event').classList.add('finance-original','finance-approved-tall');
  data.replaceChildren(frame);
  data.style.display='block';
 }

 function showApprovedFundBuyReceipt(item,amount,price,shares,viewHoldings,market){
  const holding=position(item);
  const data=page('买入成功',item.name+' · 已记入收支账单',[
   ['成交价格',priceText(price)],['买入份额',formatShares(item,shares)],
   ['本次成交金额',priceText(amount)],['成交后现金',priceText(state.cash)],
   ['持仓市值',priceText(holding.value)],['浮动盈亏',priceText(holding.profit)]
  ],[['查看持仓',viewHoldings,true],['返回基金品种',market,false]],market,item,false);
  if(data)illustrateApprovedFundReceipt(data,item,false);
 }

 function illustrateApprovedFundReceipt(data,item,sold){
  const frame=document.createElement('div');
  frame.className='blend-buy-receipt-reviewed';
  if(sold)frame.classList.add('blend-all-receipt-reviewed');
  const art=sold?'blend-all-receipt-reviewed.webp':'blend-buy-receipt-reviewed.webp';
  frame.innerHTML=`<img class="finance-original-art" width="1024" height="1536" alt="" src="assets/finance/fund-approved/${art}">`;
  frame.querySelector('img').alt=item.name+' · 已记入收支账单';
  if(item.id!=='blend'){
   const title=document.createElement('span');
   title.className='approved-fund-receipt-name';
   title.classList.toggle('approved-fund-receipt-long-name',item.id==='income');
   title.textContent=item.name;
   const cover=title.cloneNode(true);
   cover.classList.add('approved-fund-receipt-cover');
   cover.setAttribute('aria-hidden','true');
   frame.append(title,cover);
  }
  const date=document.createElement('span');
  date.className='blend-buy-receipt-date';
  date.textContent=$('eventMonth').textContent;
  date.classList.toggle('nova-reduce-sample',date.textContent.replace(/\s/g,'')==='第1年·第1月');
  frame.append(date);
  frame.insertAdjacentHTML('beforeend',receiptChart(item));
  frame.querySelector('svg').setAttribute('viewBox','0 0 460 140');
  const examples=sold?['$100.00','5.05 份','$505.00','$9,695.00','0 份','$0.00']:
   ['$100.00','2 份','$200.00','$9,800.00','$200.00','$0.00'];
  const rowTops=sold?[58,62.5,67,71.5,76.1,80.7]:[59.1,63.55,68,72.45,76.95,81.45];
  data.querySelectorAll(':scope > .stat').forEach((row,index)=>{
   row.classList.add('nova-reduce-receipt-value');
   row.style.top=rowTops[index]+'%';
   row.classList.toggle('nova-reduce-sample',row.querySelector('.value').textContent===examples[index]);
   frame.append(row);
  });
  data.closest('.event').classList.add('finance-original','finance-approved-tall');
  data.replaceChildren(frame);
  data.style.display='block';
 }

 function showReceipt(item,market,holdings,mode,transaction,price){
  const {amount,shares,cost}=transaction;
  if(mode==='buy'||mode==='add'){
   const manage=()=>showPosition(item,market,holdings);
   const renderReceipt=mode==='buy'&&item.kind==='基金'
    ?(viewHoldings,back)=>showApprovedFundBuyReceipt(item,amount,price,shares,viewHoldings,back):undefined;
   return InvestmentReceipts.buy(item,amount,price,shares,manage,mode==='add'?manage:market,renderReceipt);
  }
  const p=position(item);
  const sharesText=shares=>formatShares(item,shares);
  const result=page(item.name,mode==='all'?'卖出成功 · 已记入收支账单':'减仓成功',[
   ['成交价格',priceText(price)],['卖出'+(item.kind==='基金'?'份额':'股数'),sharesText(shares)],
   ['实际到账',priceText(amount)],['成交后现金',priceText(state.cash)],
   ['剩余持有',sharesText(p.shares)],['实现盈亏',priceText(roundCash(amount-cost))]
  ],[[item.kind==='基金'?'管理基金持仓':'管理投资持仓',holdings,true],['返回'+item.kind+'品种',market,false]],holdings,item,true);
  if(result&&item.kind==='基金'&&mode==='all')illustrateApprovedFundReceipt(result,item,true);
  else if(result&&item.id==='nova')illustrateNovaSale(result,mode);
  else if(item.kind==='基金'&&mode==='sell'&&result)illustrateStockReceipt(result,item,mode);
  else result?.querySelector('.stock-header')?.classList.add('stock-receipt');
 }

 function showFundBuyReceipt(item,market,amount,price){
  const holdings=()=>showHoldings(market,'基金');
  showReceipt(item,market,holdings,'buy',{amount,shares:amount/price},price);
 }

 window.StockPages={open,showFundBuyReceipt,showFundHoldings:market=>showHoldings(market,'基金')};
})();
