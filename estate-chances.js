globalThis.EstateChances=(()=>{
 // Independent rolls travel with the viewing. Reopening a panel never draws again.
 const draw=()=>Array.from({length:5},()=>Math.floor(Math.random()*100));
 function rolls(g,t){
  if(t.rolls)return t.rolls;
  // Older saves lack rolls. Use stable booking and customer identifiers.
  const key=[g.id,t.house,t.month,t.key].join('/');
  let n=123;
  for(const ch of key)n=(Math.imul(n,31)+ch.charCodeAt(0))>>>0;
  return Array.from({length:5},()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return Math.floor(n/4294967296*100)});
 }
 const clamp=n=>Math.max(5,Math.min(95,n));
 function estimate(g,r,t,economy,level=1,communication=1){
  const room=(g.budget-r.price)/g.budget;
  const fit=room>=.1?9:room>=.05?4:room>=.02?0:-9;
  const pressure=[0,9,-3,-6,5][economy]??0;
  const trust=g.referrer?4:0;
  const extra=t.feedback?.status==='wait'?5:0;
  const verified=t.feedback?.verified||t.feedback?.finding;
  const interest=fit+trust-pressure;
  const bonus=3*(communication-1);
  const baseCheck=69+interest+extra,baseCall=(verified?64:39)+interest+extra;
  const check=clamp(baseCheck+bonus),call=clamp(baseCall+bonus);
  const revise=clamp(60+5*(level-1)-pressure);
  const agree=clamp(74+fit+trust-pressure+(verified?5:0)+(t.deal?.stage==='revised'?8:0));
  return {check,call,revise,agree,fit,pressure,trust,checkGain:check-clamp(baseCheck),callGain:call-clamp(baseCall),reviseGain:revise-clamp(60-pressure)};
 }
 function respond(odds,roll,again){
  if(roll<odds)return 'ready';
  return !again&&roll<odds+Math.ceil((100-odds)*.65)?'wait':'search';
 }
 function release(c,r,reason){
  const h=c.history.findLast(item=>item.house===r.id);
  if(h){h.tour=c.tour;h.reason=reason}
  delete c.interest;delete c.tour;delete c.viewing;
  if(r.reserved){delete r.reserved;r.expired=true}
 }
 return {draw,rolls,estimate,respond,release};
})();
