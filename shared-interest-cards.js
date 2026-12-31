// Shared-interest event snapshots and settlement.
(function(root){'use strict';
 const D=root.SharedInterestCardData||(typeof require==='function'?require('./shared-interest-card-data'):null);
 const S=root.SharedInterestSelection||(typeof require==='function'?require('./shared-interest-selection'):null);
 const forceTime=root.recordForcedEventTime||(typeof require==='function'?require('./time-ledger').recordForcedEventTime:null);
 const H=root.HobbyLearning||(typeof require==='function'?require('./hobby-learning'):null);
 const cards=Object.fromEntries([...D.cards,...D.cookingCards,...D.nailCards].map(c=>[c.id,c])),copy=x=>JSON.parse(JSON.stringify(x)),clamp=x=>Math.max(0,Math.min(100,x));
 const current=s=>s.town?.movement?.sharedInterestCard;
 const hours=s=>(s.sharedInterestCards?.receipts||[]).filter(r=>r.month===s.month).reduce((n,r)=>n+(r.time?.used??r.effects.hours),0);
 function installmentDue(s){
  const award=s.sharedInterestCards?.installmentAward;
  return award&&s.month>=award.startMonth&&s.month<award.startMonth+award.months?award.amount:0;
 }
 function data(s){return s.sharedInterestCards??={version:1,used:[],receipts:[]};}
 function atomic(s,fn,save){const before=copy(s);try{const result=fn();if(save()===false)throw Error('save');return result;}catch(e){for(const k of Object.keys(s))delete s[k];Object.assign(s,before);return {ok:false,reason:'save'};}}
 function eligible(s,kind,pid){return S.groups(s).some(g=>g.people.some(p=>p.personId===pid&&p.cards.some(c=>c.id===kind)));}
 function saveCard(s,kind,pid,moveId,opts={}){
  const m=s.town?.movement,c=cards[kind],p=s.people?.find(p=>p.id===pid);
  if(!m||m.id!==moveId||m.month!==s.month||m.resolved||m.opened||m.payExpected||m.sharedInterestCard||m.relationshipLifeCard||s.petMapEvents?.records?.[s.month+':'+moveId]||!c||(!p&&c.hobby!=='cooking'&&kind!=='yoga-trial')||!eligible(s,kind,pid)||typeof opts.save!=='function')return {ok:false,reason:'stale'};
  return atomic(s,()=>{
   const r={version:1,id:'shared-interest:'+s.month+':'+moveId+':'+kind,kind,hobby:c.hobby,personId:pid,personName:p?.name,month:s.month,moveId,status:'pending',options:copy(c.options)};
   if(c.legacy)r.readingRedraw=true;
   if(c.followup){const n=(opts.random||Math.random)();if(!Number.isFinite(n)||n<0||n>=1)throw Error('random');const {weights,outcomes}=c.followup;let remaining=n*weights.reduce((sum,weight)=>sum+weight,0);r.lockedOutcome=copy(outcomes.find((_,i)=>(remaining-=weights[i])<0)||outcomes.at(-1));}
   if(c.followup?.alternate)r.alternateOutcome=copy(c.followup.alternate);
   const history=data(s);
   if(c.hobby!=='yoga'||c.oncePerContact)history.used.push({id:r.id,personId:pid,kind,month:s.month});
   m.sharedInterestCard=r;m.opened=true;return {ok:true,record:r};
  },opts.save);
 }
 function optionEffects(s,q){
  if(q.skill){
   const currentXP=Math.max(0,Math.min(500,Math.floor(Number(s.chefCareer?.xp?.[q.skill])||0)));
   return {...q.effects,skillXP:Math.min(q.effects.skillXP,500-currentXP)};
  }
  if(q.yogaLesson)return {...q.effects,...H.yogaEffects(H.level(H.xp(s,'yoga')))};
  if(!q.workout)return q.effects;
  const a=H.activities.fitness,e=H.fitnessEffects(H.level(H.xp(s,'fitness')));
  return {hours:a.hours,cash:-a.cost,energy:-e.energy,health:e.health,stress:a.stress,xp:a.xp,...q.effects};
 }
 function quote(s,r,index,opts={}){
  const m=s.town?.movement,p=s.people?.find(p=>p.id===r?.personId),fail=reason=>({ok:false,reason});
  if(!r||m?.sharedInterestCard!==r||m.resolved||r.month!==s.month||r.moveId!==m.id||(!p&&r.hobby!=='cooking'&&r.kind!=='yoga-trial')||!Number.isInteger(index)||!['pending','followup'].includes(r.status))return fail('stale');
  const alternate=r.status==='pending'&&index===1?r.alternateOutcome:null;
  const outcome=alternate||r.lockedOutcome;
  const q=r.status==='followup'?outcome?.options?.[index]||(!outcome?.options&&index===0&&outcome?{label:outcome.label||'继续',effects:outcome.effects}:null):r.options?.[index];
  if(!q)return fail('stale');
  if(r.kind==='yoga-trial'&&index===0&&S.yogaTrialCompleted(s))return fail('trial-used');
  if(r.kind==='fitness-news'&&r.status==='pending'&&index===0&&q.effects.hours===1&&S.fitnessTrialCompleted(s))return fail('trial-used');
  if(opts.recovery||s.requiredIncident||s.gameOver?.final||!Number.isFinite(s.health)||s.health<30)return fail('recovery');
  const effects={hours:0,cash:0,energy:0,xp:0,happiness:0,stress:0,intimacy:0,...optionEffects(s,q)};
  if(!Object.values(effects).every(Number.isFinite)||effects.hours<0||effects.xp<0)return fail('quote');
  // Reserve enough resources for the already-locked second stage before accepting B.
  const followup=!!alternate||r.status==='pending'&&index===cards[r.kind]?.followup?.choice&&
   (r.kind!=='fitness-visit'||!!r.lockedOutcome);
  if(followup&&!outcome)return fail('stale');
  const next=followup?(outcome.effects||{}):{},requiredCash=effects.cash+(next.cash||0),requiredEnergy=effects.energy+(next.energy||0);
  if(!Number.isFinite(s.cash)||(requiredCash<0&&s.cash+requiredCash<0))return fail('funds');
  if(!Number.isFinite(opts.free)||opts.free<0||!Number.isFinite(opts.reserve??0))return fail('time');
  const available=Math.max(0,opts.free-Math.max(0,opts.reserve||0));
  if(['fitness','cooking','yoga','nailArt'].includes(r.hobby)&&effects.hours>available)return fail('time');
  if(!Number.isFinite(s.energy)||s.energy+requiredEnergy<0)return fail('energy');
  effects.xp=r.hobby==='cooking'?H.cookingMapGain(s,effects.xp):Math.min(effects.xp,Math.max(0,H.maxXP(r.hobby)-H.xp(s,r.hobby)));
  return {ok:true,label:q.label,effects,followup,available};
 }
 function gardenDisplayEffects(s,r,effects){
  const person=s.people?.find(p=>p.id===r.personId);
  return {...effects,
   happiness:clamp(s.happiness+(effects.happiness||0))-s.happiness,
   intimacy:clamp((person?.relation||0)+(effects.intimacy||0))-(person?.relation||0)};
 }
 function confirm(s,id,index,expectedPhase,opts={}){
  const r=current(s),m=s.town?.movement;
  if(!r||r.id!==id||r.status!==expectedPhase||typeof opts.save!=='function')return {ok:false,reason:'stale'};
  const q=quote(s,r,index,opts);if(!q.ok)return q;
  const receiptId=r.id+':'+r.status;
  if(s.sharedInterestCards?.receipts?.some(x=>x.id===receiptId))return {ok:false,reason:'stale'};
  return atomic(s,()=>{
   const p=s.people?.find(p=>p.id===r.personId),e=q.effects,d=data(s),prior=p?.relation;
   s.cash=Math.round((s.cash+e.cash)*100)/100;
   for(const k of ['energy','happiness','stress'])s[k]=clamp(s[k]+e[k]);
   if(e.health)s.health=clamp(s.health+e.health);
   if(p){p.relation=clamp((p.relation||0)+e.intimacy);if(e.intimacy)p.lastContactMonth=s.month;}
   const choice=r.options[index];
   if(e.skillXP){
    const skill=choice.skill,chef=s.chefCareer??={};
    const xp=chef.xp??={};
    xp[skill]=Math.max(0,Math.floor(Number(xp[skill])||0))+e.skillXP;
   }
   if(e.xp){const beforeXP=r.hobby==='cooking'?H.cookingXP(s):H.xp(s,r.hobby);s.hobbyLearning??={version:1,xp:{},sequence:0,receipts:[]};s.hobbyLearning.xp??={};s.hobbyLearning.xp[r.hobby]=beforeXP+e.xp;}
   const receipt={id:receiptId,eventId:r.id,month:s.month,kind:r.kind,personId:r.personId,phase:r.status,choice:index,effects:copy(e),appliedIntimacy:p?p.relation-prior:0};
   if(e.hours>0&&e.hours>=q.available){
    const time=forceTime(s,{id:'shared-interest-'+receiptId,month:s.month,hours:e.hours,available:q.available});
    receipt.time=time;
    const prior=s.forcedTimeReturn?.month===s.month?s.forcedTimeReturn:null;
    s.forcedTimeReturn={...prior,month:s.month,id:prior?.id||time.id,debt:(prior?.debt||0)+time.debt};
   }
   const installments=cards[r.kind]?.installments;
   if(installments)d.installmentAward={...installments,startMonth:s.month+1};
   d.receipts.push(receipt);
   // Meal savings are included in the cash receipt. Do not reduce livingPayment separately.
   if(e.cash)(s.financeLedger??=[]).push({id:receiptId,kind:e.cash>0?'sharedInterestIncome':'sharedInterestExpense',eventId:r.id,month:s.month,amount:Math.abs(e.cash),personId:r.personId,...(r.hobby==='cooking'&&choice?.note?{title:choice.note}:{})});
   if(r.status==='pending')r.choice=index;
   if(q.followup){
    if(index===1&&r.alternateOutcome)r.lockedOutcome=r.alternateOutcome;
    r.status='followup';
   }else{r.status='resolved';m.resolved=true;m.completedMonth=s.month;(s.town.history??=[]).push({id:m.id,to:m.to,month:s.month,type:'shared-interest',sharedInterestCard:r.kind});}
   return {ok:true,receipt,followup:q.followup};
  },opts.save);
 }
 const api={cards,current,hours,installmentDue,eligible,saveCard,optionEffects,quote,gardenDisplayEffects,confirm};root.SharedInterestCards=api;
 if(typeof module!=='undefined')module.exports=api;
})(typeof window==='undefined'?globalThis:window);
