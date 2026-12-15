// Pure state helpers: caller owns save and the monthly settlement UI.
// Absolute zero-based month indices; never infer recovery from health alone.
function eventTimeLedger(s){return s.eventTimeLedger??={version:1,events:{},months:{}}}
function recordForcedEventTime(s,{id,month,hours,available}){
 if(!id||!Number.isInteger(month)||month<0||!Number.isFinite(hours)||hours<0||!Number.isFinite(available)||available<0)throw Error('Invalid forced time entry');
 const l=eventTimeLedger(s),key=month+':'+id;if(l.events[key])return l.events[key];
 const used=Math.min(available,hours),debt=hours-used;
 return l.events[key]={id,month,hours,used,debt,remaining:debt,allocations:[],returnRequired:debt>0||hours===available};
}
function allocateEventTimeDebt(s,{month,baseHours,recovery}){
 if(!Number.isInteger(month)||month<0||!Number.isFinite(baseHours)||baseHours<0||typeof recovery!=='boolean')throw Error('Invalid month time allocation');
 const l=eventTimeLedger(s),prior=l.months[month];if(prior)return prior;
 let capacity=recovery?0:baseHours;
 let applied=0;
 if(!recovery){
  // Pay the oldest debt first, leaving any balance for subsequent months.
  for(const entry of Object.values(l.events).sort((a,b)=>a.month-b.month||a.id.localeCompare(b.id))){
   if(capacity<=0)break;
   if(entry.month>=month||!entry.remaining)continue;
   const hours=Math.min(capacity,entry.remaining);
   entry.remaining-=hours;
   entry.allocations.push({month,hours});
   applied+=hours;
   capacity-=hours;
  }
 }
 return l.months[month]={month,recovery,baseHours,applied,remainingHours:capacity};
}
if(typeof module!=='undefined')module.exports={recordForcedEventTime,allocateEventTimeDebt};
