const assert=require('node:assert/strict');
const H=require('../hobby-learning'),S=require('../shared-interest-selection'),C=require('../shared-interest-cards');
const opts={free:5,save:()=>true};
const game=(xp=0)=>({cash:100,month:0,energy:20,stress:50,happiness:30,health:80,
 hobbyXP:{瑜伽:xp},people:[{id:1,name:'好友',relation:81,interests:['瑜伽']}],town:{}});
function reserve(s,id,roll=0){
 const move=String(s.sharedInterestCards?.receipts.length||0);
 s.town.movement={id:move,month:0};
 const r=C.saveCard(s,'yoga-'+id,id==='trial'?null:1,move,{...opts,random:()=>roll});
 assert(r.ok);return r.record;
}
const choose=(s,r,i=0,o=opts)=>C.confirm(s,r.id,i,r.status,o);
for (const [lv,x] of H.thresholds.entries()){
 const s=game(x),t=H.token(s,'yoga');
 assert(H.confirm(s,'yoga',t,opts).ok);
 assert.deepEqual([s.stress,s.happiness,s.cash,s.energy,H.hours(s),H.xp(s,'yoga')],
 [50-[5,6,6,7,8,8][lv],30+[3,3,4,4,4,5][lv],80,18,2,Math.min(800,x+10)]);
 assert(!H.confirm(s,'yoga',t,opts).ok);
}
{
 const s=game();s.people=[];
 let r=reserve(s,'trial');
 assert(choose(s,r,1).ok);assert(!S.yogaTrialCompleted(s));
 r=reserve(s,'trial');
 for(const bad of [{free:1},{free:2,reserve:1},{recovery:true},{save:()=>false}]){
  assert(!choose(s,r,0,{...opts,...bad}).ok);assert(!S.yogaTrialCompleted(s));
 }
 assert(choose(s,C.current(s),0,{...opts,free:2}).ok);assert(s.forcedTimeReturn);
 assert(S.yogaTrialCompleted(s));assert(!S.fitnessTrialCompleted(s));assert(!C.eligible(s,'yoga-trial',null));
 assert.equal(H.xp(s,'yoga'),10);assert.equal(s.cash,100);
}
for(const [kind,delta] of Object.entries({contact01:[-20,2,-2,10,-6,3,3],contact02:[0,2,-2,5,-5,4,3],
 contact03:[0,1,0,5,0,2,4],contact04:[-25,2,-3,15,-6,5,5],contact05:[0,2,-2,10,-6,3,3]})){
 assert(!C.eligible(game(49),'yoga-'+kind,1));
 const s=game(50);s.people[0].relation=80;
 assert.equal(C.eligible(s,'yoga-'+kind,1),kind!=='contact05');
 s.people[0].relation=81;
 const r=reserve(s,kind);
 assert(choose(s,r).ok);
 assert.deepEqual([s.cash-100,C.hours(s),s.energy-20,H.xp(s,'yoga')-50,s.stress-50,s.happiness-30,s.people[0].relation-81],delta);
 assert(!S.yogaTrialCompleted(s));
 if(['contact01','contact05'].includes(kind))assert(!C.eligible(s,'yoga-'+kind,1));
 const b=game(50);assert(!choose(b,reserve(b,kind),1).followup);
 assert.deepEqual([b.cash,b.energy,H.xp(b,'yoga'),b.people[0].relation],[100,20,50,['contact03','contact05'].includes(kind)?82:81]);
}
for(const roll of [0,.299,.30,.799,.80,.999]){
 let s=game(50);const r=reserve(s,'contact04',roll);
 assert(choose(s,r,0,{...opts,free:2}).followup);
 s=JSON.parse(JSON.stringify(s));
 const saved=C.current(s),index=roll<.3?0:roll<.8?1:2;
 assert.equal(saved.lockedOutcome.id,'outcome0'+(index+1));
 assert(choose(s,saved,0,{...opts,free:0}).ok);
 assert(!C.confirm(s,saved.id,0,'followup',opts).ok);
 assert.deepEqual([s.cash,s.energy,C.hours(s),H.xp(s,'yoga'),s.happiness,s.people[0].relation],
 [75,17,2,65+[10,0,15][index],35+[3,3,0][index],86+[5,3,2][index]]);
}
for(const [key,value,reason] of [['cash',19,'funds'],['energy',1,'energy'],['health',29,'recovery']]){
 const s=game(795);s[key]=value;
 assert.equal(H.quote(s,'yoga',opts).reason,reason);
 assert.equal(C.quote(s,reserve(s,'contact01'),0,opts).reason,reason);
}
{
 const s=game(795);
 const r=reserve(s,'contact05');
 assert.equal(C.quote(s,r,0,opts).effects.xp,5);
 assert(choose(s,r).ok);
 assert.deepEqual([s.cash,s.stress,s.happiness,H.xp(s,'yoga')],[100,42,34,800]);
 assert(C.eligible(s,'yoga-trial',null));
}
{
 const s=game();
 s.sharedInterestCards={receipts:[{kind:'fitness-news',phase:'pending',choice:0,effects:{hours:1}}],used:[]};
 assert(S.fitnessTrialCompleted(s));assert(C.eligible(s,'yoga-trial',null));
 assert(choose(s,reserve(s,'trial')).ok);assert(S.fitnessTrialCompleted(s));
}
console.log('Yoga regression passed');
