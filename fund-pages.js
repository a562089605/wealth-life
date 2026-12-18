(function(){
 const items=()=>V26_INSTRUMENTS.filter(item=>item.kind==='基金');
 const positions={blend:'50.6%',treasuryfund:'64%',income:'77.8%'};
 const isFund=asset=>items().some(item=>item.id===asset.instrument);
 // The market artwork includes a room scene around the inner card.
 const marketCrop={x:68,y:116,width:888,height:1404};

 function icon(item){
  const img=document.createElement('span');
  img.className='fund-icon';
  img.setAttribute('aria-hidden','true');
  img.style.setProperty('--fund-icon-y',positions[item.id]);
  return img;
 }

 // Coordinates are measured on the confirmed 1024 × 1536 originals.
 function place(frame,node,x,y,width,height){
  node.classList.add('fund-art-overlay');
  const crop=frame.classList.contains('fund-market-floating')?marketCrop:{x:0,y:0,width:1024,height:frame.classList.contains('fund-buy-stacked')?1680:1536};
  Object.assign(node.style,{
   left:(x-crop.x)/crop.width*100+'%',top:(y-crop.y)/crop.height*100+'%',
   width:width/crop.width*100+'%',height:height/crop.height*100+'%'
  });
  frame.append(node);
 }

 function cardArt(id,anchor,build){
  const data=$('eventData');
  const actions=$('actions');
  const image=new Image(1024,1536);
  image.className='fund-card-original';
  image.alt='';
  image.src='assets/finance/fund-redraw-20261209/'+id+'.png';
  image.decode().then(()=>{
   if(!data.contains(anchor)||!data.closest('.event-active'))return;
   const frame=document.createElement('div');
   frame.className='fund-redraw';
   if(id!=='market')frame.classList.add('fund-buy-stacked');
   if(id==='market'){
    frame.classList.add('fund-market-floating');
    const {x,y,width,height}=marketCrop;
    frame.style.aspectRatio=width+'/'+height;
    Object.assign(image.style,{
     left:-x/width*100+'%',top:-y/height*100+'%',width:1024/width*100+'%'
    });
   }
   frame.append(image);
   const date=document.createElement('span');
   date.className='fund-art-date';
   date.textContent=$('eventMonth').textContent;
   place(frame,date,...(id==='market'?[586,131,247,35]:[556,40,305,45]));
   const close=document.createElement('button');
   close.type='button';
   close.className='fund-art-button';
   close.textContent='关闭';
   close.onclick=()=>$('eventClose').click();
   place(frame,close,...(id==='market'?[846,132,85,84]:[900,27,82,80]));
   build(frame,[...actions.children]);
   data.replaceChildren(frame);
  }).catch(()=>{}); // Keep the readable standard view if artwork is unavailable.
 }

 function action(frame,button,rect){
  button.className='fund-art-button';
  place(frame,button,...rect);
 }

 function marketArt(list,reopen){
  if(!list||list.children.length!==3||$('actions').children.length!==2)return;
  cardArt('market',list,(frame,buttons)=>{
   [...list.children].forEach((row,index)=>{
    const quote=document.createElement('span');
    quote.className='fund-art-market-quote';
    quote.append(row.querySelector('b'),row.querySelector('small'));
    row.setAttribute('aria-label',row.getAttribute('aria-label')+'，'+
     [...quote.children].map(node=>node.textContent).join('，'));
    row.replaceChildren(quote);
    action(frame,row,[92,[751,915,1081][index],840,151]);
   });
   frame.append(buttons[1]);
   const footer=window.FinancePages.assetFooter(frame,buttons[1],'基金',reopen,()=>StockPages.showFundHoldings(reopen));
   [...footer.children].forEach((button,index)=>{
    button.classList.add('fund-market-footer-button');
    if(index)button.setAttribute('aria-label',button.textContent);
    place(frame,button,...(index?[228,1387,568,98]:[228,1267,568,109]));
   });
   footer.remove();
  });
 }

 function buyArt(item,data){
  const panel=data.querySelector('.fund-buy-panel');
  cardArt(item.id,panel,(frame,buttons)=>{
   const price=panel.querySelector('.investment-price');
   const change=price.querySelector('span');
   change.textContent=change.textContent.replace('较上月','').trim();
   place(frame,price.querySelector('b'),250,480,280,60);
   place(frame,change,705,480,245,60);

   const graph=panel.querySelector('.wl-chart');
   graph.querySelector('path')?.remove();
   graph.setAttribute('preserveAspectRatio','none');
   place(frame,graph,129,580,765,185);
   const caption=panel.querySelector('.fund-chart-caption');
   place(frame,caption,135,759,754,42);
   panel.querySelectorAll('.wl-periods > span').forEach((period,index)=>{
    const value=document.createElement('span');
    value.textContent=period.lastChild.textContent;
    value.setAttribute('aria-label',period.firstChild.textContent+' '+value.textContent);
    place(frame,value,54+index*305,858,305,44);
   });
   panel.querySelectorAll('.fund-buy-holdings dd').forEach((value,index)=>{
    value.setAttribute('aria-label',value.previousElementSibling.textContent+' '+value.textContent);
    value.classList.add('fund-art-right');
    place(frame,value,272,920+index*42,665,42);
   });
   const input=panel.querySelector('#v26InvestAmount');
   input.setAttribute('aria-label','本次投入金额');
   place(frame,input,63,1107,899,50);
   panel.querySelectorAll('.fund-buy-estimate dd').forEach((value,index)=>{
    value.classList.add('fund-art-right');
    place(frame,value,260,1168+index*45,677,45);
   });
   const message=panel.querySelector('[data-invest-preview]');
   place(frame,message,60,1262,904,44);
   const footer=document.createElement('div');
   footer.className='fund-buy-footer';
   footer.append(...buttons);
   place(frame,footer,49,1310,926,335);
  });
 }

 function market(reopen){
  const data=$('eventData'),list=data.querySelector('.wl-mini-grid');
  const art=document.createElement('div');
  art.className='fund-art fund-approved-art fund-approved-market';
  art.setAttribute('aria-hidden','true');
  data.prepend(art);
  if(list){
   list.classList.add('fund-list');
   items().forEach((item,index)=>{
    const row=list.children[index];
    const illustration=document.createElement('img');
    illustration.className='fund-chooser-image';
    illustration.alt='';
    illustration.src='assets/finance/fund-approved/chooser-'+item.id+'.webp';
    row.prepend(illustration);
    row.onclick=event=>{
     event.stopPropagation();
     openInstrument(item.id,reopen);
    };
    row.querySelector('span:not(.fund-icon)').textContent='›';
   });
  }
  $('eventDesc').textContent='基金行情';
  const back=$('actions').lastElementChild;
  if(back&&window.modalReturn)back.textContent='返回储蓄与投资';
  if(back){
   const manage=document.createElement('button');
   manage.type='button';
   manage.textContent='管理基金持仓';
   manage.onclick=()=>FinancePages.assetLedger('基金',reopen,()=>StockPages.showFundHoldings(reopen));
   back.before(manage);
  }
  marketArt(list,reopen);
 }

 function decorateManagement(item,stage){
  const data=$('eventData');
  if(item)decorate('manage',item,undefined,stage==='position');
  else data.prepend(document.createElement('div'));

  const header=data.firstElementChild;
  header.classList.add('fund-header','fund-management-header','fund-stage-'+stage);
  const art=document.createElement('span');
  art.className='fund-approved-art fund-approved-'+stage;
  art.setAttribute('aria-hidden','true');
  if(!item)header.append(art);
  else if(stage!=='position'||item.id==='blend')header.querySelector('.fund-icon')?.replaceWith(art);
 }

 function decorate(stage,item,asset,showChart=true){
  if(!item)return;
  const header=document.createElement('div');
  header.className='fund-header';
  header.append(icon(item));
  const label=document.createElement('strong');
  label.textContent=stage==='buy'?'买入预览':stage==='sell'?'出售预览':item.name;
  header.append(label);
  if(asset){
   const shares=document.createElement('span');
   shares.textContent=(asset.shares||0).toLocaleString('en-US',{maximumFractionDigits:6})+' 份';
   header.append(shares);
  }
  const data=$('eventData');
  data.prepend(header);
  if(!showChart)return;
  const quotes=quoteFor(item.id);
  const history=quotes.history.slice(-13);
  const chart=document.createElement('div');
  chart.className='fund-chart';
  if(stage!=='buy'){
   chart.innerHTML=quoteChart({...quotes,history});
  }
  if(stage!=='buy')header.after(chart);
  const caption=document.createElement('small');
  caption.className='fund-chart-caption';
  caption.textContent=history.some(point=>point.simulatedOpening)?'近 12 个月 · 含开局前净值':
   history.length<2?'暂无足够月度记录':'月度净值';
  if(stage==='buy'){
   data.querySelector('.wl-chart')?.remove();
   const price=data.querySelector('.wl-quote > p');
   price?.insertAdjacentHTML('afterend',quoteChart({...quotes,history}));
  }
  const graph=data.querySelector('.wl-chart');
  graph?.after(caption);
  if(stage==='buy')buyArt(item,data);
 }

 const before=render;
 render=function(){
  before.apply(this,arguments);
  if(!state)return;
  $('assets')?.querySelectorAll('[data-sell]').forEach(button=>{
   const asset=state.assets[Number(button.dataset.sell)];
   if(!asset||!isFund(asset))return;
   const row=button.parentElement.parentElement;
   row.classList.add('fund-asset-row');
   const item=items().find(item=>item.id===asset.instrument);
   const title=row.firstElementChild;
   title.prepend(icon(item));
   const detail=title.querySelector('small');
   if(detail)detail.textContent='持有 '+(asset.shares||0).toLocaleString('en-US',{maximumFractionDigits:6})+
    ' 份 · 成本 '+priceText(asset.cost);
   const value=button.previousElementSibling;
   if(value)value.textContent=priceText(holdingValue(asset));
  });
 };
 function amountHint(value,cash,exceedsPrecision){
  if(!Number.isFinite(value)||value<=0)return '请输入大于 $0.00 的金额。';
  if(exceedsPrecision)return '金额最多保留两位小数。';
  if(value>cash)return '现金不足，请调低投入金额。';
  return '请输入有效的投入金额。';
 }

 window.FundPages={market,decorate,decorateManagement,isFund,amountHint};
})();
