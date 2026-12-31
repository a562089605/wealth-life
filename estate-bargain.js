globalThis.EstateBargain=(()=>{
 // Owner limits belong to a listing. Customer limits belong to one viewing.
 function terms(g,r,t){
  const d=t.deal, rent=r.rent, asking=d?.asking??r.price;
  const offer=d?.offer??asking-(rent?100:12000);
  const counter=d?.counter??asking-(rent?30:3000);
  const step=rent?5:500;
  const sample=EstateChances.rolls(g,t)[4]??(r.id*17+t.month*29)%100;
  const floor=d?.floor??r.floor??Math.min(d?.price??counter,counter-step*(1+(r.id*7+7+Math.floor(asking/step))%11));
  const limit=d?.limit??Math.min(g.budget,Math.max(offer,counter+step*(3-Math.floor(sample/10))));
  const round=d?.round??(d?.declined||d?.stage==='revised'?2:d?1:0);
  const price=d?.price??counter;
  return {...d,asking,offer,counter,floor,limit,round,price,step,
   traded:!!(d?.traded||d?.declined||d?.stage==='revised'),history:d?.history||[]};
 }
 function options(b,odds,discount){
  const room=b.price-b.offer;
  const raise=Math.min(b.limit,b.price,b.offer+Math.ceil(room/(2*b.step))*b.step);
  const cut=Math.min(discount,room);
  const open=b.round>0&&b.round<3&&room>0;
  return {raise,cut,canRaise:open&&!b.raised&&raise>b.offer,canTrade:open&&!b.traded,
   acceptance:b.price>b.limit?0:room===0?100:Math.min(95,odds.agree+(b.raised?4:0))};
 }
 function canMediate(b,job){
  return job==='资深房产经纪人'&&['counter','revised'].includes(b.stage)&&
   b.round===3&&!b.mediated&&b.price>b.limit&&b.offer<=b.limit;
 }
 function advance(b,action,o,ctx){
  const {rolls,odds,level,base,flexible,month,date}=ctx;
  const next={...b,terms:b.terms||base};
  if(action==='open'&&!b.round){
   Object.assign(next,{stage:'counter',month});
  }else if(action==='raise'&&o.canRaise){
   next.raised=true;
   next.offer=o.raise;
   next.price=Math.max(b.floor,next.offer,b.price-2*b.step);
  }else if(action==='revise'&&o.canTrade){
   next.traded=true;
   if(rolls[2]<odds.revise){
    Object.assign(next,{price:Math.max(b.floor,b.price-o.cut),terms:flexible,level,stage:'revised'});
   }else next.declined=true;
  }else if(action==='mediate'&&canMediate(b,ctx.job)){
   // Ask for a final quote without revealing the client's budget.
   if(b.floor>b.limit)return null;
   next.price=Math.max(b.offer,b.floor);
   next.mediated=true;
   next.history=[...b.history,{action,offer:b.offer,price:next.price,month}];
   return next;
  }else if(action==='accept'&&b.round>0){
   if(rolls[3]>=o.acceptance)return null;
   return {...next,stage:'agreed',date,agreedMonth:month};
  }else throw Error('无效的议价步骤');
  next.round++;
  next.history=[...b.history,{action,offer:next.offer,price:next.price,month}];
  return next;
 }
 return {terms,options,advance,canMediate};
})();
