const TOWN_MARKET_DEALS={
 'valley-stock':{name:'山谷食品公司',type:'股票',unit:'股',price:30,legacyPrice:6,limit:50},
 'steady-fund':{name:'小镇稳健基金',type:'基金',unit:'份',price:75,legacyPrice:25,limit:20,defaultQuantity:8},
 'school-flat':{name:'学校旁小公寓',type:'出租房',price:22000,rent:360,net:160,bids:[20000,21500,24000,26000],lease:{term:12,vacancy:200}},
 'station-shop':{name:'车站便利店铺面',type:'商铺',price:55000,rent:850,net:330,bids:[49000,53000,59000,64000],lease:{initial:2,term:12,rent:800,net:280,subsidy:300,vacancy:520,renovation:{cost:600,net:360}}},
 'river-stock':{name:'河畔运输公司',type:'股票',unit:'股',price:50,legacyPrice:10,limit:50},
 'river-fund':{name:'河畔综合基金',type:'基金',unit:'份',price:80,legacyPrice:20,limit:25},
 'river-home':{name:'河畔一居室',type:'出租房',price:30000,rent:450,net:180,bids:[27000,29000,34000,37000]},
 'corner-shop':{name:'街角花店铺面',type:'商铺',price:45000,rent:680,net:260,bids:[41000,44000,51000,55000]},
 'flower-equity':{name:'街角花店',type:'花店份额',price:2000,share:10,maximum:120,bids:[1500,1800,2300,2600]},
 'town-water':{name:'小镇水务公司',type:'股票',unit:'股',price:60,legacyPrice:12,limit:20,marketExposure:.65},
 'bluestone-bookshop':{name:'青石书店',type:'书店份额',price:1500,share:10,maximum:90,bids:[1100,1350,1650,1900],incomeDelay:1},
 'town-dividend':{name:'小镇红利基金',type:'基金',unit:'份',price:90,legacyPrice:30,limit:15,marketExposure:.55,reinvestedMonthlyYield:.002},
 'library-bond':{name:'小镇图书馆建设债券',type:'债券',unit:'张',price:100,limit:10,coupon:.5,term:6}
};
const TOWN_MARKET_CARDS=Object.entries(TOWN_MARKET_DEALS).map(([id,deal])=>({id,cost:deal.unit?deal.price*deal.limit:deal.price}));
function townMarketHoldings(s=state){return s.townHoldings??=[];}
function townBusinessAssets(s=state){return s.townBusinessAssets??=[];}
function migrateTownBusinessAssets(s){
 if(s.townBusinessMigrationDone||typeof V26_OFFERS==='undefined'||!s.town)return;
 s.townBusinessMigrationDone=true;
 const history=[...(s.town.history||[])];
 const current=s.town.movement;
 if(current&&!current.resolved&&current.offers?.pool==='regular'&&current.offers.success){
  history.push({offerId:current.offers.ids[0],outcome:current.offers.resolved});
 }
 const migrated=new Set();
 for(const project of V26_OFFERS.filter(item=>item.cf)){
  const count=history.filter(move=>move.offerId===project.id&&move.outcome===project.name).length;
  const matches=s.assets.filter(asset=>asset.kind==='business'&&asset.name===project.name&&asset.cost===project.cost&&asset.cf===project.cf);
  if(count&&matches.length===count)for(const asset of matches){
   townBusinessAssets(s).push({...asset,offerId:project.id});
   migrated.add(asset);
  }
 }
 if(migrated.size)s.assets=s.assets.filter(asset=>!migrated.has(asset));
}
function townMarketMonthlyFlows(s=state,{forecast=false,passiveOnly=false}={}){
 return [
  ...townMarketHoldings(s).flatMap(holding=>{
   const deal=TOWN_MARKET_DEALS[holding.deal];
   if(!deal||s.month<(holding.incomeStart??0))return [];
   if(deal.term&&holding.maturesAt){
    return s.month<=holding.maturesAt?[{id:holding.deal,amount:roundCash(deal.coupon*holding.quantity),title:deal.name+'利息'}]:[];
   }
   let amount=deal.lease?townLeaseNet(holding,deal,s.month):deal.net||0;
   if(deal.maximum){
    const roll=Math.imul((s.offerSeed||1)+s.month*7919+holding.id,1664525)>>>0;
    amount=forecast?deal.maximum/2:roll%(deal.maximum+1);
   }
   return amount?[{id:holding.deal,amount,title:deal.name}]:[];
  }),
  ...townBusinessAssets(s).map(asset=>({id:asset.offerId,amount:asset.cf,title:asset.name})),
  ...(forecast&&typeof smallOpportunityForecast==='function'?smallOpportunityForecast(s,{passiveOnly}):[])
 ];
}
function townMarketMonthlyIncome(s=state,options){
 return roundCash(townMarketMonthlyFlows(s,options).reduce((total,flow)=>total+flow.amount,0));
}
function settleTownMarketMaturities(s,settlement){
 const remaining=townMarketHoldings(s).filter(holding=>{
  const deal=TOWN_MARKET_DEALS[holding.deal];
  if(!deal?.term||!Number.isInteger(holding.maturesAt)||holding.maturesAt>s.month)return true;
  const principal=roundCash(deal.price*holding.quantity);
  const interest=roundCash(deal.coupon*holding.quantity);
  s.cash=roundCash(s.cash+principal);
  (s.financeLedger??=[]).push({kind:'bondMaturity',month:s.month,amount:principal,title:deal.name});
  (settlement.smallOpportunityNotices??=[]).push({
   id:holding.deal,stage:'market-maturity',month:s.month,quantity:holding.quantity,principal,interest
  });
  return false;
 });
 s.townHoldings=remaining;
}
function townMarketMaturityCard(notice){
 const deal=TOWN_MARKET_DEALS[notice.id];
 const title=deal.name+' · 到期回执';
 const {quantity,principal,interest}=notice;
 const total=roundCash(principal+interest);
 if(notice.id==='library-bond'){
  const month='第 '+(Math.floor(notice.month/12)+1)+' 年 · 第 '+(notice.month%12+1)+' 月';
  const values=[month,quantity+' '+deal.unit,priceText(principal),priceText(interest),priceText(total)];
  return {title,reviewed:{art:'reviewed/library-bond-maturity.webp',floating:true,buttons:[[19.6,87.1,60.4,8.9]]},
   values:values.map((value,index)=>[value,[44.5,55.25+index*5.8,50.1,5.8]])};
 }
 const amounts=[quantity+' '+deal.unit,priceText(principal),priceText(interest),priceText(total)];
 return {title,reviewed:{art:'reviewed/'+notice.id+'-maturity.webp',buttons:[[18,87,64,11]]},
  values:amounts.map((value,index)=>[value,[42.5,63.8+index*5.45,53,5.45]])};
}
function townMarketRoll(move){
 let seed=((state.offerSeed||1)+move.id*104729+state.month*7919)>>>0;
 seed=Math.imul(seed^(seed>>>16),0x45d9f3b);
 seed=Math.imul(seed^(seed>>>16),0x45d9f3b);
 return (seed^(seed>>>16))>>>0;
}
function townSecurityPrice(dealId,move,side,holding=null){
 const deal=TOWN_MARKET_DEALS[dealId],stock=deal.type==='股票';
 const market=Math.max(.01,(state.marketIndex||100)/100);
 const inflation=Math.max(.01,(state.cpiIndex||100)/100);
 const roll=townMarketRoll(move);
 if(deal.term){
  if(side==='buy')return deal.price;
  const remaining=Math.max(1,(holding?.maturesAt??state.month+deal.term)-state.month+1);
  const rateSensitivity=Math.max(-1,Math.min(1,(market-1)*4));
  return roundCash(deal.price+(rateSensitivity+(roll%101-50)/50)*remaining*.35);
 }
 const exposure=deal.marketExposure??{'valley-stock':.95,'river-stock':1.2,'steady-fund':.35,'river-fund':.7}[dealId];
 const reinvestment=Math.pow(1+(deal.reinvestedMonthlyYield??0),Math.max(0,state.month));
 const referencePrice=side==='sell'?holding?.referencePrice??deal.legacyPrice??deal.price:deal.price;
 const sameBasis=entry=>(entry.referencePrice??deal.legacyPrice??deal.price)===referencePrice;
 const base=referencePrice*Math.pow(market,exposure)*inflation*reinvestment;
 // Individual share offers vary more than diversified fund quotes.
 const spread=stock?.08:.015;
 const local=(Math.floor(roll/17)%2001)/1000-1;
 const lastSale=townState().history.findLast(entry=>entry.offerId===dealId&&entry.outcome==='卖'&&entry.unitPrice>0&&sameBasis(entry));
 const saleSignal=lastSale?Math.max(-.03,Math.min(.03,(lastSale.unitPrice/base-1)*.15)):0;
 const sellerDiscount=side==='sell'?(stock?.02:.005):0;
 let price=Math.max(.01,roundCash(base*(1+local*spread+saleSignal-sellerDiscount)));
 if(side==='buy'){
  const lastOffer=townState().history.findLast(entry=>entry.offerId===dealId&&(entry.outcome==='买'||entry.outcome==='不买')&&sameBasis(entry));
  if(price===(lastOffer?.unitPrice??(lastOffer?deal.price:null)))price=roundCash(price+(local<0&&price>.01?-.01:.01));
 }
 return price;
}
function townMarketQuote(move){
 if(move.marketQuote!==undefined)return move.marketQuote;
 const eligible=townMarketHoldings().filter(h=>h.moveId!==move.id);
 const roll=townMarketRoll(move);
 const holding=roll%3===0?eligible[Math.floor(roll/3)%eligible.length]:null;
 if(!holding)return null;
 const index=Math.floor(roll/13)%4;
 const multiplier=[.75,.9,1.12,1.3][index];
 const deal=TOWN_MARKET_DEALS[holding.deal];
 if(deal.unit)return null;
 const price=deal.bids?.[index]??roundCash(holding.unitCost*multiplier);
 const offer={holdingId:holding.id,price};
 const result=CareerLearningRules.atomic(state,()=>{move.marketQuote=offer;return {};},save);
 return result.ok?offer:null;
}
// Image-space coordinates for the blank cells in each approved trade face.
const REVIEWED_MARKET_LAYOUT={
 'valley-stock':{buy:[35,60.4,61,7.9],buyer:[38,54.8,58,5.8],buttons:[[11,86.5,38,9.5],[51,86.5,40,9.5]]},
 'steady-fund':{buy:[35,63.2,61,6.7],buyer:[38,56.65,55,5.22],buttons:[[10,86.5,38,9.5],[50,86.5,40,9.5]]},
 'river-stock':{buy:[37,61.6,58,7.7],buyer:[38,56.4,57,5.4],buttons:[[13,86.5,36,9.5],[51,86.5,37,9.5]]},
 'river-fund':{buy:[37,62.1,57,7.7],buyer:[38,56.95,55,5.22],buttons:[[13,86.5,37,9.5],[51,86.5,37,9.5]]},
 'flower-equity':{buyer:[41,61.3,54,5.4],buttons:[[12,85,37,10],[51,85,42,10]]},
 'town-water':{buy:[39,64.2,56,6.6],buyer:[40,59.4,55,5.1],buttons:[[10,87,40,10],[51,87,40,10]]},
 'bluestone-bookshop':{buyButtons:[[4,87.6,45,9.4],[51,87.6,45,9.4]],buyer:[41,61.8,54,5.7],buttons:[[5,87,44,11],[51,87,45,11]]},
 'town-dividend':{buy:[38,64.4,58,7.1],buyer:[40,59.5,55,5.1],buttons:[[6,88,44,10],[51,88,45,10]]},
 'library-bond':{buy:[[41.3,62.2,52.6,5.4],[41.3,67.6,52.6,6.8],[41.3,74.4,52.6,5.1],[41.3,79.5,52.6,5.3]],buyer:[[41.6,61.05,53.3,5.3],[41.6,66.34,53.3,8.3],[41.6,74.64,53.3,5.2],[41.6,79.81,53.3,5.3]],buttons:[[13,87.2,36,8],[50.8,87.2,36,8]],buyButtons:[[13.5,87,36,8],[50.8,87,36,8]]}
};
function showLibraryBondReceipt(deal,quantity,paid,maturity){
 showEvent('地图专用','认购成功','',[],[['继续',finish,true]]);
 const data=$('eventData');
 const frame=reviewedFrame('reviewed/library-bond-receipt.webp',deal.name+' · 认购成功。次月起按月付息。');
 frame.classList.add('reviewed-floating-card','town-market-floating');
 const month='第 '+(Math.floor(maturity/12)+1)+' 年 · 第 '+(maturity%12+1)+' 月';
 const values=[
  ['认购数量',quantity+' '+deal.unit],
  ['已扣款',priceText(paid)],
  ['每月利息',priceText(roundCash(deal.coupon*quantity))],
  ['到期月份',month],
  ['到期返还本金',priceText(roundCash(deal.price*quantity))]
 ];
 for(const [index,[label,value]] of values.entries()){
  const field=reviewedValue(frame,value,[47.5,52.2+index*5.78,46.5,5.78]);
  field.setAttribute('aria-label',label+' '+value);
 }
 placeReviewedAction(frame,$('actions').querySelector('button'),[21,87,57,9.5]);
 data.replaceChildren(frame);
 data.style.display='block';
}
function showTownMarketSaleReceipt(dealId,deal,{quantity,unitPrice,proceeds,gain,remaining}){
 showEvent('地图专用','卖出成功','',[],[['继续',finish,true]]);
 const data=$('eventData');
 const stationShop=dealId==='station-shop';
 if(stationShop||dealId==='school-flat'){
  const frame=reviewedFrame('reviewed/'+dealId+'-sale-receipt.webp',deal.name+' · 卖出成功。'+(stationShop?'铺面':'房屋')+'已移出持仓，不再产生被动收入。');
  frame.classList.add('reviewed-floating-card','town-market-floating','school-flat-quote');
  reviewedValue(frame,$('eventMonth').textContent.replace(/\s+/g,'').replace('·',' · '),stationShop?[31,13,38,3.8]:[31,13.7,38,3.8]).classList.add('school-flat-quote-date');
  const profitLabel=gain<0?'本次净亏':gain>0?'本次净赚':'本次盈亏';
  reviewedValue(frame,profitLabel,stationShop?[9.2,73.1,28,5.2]:[10.4,74.5,28,5.2]).classList.add('school-flat-quote-label');
  const rows=[['实际到账',priceText(proceeds)],[profitLabel,priceText(Math.abs(gain))]];
  for(const [index,[label,value]] of rows.entries()){
   const field=reviewedValue(frame,value,stationShop?[58,67.1+index*6,33.6,5.1]:[58,68.1+index*6.4,32.5,5.2]);
   field.setAttribute('aria-label',label+' '+value);
  }
  placeReviewedAction(frame,$('actions').querySelector('button'),stationShop?[12.8,86.5,73.5,9.6]:[15,88,70,9]);
  data.replaceChildren(frame);
  data.style.display='block';
  return;
 }
 const bookshop=dealId==='bluestone-bookshop';
 const equity=!!deal.share;
 const dividend=dealId==='town-dividend';
 const riverHome=dealId==='river-home';
 const property=dealId==='corner-shop'||riverHome;
 const bond=dealId==='library-bond';
 const rowTops={
  'steady-fund':[51.35,58.05,64.65,71.15,77.75],
  'river-stock':[52.45,59.2,65.75,72.05,78.35],
  'river-fund':[53.75,60.2,66.45,72.7,79.05],
  'town-water':[52.45,58.95,65.5,71.6,77.7]
 }[dealId]??[53.2,60.1,66.4,72.6,78.55];
 const art=dealId==='river-fund'?'river-fund-sale-receipt-v2':dealId+'-sale-receipt';
 const frame=reviewedFrame('reviewed/'+art+'.webp',deal.name+' · 卖出成功'+(equity?'。卖出后停止领取分成。':property?'。卖出后停止领取'+(riverHome?'房屋':'铺面')+'租金。':''));
 frame.classList.add('reviewed-floating-card','town-market-floating');
 const profitText=(gain>0?'+':'')+priceText(gain);
 const values=property?[
  ['成交金额',priceText(unitPrice)],
  ['实际到账',priceText(proceeds)],
  ['本次盈亏',profitText]
 ]:equity?[
  ['转让份额',deal.share+'%'],
  ['实际到账',priceText(proceeds)],
  ['本次盈亏',profitText]
 ]:[
  [bond?'卖出数量':'卖出'+deal.unit+'数',quantity+' '+deal.unit],
  ['每'+deal.unit+'成交价',priceText(unitPrice)],
  ['实际到账',priceText(proceeds)],
  [bond?'价差盈亏':'本次盈亏',profitText],
  ['剩余持有',remaining+' '+deal.unit]
 ];
 for(const [index,[label,value]] of values.entries()){
  const position=property?[47.5,61.5+index*5.94,48,5.94]:dividend?[50.2,55.9+index*5.61,46,5.61]:bookshop?[49.7,60+index*6.6,46,6.6]:equity?[46.6,61.65+index*6.7,49,6.7]:bond?[48.4,52.85+index*5.82,45.8,5.82]:[46.8,rowTops[index],48.2,dealId==='valley-stock'?6.2:6.6];
  const field=reviewedValue(frame,value,position);
  field.setAttribute('aria-label',label+' '+value);
 }
 placeReviewedAction(frame,$('actions').querySelector('button'),(dividend||property)?[19.3,85.8,61,10]:bookshop?[19.2,86.2,61,10.4]:equity?[20.2,88.65,59.2,9.3]:bond?[21,87.1,57,9.1]:dealId==='town-water'?[20.7,86,58.2,10]:[21,87.5,57.5,9.1]);
 data.replaceChildren(frame);
 data.style.display='block';
}
function showTownMarketPurchaseReceipt(dealId,deal,quantity,unitPrice,paid){
 const bookshop=dealId==='bluestone-bookshop';
 const dividend=dealId==='town-dividend';
 const water=dealId==='town-water';
 const schoolFlat=dealId==='school-flat';
 const property=dealId==='corner-shop'||dealId==='river-home';
 const equity=!!deal.share;
 const title=equity?'入股成功':'买入成功';
 showEvent('地图专用',title,'',[],[['继续',finish,true]]);
 const data=$('eventData');
 const frame=reviewedFrame('reviewed/'+dealId+'-buy-receipt.webp',deal.name+' · '+title);
 frame.classList.add('reviewed-floating-card','town-market-floating');
 const stationShop=dealId==='station-shop';
 if(stationShop){
  frame.classList.add('school-flat-quote');
  reviewedValue(frame,$('eventMonth').textContent.replace(/\s+/g,'').replace('·',' · '),[32,16,36,3.4]).classList.add('school-flat-quote-date');
 }
 const values=stationShop?[
  ['实际支付',priceText(paid)],
  ['每月租金',priceText(deal.rent)],
  ['每月净租金',priceText(deal.net)],
  ['剩余租期',deal.lease.initial+'个月']
 ]:schoolFlat?[
  ['实际支出',priceText(paid)],
  ['当前状态','空置'],
  ['空置每月支出',priceText(deal.lease.vacancy)],
  ['出租后月净租金',priceText(deal.net)]
 ]:property?[
  ['实际支出',priceText(paid)],
  ['每月租金',priceText(deal.rent)],
  ['每月净租金',priceText(deal.net)]
 ]:equity?[
  ['实际出资',priceText(paid)],
  ['持有份额',deal.share+'%'],
  ['每月分成','$0–$'+deal.maximum]
 ]:[
  ['买入'+deal.unit+'数',quantity+' '+deal.unit],
  ['每'+deal.unit+'成交价',priceText(unitPrice)],
  ['实际支出',priceText(paid)]
 ];
 for(const [index,[label,value]] of values.entries()){
  const field=reviewedValue(frame,value,stationShop?[59,65.5+index*5.13,29.5,4.7]:water?[46.5,59.05+index*7.9,48.5,7.9]:schoolFlat?[50.6,60.3+index*5.97,44.5,5.97]:property?[47.5,62.3+index*6.35,48,6.35]:dividend?[50.2,59.8+index*7.1,46,7.1]:bookshop?[49.7,60+index*6.6,46,6.6]:equity?[46.6,62+index*7.3,48.6,7.3]:[46.3,59.05+index*8,48,8]);
  field.setAttribute('aria-label',label+' '+value);
 }
 placeReviewedAction(frame,$('actions').querySelector('button'),stationShop?[25,87.8,50,8.2]:water?[20.5,86,59,10.5]:schoolFlat?[19.4,86.6,61,10.5]:(dividend||property)?[19.3,85,61,10.5]:bookshop?[19.2,86.2,61,10.4]:equity?[20.5,87,58.7,9.7]:[21.4,86,57,10]);
 data.replaceChildren(frame);
 data.style.display='block';
}
function openTownMarketTrade(move,dealId,quote=null,selectedQuantity=null){
 if(townOpportunityMove()!==move)return;
 const deal=TOWN_MARKET_DEALS[dealId];
 const selling=!!quote;
 const holding=selling?townMarketHoldings().find(h=>h.id===quote.holdingId):null;
 const owner=state,chosenSlot=slot,offer=move.offers;
 if(!deal||(selling&&(!holding||holding.deal!==dealId||holding.quantity<1||
  (deal.term&&holding.maturesAt<state.month))))return;
 const valid=()=>state===owner&&slot===chosenSlot&&townOpportunityMove()===move&&
  (offer?move.offers===offer&&!offer.resolved&&(!selling||offer.buyerQuote===quote):
   selling&&move.marketQuote===quote&&!move.offers);
 if(!valid())return;
 const alreadyOwned=!selling&&!deal.unit&&townMarketHoldings().some(item=>item.deal===dealId);
 const referencePrice=selling?holding.referencePrice:offer?.referencePrice;
 const cashPrice=selling?quote.price:(deal.term||dealId==='station-shop')?deal.price:
  (offer?.unitPrice??referencePrice??deal.legacyPrice??deal.price);
 const limit=deal.unit?(selling?holding.quantity:deal.limit):1;
 let quantity=selectedQuantity??(deal.unit?Math.min(limit,selling?limit:Math.max(1,Math.floor(state.cash/cashPrice)),deal.defaultQuantity??(deal.unit==='股'?20:10)):1);
 const amount=()=>roundCash(cashPrice*quantity-(holding?.debt??0));
 const profit=()=>roundCash(selling?(quote.price-holding.unitCost)*quantity:0);
 const buyLabel=deal.term?'认购':deal.share?'入股':'买',accept=selling?'卖':buyLabel,decline=selling?'不卖':'不'+buyLabel;
 const title=selling?(deal.share?deal.type+'收购报价':deal.type+'买家报价'):
  deal.share?deal.name+'入股':deal.term?'地图债券认购':'地图'+deal.type+'买入';
 function settle(acceptTrade){
  if(!valid()||(acceptTrade&&(selling?amount()<0&&state.cash< -amount():alreadyOwned||state.cash<amount())))return;
  const result=CareerLearningRules.atomic(state,()=>{
   if(acceptTrade){
    if(selling){
     state.cash=roundCash(state.cash+amount());
     holding.quantity-=quantity;
     if(!holding.quantity)state.townHoldings=townMarketHoldings().filter(item=>item!==holding);
    }else{
     if(!spendConfirmed('opportunity',amount(),{offer:dealId}))return false;
     townMarketHoldings().push({id:move.id,moveId:move.id,deal:dealId,unitCost:deal.unit?cashPrice:deal.price,quantity,debt:0,
      ...(referencePrice?{referencePrice}:{}),
      ...(deal.term?{incomeStart:state.month+1,maturesAt:state.month+deal.term}:deal.incomeDelay?{incomeStart:state.month+deal.incomeDelay}:{}),
      ...(deal.lease?{leaseEnd:state.month+(deal.lease.initial||0)}:{})});
    }
    if(selling)(state.financeLedger??=[]).push({kind:amount()<0?'opportunity':'opportunityIncome',month:state.month,amount:Math.abs(amount()),offer:dealId});
   }
   move.offers={month:state.month,pool:'map-market',deck:offer?.deck,ids:[dealId],resolved:acceptTrade?accept:decline};
   move.resolved=true;
   move.completedMonth=state.month;
   townState().history.push({id:move.id,die:move.die,to:move.to,month:state.month,type:townMoveType(move),offerId:dealId,outcome:move.offers.resolved,
    ...(deal.unit&&(!selling||acceptTrade)?{unitPrice:cashPrice,...(referencePrice?{referencePrice}:{})}:{})});
   return {};
  },save);
  if(!result.ok){
   openTownOpportunity(result.reason);
   $('eventDesc').textContent=result.reason;
   return;
  }
  if(acceptTrade&&!selling&&['valley-stock','steady-fund','river-stock','river-fund','flower-equity','bluestone-bookshop','town-dividend','corner-shop','river-home','school-flat','town-water','station-shop'].includes(dealId)){
   showTownMarketPurchaseReceipt(dealId,deal,quantity,cashPrice,amount());
   return;
  }
  if(acceptTrade&&selling&&['library-bond','valley-stock','steady-fund','river-stock','river-fund','flower-equity','town-water','bluestone-bookshop','town-dividend','corner-shop','river-home','school-flat','station-shop'].includes(dealId)){
   showTownMarketSaleReceipt(dealId,deal,{
    quantity,unitPrice:cashPrice,proceeds:amount(),gain:profit(),remaining:holding.quantity
   });
   return;
  }
  if(acceptTrade&&dealId==='library-bond'){
   showLibraryBondReceipt(deal,quantity,amount(),state.month+deal.term);
   return;
  }
  finish();
 }
 const dismiss=()=>settle(false);
 const cornerShopCard=dealId==='corner-shop'&&(!selling||!holding.debt);
 const riverHome=dealId==='river-home';
 const schoolFlatBuy=dealId==='school-flat'&&!selling;
 const stationShopBuy=dealId==='station-shop'&&!selling;
 const tablePropertyFunding=(cornerShopCard||riverHome)&&!selling&&!alreadyOwned&&roundCash(amount()-state.cash)>0;
 const stationShopFunding=stationShopBuy&&!alreadyOwned&&roundCash(amount()-state.cash)>0;
 const schoolFlatFunding=schoolFlatBuy&&!alreadyOwned&&roundCash(amount()-state.cash)>0;
 const propertyCard=stationShopBuy||schoolFlatBuy||cornerShopCard||(riverHome&&(!selling||!holding.debt));
 const floating=propertyCard||['town-dividend','library-bond','valley-stock','steady-fund','river-stock','river-fund','flower-equity','town-water','bluestone-bookshop'].includes(dealId);
 showEvent('地图专用',title,selling&&deal.unit&&!floating?'有买家想按当前报价收购你持有的'+deal.name+'。':'',[],[[accept,()=>settle(true),true],[decline,dismiss,false]]);
 if($('eventTitle').textContent===title){
  window.modalReturn=dismiss;
  window.modalReturnDirect=true;
 }
 const data=$('eventData');
 const valleyBuyer=selling&&dealId==='valley-stock';
 const reviewed=stationShopBuy?{buttons:[[8.3,85.3,40,10.2],[50.4,85.3,41,10.2]]}:propertyCard?{buttons:[[3.5,87,46,10],[50.4,87,46,10]]}:REVIEWED_MARKET_LAYOUT[dealId];
 const action=$('actions');
 const buttons=[...action.querySelectorAll('button')];
 const acceptButton=buttons[0];
 const inlineSecurityFunding=['valley-stock','steady-fund','river-stock','river-fund','town-water','town-dividend','library-bond'].includes(dealId)&&!selling&&!!reviewed;
 const securityLoan=inlineSecurityFunding?fundingButton():null;
 const bondFundingPositions=dealId==='library-bond'?[[13.5,87,26.5,8],[41,87,18,8],[60,87,26.5,8]]:null;
 let list,frame,fields=[];
 if(securityLoan)securityLoan.textContent='贷款';
 if(reviewed){
  const stage=selling?'buyer':schoolFlatFunding?'buy-loan':'buy';
  frame=reviewedFrame('reviewed/'+dealId+'-'+stage+'.webp',deal.name+' · '+title+(propertyCard&&selling?(riverHome?'。卖出后停止领取房屋租金。':'。卖出后停止领取铺面租金。'):''));
  if(floating)frame.classList.add('reviewed-floating-card','town-market-floating');
  if(stationShopBuy){
   frame.classList.add('school-flat-quote','station-shop-buy');
   const close=Object.assign(document.createElement('button'),{type:'button',textContent:'关闭'});
   close.onclick=()=>$('eventClose').click();
   placeReviewedAction(frame,close,[86,4.5,6.3,4.6]);
  }
  if(schoolFlatFunding||stationShopFunding||tablePropertyFunding){
   frame.classList.add(stationShopFunding?'station-shop-funding-card':tablePropertyFunding?'property-table-funding-card':'school-flat-funding-card');
   const loan=fundingButton();
   loan.textContent='贷款';
   buttons.splice(1,0,loan);
   if(stationShopFunding||tablePropertyFunding){
    for(const [button,kind] of [[buttons[0],'buy'],[loan,'loan'],[buttons[2],'decline']]){
     button.classList.add('shop-funding-'+kind);
    }
   }
  }
  const positions=tablePropertyFunding?[[4.3,88,29.6,8.8],[35.2,88,29.6,8.8],[66.1,88,29.6,8.8]]:
   stationShopFunding?[[7.1,85.3,27.5,9.6],[36.2,85.3,27.5,9.6],[65.3,85.3,27.5,9.6]]:
   schoolFlatFunding?[[3,87.4,31,10],[34.8,87.4,30.5,10],[65.7,87.4,31.5,10]]:
   (!selling&&reviewed.buyButtons)||reviewed.buttons;
  buttons.forEach((button,index)=>{
   if(securityLoan&&index===1)placeReviewedAction(frame,securityLoan,bondFundingPositions?.[1]??(dealId.startsWith('river-')?[40.8,87,18.4,9]:[40.4,86.5,19.2,9.5]));
   placeReviewedAction(frame,button,positions[index]);
  });
  data.replaceChildren(frame);
 }else{
  const art='assets/confirmed-20261128/'+(valleyBuyer?'valley-buyer':dealId+(selling?'-buyer':'-purchase'))+'.webp';
  data.innerHTML='<div class="town-opportunity town-market-card'+(valleyBuyer?' town-valley-buyer':'')+'"><img class="town-opportunity-art" src="'+art+'" alt=""><h3>'+deal.name+'</h3><dl></dl></div>';
  list=data.querySelector('dl');
 }
 data.style.display='block';
 function row(label,value,kind){
  const block=document.createElement('div'),term=document.createElement('dt'),detail=document.createElement('dd');
  if(kind)block.className=kind;
  term.textContent=label;
  if(value instanceof Node)detail.append(value);else detail.textContent=value;
  block.append(term,detail);list.append(block);
 }
 function update(){
  if(reviewed){
   fields.forEach(field=>field.remove());
   fields=[];
   const layout=reviewed[selling?'buyer':'buy'];
   if(schoolFlatFunding){
    const details=[
     ['一次性支付',priceText(amount()).replace(/\.00$/,''),[47,60.7,22,5.4]],
     ['差额','还差 '+priceText(roundCash(amount()-state.cash)).replace(/\.00$/,''),[71,61,23,5]],
     ['空置每月支出',priceText(deal.lease.vacancy),[59.5,73.75,24,5.4]],
     ['出租后月净租金',priceText(deal.net),[59.5,79.7,24,5.4]]
    ];
    fields=details.map(([label,value,position],index)=>{
     const field=reviewedValue(frame,value,position);
     field.setAttribute('aria-label',label+' '+value);
     if(index===1){
      field.id='town-purchase-shortfall';
      acceptButton.setAttribute('aria-describedby',field.id);
     }
     return field;
    });
   }else if(stationShopBuy){
    const details=[
     ['日期',$('eventMonth').textContent.replace(/\s+/g,'').replace('·',' · '),[36,13.7,28,4]],
     ['一次性支付',stationShopFunding?'一次性支付 '+priceText(amount()).replace(/\.00$/,''):priceText(amount()),stationShopFunding?[9,57.2,65,5.6]:[49.5,57.2,31,5.6]],
     ['每月租金',priceText(deal.rent),[70,65.3,19.1,4.7]],
     ['每月净租金',priceText(deal.net),[70,71.35,19.1,4.7]],
     ['剩余租期',deal.lease.initial+'个月',[70,77.45,19.1,4.7]]
    ];
    fields=details.map(([label,value,position],index)=>{
     const field=reviewedValue(frame,value,position);
     if(index===0)field.classList.add('school-flat-quote-date');
     if(index===1)field.classList.add('school-flat-quote-label','station-shop-payment');
     field.setAttribute('aria-label',stationShopFunding&&index===1?value:label+' '+value);
     return field;
    });
    if(stationShopFunding){
     const notice=reviewedValue(frame,'还差 '+priceText(roundCash(amount()-state.cash)).replace(/\.00$/,''),[54,57.2,39,5.6]);
     notice.id='town-purchase-shortfall';
     acceptButton.setAttribute('aria-describedby',notice.id);
     fields.push(notice);
    }
   }else if(propertyCard){
    const details=selling?[
     ['买家出价',priceText(cashPrice)],
     ['预计到账',priceText(amount())],
     ['预计盈亏',(profit()>0?'+':'')+priceText(profit())]
    ]:schoolFlatBuy?[
     ['一次性支付',priceText(amount())],
     ['当前状态','空置'],
     ['空置每月支出',priceText(deal.lease.vacancy)],
     ['出租后月净租金',priceText(deal.net)]
    ]:[
     ['一次性支付',priceText(amount())],
     ['每月租金',priceText(deal.rent)],
     ['每月净租金',priceText(deal.net)]
    ];
    fields=details.map(([label,value],index)=>{
     const position=schoolFlatBuy?[53,[59.8,66.65,73,79.1][index],43,6.3]:selling?[47,(riverHome?61:58.4)+index*(riverHome?6.65:7),49,7]:[49,62.6+index*7.2,47,7.2];
     const priceWithShortfall=tablePropertyFunding&&index===0;
     const field=reviewedValue(frame,priceWithShortfall?value.replace(/\.00$/,''):value,priceWithShortfall?[48,62.6,26,7.2]:position);
     field.setAttribute('aria-label',label+' '+value);
     return field;
    });
    if(tablePropertyFunding){
     const notice=reviewedValue(frame,'还差 '+priceText(roundCash(amount()-state.cash)).replace(/\.00$/,''),[70.8,62.6,26,7.2]);
     notice.id='town-purchase-shortfall';
     acceptButton.setAttribute('aria-describedby',notice.id);
     fields.push(notice);
    }
   }else if(layout){
    const [left,top,width,height]=layout;
    const values=selling?(deal.term?[priceText(quote.price)]:[priceText(holding.unitCost),priceText(quote.price)]):[priceText(cashPrice)];
    if(deal.unit)values.push(quantityControl());
    values.push(priceText(amount()));
    if(selling)values.push((profit()>0?'+':'')+priceText(profit()));
    if(deal.term&&!selling)values.push(priceText(roundCash(deal.coupon*quantity)));
    fields=values.map((value,index)=>{
     const inlineTotal=inlineSecurityFunding&&index===2&&roundCash(amount()-state.cash)>0;
     const rowPosition=Array.isArray(left)?layout[index]:[left,top+height*index,width,height];
     const field=reviewedValue(frame,value instanceof Node?'':value,inlineTotal?[40,rowPosition[1],29,rowPosition[3]]:rowPosition);
     if(value instanceof Node)field.append(value);
     const labels=deal.term?(selling?['买家出价','卖出数量','预计到账','预计价差盈亏']:['认购价','认购数量','预计支出','每月利息']):
      selling?(deal.unit?['持仓成本','买家出价','卖出数量','预计到账','预计盈亏']:['原始出资','买家报价','预计到账','预计盈亏']):
      ['买入价','买入数量','预计支出'];
     field.setAttribute('aria-label',labels[index]+(value instanceof Node?'':' '+value));
     return field;
    });
    if(inlineSecurityFunding&&roundCash(amount()-state.cash)>0){
     const [,totalTop,,totalHeight]=Array.isArray(left)?layout[2]:[left,top+height*2,width,height];
     const notice=reviewedValue(frame,'还差 '+priceText(roundCash(amount()-state.cash)),[65,totalTop,28,totalHeight]);
     notice.id='town-purchase-shortfall';
     fields.push(notice);
    }
   }
   updateAvailability();
   return;
  }
  list.replaceChildren();
  if(deal.unit){
   if(selling)row('买入成本',priceText(holding.unitCost)+'／'+deal.unit);
   row(selling?'买家出价':'买入价',priceText(cashPrice)+'／'+deal.unit);
   row((selling?'卖出':'买入')+(deal.unit==='股'?'股数':'份数'),quantityControl(),'town-trade-quantity-row');
  }else if(selling){
   if(deal.share){row('出售份额',deal.share+'%');row('原入股金额',priceText(holding.unitCost));}
   row('买家出价',priceText(quote.price));
   if(holding.debt)row(deal.type==='出租房'?'剩余房贷':'剩余贷款',priceText(holding.debt));
  }else if(deal.share){
   row('入股金额',priceText(deal.price));row('持有份额',deal.share+'%');row('预计月分成','$0–$'+deal.maximum);
  }else{
   row(deal.type==='出租房'?'房屋总价':'商铺总价',priceText(deal.price));row('一次性支付',priceText(amount()));
   if(deal.lease&&!deal.lease.initial){
    row('当前状态','空置');row('空置每月支出',priceText(deal.lease.vacancy));row('出租后月净租金',priceText(deal.net));
   }else{
    row('每月租金',priceText(deal.rent));row('每月净租金',priceText(deal.net));
    if(deal.lease)row('剩余租期',deal.lease.initial+'个月');
   }
  }
  if(selling){
   if(!deal.share)row(amount()<0?'需补差额':'一共到账',priceText(Math.abs(amount())),'town-trade-total-row');
   row(profit()<0?'本次净亏':profit()>0?'本次净赚':'本次盈亏',priceText(Math.abs(profit())),'town-trade-total-row');
  }else if(deal.unit)row('一共',priceText(amount()));
  updateAvailability();
 }
 function updateAvailability(){
  acceptButton.disabled=selling?amount()<0&&state.cash< -amount():alreadyOwned||state.cash<amount();
  if(securityLoan){
   const show=roundCash(amount()-state.cash)>0;
   frame.classList.toggle('security-funding-card',show);
   securityLoan.hidden=!show;
   if(show)acceptButton.setAttribute('aria-describedby','town-purchase-shortfall');
   else acceptButton.removeAttribute('aria-describedby');
   positionReviewedControl(acceptButton,show?(bondFundingPositions?.[0]??(dealId==='town-dividend'?[3.5,86.5,35.4,9.5]:dealId.startsWith('river-')?[14,87,26,9]:[9,86.5,30,9.5])):(reviewed.buyButtons||reviewed.buttons)[0]);
   positionReviewedControl(buttons[1],show?(bondFundingPositions?.[2]??(dealId==='town-dividend'?[61.1,86.5,35.4,9.5]:dealId.startsWith('river-')?[60,87,26,9]:[61,86.5,30,9.5])):(reviewed.buyButtons||reviewed.buttons)[1]);
  }
  if(purchaseFunding){
   const show=acceptButton.disabled;
   purchaseFunding.hidden=!show;
   if(show){
    purchaseFunding.firstElementChild.textContent='现金不足，还差 '+priceText(amount()-state.cash);
    acceptButton.setAttribute('aria-describedby',purchaseFunding.firstElementChild.id);
   }else acceptButton.removeAttribute('aria-describedby');
  }
 }
 function quantityControl(){
  const control=document.createElement('span');
  control.className='town-market-quantity';
  for(const [delta,label] of [[-1,'−'],[0,quantity+' '+deal.unit],[1,'+']]){
   if(!delta){control.append(document.createTextNode(label));continue;}
   const button=Object.assign(document.createElement('button'),{type:'button',textContent:label,disabled:quantity+delta<1||quantity+delta>limit});
   button.setAttribute('aria-label',delta<0?'减少数量':'增加数量');
   button.onclick=()=>{
    quantity+=delta;
    update();
    if(document.activeElement===document.body){
     const controls=data.querySelectorAll('.town-market-quantity button');
     (controls[delta<0?0:1]?.disabled?controls[delta<0?1:0]:controls[delta<0?0:1])?.focus();
    }
   };
   control.append(button);
  }
  return control;
 }
 function fundingButton(){
  const button=document.createElement('button');
  button.type='button';
  button.textContent='申请贷款';
  button.onclick=()=>{
   if(!valid())return;
   const gap=roundCash(amount()-state.cash);
   const reopen=()=>{if(valid())openTownMarketTrade(move,dealId,null,quantity);};
   if(gap>0)openBankLoan(gap,{returnDirect:true,after:reopen});
   else reopen();
  };
  return button;
 }
 const purchaseFunding=!selling&&!deal.share&&!alreadyOwned&&!schoolFlatFunding&&!stationShopFunding&&!tablePropertyFunding&&!inlineSecurityFunding?document.createElement('section'):null;
 if(purchaseFunding){
  purchaseFunding.className='town-purchase-funding';
  const notice=document.createElement('p');
  notice.id='town-purchase-shortfall';
  purchaseFunding.append(notice,fundingButton());
 }
 update();
 const shortfall=roundCash(amount()-state.cash);
 const bookshopFunding=dealId==='bluestone-bookshop';
 if(frame&&(dealId==='flower-equity'||bookshopFunding)&&!selling&&!alreadyOwned&&shortfall>0){
  frame.classList.add('security-funding-card','illustrated-equity-funding-card',dealId+'-funding-card');
  const loan=fundingButton();
  loan.textContent='贷款';
  const positions=bookshopFunding?[[4,87.7,33.8,9],[40,87.7,20,9],[62.2,87.7,33.8,9]]:[[10.1,86.1,30,9],[41,86.1,18,9],[59.9,86.1,30,9]];
  [acceptButton,loan,buttons[1]].forEach((button,index)=>placeReviewedAction(frame,button,positions[index]));
  reviewedValue(frame,priceText(amount()).replace(/\.00$/,''),bookshopFunding?[50,69.1,23,4.6]:[51,68.6,18,4.6]).classList.add('equity-funding-cost');
  const notice=reviewedValue(frame,'还差 '+priceText(shortfall).replace(/\.00$/,''),bookshopFunding?[70,69.1,24,4.6]:[68,68.6,20,4.6]);
  notice.id='town-purchase-shortfall';
  acceptButton.setAttribute('aria-describedby',notice.id);
 }else if(!selling&&deal.share&&!alreadyOwned&&shortfall>0){
  const funding=document.createElement('section');
  funding.className='town-equity-funding';
  const notice=document.createElement('p');
  notice.id='town-equity-shortfall';
  notice.textContent='现金不足，还差 '+priceText(shortfall);
  acceptButton.setAttribute('aria-describedby',notice.id);
  const choices=document.createElement('div');
  choices.className='town-equity-funding-choices';
  for(const button of buttons){
   button.removeAttribute('style');
   button.classList.remove('reviewed-opportunity-action');
  }
  choices.append(fundingButton(),...buttons);
  funding.append(choices);
  if(frame){
   frame.dataset.equityFunding=dealId;
   frame.append(funding);
   data.append(notice);
  }else{
   funding.prepend(notice);
   data.append(funding);
  }
 }
 if(!reviewed&&!selling&&TOWN_BIG_CARD_LAYOUTS[dealId])applyTownBigCard(dealId,deal.name,list);
 if(purchaseFunding)data.append(purchaseFunding);
 if(!reviewed&&selling&&!deal.unit){
  const reminder=document.createElement('p');
  reminder.textContent=deal.share?'卖出后，不再领取这家花店的分成。':'确认卖出后，本'+(deal.type==='商铺'?'商铺':'房屋')+'不再产生被动收入。';
  data.querySelector('.town-market-card').append(reminder);
 }
 const stationBuyer=dealId==='station-shop';
 if(selling&&(stationBuyer||dealId==='school-flat')&&!holding.debt){
  const quoteCard=reviewedFrame('reviewed/'+dealId+'-buyer.webp',title+' · '+deal.name+'。确认卖出后，本'+(stationBuyer?'商铺':'房屋')+'不再产生被动收入。');
  quoteCard.classList.add('reviewed-floating-card','town-market-floating','school-flat-quote');
  const saleProfit=profit();
  const profitLabel=saleProfit<0?'本次净亏':saleProfit>0?'本次净赚':'本次盈亏';
  reviewedValue(quoteCard,$('eventMonth').textContent.replace(/\s+/g,'').replace('·',' · '),stationBuyer?[33,10.25,34,3.4]:[32,10.25,36,3.4]).classList.add('school-flat-quote-date');
  reviewedValue(quoteCard,profitLabel,stationBuyer?[7.8,74.75,25,4.2]:[7.8,75.6,22,4]).classList.add('school-flat-quote-label');
  const totals=[['买家出价',cashPrice],['一共到账',amount()],[profitLabel,Math.abs(saleProfit)]];
  totals.forEach(([label,value],index)=>{
   const field=reviewedValue(quoteCard,priceText(value),stationBuyer?[64,62.9+index*5.93,29,4.2]:[65,64+index*5.8,28,4]);
   field.setAttribute('aria-label',label+' '+priceText(value));
  });
  const close=Object.assign(document.createElement('button'),{type:'button',textContent:'关闭'});
  close.onclick=()=>$('eventClose').click();
  placeReviewedAction(quoteCard,close,stationBuyer?[88.5,3.25,6.5,4.25]:[88,2.6,8,5]);
  quoteCard.querySelector('img').addEventListener('load',()=>{
   if(!valid()||!action.contains(buttons[0]))return;
   placeReviewedAction(quoteCard,buttons[0],stationBuyer?[6.1,86.5,43,8.6]:[6.3,87.6,43,8.5]);
   placeReviewedAction(quoteCard,buttons[1],stationBuyer?[50.8,86.5,43,8.6]:[51,87.6,43,8.5]);
   data.replaceChildren(quoteCard);
  },{once:true});
 }
}
function equipmentName(contract){
 if(contract.id==='craft')return '缝纫机 · 第 '+(signedContracts(contract.id).indexOf(contract)+1)+' 台';
 return SMALL_OPPORTUNITY_CARDS[contract.id].main.title;
}
function previewEquipmentTransfer(contract,back){
 const name=equipmentName(contract);
 const owner=state,month=state.month,chosenSlot=slot;
 const t=equipmentTerms(contract,month);
 if(contract.cancelled||!t.transfer)return back();
 showEvent('地图专用','转让'+name,contract.id==='craft'?'仅转让这台，立即停租，不恢复签约名额。':'确认后立即停止收款，不能再次认购。',[
  ['累计到账',priceText(t.paid*t.monthly)],['未收回成本',priceText(t.balance)],
  ['转让到账（八折）',priceText(t.transfer)],['放弃收款',t.remaining+' 期'],
  ['每月被动收入减少',priceText(t.passive)]
 ],[['确认转让',()=>{
  if(state!==owner||slot!==chosenSlot||state.month!==month||contract.cancelled||
    !state.smallOpportunityContracts?.includes(contract)||equipmentTerms(contract,month).transfer!==t.transfer)return;
  const result=CareerLearningRules.atomic(state,()=>{
   contract.cancelled=true;
   townProjectCredit(state,contract.id,t.transfer,month,name+' · 转让回款');
   return {};
  },save);
  if(result.ok)render();
  showEvent('地图专用',result.ok?name+'已转让':'转让未保存',
   result.ok?'到账 '+priceText(t.transfer)+'，合同已结束。':result.reason,[],[['返回地图资产',back,true]]);
 },true],['取消',back,false]]);
 window.modalReturn=back;
 window.modalReturnDirect=true;
}
function businessTitle(contract){
 const all=signedContracts(contract.id);
 return SMALL_OPPORTUNITY_CARDS[contract.id].main.title+
  (all.length>1?' · 第 '+(all.indexOf(contract)+1)+' 份':'');
}
function manageBusiness(contract,back){
 const rules=contractRules(contract),name=businessTitle(contract);
 const owner=state,month=state.month,chosenSlot=slot;
 const paused=!!contract.paused;
 const valid=()=>state===owner&&month===state.month&&chosenSlot===slot&&
  state.smallOpportunityContracts?.includes(contract)&&rules.pausable&&!contract.cancelled&&!!contract.paused===paused;
 const earned=contract.fulfilled===month;
 const summary=earned?'本月已履约，月底照常结算 '+priceText(workPayment(contract,rules))+'。':'本月未营业，无收入。';
 function change(end){
  if(!valid())return;
  const result=CareerLearningRules.atomic(state,()=>{
   if(end)contract.cancelled=true;
   else contract.paused=!paused;
   contract.misses=0;
   return {};
  },save);
  if(!result.ok)return showEvent('地图专用','操作未保存',result.reason,[],[['返回地图资产',back,true]]);
  render();
  back();
 }
 function confirmEnd(){
  if(!valid())return;
  showEvent('地图专用','结束'+name,summary+'结束后不返本，无法恢复这份合同。'+(rules.once?'本局不能再次购买。':''),[],
   [['确认结束',()=>change(true),true],['取消',()=>manageBusiness(contract,back),false]]);
  window.modalReturn=back;window.modalReturnDirect=true;
 }
 showEvent('地图专用',name,summary+'暂停或恢复从下月起生效。连续 3 个月未履约自动暂停。'+
  (rules.stressLimit?'压力达到 '+rules.stressLimit+' 时停工。':''),
  [['下月安排',paused?'暂停':'经营'],['营业月投入',workCostText(rules)],
   ['营业月净额',workIncomeText(rules,contractMonthly(contract))],['计入被动收入',priceText(0)]],
  [[paused?'恢复经营':'暂停经营',()=>change(false),true],['结束经营',confirmEnd,false],['返回',back,false]]);
 window.modalReturn=back;window.modalReturnDirect=true;
}
function openTownMarketHoldings(back){
 const actions=[];
 const rows=townMarketHoldings().map(holding=>{
  const deal=TOWN_MARKET_DEALS[holding.deal];
  const detail=deal.term?holding.quantity+' '+deal.unit+' · 每月利息 '+priceText(roundCash(holding.quantity*deal.coupon))+
   ' · 第 '+(Math.floor(holding.maturesAt/12)+1)+' 年第 '+(holding.maturesAt%12+1)+' 月到期':
   deal.unit?holding.quantity+' '+deal.unit+' · 成本 '+priceText(holding.unitCost)+'／'+deal.unit:
   deal.share?deal.share+'% · 预计月分成 $0–$'+deal.maximum:
   deal.lease?townLeaseHoldingText(holding,deal):'每月净租金 '+priceText(deal.net);
  return [deal.name,detail];
 });
 for(const asset of townBusinessAssets())rows.push([asset.name,'每月净收入 '+priceText(asset.cf)+' · 投入 '+priceText(asset.cost)]);
 for(const contract of state.smallOpportunityContracts||[]){
  if(contract.cancelled)continue;
  const rules=SMALL_OPPORTUNITY_RULES[contract.id],card=SMALL_OPPORTUNITY_CARDS[contract.id];
  if(rules?.pausable){
   const terms=contractRules(contract),name=businessTitle(contract);
   const status=contract.paused?'已暂停':contract.misses?'连续缺工 '+contract.misses+' 个月':
    state.month<contract.start?'次月开始':'经营中';
   const amount=contract.fulfilled===state.month?workPayment(contract,terms):0;
   rows.push([name,status+' · 本月净额 '+priceText(amount)+' · 被动 $0'],
    ['营业月',workIncomeText(terms,contractMonthly(contract))+' · '+workCostText(terms)]);
   actions.push(['管理'+name,()=>manageBusiness(contract,()=>openTownMarketHoldings(back)),false]);
   continue;
  }
  if(rules?.periods){
   const t=equipmentTerms(contract,state.month);
   if(!t.remaining)continue;
   const name=equipmentName(contract);
   rows.push([name,(state.month<contract.start?'次月起':'')+'每月到账 '+priceText(t.monthly)+' · 被动 '+priceText(t.passive)]);
   if(contract.periods){
    rows.push(['剩余 '+t.remaining+' 期','累计到账 '+priceText(t.paid*t.monthly)+' · 未收回 '+priceText(t.balance)]);
    if(t.transfer)actions.push(['转让'+name+' · '+priceText(t.transfer),()=>previewEquipmentTransfer(contract,()=>openTownMarketHoldings(back)),false]);
   }
   continue;
  }
  if(card&&rules)rows.push([card.main.title,rules.salesFee?'成交额的 5% 减每场 '+priceText(rules.venueRent)+' 场租':(rules.workHours?'履约后月收入 ':'每月净收入 ')+priceText(contractMonthly(contract))]);
 }
 for(const item of townProjects().filter(project=>project.status!=='closed')){
  const project=TOWN_PROJECTS[item.id];
  if(item.id==='charging'){
   const receipts=item.recentReceipts||[];
   rows.push([project.name+' · 预计被动',priceText(chargingExpected(item))+' / 月'],
    ['按用量结算','高 +'+priceText(item.monthly??310)+' · 低 −'+priceText(-project.fallback)]);
   if(receipts.length)rows.push(['近 '+receipts.length+' 个月实际月均',priceText(roundCash(receipts.reduce((a,b)=>a+b,0)/receipts.length))]);
   continue;
  }
  if(item.id==='vending'&&item.status==='active'){
   const stocked=item.restockMonth===state.month;
   rows.push([project.name+' · '+(stocked?'已补货':'委托中'),'本月到账 '+priceText(stocked?project.selfMonthly:project.monthly)],
    ['每月被动 '+priceText(project.monthly),'补货另赚 '+priceText(project.selfMonthly-project.monthly)+' · 3 小时 / 4 能量'],
    ['下月默认委托','长期经营，暂无回购']);
   actions.push([project.name,()=>openTownProjectDecision(item),false]);
   continue;
  }
  const detail=item.status==='waiting'?'剩余 '+Math.max(0,item.due-state.month)+' 个月':
   item.status==='ready'?'等待选择':
   item.id==='truck'?'出租中 · 每月被动 '+priceText(project.monthly)+' · 不能出售':
   '每月 '+priceText(townProjectContractMonthly(item,project))+(item.due?' · 剩余 '+(item.due-state.month)+' 个月':'');
  rows.push([project.name,detail]);
  if(item.recovery){
   const paid=state.month-item.started;
   rows.push(['每月被动 '+priceText(item.monthly-item.recovery),'累计到账 '+priceText(paid*item.monthly)+' · 未收回 '+priceText((item.due-state.month)*item.recovery)]);
  }
  if(item.id==='chamber')rows.push(['到期返本 '+priceText(project.cost),'累计利息 '+priceText((state.month-item.started)*townProjectContractMonthly(item,project))+' · 不可提前赎回']);
  if(item.status==='ready'||item.id==='vending')actions.push([project.name,()=>openTownProjectDecision(item),false]);
 }
 actions.push(['返回',back,true]);
 showEvent('地图专用','地图资产','',rows.length?rows:[['目前没有地图资产','—']],actions);
}

function townLeaseNet(holding,deal,month){
 if(month>=holding.leaseEnd)return -deal.lease.vacancy;
 if(holding.renewalStart===undefined)return deal.net;
 return month>=holding.renewalStart?(holding.renewalNet??deal.lease.net):holding.previousLeaseNet;
}
function townLeaseHoldingText(holding,deal){
 const net=townLeaseNet(holding,deal,state.month);
 if(net<0)return '空置 · 每月支出 '+priceText(-net);
 return '剩余 '+(holding.leaseEnd-state.month)+' 个月 · 月净租金 '+priceText(net);
}
function townLeaseCandidate(move){
 return townMarketHoldings().find(holding=>{
  const lease=TOWN_MARKET_DEALS[holding.deal].lease;
  if(!lease||holding.moveId===move.id||holding.lastLeaseOffer===state.month)return false;
  const remaining=holding.leaseEnd-state.month;
  return townLeaseEarlyExit(holding)||remaining<=0||(lease.initial&&remaining===1&&(!holding.renewalStart||state.month>=holding.renewalStart));
 });
}
function townLeaseEarlyExit(holding){
 return holding.deal==='school-flat'&&holding.leaseEnd-state.month===3&&holding.earlyExitOfferedFor!==holding.leaseEnd;
}
function showSchoolFlatLeaseReceipt(deal,earlyExit){
 const title=earlyExit?'退租已确认':'签约成功';
 const note=earlyExit?'本月租金照常在月底结算。':'首次收租：本月月底。';
 showEvent('地图专用',title,'',[],[['继续',finish,true]]);
 const data=$('eventData');
 const frame=reviewedFrame(earlyExit?'reviewed/school-flat-early-exit-receipt.webp':'reviewed/school-flat-lease-receipt.webp',deal.name+' · '+title+'。'+note);
 frame.classList.add('reviewed-floating-card','town-market-floating');
 const rows=earlyExit?[
  ['解约补偿已到账',priceText(deal.rent)],
  ['本月净租金',priceText(deal.net)],
  ['下月起空置支出',priceText(deal.lease.vacancy)+'／月']
 ]:[['租客','小学老师'],['租期',deal.lease.term+'个月'],['每月租金',priceText(deal.rent)],['每月净租金',priceText(deal.net)]];
 for(const [index,[label,value]] of rows.entries()){
  const field=reviewedValue(frame,value,earlyExit?[53,53.4+index*7.45,42,7.45]:[47,55.3+index*6.05,48,6.05]);
  field.setAttribute('aria-label',label+' '+value);
 }
 placeReviewedAction(frame,$('actions').querySelector('button'),earlyExit?[19,85,62,10.5]:[18.6,86.5,62,10.4]);
 data.replaceChildren(frame);
 data.style.display='block';
}
function showStationLeaseResult(deal,accepted,charge,renewing,renovationFrom){
 const renovated=renovationFrom!==undefined;
 const title=renovated?'翻新续租成功':renewing?(accepted?'续租成功':'不续租'):(accepted?'签约成功':'再等等');
 const note=renewing?(accepted?'新租约从现有租约到期后开始。':'原租约照常到期。'):
  (accepted?'首次收租：本月月底。':'铺面继续空置。');
 showEvent('地图专用',title,'',[],[['继续',finish,true]]);
 const data=$('eventData');
 const art=renovated?'station-shop-renovated':renewing?(accepted?'station-shop-renewed':'station-shop-renewal-declined'):
  (accepted?'station-shop-application-signed':'station-shop-application-deferred');
 const frame=reviewedFrame('reviewed/'+art+'.webp',deal.name+' · '+title+'。'+note);
 frame.classList.add('reviewed-floating-card','town-market-floating','school-flat-quote');
 const date=$('eventMonth').textContent.replace(/\s+/g,'').replace('·',' · ');
 reviewedValue(frame,date,renovated?[32,14.6,36,2.8]:accepted?[35,12.6,35,4.2]:[32,14.7,36,4]).classList.add('school-flat-quote-date');
 const values=renovated?[
  ['实付翻新费',priceText(charge)],
  ['新租约',deal.lease.term+'个月'],
  ['原租约月净租金',priceText(renovationFrom)],
  ['新租约月净租金',priceText(deal.lease.renovation.net)]
 ]:accepted?[
  [renewing?'实际支付':'实付装修补贴',priceText(charge)],
  [renewing?'新租约':'租期',deal.lease.term+'个月'],
  [renewing?'续租月租金':'每月租金',priceText(deal.lease.rent)],
  [renewing?'续租后月净租金':'每月净租金',priceText(deal.lease.net)]
 ]:[['本次支付',priceText(charge)],['空置每月支出',priceText(deal.lease.vacancy)]];
 for(const [index,[label,value]] of values.entries()){
  const field=reviewedValue(frame,value,renovated?[59,65.25+index*4.17,29,3.05]:accepted?[70,61.1+index*4.84,20.3,4.45]:[68,67.4+index*5.65,22,5]);
  if(renovated)field.classList.add('school-flat-quote-label');
  field.setAttribute('aria-label',label+' '+value);
 }
 placeReviewedAction(frame,$('actions').querySelector('button'),renovated?[29.4,87.3,40.6,8]:accepted?[30,86.6,40,9.6]:[26.5,86,47,10.3]);
 data.replaceChildren(frame);
 data.style.display='block';
}
function openTownLeaseOffer(move,holding){
 const deal=TOWN_MARKET_DEALS[holding.deal],lease=deal.lease;
 const earlyExit=townLeaseEarlyExit(holding);
 const station=!!lease.initial,renewing=station&&holding.leaseEnd>state.month;
 const start=Math.max(state.month,holding.leaseEnd),cost=lease.subsidy||0;
 const approve=earlyExit?'同意退租':renewing?'续租':'签约',decline=earlyExit?'按原约':renewing?'不续租':'再等等';
 const owner=state,chosenSlot=slot;
 const renovation=renewing?lease.renovation:null;
 function choose(accepted,renovate=false){
  const charge=renovate?renovation.cost:cost;
  if(state!==owner||slot!==chosenSlot||townOpportunityMove()!==move||
   move.offers||townLeaseCandidate(move)!==holding||(accepted&&state.cash<charge))return;
  const result=CareerLearningRules.atomic(state,()=>{
   if(earlyExit){
    holding.earlyExitOfferedFor=holding.leaseEnd;
    if(accepted){
     holding.leaseEnd=state.month+1;
     state.cash=roundCash(state.cash+deal.rent);
     (state.financeLedger??=[]).push({kind:'opportunityIncome',month:state.month,amount:deal.rent,offer:'school-flat-early-exit'});
    }
   }else if(accepted){
    if(charge&&!spendConfirmed('opportunity',charge,{offer:holding.deal}))return false;
    if(station){
     holding.previousLeaseNet=townLeaseNet(holding,deal,state.month);
     holding.renewalStart=start;
     holding.renewalNet=renovate?renovation.net:lease.net;
    }
    holding.leaseEnd=start+lease.term;
   }
   holding.lastLeaseOffer=state.month;
   move.offers={month:state.month,pool:'map-market',ids:[holding.deal],resolved:renovate?'翻新续租':accepted?approve:decline};
   move.resolved=true;
   move.completedMonth=state.month;
   townState().history.push({id:move.id,die:move.die,to:move.to,month:state.month,type:townMoveType(move),offerId:holding.deal,outcome:move.offers.resolved});
   return {};
  },save);
  if(result.ok){
   if(accepted&&holding.deal==='school-flat')showSchoolFlatLeaseReceipt(deal,earlyExit);
   else if(station)showStationLeaseResult(deal,accepted,accepted?charge:0,renewing,renovate?holding.previousLeaseNet:undefined);
   else finish();
  }
  else{
   openTownOpportunity(result.reason);
   $('eventDesc').textContent=result.reason;
  }
 }
 const title=earlyExit?'租客提前退租':renewing?'商铺续租报价':station?'商铺租客申请':'租客申请';
 const rows=earlyExit?[
  ['原租约剩余',(holding.leaseEnd-state.month)+'个月'],
  ['提前解约补偿',priceText(deal.rent)+'（一个月租金）'],
  ['下月起空置支出',priceText(lease.vacancy)+'／月'],
  ['按原约月净租金',priceText(deal.net)]
 ]:station?[
  [renewing?'续租期限':'租期',lease.term+'个月'],
  [renewing?'续租月租金':'每月租金',priceText(lease.rent)],
  [renewing?'续租后月净租金':'每月净租金',priceText(lease.net)],
  ['一次性装修补贴',priceText(cost)],['空置每月支出',priceText(lease.vacancy)]
 ]:[['申请人','小学老师'],['租期',lease.term+'个月'],['每月租金',priceText(deal.rent)],['每月净租金',priceText(deal.net)]];
 function renderLeaseCard(title,rows,actions,art,note,description=''){
  showEvent('地图专用',title,'',[],actions);
  if($('eventTitle').textContent===title){
   window.modalReturn=dismissLease;
   window.modalReturnDirect=true;
  }
  $('eventData').innerHTML='<div class="town-opportunity town-market-card"><img class="town-opportunity-art" src="'+art+'" alt=""><h3>'+deal.name+'</h3>'+
   (description?'<p>'+description+'</p>':'')+'<dl>'+
   rows.map(([label,value])=>'<div><dt>'+label+'</dt><dd>'+value+'</dd></div>').join('')+
   '</dl><p>'+note+'</p></div>';
  $('eventData').style.display='block';
  if(art.endsWith('/station-shop-renovation.webp')){
   const data=$('eventData');
   const original=data.firstElementChild;
   const buttons=[...$('actions').querySelectorAll('button')];
   const frame=reviewedFrame('reviewed/station-shop-renovation.webp',[title,deal.name,description,note].join('。'));
   frame.classList.add('reviewed-floating-card','town-market-floating','school-flat-quote');
   reviewedValue(frame,$('eventMonth').textContent.replace(/\s+/g,'').replace('·',' · '),[34,11.5,32,3.1]).classList.add('school-flat-quote-date');
   for(const [index,[label,value]] of rows.entries()){
    const field=reviewedValue(frame,value,[73,58.1+index*4.21,19,3.95]);
    field.setAttribute('aria-label',label+' '+value);
   }
   const close=Object.assign(document.createElement('button'),{type:'button',textContent:'关闭'});
   close.onclick=()=>$('eventClose').click();
   placeReviewedAction(frame,close,[85.8,3.2,8,5.5]);
   frame.querySelector('img').addEventListener('load',()=>{
    if(data.firstElementChild!==original||!$('actions').contains(buttons[0]))return;
    placeReviewedAction(frame,buttons[0],[5.5,85.6,44,10.1]);
    placeReviewedAction(frame,buttons[1],[50.6,85.6,44,10.1]);
    data.replaceChildren(frame);
   },{once:true});
  }
 }
 const dismissLease=()=>choose(false);
 const actions=[[approve,()=>choose(true),true,state.cash<cost],[decline,dismissLease,false]];
 const renewalNote='新租约从现有租约到期后开始。';
 if(renovation)actions.push(['查看翻新方案',()=>renderLeaseCard('商铺翻新换提租',[
  ['一次性翻新费',priceText(renovation.cost)],['新租约',lease.term+'个月'],
  ['不翻新月净租金',priceText(lease.net)],['翻新后月净租金',priceText(renovation.net)],
  ['原价续租装修补贴',priceText(cost)]
 ],[['翻新续租',()=>choose(true,true),true,state.cash<renovation.cost],
    ['原价续租',()=>choose(true),false,state.cash<cost]],
 'assets/confirmed-20261128/station-shop-renovation.webp',renewalNote,
 '租客拿来一张门面草图。他想换掉褪色的遮阳棚，也愿意在新租约里多付一些租金。'),false]);
 if(earlyExit){
  const description='租客因工作调动，希望月底搬走。';
  const note='本月租金照常结算。';
  showEvent('地图专用',title,'',[],actions);
  if($('eventTitle').textContent===title){
   window.modalReturn=dismissLease;
   window.modalReturnDirect=true;
  }
  const data=$('eventData');
  const frame=reviewedFrame('reviewed/school-flat-early-exit.webp',[deal.name,title,description,note].join('。'));
  frame.classList.add('reviewed-floating-card','town-market-floating');
  for(const [index,[label,value]] of rows.entries()){
   const field=reviewedValue(frame,value,[47,55.1+index*6.1,47,6.1]);
   field.setAttribute('aria-label',label+' '+value);
  }
  const buttons=$('actions').querySelectorAll('button');
  placeReviewedAction(frame,buttons[0],[3.9,88.1,45.4,9]);
  placeReviewedAction(frame,buttons[1],[50.4,88.1,45.4,9]);
  data.replaceChildren(frame);
  data.style.display='block';
  return;
 }
 const scene=renewing?['station-shop-renewal.webp','便利店的租客想继续做车站的生意。他愿意再签一年，希望你补贴一笔店面整理费。']:
  station?['station-shop-application.webp','一位曾在站前摆摊的店主看中了空出来的铺面。他想把生意搬进室内，开一家便利店。']:
  ['school-flat-lease-application.webp','附近小学的一位老师来看房。她想找个步行就能上班的住处，愿意先签一年。'];
 renderLeaseCard(title,rows,actions,'assets/confirmed-20261128/'+scene[0],
  renewing?renewalNote:'签约后，从本月月底开始收租。',scene[1]);
 if(station||holding.deal==='school-flat'){
  const data=$('eventData');
  const original=data.firstElementChild;
  const buttons=[...$('actions').querySelectorAll('button')];
  const frame=reviewedFrame('reviewed/'+scene[0],[title,deal.name,scene[1],renewing?renewalNote:'签约后，从本月月底开始收租。'].join('。'));
  frame.classList.add('reviewed-floating-card','town-market-floating','school-flat-quote');
  reviewedValue(frame,$('eventMonth').textContent.replace(/\s+/g,'').replace('·',' · '),station?[33,9.7,34,3]:[32.5,11.4,35,3.3]).classList.add('school-flat-quote-date');
  for(const [index,[label,value]] of rows.entries()){
   const field=reviewedValue(frame,value,station?[70,(renewing?55.5:59.75)+index*4.16,22,3.55]:[46.3,62.5+index*4.45,44,3.85]);
   if(!station)field.classList.add('school-flat-quote-label');
   field.setAttribute('aria-label',label+' '+value);
  }
  const close=Object.assign(document.createElement('button'),{type:'button',textContent:'关闭'});
  close.onclick=()=>$('eventClose').click();
  placeReviewedAction(frame,close,station?[88.5,3.1,5.5,3.4]:[87.5,2.7,7.2,4.7]);
  frame.querySelector('img').addEventListener('load',()=>{
   if(data.firstElementChild!==original||!$('actions').contains(buttons[0]))return;
   const positions=renewing?[[4.6,81.7,44.5,7.6],[51.3,81.7,44,7.6],[4.6,90.6,90.6,6.5]]:station?[[4.4,87,45,8],[51.2,87,44.4,8]]:[[13,87.8,37,8],[52.5,87.8,36.3,8]];
   buttons.forEach((button,index)=>placeReviewedAction(frame,button,positions[index]));
   data.replaceChildren(frame);
  },{once:true});
 }
}
