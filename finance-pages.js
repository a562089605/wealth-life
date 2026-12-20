(function(){
 const art = './assets/finance/';
 const eventCard = $('eventTitle').closest('.event');
 let stopDetailScroll;
 function showDetailScroll(scroller){
  const rail=document.createElement('div');
  const thumb=document.createElement('span');
  rail.className='finance-detail-scroll';
  rail.setAttribute('aria-hidden','true');
  rail.append(thumb);
  eventCard.append(rail);
  const update=()=>{
   const max=scroller.scrollHeight-scroller.clientHeight;
   rail.hidden=max<=0;
   if(rail.hidden)return;
   const area=scroller.getBoundingClientRect(),card=eventCard.getBoundingClientRect();
   const height=Math.max(18,area.height*scroller.clientHeight/scroller.scrollHeight);
   rail.style.top=area.top-card.top+'px';
   rail.style.right=(card.right-area.right)+'px';
   rail.style.height=area.height+'px';
   thumb.style.height=height+'px';
   thumb.style.translate='0 '+((area.height-height)*scroller.scrollTop/max)+'px';
  };
  const observer=new ResizeObserver(update);
  observer.observe(scroller);
  scroller.addEventListener('scroll',update,{passive:true});
  const previousStop=stopDetailScroll;
  stopDetailScroll=()=>{
   previousStop?.();
   observer.disconnect();
   scroller.removeEventListener('scroll',update);
   rail.remove();
  };
  update();
 }
 const previousShow = showEvent;
 showEvent = function(...args){
  stopDetailScroll?.();
  stopDetailScroll=null;
  delete eventCard.dataset.etfDetail;
  eventCard.classList.remove('finance-reviewed-transaction');
  eventCard.style.removeProperty('--etf-history-art');
  eventCard.classList.remove('finance-original','finance-original-bills','finance-original-assets','finance-approved-tall','finance-approved-savings','finance-approved-debt','finance-approved-insurance','finance-home','dream-fund','finance-bill','finance-bill-current','finance-debt','finance-assets','finance-savings','finance-approved-emergency-overview','finance-approved-emergency-deposit','finance-approved-emergency-withdrawal','finance-emergency-compact','finance-emergency-ledger','finance-cd','finance-etf','finance-etf-share-history','finance-etf-history-art','finance-sp500','finance-etf-buy','finance-etf-receipt','finance-etf-sell','finance-etf-settings','finance-parchment','retirement-home-painted','retirement-home-withdrawals','retirement-overview','retirement-overview-full','retirement-option-painted','retirement-option-ira','retirement-option-planning','retirement-transaction');
  $('eventMonth').classList.remove('retirement-home-sample-date','emergency-compact-printed');
  $('eventData').removeAttribute('tabindex');
  $('eventData').removeAttribute('aria-label');
  return previousShow(...args);
 };

 function positionActions(tiles,frameWidth,frameHeight){
   const buttons=$('actions').children;
   tiles.forEach(([, ,x,y,width,height],index)=>{
    const style=buttons[index].style;
    style.left=x/frameWidth*100+'%';
    style.top=y/frameHeight*100+'%';
    style.width=width/frameWidth*100+'%';
    style.height=height/frameHeight*100+'%';
   });
  }

 function approvedTallCard(kind,content,targets,background){
  eventCard.classList.add('finance-original','finance-approved-tall','finance-approved-'+kind);
  const data=$('eventData');
  data.style.display='block';
  background??=kind.startsWith('emergency-')?art+'emergency-20261209/'+kind.slice(10)+'.png':kind==='savings'?'assets/confirmed-20261128/finance-savings.webp':art+kind+'-approved.webp';
  data.innerHTML='<img class="finance-original-art" src="'+background+'" width="1024" height="1536" alt="">'+content;
  positionActions(targets.map(box=>[null,null,...box]),1024,1536);
  if(kind==='insurance'||kind==='debt'){
   // The captions are printed on these two cards. Keep accessible labels on the hit targets.
   for(const button of $('actions').children){
    button.setAttribute('aria-label',button.textContent.trim());
    button.textContent='';
   }
  }
  data.querySelectorAll('.finance-original-scroll').forEach(showDetailScroll);
 }

 function reviewedPosition([x,y,w,h]){
  return `left:${x/10.24}%;top:${y/15.36}%;width:${w/10.24}%;height:${h/15.36}%`;
 }

 function reviewedText(rect,value,label='',extra=''){
  return `<span class="finance-reviewed-value ${extra}" style="${reviewedPosition(rect)}"${label?' aria-label="'+batchEscape(label+' '+value)+'"':''}>${batchEscape(value)}</span>`;
 }

 function reviewedCard(file,dateRect,content,targets){
  eventCard.classList.add('finance-reviewed-transaction');
  const date=$('eventMonth').textContent.trim();
  const dateClass='finance-reviewed-date'+(date.replace(/\s/g,'')==='第1年·第1月'?' finance-reviewed-sample-date':'');
  approvedTallCard('reviewed-transaction',reviewedText(dateRect,date,'',dateClass)+content,targets,
   art+'reviewed-20261214/'+file+'.webp');
 }

 function illustratedBillInsurance(total){
  const targets=[[52,606,450,280],[520,606,452,280],[52,904,450,293],[520,904,452,293]];
  if(total>0)targets.push([68,1232,884,128]);
  targets.push([68,1377,884,119]);
  reviewedCard('bill-insurance',[352,174,320,53],
   reviewedText([620,487,329,82],priceText(total),'本月待付保费','finance-reviewed-green')+
   (total>0?'':'<span class="finance-reviewed-value" style="'+reviewedPosition([63,1225,899,142])+'"></span>'),targets);
 }

 function illustratedAutoQuote(monthly,due){
  reviewedCard('auto-quote',[330,319,370,59],
   reviewedText([650,1028,305,73],priceText(monthly),'月保费')+
   reviewedText([650,1123,305,73],priceText(due),'本次应付')+
   reviewedText([533,1263,313,86],priceText(due),'','finance-reviewed-gold'),
   [[49,1247,923,124],[49,1390,923,111]]);
 }

 const retirementReview={
  '401(k)':{
   withdrawal:'401k-withdrawal',receipt:'401k-receipt',
   date:[330,188,354,56],balance:[515,779,381,88],input:[69,1004,611,80],
   all:[702,995,264,94],incoming:[646,1137,310,64],remaining:[635,1227,321,67],
   message:[65,1101,899,28],actions:[[43,1353,457,130],[520,1353,461,130]],
   receiptDate:[299,267,425,62],receiptAmounts:[[531,909,437,109],[580,1072,388,82],[570,1195,399,84]],
   receiptBack:[51,1326,920,151]
  },
  IRA:{
   withdrawal:'ira-withdrawal',receipt:'ira-receipt',
   date:[308,213,403,57],balance:[648,838,326,69],input:[67,1020,612,79],
   all:[709,1012,265,95],incoming:[665,1158,309,68],remaining:[620,1252,354,68],
   message:[62,1113,911,28],actions:[[41,1364,459,128],[520,1364,464,128]],
   receiptDate:[299,273,425,64],receiptAmounts:[[586,940,385,93],[581,1080,389,75],[571,1194,399,73]],
   receiptBack:[63,1326,897,150]
  }
 };

 function illustratedInsurance(total){
  const hasDue=total>0;
  const targets=[[38,741,468,233],[518,741,468,233],[38,986,468,229],[518,986,468,229]];
  if(hasDue)targets.push([40,1236,943,148]);
  targets.push([266,1399,493,106]);
  approvedTallCard('insurance',
   '<strong class="finance-original-amount finance-approved-premium" aria-label="本月待付保费">'+priceText(total)+'</strong>'+
   (hasDue?'':'<span class="finance-approved-paid" aria-hidden="true"></span>'),targets);
 }

 const assetLedgerTitles={股票:'我的股票',基金:'我的基金',ETF:'我的 ETF',黄金:'我的黄金',债券:'我的债券',房产:'我的房产',应急金:'我的应急金',退休账户:'我的退休账户'};
 function autoInvestSummary(lots,records,journal){
  const bought=records.filter(entry=>entry.status==='已买入'&&Number.isFinite(entry.amount));
  const key=entry=>JSON.stringify([entry.instrument,entry.month]);
  const purchases=new Map();
  for(const entry of bought){
   const monthKey=key(entry);
   purchases.set(monthKey,(purchases.get(monthKey)||0)+entry.amount);
  }
  const otherPurchases=new Set(journal.filter(entry=>['investmentBuy','dividendReinvest'].includes(entry.kind)).map(key));
  const legacyGroups=new Map();
  const held=lots.filter(lot=>lot.purchaseKind==='autoInvest');
  for(const lot of lots){
   if(lot.purchaseKind||!Number.isInteger(lot.entryMonth)||!lot.instrument)continue;
   const monthKey=key({instrument:lot.instrument,month:lot.entryMonth});
   if(!purchases.has(monthKey))continue;
   const group=legacyGroups.get(monthKey)||[];
   group.push(lot);
   legacyGroups.set(monthKey,group);
  }
  let partial=false;
  for(const [monthKey,group] of legacyGroups){
   const cost=roundCash(group.reduce((total,lot)=>total+(lot.cost||0),0));
   // Old saves did not store the purchase source. Mixed months cannot be attributed safely.
   if(otherPurchases.has(monthKey)||cost>purchases.get(monthKey))partial=true;
   else held.push(...group);
  }
  const invested=roundCash(bought.reduce((total,entry)=>total+entry.amount,0));
  const cost=roundCash(held.reduce((total,lot)=>total+(lot.cost||0),0));
  const value=roundCash(held.reduce((total,lot)=>total+holdingValue(lot),0));
  const profit=roundCash(value-cost);
  const rows=[['累计定投本金',priceText(invested)],['当前持仓成本',priceText(cost)],
   ['当前市值',priceText(value)],['浮动盈亏',(profit>0?'+':'')+priceText(profit)]];
  const summary=document.createElement('section');
  summary.className='auto-invest-summary';
  summary.innerHTML='<h3>定投小结</h3><dl>'+rows.map(([label,amount])=>
   '<div><dt>'+label+'</dt><dd>'+batchEscape(amount)+'</dd></div>').join('')+'</dl>'+
   '<p>浮动盈亏为当前市值减去当前持仓成本，不含已卖出盈亏和分红。'+
   (partial?'旧存档中无法区分来源的持仓未纳入。':'')+'</p>';
  return summary;
 }

 function assetLedger(kind,back,manage){
  const title=assetLedgerTitles[kind];
  const instruments=V26_INSTRUMENTS.filter(item=>kind==='黄金'?item.id==='gold':item.kind===kind);
  const names=new Map(instruments.map(item=>[item.id,item.name]));
  const lots=state.assets.filter(asset=>names.has(asset.instrument)||(!asset.instrument&&asset.category===kind)||
   (kind==='债券'&&asset.kind==='bond')||(kind==='房产'&&asset.kind==='rental'));
  const moneyIf=value=>Number.isFinite(value)?priceText(value):'—';
  const monthLabel=month=>Number.isInteger(month)&&month>=0?'第 '+(Math.floor(month/12)+1)+' 年 · 第 '+(month%12+1)+' 月':'日期未记录';
  const row=(name,value,details='')=>'<div class="cd-ledger-row"><span class="cd-ledger-row-head"><strong>'+batchEscape(name)+'</strong><strong>'+batchEscape(value)+'</strong></span>'+details+'</div>';
  const note=text=>'<span class="cd-ledger-row-date">'+batchEscape(text)+'</span>';
  const empty=text=>'<p class="cd-ledger-empty">'+text+'</p>';
  const holdings=kind==='应急金'?row('应急金余额',moneyIf(state.emergencyFund||0)):
   kind==='退休账户'?row('401(k) 余额',moneyIf(state.retirement?.k401Balance||0))+row('IRA 余额',moneyIf(state.retirement?.iraBalance||0)):
   lots.map(asset=>row(names.get(asset.instrument)||asset.name||kind,moneyIf(asset.value??asset.face??asset.cost),
    note('成本 '+moneyIf(asset.cost)+(Number.isFinite(asset.shares)?' · '+asset.shares.toFixed(6)+' 份':''))+
    (Number.isInteger(asset.maturesAt)?note(cdMaturityLabel(asset.maturesAt)+'到期'):Number.isInteger(asset.entryMonth)?note('买入于 '+monthLabel(asset.entryMonth)):''))).join('')||empty('暂无持仓');
  const supportsPlans=instruments.some(supportsAutoInvest);
  const plans=instruments.filter(item=>state.autoInvest?.[item.id]?.amount>0)
   .map(item=>row(item.name,moneyIf(state.autoInvest[item.id].amount)+' / 月')).join('');
  const journal=state.financeLedger||[];
  const autoRows=journal.filter(entry=>entry.kind==='autoInvest'&&names.has(entry.instrument))
   .map(entry=>({...entry,status:'已买入'}));
  const settlements=[...(state.history||[])];
  if(state.lastSettlement&&!settlements.some(entry=>entry.month===state.lastSettlement.month))settlements.push(state.lastSettlement);
  for(const settlement of settlements){
   for(const entry of settlement.autoPurchases||[]){
    if(!names.has(entry.instrument))continue;
    const month=settlement.month-1;
    if(entry.status==='purchased'&&autoRows.some(row=>row.instrument===entry.instrument&&row.month===month))continue;
    autoRows.push({...entry,month,status:entry.status==='purchased'?'已买入':'现金不足 · 已跳过'});
   }
  }
  const auto=autoRows.sort((a,b)=>b.month-a.month).map(entry=>row(names.get(entry.instrument),
   (entry.status==='已买入'?'':'计划 ')+moneyIf(entry.amount),note(monthLabel(entry.month)+' · '+entry.status))).join('');
  const ledgerKinds=kind==='应急金'?{emergencyTransfer:'转入应急金',emergencyWithdrawal:'应急金转回现金'}:
   kind==='退休账户'?{retirementWithdrawal:'退休账户提款',iraTransfer:'投入 IRA'}:null;
  const transactions=ledgerKinds?journal.filter(entry=>Object.hasOwn(ledgerKinds,entry.kind)).slice().reverse()
   .map(entry=>row(ledgerKinds[entry.kind],moneyIf(entry.amount),note(monthLabel(entry.month)+(entry.account?' · '+entry.account:'')))).join(''):'';
  const backLabel=({ETF:'返回 ETF 品种',股票:'返回股票品种',基金:'返回基金品种',黄金:'返回黄金',债券:'返回政府债券',房产:'返回房产投资',应急金:'返回应急金',退休账户:'返回退休账户'})[kind];
  showEvent('资产明细',title,'',[],[[backLabel,back,false]]);
  if($('eventTitle').textContent!==title)return;
  window.modalReturn=back;
  if(kind==='应急金'){
   const balance=state.emergencyFund||0;
   const printed=balance===124.75?' emergency-compact-printed':'';
   approvedTallCard('emergency-ledger',
    '<div class="emergency-ledger-balance'+printed+'" aria-label="应急金余额">'+priceText(balance)+'</div>'+
    '<div class="finance-original-scroll emergency-ledger-records" role="region" aria-label="资金记录" tabindex="0">'+
     (transactions||empty('暂无资金记录'))+'</div>',
    [[199,1282,628,198]],art+'emergency-compact/ledger.webp');
   eventCard.classList.add('finance-emergency-compact','finance-emergency-ledger');
   return;
  }
  const summary=ledgerKinds?'':'<div class="cd-ledger-summary"><span>持有 '+lots.length+' 笔</span><strong>总市值 '+priceText(lots.reduce((sum,asset)=>sum+(asset.value??asset.face??asset.cost??0),0))+'</strong></div>';
  const ledger=document.createElement('section');
  ledger.className='cd-ledger';
  const holdingDetails=kind==='黄金'&&lots.length>2
   ?'<div class="gold-ledger-scroll-wrap"><div class="gold-ledger-holdings-scroll" role="region" aria-label="当前持仓明细" tabindex="0">'+holdings+'</div><div class="gold-ledger-scroll-track" aria-hidden="true"><span></span></div></div>'
   :holdings;
  ledger.innerHTML=summary+'<h3 class="asset-ledger-holdings-title"><span>当前持仓</span></h3>'+holdingDetails+
   (supportsPlans?'<h3 class="asset-ledger-plan-title"><span>当前定投计划</span></h3>'+(plans||empty('暂无启用的定投计划'))+'<h3 class="asset-ledger-history-title"><span>定投执行记录</span></h3>'+(auto||empty('暂无定投执行记录')):'')+
   (ledgerKinds?'<h3 class="asset-ledger-history-title"><span>资金记录</span></h3>'+(transactions||empty('暂无资金记录')):'');
  if(manage){
   const control=document.createElement('button');
   control.type='button';
   control.className='asset-ledger-manage';
   control.textContent='管理持仓 ›';
   control.onclick=manage;
   const next=ledger.querySelector('.asset-ledger-plan-title');
   ledger.insertBefore(control,next);
  }
  if(kind==='黄金')ledger.classList.add('my-gold-floating');
  mountAssetLedger(ledger,title);
  if(supportsPlans){
   const summary=autoInvestSummary(lots,autoRows,journal);
   if(kind==='黄金'){
    const panel=document.createElement('div');
    panel.className='my-gold-summary-band';
    panel.append(summary);
    ledger.querySelector('.my-gold-overview-art').after(panel);
   }
   else ledger.querySelector('.asset-ledger-plan-title').before(summary);
  }
  bindDetailScroll(ledger);
 }
 function bindDetailScroll(root){
  for(const scroll of root.querySelectorAll('.gold-ledger-holdings-scroll')){
   const track=scroll.nextElementSibling;
   const thumb=track.firstElementChild;
   const update=()=>{
    const {clientHeight,scrollHeight,scrollTop}=scroll;
    track.hidden=scrollHeight<=clientHeight;
    if(track.hidden)return;
    thumb.style.height=(clientHeight/scrollHeight*100)+'%';
    thumb.style.top=(scrollTop/scrollHeight*100)+'%';
   };
   scroll.addEventListener('scroll',update,{passive:true});
   update();
  }
 }
 function mountAssetLedger(ledger,title){
  const banner=document.createElement('div');
  banner.className='asset-ledger-vignette';
  banner.setAttribute('aria-hidden','true');
  const heading=document.createElement('span');
  heading.className='asset-ledger-vignette-title';
  heading.textContent=title;
  banner.append(heading);
  ledger.classList.add('asset-ledger');
  ledger.prepend(banner);
  const back=$('actions').lastElementChild;
  back.classList.add('asset-ledger-card-back');
  if(ledger.classList.contains('my-gold-floating')){
   const artwork=document.createElement('img');
   artwork.className='my-gold-ledger-art';
   artwork.src='assets/finance/gold-approved/my-gold-painted.webp';
   artwork.alt='';
   const artworkWindow=document.createElement('div');
   artworkWindow.className='my-gold-overview-art';
   artworkWindow.append(artwork);
   const date=document.createElement('span');
   date.className='my-gold-date';
   date.textContent=$('eventMonth').textContent;
   banner.prepend(date);
   ledger.prepend(artworkWindow);
   const summary=ledger.querySelector('.cd-ledger-summary');
   const count=summary.firstElementChild;
   summary.replaceChildren(Object.assign(document.createElement('span'),{textContent:'持仓市值'}),summary.lastElementChild,
    Object.assign(document.createElement('span'),{textContent:'持有笔数'}),count);
   count.textContent=count.textContent.replace('持有 ','');
   summary.children[1].textContent=summary.children[1].textContent.replace('总市值 ','');
   const holdingsTitle=ledger.querySelector('.asset-ledger-holdings-title');
   const holdings=holdingsTitle.nextElementSibling;
   const list=document.createElement('div');
   list.className='my-gold-lot-panel';
   holdings.before(list);
   list.append(holdingsTitle);
   while(list.nextElementSibling?.matches('.gold-ledger-scroll-wrap,.cd-ledger-row,.cd-ledger-empty')){
    list.append(list.nextElementSibling);
   }
   const plansTitle=ledger.querySelector('.asset-ledger-plan-title');
   const historyTitle=ledger.querySelector('.asset-ledger-history-title');
   const schedule=document.createElement('div');
   schedule.className='my-gold-schedule-panel';
   plansTitle.before(schedule);
   while(schedule.nextElementSibling){
    schedule.append(schedule.nextElementSibling);
   }
   ledger.querySelectorAll('.gold-ledger-holdings-scroll .cd-ledger-row').forEach((row,index)=>{
    row.querySelector('.cd-ledger-row-head strong').textContent='第 '+(index+1)+' 笔';
   });
   const close=document.createElement('button');
   close.className='my-gold-close';
   close.type='button';
   close.setAttribute('aria-label','关闭');
   close.textContent='×';
   close.onclick=()=>$('eventClose').click();
   const history=historyTitle;
   if(history&&history.nextElementSibling?.classList.contains('cd-ledger-row')){
    const list=document.createElement('div');
    list.className='my-gold-auto-history';
    list.tabIndex=0;
    list.setAttribute('role','region');
    list.setAttribute('aria-label','定投执行记录');
    while(history.nextElementSibling?.classList.contains('cd-ledger-row')){
     list.append(history.nextElementSibling);
    }
    history.after(list);
   }
   const content=document.createElement('div');
   content.className='my-gold-paper-content';
   content.append(summary,list,schedule,back);
   ledger.append(content,close);
  }
  const data=$('eventData');
  data.replaceChildren(ledger);
  data.style.display='block';
 }
 function assetFooter(container,backButton,kind,reopen,manage){
  const footer=document.createElement('div');
  footer.className='asset-ledger-footer';
  const entry=document.createElement('button');
  entry.type='button';
  entry.textContent=assetLedgerTitles[kind];
  entry.onclick=()=>assetLedger(kind,reopen,manage);
  if(backButton){
   backButton.className='';
   backButton.removeAttribute('style');
   backButton.textContent='返回储蓄与投资';
   backButton.removeAttribute('aria-label');
   backButton.replaceWith(footer);
   footer.append(entry,backButton);
  }else{
   footer.append(entry);
   container.append(footer);
  }
  return footer;
 }

 function renderCD(holdings){
  eventCard.classList.add('finance-cd');
  const values=$('eventData');
  const cash='<span class="cd-cash"><span class="cd-reader-label">可用现金 </span>'+priceText(state.cash)+'</span>';
  const quotes=CD_TERMS.map((months,index)=>{
   const rate=cdRate(months);
   const total=roundCash(CD_PRINCIPAL+CD_PRINCIPAL*rate*months/12);
   return '<div class="cd-quote cd-quote-'+index+'"><span class="cd-rate">'+(rate*100).toFixed(2)+
    '%</span><span class="cd-total">'+priceText(total)+'</span></div>';
  });
  const principal=holdings.reduce((sum,asset)=>sum+asset.cost,0);
  values.innerHTML=cash+quotes.join('')+'<div class="cd-holdings-summary">持有 '+holdings.length+' 笔 · 本金 '+priceText(principal)+'</div>';
  values.style.display='block';
  const actions=$('actions');
  const buttons=[...actions.children];
  const back=buttons.pop();
  const tiles=[
   [null,null,149,640,226,316],[null,null,385,640,224,316],[null,null,617,640,227,316]
  ];
  positionActions(tiles,1024,1536);
  buttons.slice(0,3).forEach((button,index)=>{
   const months=CD_TERMS[index];
   const rate=cdRate(months);
   button.classList.add('cd-hotspot');
   button.setAttribute('aria-description','固定年利率 '+(rate*100).toFixed(2)+'%，到期 '+priceText(roundCash(CD_PRINCIPAL+CD_PRINCIPAL*rate*months/12)));
  });
  const footer=document.createElement('div');
  footer.className='cd-footer';
  for(const button of [buttons[3],back]){
   button.setAttribute('aria-label',button.textContent.trim());
   button.textContent='';
   footer.append(button);
  }
  actions.append(footer);
 }

 function open(openWealth,showAssets=false,goldBack){
  function page(title, rows, actions, back=home){
   showEvent('财务',title,'',rows,[...actions,['返回财务',back,false]]);
   if($('eventTitle').textContent===title)window.modalReturn=back;
  }

  function home(){
   const dream=DreamGoals.selected(state);
   showEvent('财务','财务','',[],[
    ['收支账单',bills,false],
    ['资产总览',assets,false],
    ['储蓄与投资',savings,false],
    ['银行贷款与债务',debt,false],
    ['保险与保障',insurance,false],
    ['返回房屋',openRoom,false],
    ...(dream?[['梦想金',()=>openDreamFund(home),false]]:[])
   ]);
   if($('eventTitle').textContent!=='财务')return;
   window.modalReturn=openRoom;
   eventCard.classList.add('finance-home');
   const data=$('eventData');
   data.innerHTML='<img class="finance-home-art" src="assets/confirmed-20261128/finance-home-unlettered.webp" width="1024" height="1536" alt="">';
   const year=Math.floor(state.month/12)+1,month=state.month%12+1;
   const date=document.createElement('span');
   date.className='finance-home-date';
   date.textContent=`第${year}年 · 第${month}月`;
   data.append(date);
   for(const [index,button] of Array.from($('actions').children).entries()){
    if(index===5)continue;
    const label=document.createElement('span');
    label.className='finance-home-tile-label';
    label.textContent=button.textContent;
    button.replaceChildren(label);
   }
   data.style.display='block';
  }

  function lines(rows){
   return '<dl class="finance-bill-lines">'+rows.map(([label,amount,context])=>
    '<div><dt>'+batchEscape(label)+(context?'<small>'+batchEscape(context)+'</small>':'')+
    '</dt><dd>'+batchEscape(typeof amount==='number'?priceText(amount):amount)+'</dd></div>').join('')+'</dl>';
  }

  function section(title,rows,empty='暂无明细',headingArt=''){
   const heading=headingArt&&headingArt!=='scroll'?'<h3 class="finance-asset-heading"><img src="'+art+'asset-'+headingArt+'.webp" alt="'+title+'"></h3>':'<h3>'+title+'</h3>';
   return '<section class="finance-bill-section">'+heading+
    (rows.length?(headingArt==='scroll'&&rows.length>2
     ?'<div class="gold-ledger-scroll-wrap"><div class="gold-ledger-holdings-scroll" role="region" aria-label="'+batchEscape(title)+'" tabindex="0">'+lines(rows)+'</div><div class="gold-ledger-scroll-track" aria-hidden="true"><span></span></div></div>'
     :lines(rows)):'<p>'+empty+'</p>')+'</section>';
  }

  function illustration(name){
   return '<img src="'+art+'bill-'+name+'.webp" alt="">';
  }

  function highlight(label,amount,image,extra=''){
   return '<div class="finance-bill-highlight '+extra+'">'+illustration(image)+
    '<div><span>'+label+'</span><strong>'+priceText(amount)+'</strong></div></div>';
  }

  function detailRows(entries){
   return entries.map(row=>[row.label,row.uncategorized&&!row.reconciliation?priceText(row.amount)+'（方向未标注）':
    (row.amount>0?'+':'')+priceText(row.amount),row.context]);
  }

  function drawBill(content){
   eventCard.classList.add('finance-bill');
   const data=$('eventData');
   data.innerHTML=content;
   data.style.display='block';
   data.tabIndex=0;
   data.setAttribute('aria-label','账单明细，可纵向滚动');
   const options=Array.from($('actions').children).slice(0,-1);
   if(options.length){
    const group=document.createElement('div');
    group.className='finance-bill-options';
    group.append(...options);
    data.append(group);
   }
   eventCard.scrollTop=0;
   data.scrollTop=0;
  }

  function forecastInvestingCash(metrics){
   const closingMonth=state.month+1;
   const maturities=[];
   const reinvestments=[];
   const purchases=[];
   const skipped=[];
   let cash=roundCash(state.cash+metrics.remainingCF);
   const distributions=expectedETFDistributions();
   const dividendTotal=distributions.reduce((sum,[,amount])=>sum+amount,0);
   const bonds=state.assets.filter(asset=>asset.kind==='bond');
   const bondInterest=bonds.reduce((sum,asset)=>sum+roundCash(asset.face*asset.coupon/12),0);
   // The recurring forecast includes these amounts. Apply them in settlement order.
   cash=roundCash(cash-dividendTotal-bondInterest);
   for(const asset of state.assets){
    if(asset.kind!=='cd'||!(asset.maturesAt<=closingMonth))continue;
    const amount=roundCash(asset.cost+(asset.interestAccrued||0)+asset.cost*asset.rate/12);
    maturities.push(['定期存款到期本息',amount,asset.name]);
    cash=roundCash(cash+amount);
   }
   for(const [id,amount] of distributions){
    cash=roundCash(cash+amount);
    if((state.dividendReinvest??true)&&cash>=amount){
     const name=V26_INSTRUMENTS.find(item=>item.id===id)?.name||id;
     reinvestments.push(['预计分红再投资',amount,name]);
     cash=roundCash(cash-amount);
    }
   }
   cash=roundCash(cash+bondInterest);
   for(const asset of bonds){
    if(!(asset.maturesAt<=closingMonth))continue;
    maturities.push(['债券到期还本',asset.face,asset.name]);
    cash=roundCash(cash+asset.face);
   }
   for(const [id,plan] of activeAutoInvestPlans()){
    const name=V26_INSTRUMENTS.find(item=>item.id===id)?.name||id;
    if(plan.amount>cash){
     skipped.push(['预计跳过定投',priceText(plan.amount),name+' · 现金不足']);
     continue;
    }
    const amount=roundCash(plan.amount);
    purchases.push(['预计定投',amount,name]);
    cash=roundCash(cash-amount);
   }
   return {cash,maturities,expenses:[...reinvestments,...purchases],skipped};
  }

  function overviewSection(key,title,label,content,total,icons){
   const ornaments=icons.map(icon=>'<i class="overview-icon '+icon+'"></i>').join('');
   const iconGroup='<span class="section-icons" aria-hidden="true">'+ornaments+'</span>';
   const heading=key==='income'||key==='expenses'?iconGroup+title:title+iconGroup;
   return '<section class="asset-block '+key+'"><h2>'+heading+'</h2>'+
    '<div class="asset-rows">'+content+'</div><div class="total"><span>'+label+'合计</span><strong>'+
    priceText(total)+'</strong></div></section>';
  }
  function overviewCard(kind,content){
   const data=$('eventData'),bills=kind==='bills';
   const title=batchEscape($('eventTitle').textContent),month=batchEscape($('eventMonth').textContent);
   const scenePath=kind==='emergency'?art+'emergency-approved-20261208.webp':
    'assets/confirmed-20261128/finance-'+(bills?'ledger':'assets')+'-character.webp';
   const scene='<img class="scene" src="'+scenePath+'" alt="">';
   data.style.display='block';
   const approved=kind==='bills'||kind==='assets';
   const header=approved
    ?'<header class="approved-overview-header"><img src="assets/finance/overview-approved/'+kind+'.webp" alt=""><div class="overview-month">'+month+'</div></header>'
    :'<h1 aria-hidden="true">'+title+'</h1><div class="overview-month">'+month+'</div>'+scene;
   data.innerHTML='<div class="finance-overview '+(bills?'bill':kind==='emergency'?'emergency':'asset')+'-overview'+
    (approved?' approved-overview approved-overview-'+kind:'')+'">'+header+content+'</div>';
   if(kind==='assets')bindDetailScroll(data);
   eventCard.scrollTop=0;
  }
  function mountOverviewPrint(kind,fields,region,inputs){
   const data=$('eventData'),original=data.firstElementChild;
   const artImage=original.querySelector('.approved-overview-header img');
   artImage.decode().then(()=>{
    if(data.firstElementChild!==original||!eventCard.classList.contains('event-active'))return;
    const print=document.createElement('section');
    print.className='finance-overview-print finance-overview-print-'+kind;
    print.setAttribute('aria-label',$('eventTitle').textContent);
    const image=artImage.cloneNode();
    print.append(image);
    function place(node,[x,y,w,h]){
     node.classList.add('overview-print-slot');
     Object.assign(node.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'});
     print.append(node);
    }
    function field(value,sample,bounds,style=''){
     const node=document.createElement('span');
     node.textContent=value;
     node.className='overview-print-value '+style;
     if(value.replace(/\s/g,'')===sample.replace(/\s/g,''))node.classList.add('overview-print-matches');
     place(node,bounds);
    }
    field($('eventMonth').textContent,'第2年 · 第6月',[31,5.9,38,3],'overview-print-date');
    fields.forEach(([value,sample,bounds,style])=>field(priceText(value),sample,bounds,style));
    const list=original.querySelector('[aria-label="'+region+'"]');
    if(list){
     const wrap=list.parentElement;
     wrap.classList.add('overview-print-list');
     place(wrap,kind==='bills'?[5.8,81,88.7,7.5]:[8.3,48.4,83.3,6.1]);
    }else{
     const empty=original.querySelector('.finance-bill-section:last-child p');
     if(empty)place(empty,kind==='bills'?[5.8,81,88.7,7.5]:[8.3,48.4,83.3,6.1]);
    }
    const buttons=[...$('actions').children];
    inputs.forEach((bounds,index)=>{
     const button=buttons[index];
     button.classList.add('overview-print-hit');
     place(button,bounds);
    });
    data.replaceChildren(print);
    bindDetailScroll(print);
   },()=>{});
  }

  function overviewBalance(label,amount,kind){
   return '<div class="balance-band '+kind+'"><i class="stat-icon" aria-hidden="true"></i><div><span>'+
    label+'</span><strong>'+priceText(amount)+'</strong></div></div>';
  }

  function bills(){
   const metrics=calcMetrics();
   const current=state.month;
   const raw=(state.financeLedger||[]).filter(row=>row.month===current);
   const opening=state.history?.at(-1)?.endCash??(state.turn?.month===current?state.turn.startCash:undefined);
   const entries=FinanceLedger.reconcile(FinanceLedger.receipts(raw),
    Number.isFinite(opening)?state.cash-opening:undefined);
   const totalFor=sign=>entries.reduce((sum,row)=>sum+(!row.uncategorized&&Math.sign(row.amount)===sign?Math.abs(row.amount):0),0);
   const loanDue=unpaidLoanRows().reduce((sum,row)=>sum+row.due,0);
   const premiumsDue=Math.max(0,premiumsTotal()-(paymentReceipt().premiums||0));
   const actions=[['查看历史账单',history,false]];
   if(loanDue)actions.push(['处理本月月供',()=>openLoanPayments(bills,'返回收支账单'),true]);
   if(premiumsDue)actions.push(['查看保险与保障',()=>insurance(bills),false]);
   page('收支账单',[],actions);
   if($('eventTitle').textContent!=='收支账单')return;
   const investing=forecastInvestingCash(metrics);
   const sumAmounts=rows=>rows.reduce((sum,[,amount])=>sum+amount,0);
   const forecastIncome=metrics.grossSalary-metrics.tax-metrics.kContrib+state.passive+sumAmounts(investing.maturities);
   const forecastExpenses=metrics.remainingExpenses+sumAmounts(investing.expenses);
   const forecastRows=[
    ['预计工资（税前）',metrics.grossSalary],['预计工资税',-metrics.tax],
    ['预计 401(k) 个人缴费',-metrics.kContrib],['预计资产净现金流',state.passive],...investing.maturities
   ].filter(([,amount])=>amount!==0);
   const income=totalFor(1)+forecastIncome;
   const expenses=totalFor(-1)+forecastExpenses;
   const incomeRows=lines([['已收及转入',totalFor(1)],...forecastRows,['当前现金',state.cash]]);
   const expenseRows=lines([['已付及转出',totalFor(-1)],['其中：已付经常支出',metrics.prepaidExpenses],
    ...FinanceLedger.forecastExpenses(),...investing.expenses])+
    ((!state.housing||state.housing==='unselected')?'<p>住房待选，暂未计入住房费用。</p>':'')+
    (investing.skipped.length?section('预计跳过的定投',investing.skipped):'');
   overviewCard('bills',overviewSection('income','本月收入','收入',incomeRows,income,['income-icon'])+
    overviewSection('expenses','本月支出','支出',expenseRows,expenses,['expenses-icon'])+
    '<div class="balance-total"><i class="overview-icon balance-icon" aria-hidden="true"></i><span>本月收支结余</span><strong>'+
    priceText(income-expenses)+'</strong></div>');
   const overview=$('eventData').querySelector('.approved-overview');
   overview.insertAdjacentHTML('beforeend',
    '<div class="balance-total projected-cash"><span>预计月末现金</span><strong>'+priceText(investing.cash)+'</strong></div>'+
    section('本月逐笔流水',detailRows(entries),'本月尚无已记账流水。','scroll'));
   bindDetailScroll(overview);
   const buttons=$('actions');
   const optionalButtons=Array.from(buttons.children).slice(1,-1);
   if(optionalButtons.length){
    if(premiumsDue)optionalButtons.at(-1).classList.add('overview-insurance-link');
    const options=document.createElement('div');
    options.className='overview-options';
    options.append(...optionalButtons);
    $('eventData').querySelector('.expenses .asset-rows').append(options);
   }
   const currentExpenses=FinanceLedger.forecastExpenses();
   if(!optionalButtons.length&&forecastRows.length===1&&forecastRows[0][0]==='预计工资（税前）'&&
    currentExpenses.length===1&&currentExpenses[0][0]==='基本生活及日常养护'&&
    investing.expenses.length===1&&investing.expenses[0][0]==='预计定投'&&investing.expenses[0][2]==='黄金'&&
    !investing.skipped.length&&(!state.housing||state.housing==='unselected')&&entries.length>2){
    mountOverviewPrint('bills',[
     [totalFor(1),'$100.00',[66,28.6,28,2.55]],
     [metrics.grossSalary,'$2,966.67',[66,31.55,28,2.55]],
     [state.cash,'$7,353.40',[66,34.4,28,2.55]],
     [income,'$3,066.67',[66,37.4,28,2.55],'overview-print-green'],
     [totalFor(-1),'$1,500.00',[66,46.5,28,2.55]],
     [metrics.prepaidExpenses,'$0.00',[66,49.3,28,2.55]],
     [currentExpenses[0][1],'$800.00',[66,52.2,28,2.55]],
     [investing.expenses[0][1],'$200.00',[66,55.1,28,2.55]],
     [expenses,'$2,500.00',[66,58.4,28,2.65],'overview-print-green'],
     [income-expenses,'$566.67',[71,66.55,23,2.7],'overview-print-green'],
     [investing.cash,'$9,320.07',[71,71.6,23,2.7]]
    ],'本月逐笔流水',[[11,91.35,39,5.55],[50.5,91.35,39,5.55]]);
   }
  }

  function history(){
   const title='历史收支账单';
   page(title,[],[],bills);
   if($('eventTitle').textContent!==title)return;
   const data=$('eventData');
   drawBill('<div class="finance-bill-history"></div>');
   const historyRows=[...(state.history||[])];
   if(state.lastSettlement&&!historyRows.some(row=>row.month===state.lastSettlement.month)){
    historyRows.push(state.lastSettlement);
   }
   if(!historyRows.length)data.firstElementChild.textContent='暂无历史账单。';
   for(const settlement of historyRows.reverse()){
    const button=document.createElement('button');
    button.type='button';
    button.textContent='第 '+settlement.month+' 月实际账单';
    button.onclick=()=>lastBill(settlement,history);
    data.firstElementChild.append(button);
   }
   $('actions').lastElementChild.textContent='返回收支账单';
  }

  function lastBill(settlement,back=bills){
   const title='第 '+settlement.month+' 月实际账单';
   page(title,[],[],back);
   if($('eventTitle').textContent!==title)return;
   const raw=Array.isArray(settlement.ledger)?settlement.ledger:
    (state.financeLedger||[]).filter(row=>row.month===settlement.month-1);
   const totals=[['月初现金',settlement.monthOpeningCash],['月末现金',settlement.endCash],
    ['整月现金变化',settlement.monthCashChange]].filter(([,value])=>Number.isFinite(value));
   drawBill((totals.length?section('月结汇总',totals):'')+
    section('逐笔收支明细',detailRows(FinanceLedger.month(settlement,raw))));
   $('actions').lastElementChild.textContent=back===history?'返回历史账单':'返回收支账单';
  }

  function assets(){
   const metrics=calcMetrics();
   const title='资产总览';
   page(title,[],[]);
   if($('eventTitle').textContent!==title)return;

   const cash=[['可用现金',state.cash],['应急金',state.emergencyFund||0]];
   if(DreamGoals.balance(state)>0)cash.push(['原有梦想专款',DreamGoals.balance(state)]);
   const investments=[];
   const funds=[];
   const property=[];
   for(const asset of state.assets){
    const name=asset.name||'未命名资产';
    const value=holdingValue(asset);
    const label=asset.kind==='cd'?[name,value,'含已累计利息，提前支取可能扣息']:[name,value];
    if(asset.kind==='cd'||asset.kind==='savings')cash.push(label);
    else if(asset.kind==='rental')property.push(label);
    else if(window.FundPages?.isFund(asset))funds.push([name,value,'成本 '+priceText(asset.cost)]);
    else investments.push(label);
   }
   const equity=globalThis.CafeEquity;
   for(const account of equity?.position(state)||[]){
    if(account.shares)investments.push(['门店股权',equity.valuation(account)*account.shares/100,
     '门店 '+account.id+' · 持股 '+account.shares+'%']);
    if(account.trade?.buy)investments.push(['门店股份暂存款',account.trade.amount,'待交割 · 门店 '+account.id]);
   }
   const homeValue=(state.homeEquity||0)+(state.homeMortgage||0);
   if(homeValue||state.housing==='own')property.push(['自住房',homeValue]);
   if(state.carValue||state.carOwned)property.push(['车辆',state.carValue||0]);
   const retirement=state.retirement||{};
   const longTerm=[
    ['401(k)',retirement.k401Balance||0],['IRA',retirement.iraBalance||0]
   ];
   if(retirement.brokerageBalance)longTerm.push(['普通投资账户',retirement.brokerageBalance]);
   const deposit=heldHousingDeposit();
   const depositNote=deposit?section('其他款项',[['可退住房押金',deposit,'游戏现行净资产口径未计入押金']]):'';
   const holdings=section('现金与储蓄',cash)+
    (investments.length||!funds.length?section('投资持仓',investments,'暂无投资持仓。','scroll'):'')+
    (funds.length?section('基金持仓',funds,'暂无基金持仓。','scroll'):'')+
    section('实物资产',property,'暂无实物资产。')+section('长期账户',longTerm)+depositNote;
   const debts=Object.entries(state.debt||{}).filter(([,amount])=>amount>0);
   if(state.homeMortgage>0)debts.push(['住房按揭',state.homeMortgage]);
   overviewCard('assets','<div class="balances">'+overviewBalance('可用现金',state.cash,'cash')+
    overviewBalance('净资产',metrics.nw,'net')+'</div>'+
    overviewSection('holdings','资产','资产',holdings,metrics.assetValue,['pig','chart'])+
    overviewSection('liabilities','负债','负债',debts.length?lines(debts):'<p>暂无负债。</p>',metrics.debtTotal,['bank','credit']));
  if(cash.length===2&&investments.length>2&&!funds.length&&!property.length&&longTerm.length===2&&!deposit&&!debts.length){
    mountOverviewPrint('assets',[
     [state.cash,'$7,353.40',[17.5,26.9,30,3.5],'overview-print-summary'],
     [metrics.nw,'$8,753.40',[66.3,26.9,29,3.5],'overview-print-summary'],
     [state.cash,'$7,353.40',[65,39.4,29,2.5]],
     [state.emergencyFund||0,'$0.00',[65,42,29,2.55]],
     [longTerm[0][1],'$0.00',[65,64.6,29,2.55]],
     [longTerm[1][1],'$0.00',[65,67.2,29,2.55]],
     [metrics.assetValue,'$8,753.40',[66,70.55,29,2.7],'overview-print-green'],
     [metrics.debtTotal,'$0.00',[66,83.75,29,2.7],'overview-print-green']
    ],'投资持仓',[[28,90.3,44.5,6.2]]);
   }
  }

  function savings(){
   const actions=[
    ['应急金',emergency],['定期存款',()=>openCD(savings,true)],
    ['ETF投资',()=>window.ETFPages.showList(savings,true)],['股票投资',stocks],
    ['基金投资',()=>openMarket('基金',savings)],['政府债券',()=>openBonds(savings)],
    ['房产投资',()=>{clearModals();window.v242RealEstate(savings);}],['退休账户',retirement],
    ['黄金',gold],['返回财务',home]
   ];
   showEvent('财务','储蓄与投资','',[],actions);
   if($('eventTitle').textContent!=='储蓄与投资')return;
   window.modalReturn=home;
   retirementOptionCard('savings','',[
    [46,589,463,142],[519,589,459,142],[46,738,463,138],[519,738,459,138],
    [46,883,463,140],[519,883,459,140],[46,1032,463,144],[519,1032,459,144],
    [46,1183,932,150],[231,1353,557,125]
   ]);
  }

  function emergency(){
   syncFinance();
   const balance=state.emergencyFund||0;
   const monthly=emergencyMonthlyExpenses();
   const pending=necessaryBills().reduce((sum,row)=>sum+row.due,0);
   const housingPending=!state.housing||state.housing==='unselected';
   showEvent('财务','应急金','',[],[
    ['转入应急金',()=>emergencyTransfer(true),false,state.cash<=0],
    ['转回现金',()=>emergencyTransfer(false),false,balance<=0],
    ['返回储蓄与投资',savings,false]
   ]);
   if($('eventTitle').textContent!=='应急金')return;
   window.modalReturn=savings;
   const targets=monthly>0?priceText(monthly*3)+'–'+priceText(monthly*6):'—';
   const coverage=balance===0?'0 个月':monthly>0?'约 '+(balance/monthly).toFixed(1)+' 个月':'—';
   const values=[
    ['应急金余额',priceText(balance)],['可用现金',priceText(state.cash)],
    ['本月必要待付款',priceText(pending)],['每月必要开支',priceText(monthly)],
    ['目前可支撑',coverage],['3–6 个月参考金额',targets]
   ];
   approvedTallCard('emergency-overview',
    values.map(([label,value],i)=>'<div class="emergency-live-value emergency-live-'+i+'" aria-label="'+label+'">'+batchEscape(value)+'</div>').join('')+
    '<p class="emergency-housing-note">'+(housingPending?'住房待选，参考金额暂未计入住房费。':'')+'</p>',
    [[53,1245,454,110],[522,1245,458,110],[256,1373,512,125]]);
   const footer=assetFooter($('actions'),$('actions').lastElementChild,'应急金',emergency);
   for(const button of footer.children)button.setAttribute('aria-label',button.textContent);
  }

  function emergencyTransfer(deposit){
   const title=deposit?'转入应急金':'转回现金';
   const balance=state.emergencyFund||0;
   const limit=roundCash(Math.max(0,deposit?state.cash:balance));
   const pending=necessaryBills().reduce((sum,row)=>sum+row.due,0);
   showEvent('应急金',title,'',[],[
    ['确认'+(deposit?'转入':'转回'),()=>{
     const amount=input.valueAsNumber;
     if(!input.checkValidity()||amount>(deposit?state.cash:state.emergencyFund||0))return emergencyTransfer(deposit);
     const previous=structuredClone(state);
     if(deposit){
      if(!spendConfirmed('emergencyTransfer',amount))return emergencyTransfer(deposit);
      state.emergencyFund=roundCash((state.emergencyFund||0)+amount);
     }else{
      state.emergencyFund=roundCash(state.emergencyFund-amount);
      state.cash=roundCash(state.cash+amount);
      (state.financeLedger??=[]).push({kind:'emergencyWithdrawal',month:state.month,amount});
     }
     try{if(save()===false)throw Error('save failed')}catch(error){
      state=previous;
      emergencyTransfer(deposit);
      $('emergencyPreview').textContent='转账未保存，请重试。';
      $('emergencyPreview').classList.add('emergency-preview-error');
      return;
     }
     emergency();
    },true],
    ['返回应急金',emergency,false]
   ]);
   if($('eventTitle').textContent!==title)return;
   window.modalReturn=emergency;
   const data=$('eventData');
   const inputMarkup='<input aria-label="转账金额（美元）" id="emergencyAmount" type="number" inputmode="decimal" min="0.01" step="0.01" required>';
   const preview='<div id="emergencyPreview" aria-live="polite"></div>';
   const limitText='可转账上限 '+priceText(limit)+'。';
   const sample=deposit?7353.40:200;
   const limitMarkup='<p class="emergency-compact-limit'+(limit===sample?' emergency-compact-printed':'')+'">'+batchEscape(limitText)+'</p>';
   approvedTallCard('emergency-deposit',inputMarkup+limitMarkup+preview,
    [[47,1139,461,168],[518,1139,461,168]],art+'emergency-compact/'+(deposit?'deposit':'withdrawal')+'.webp');
   eventCard.classList.add('finance-emergency-compact');
   const date=$('eventMonth');
   date.classList.toggle('emergency-compact-printed',date.textContent.replace(/\s/g,'')==='第2年·第6月');
   data.style.display='block';
   const input=$('emergencyAmount');
   input.max=limit;
   const update=()=>{
    const valid=input.checkValidity();
    const delta=input.valueAsNumber*(deposit?1:-1);
    $('actions').firstElementChild.disabled=!valid;
    const previewNode=$('emergencyPreview');
    previewNode.classList.toggle('emergency-preview-valid',valid);
    previewNode.classList.remove('emergency-preview-error');
    previewNode.innerHTML=valid?lines([
     ['转账后可用现金',priceText(state.cash-delta)],
     ['转账后应急金',priceText(balance+delta)],
     ['预留已知必要待付款后',priceText(state.cash-delta-pending)]
    ]):'';
   };
   input.oninput=update;
   update();
  }

  function stocks(){
   openMarket('股票',savings);
  }

  function retirement(){
   const account=state.retirement;
   showEvent('退休账户','退休账户','',[],[
    ['设置 401(k)',view401,false],
    ['查看 IRA',viewIRA,false],
    ...(state.retired?[
     ['提取 401(k)',()=>retirementWithdraw('k401Balance','401(k)'),true,!account.k401Balance],
     ['提取 IRA',()=>retirementWithdraw('iraBalance','IRA'),true,!account.iraBalance]
    ]:[]),
    ['退休规划',viewRetirementPlanning,false],
    ['我的退休账户',()=>assetLedger('退休账户',retirement),false],
    ['返回储蓄与投资',savings,false]
   ]);
   if($('eventTitle').textContent!=='退休账户')return;
   window.modalReturn=savings;
   eventCard.classList.add('retirement-overview');
   const data=$('eventData');
   data.innerHTML=`<img class="retirement-art" src="assets/finance/retirement-overview-banner.webp" width="1080" height="360" alt="">
    <div class="retirement-accounts">
     <section>
      <h3>401(k)</h3><p>雇主退休账户</p>
      <div class="retirement-balance"><span>余额</span><strong>${priceText(account.k401Balance||0)}</strong></div>
     </section>
     <section>
      <h3>IRA</h3><p>个人退休账户</p>
      <div class="retirement-balance"><span>余额</span><strong>${priceText(account.iraBalance||0)}</strong></div>
     </section>
    </div>
    <details class="retirement-guide">
     <summary>账户怎么运作？什么时候能取？</summary>
     <p><strong>现实中的 401(k)</strong>　账户里的钱可用于投资，取款还要符合雇主计划规定。传统税前 401(k) 取款通常缴所得税，未满 59 岁半提前取款一般还可能有 10% 额外税，符合例外时可免。</p>
     <p><strong>现实中的 IRA</strong>　传统 IRA 可以申请提款，应税部分通常缴所得税。未满 59 岁半提前取款通常还有 10% 额外税，符合例外时可免。Roth IRA 的常规缴费本金通常可随时免税取回；收益要满足五年规则及年龄等资格条件才可免税提取。</p>
    </details>
    <p class="retirement-age"><span>计划退休年龄</span><strong>${state.retirementAge||67} 岁</strong></p>`;
   data.style.display='block';
   const buttons=[...$('actions').children];
   buttons.at(-3).classList.add('retirement-overview-planning');
   const fallback=data.firstElementChild;
   const frame=document.createElement('div');
   frame.className='retirement-full-art';
   const art=new Image(1122,1402);
   art.src='assets/finance/retirement-overview-full-review.webp';
   art.alt='';
   frame.append(art);
   const field=(className,text,sample,label)=>{
    const node=document.createElement('span');
    node.className='retirement-art-field '+className;
    node.classList.toggle('retirement-art-sample',text.replace(/\s/g,'')===sample);
    node.textContent=text;
    if(label)node.setAttribute('aria-label',label+' '+text);
    frame.append(node);
   };
   field('retirement-art-date',$('eventMonth').textContent,'第1年·第1月');
   field('retirement-art-401',priceText(account.k401Balance||0),'$0.00','401(k) 余额');
   field('retirement-art-ira',priceText(account.iraBalance||0),'$0.00','IRA 余额');
   field('retirement-art-age',`${state.retirementAge||67} 岁`,'67岁','计划退休年龄');
   art.decode().then(()=>{
    if(!eventCard.classList.contains('event-active')||!data.contains(fallback))return;
    const positions=['setup','ira','planning','ledger','back'];
    [buttons[0],buttons[1],...buttons.slice(-3)].forEach((button,index)=>{
     button.classList.add('retirement-art-button','retirement-art-'+positions[index]);
     frame.append(button);
    });
    data.replaceChildren(frame);
    eventCard.classList.add('retirement-overview-full');
   }).catch(()=>{});

  }

  function retirementOptionCard(kind,content,targets){
   const firstMonth=state.month===0;
   const date=$('eventMonth');
   if(firstMonth)date.classList.add('retirement-home-sample-date');
   approvedTallCard(kind,content,targets,art+'retirement-20261209/'+kind+'.webp');
   eventCard.classList.add('retirement-option-painted');
   if(kind==='ira'||kind==='planning')eventCard.classList.add('retirement-option-'+kind);
  }

  function retirementOptionValue(label,value,example,x,y,width,height,paper=false){
   return '<strong class="retirement-option-value'+(paper?' retirement-option-paper':'')+'"'+
    ' aria-label="'+label+' '+batchEscape(value)+'"'+
    ' style="left:'+x/1024*100+'%;top:'+y/1536*100+'%;width:'+width/1024*100+
    '%;height:'+height/1536*100+'%;--retirement-option-length:'+value.length+
    (value===example?';opacity:0':'')+'">'+batchEscape(value)+'</strong>';
  }

  function view401(){
   open401Account(retirement);
   if($('eventTitle').textContent!=='401(k) 缴费设置')return;
   const data=$('eventData'),reference=data.querySelector('a');
   const rate=Math.round((state.retirement.k401Rate||0)*100)+'%';
   retirementOptionCard('401k',retirementOptionValue('当前缴费率',rate,'0%',579,691,348,68),[
    [51,932,455,134],[519,932,452,134],[51,1085,920,124],[51,1226,920,124],[51,1364,920,124]
   ]);
   if(reference)data.append(reference);
  }

  function viewIRA(){
   openIRAAccount(retirement);
   if($('eventTitle').textContent!=='IRA 长期投资')return;
   const data=$('eventData'),reference=data.querySelector('a');
   const balance=priceText(state.retirement.iraBalance||0),cash=priceText(state.cash);
   const note=state.cash<500?'<p class="retirement-option-note">可用现金不足 $500.00。</p>':'';
   retirementOptionCard('ira',
    retirementOptionValue('IRA 余额',balance,'$0.00',498,806,426,86)+
    retirementOptionValue('可用现金',cash,'$10,000.00',490,947,446,75,true)+note,
    [[51,1262,455,166],[522,1262,452,166]]);
   if(reference)data.append(reference);
  }

  function viewRetirementPlanning(){
   openRetirementChoice(retirement);
   if($('eventTitle').textContent!=='退休选择')return;
   const desc=$('eventDesc').textContent;
   const blocked=desc.startsWith('持股低于');
   const age=String(state.age||22)+' 岁',plan=String(state.retirementAge||67)+' 岁';
   retirementOptionCard('planning',
    retirementOptionValue('当前年龄',age,'20 岁',101,992,340,74)+
    retirementOptionValue('计划退休年龄',plan,'67 岁',562,992,340,74)+
    (blocked?'<p class="retirement-option-rule">'+batchEscape(desc)+'</p>':''),
    [[51,1138,921,144],[45,1307,930,154]]);
  }

  function retirementWithdraw(key,name){
   const account=state.retirement;
   const balance=roundCash(account[key]||0);
   if(!state.retired||balance<=0)return retirement();
   const title='提取 '+name;
   showEvent('退休账户',title,'',[],[
    ['确认提款',()=>{
     const amount=input.valueAsNumber;
     if(!input.isConnected||!state.retired||state.retirement!==account||
        !input.checkValidity()||amount>roundCash(account[key]))return;
     const previous=structuredClone(state);
     account[key]=roundCash(account[key]-amount);
     state.cash=roundCash(state.cash+amount);
     (state.financeLedger??=[]).push({kind:'retirementWithdrawal',month:state.month,account:name,amount});
     try{if(save()===false)throw Error('save failed')}catch(error){
      state=previous;
      retirementWithdraw(key,name);
      $('retirementWithdrawalPreview').textContent='提款未保存，请重试。';
      return;
     }
     const receipt=name+' 提款成功';
     showEvent('退休账户',receipt,'',[],[['返回退休账户',retirement,true]]);
     if($('eventTitle').textContent!==receipt)return;
     window.modalReturn=retirement;
     const design=retirementReview[name];
     const values=[amount,account[key],state.cash];
     const labels=['本次到账','账户剩余','可用现金'];
     reviewedCard(design.receipt,design.receiptDate,values.map((value,index)=>
      reviewedText(design.receiptAmounts[index],priceText(value),labels[index],index===0?'finance-reviewed-total':'')
     ).join(''),[design.receiptBack]);
    },true,true],
    ['返回退休账户',retirement,false]
   ]);
   if($('eventTitle').textContent!==title)return;
   window.modalReturn=retirement;
   const design=retirementReview[name];
   reviewedCard(design.withdrawal,design.date,
    reviewedText(design.balance,priceText(balance),'可提取余额','finance-reviewed-total')+
    `<input id="retirementWithdrawalAmount" aria-label="提款金额（美元）" aria-describedby="retirementWithdrawalPreview"
     style="${reviewedPosition(design.input)}" type="number" inputmode="decimal" min="0.01" max="${balance}" step="0.01" required>
    <button id="retirementWithdrawalAll" type="button" style="${reviewedPosition(design.all)}">全部提取</button>
    <p id="retirementWithdrawalPreview" style="${reviewedPosition(design.message)}" aria-live="polite"></p>`+
    reviewedText(design.incoming,'—','本次到账','finance-reviewed-incoming')+
    reviewedText(design.remaining,'—','账户剩余','finance-reviewed-remaining'),design.actions);
   const input=$('retirementWithdrawalAmount');
   const confirm=$('actions').firstElementChild;
   const update=()=>{
    confirm.disabled=!input.checkValidity();
    const amount=input.valueAsNumber;
    const preview=$('retirementWithdrawalPreview');
    const values=confirm.disabled?['—','—']:[priceText(amount),priceText(roundCash(balance-amount))];
    for(const [index,key] of ['incoming','remaining'].entries()){
     const field=$('eventData').querySelector('.finance-reviewed-'+key);
     field.textContent=values[index];
     field.setAttribute('aria-label',(index===0?'本次到账 ':'账户剩余 ')+values[index]);
    }
    preview.textContent=confirm.disabled?'请输入 $0.01 至 '+priceText(balance)+'。':'';
   };
   input.oninput=update;
   $('retirementWithdrawalAll').onclick=()=>{input.value=balance;update()};
   update();
  }

  function goldChart(quote){
   const history=quote.goldSeries.slice(-60);
   const prices=history.map(point=>point.price);
   return `<figure class="gold-price-chart">
    <figcaption><strong>金价走势</strong><span>美元／份</span></figcaption>
    ${quoteChart({history},' 个报价点')}
    <div><span>区间低点 ${priceText(Math.min(...prices))}</span><span>区间高点 ${priceText(Math.max(...prices))}</span></div>
   </figure>`;
  }

  function gold(back=savings){
   initQuotes();
   const quote=quoteFor('gold');
   const lots=state.assets.filter(asset=>asset.instrument==='gold');
   const value=lots.reduce((sum,asset)=>sum+asset.value,0);
   const reopen=()=>gold(back);
   showEvent('黄金投资','黄金','',[],[
    ['买入黄金',()=>goldBuy(reopen),true,state.cash<=0],
    ['定投设置',()=>openInvestSettings('gold',reopen),false],
    ...lots.map((lot,index)=>['卖出第 '+(index+1)+' 笔 · '+priceText(lot.value),()=>goldSell(lot,reopen),false]),
    [back===savings?'返回储蓄与投资':'返回证券市场',back,false]
   ]);
   if($('eventTitle').textContent!=='黄金')return;
   if(lots.length){
    const actions=$('actions');
    const saleButtons=Array.from(actions.children).slice(2,-1);
    const saleOptions=document.createElement('div');
    saleOptions.className='gold-overview-sale-options';
    saleOptions.append(...saleButtons);
    actions.insertBefore(saleOptions,actions.lastElementChild);
   }
   const actions=$('actions');
   const backButton=actions.lastElementChild;
   const footer=assetFooter(actions,back===savings?backButton:null,'黄金',reopen);
   if(back!==savings)footer.append(backButton);
   window.modalReturn=back;
   eventCard.classList.add('finance-parchment','retirement-transaction');
   const data=$('eventData');
   data.innerHTML=`<img class="retirement-art gold-overview-art" src="${art}gold-buy.webp" width="900" height="300" alt="">
    <div class="retirement-transfer-total"><span>当前金价</span><strong>${priceText(quote.price)} / 份</strong></div>
    ${goldChart(quote)}
    <dl class="gold-buy-holdings">
     <div><dt>持仓市值</dt><dd>${priceText(value)}</dd></div>
     <div><dt>可用现金</dt><dd>${priceText(state.cash)}</dd></div>
    </dl>`;
   data.style.display='block';
   data.querySelector('.wl-chart').setAttribute('preserveAspectRatio','none');
   GoldApproved.overview({
    date:$('eventMonth').textContent,price:priceText(quote.price)+' / 份',
    chart:data.querySelector('.gold-price-chart'),value:priceText(value),cash:priceText(state.cash),
    actions:[...actions.children].slice(0,2),
    lots:[...actions.querySelectorAll('.gold-overview-sale-options button')],
    entry:footer.firstElementChild,back:backButton
   });
  }

  function goldSell(lot,back){
   if(!lot)return back();
   const owner=state;
   const available=lot.shares;
   const marketValue=lot.value??lot.cost;
   if(!Number.isFinite(available)||available<=0)return sellAsset(state.assets.indexOf(lot),back);

   showEvent('出售预览','卖出黄金','确认后按当前游戏市值出售。',[],[
    ['确认出售',()=>{
     if(!input.isConnected||state!==owner||!state.assets.includes(lot))return;
     if(lot.shares!==available||(lot.value??lot.cost)!==marketValue)return goldSell(lot,back);
     const sale=readSale();
     if(!sale)return;
     const previous=structuredClone(state);
     const cost=roundCash((lot.cost||0)*sale.ratio);
     if(sale.shares===available)state.assets.splice(state.assets.indexOf(lot),1);
     else{
      lot.shares=available-sale.shares;
      lot.cost=roundCash((lot.cost||0)-cost);
      lot.value=roundCash(marketValue-sale.proceeds);
     }
     state.cash=roundCash(state.cash+sale.proceeds);
     (state.financeLedger??=[]).push({kind:'assetSale',month:state.month,amount:sale.proceeds,
      assetId:lot.id,instrument:'gold',shares:sale.shares,cost});
     try{
      if(save()===false)throw Error('save failed');
     }catch{
      state=previous;
      showEvent('出售预览','出售未保存','现金和持仓已恢复，请重试。',[],[
       ['重新查看出售',()=>goldSell(state.assets.find(asset=>asset.id===lot.id),back),true],
       ['返回',back,false]
      ]);
      window.modalReturn=back;
      return;
     }
     showEvent('SALE','资产已出售','出售款已计入现金。',[
      ['实际到账',priceText(sale.proceeds)]
     ],[['继续',back,true]]);
     if($('eventTitle').textContent==='资产已出售'){
      $('eventType').textContent='出售回执';
      GoldApproved.saleReceipt(priceText(sale.proceeds));
     }
     window.modalReturn=back;
     render();
    },true],
    ['取消',back,false]
   ]);
   if($('eventTitle').textContent!=='卖出黄金')return;
   window.modalReturn=back;
   $('eventData').insertAdjacentHTML('beforeend',`<div class="gold-sale-fields">
    <div><span>本笔可卖</span><strong>${available.toLocaleString('en-US',{maximumFractionDigits:12})} 份</strong></div>
    <div><label for="goldSaleShares">卖出份额</label><input id="goldSaleShares" type="number" inputmode="decimal" min="0" step="any" required></div>
    <div><label for="goldSaleProceeds">预计到账</label><output id="goldSaleProceeds" for="goldSaleShares" aria-live="polite"></output></div>
   </div>`);
   const input=$('goldSaleShares');
   const confirm=$('actions').firstElementChild;
   input.max=available;
   input.value=Math.min(1,available);
   function readSale(){
    const shares=input.valueAsNumber;
    if(!input.validity.valid||shares<=0)return null;
    const ratio=shares/available;
    const proceeds=roundCash(marketValue*ratio);
    return Number.isFinite(proceeds)&&proceeds>0?{shares,ratio,proceeds}:null;
   }
   const update=()=>{
    const sale=readSale();
    $('goldSaleProceeds').textContent=sale?priceText(sale.proceeds):'—';
    confirm.disabled=!sale;
   };
   input.addEventListener('input',update);
   update();
   GoldApproved.sell(input,available.toLocaleString('en-US',{maximumFractionDigits:12})+' 份',$('goldSaleProceeds'));
  }

  function goldBuy(back,draftAmount){
   showEvent('黄金投资','买入黄金','',[],[
    ['确认买入',()=>{
     if(!input.isConnected||!input.checkValidity())return;
     const previous=structuredClone(state);
     if(!buyUnits('gold',input.valueAsNumber))return goldBuy(back);
     const lot=state.assets.at(-1);
     try{if(save()===false)throw Error('save')}catch(error){
      state=previous;
      goldBuy(back);
      $('goldPreview').textContent='买入未保存，请重试。';
      return;
     }
     InvestmentReceipts.buy({id:'gold',kind:'黄金',name:'黄金'},lot.cost,lot.entryPrice,lot.shares,back,back);
    },true],
    ['定投设置',()=>{
     const amount=input.value;
     openInvestSettings('gold',()=>goldBuy(back,amount));
    },false],
    ['返回黄金',back,false]
   ]);
   if($('eventTitle').textContent!=='买入黄金')return;
   window.modalReturn=back;
   const data=$('eventData');
   const quote=quoteFor('gold');
   const lots=state.assets.filter(asset=>asset.instrument==='gold');
   const shares=lots.reduce((sum,asset)=>sum+(asset.shares||0),0);
   const value=lots.reduce((sum,asset)=>sum+asset.value,0);
   const cost=lots.reduce((sum,asset)=>sum+(asset.cost||0),0);
   eventCard.classList.add('finance-parchment','retirement-transaction');
   data.innerHTML=`<img class="retirement-art" src="${art}gold-buy.webp" width="900" height="300" alt="">
    <div class="retirement-transfer-total"><span>当前金价</span><strong>${priceText(quote.price)} / 份</strong></div>
    ${goldChart(quote)}
    <dl class="gold-buy-holdings">
     <div><dt>当前持有</dt><dd>${shares.toLocaleString('en-US',{maximumFractionDigits:6})} 份</dd></div>
     <div><dt>可用现金</dt><dd>${priceText(state.cash)}</dd></div>
     <div><dt>持仓市值</dt><dd>${priceText(value)}</dd></div>
     <div><dt>持仓成本</dt><dd>${priceText(cost)}</dd></div>
     <div><dt>浮动盈亏</dt><dd>${priceText(value-cost)}</dd></div>
    </dl>
    <div class="gold-buy-order">
     <label for="goldAmount">本次投入金额（美元）</label>
     <div class="retirement-transfer-entry">
      <input id="goldAmount" type="number" inputmode="decimal" min="0.01" step="0.01" required>
     </div>
     <p id="goldPreview" class="retirement-note" aria-live="polite"></p>
    </div>`;
   data.style.display='block';
   data.querySelector('.wl-chart').setAttribute('preserveAspectRatio','none');
   const input=$('goldAmount');
   const confirm=$('actions').firstElementChild;
   input.max=state.cash;
   input.value=draftAmount??Math.min(200,state.cash);
   const update=()=>{
    const amount=input.valueAsNumber;
    const valid=input.checkValidity();
    confirm.disabled=!valid;
    $('goldPreview').textContent=valid?'预计买入 '+(amount/quoteFor('gold').price).toFixed(6)+
     ' 份 · 剩余现金 '+priceText(state.cash-amount):'请输入可负担且最多两位小数的金额。';
   };
   input.oninput=update;
   update();
   GoldApproved.buy(input,quote,shares,value,cost);
  }

  function debt(){
   const metrics=calcMetrics();
   const rows=Object.entries(state.debt).filter(([,amount])=>amount>0);
   const title='银行贷款与债务';
   page(title,[],[
    ['申请银行贷款',()=>openBankLoan(10000,{after:debt,receipt:true}),true],
    ['本月贷款还款',()=>openLoanPayments(debt,'返回银行贷款与债务'),false]
   ]);
   if($('eventTitle').textContent!==title)return;
   approvedTallCard('debt',
    '<strong class="finance-original-amount finance-approved-debt-total" aria-label="总负债">'+priceText(metrics.debtTotal)+'</strong>'+
    (rows.length?'<div class="finance-original-scroll finance-approved-debt-list" tabindex="0" aria-label="债务明细">'+lines(rows)+'</div>':''),[
    [32,1101,957,123],[32,1240,957,123],[211,1390,591,115]
   ]);
  }

  function insurance(back=home){
   window.HomeInsurance.openMenu(back,back===home?'返回财务':'返回收支账单');
  }

  if(goldBack)gold(goldBack);else if(showAssets)assets();else home();
 }

 V26_INSTRUMENTS.push({id:'gold',name:'黄金',kind:'黄金',beta:.45,
  desc:'价格按月波动，不产生利息或分红。'});
 window.FinancePages={open,renderCD,assetLedger,assetFooter,mountAssetLedger,illustratedInsurance,illustratedBillInsurance,illustratedAutoQuote,gold:back=>open(undefined,false,back)};
})();
