// Saved offers must keep their original effects through reload and failed saves.
const assert=require('node:assert/strict');
global.window=globalThis;
global.openGame=()=>{};
global.currentCareerTime=()=>({free:10});
require('../hospital-careers');
require('../doctor-map');
const cards=require('../relationship-life-cards');
const kind='doctor-manager-leave', opts={free:0,save:()=>true};
const offered=s=>cards.mapCandidates(s).some(c=>c.kind===kind);
for(const {job} of HospitalCareers.stageFor({job:'住院医师 / Resident'}).stages){
 const initial={job,month:1,energy:95,happiness:98,stress:6,cash:50,
  relationshipHome:{currentManagerId:'p'},people:[{id:'p',name:'Alex',relationshipRole:'manager',relation:80}],
  town:{movement:{id:1,month:1}}};
 assert.ok(!offered(initial));
 initial.people[0].relation=81;
 assert.ok(offered(initial));
 for(const patch of [{retired:true},{job:'咖啡师 Barista'},{relationshipHome:{currentManagerId:'other'}}])
  assert.ok(!offered({...initial,...patch}));
 const record=cards.saveCard(initial,kind,'p',1,opts);
 const declined=structuredClone(initial);
 assert.equal(cards.confirm(declined,record.id,1,{free:0,save:()=>false}).ok,false);
 assert.deepEqual(declined,initial);
 assert.ok(cards.confirm(declined,record.id,1,opts).ok);
 assert.deepEqual(declined.people,initial.people);
 for(const key of ["cash","energy","stress","happiness"])assert.equal(declined[key],initial[key]);
 assert.equal(declined.relationshipLife.bonusHours,undefined);
 assert.deepEqual(declined.relationshipLife.hours,{});
 assert.equal(cards.confirm(declined,record.id,0,opts).ok,false);
 declined.month++;
 assert.ok(!offered(declined));
 const s=JSON.parse(JSON.stringify(initial)),before=structuredClone(s);
 assert.equal(cards.confirm(s,record.id,0,{free:0,save:()=>false}).ok,false);
 assert.deepEqual(s,before);
 assert.ok(cards.confirm(s,record.id,0,opts).ok);
 assert.deepEqual([s.energy,s.happiness,s.stress,s.cash,s.people[0].relation,s.relationshipLife.bonusHours[1]],[100,100,0,50,81,8]);
 assert.equal(cards.confirm(s,record.id,0,opts).ok,false);
 assert.equal(s.relationshipLife.bonusHours[1],8);
 s.month++;
 assert.ok(!offered(s));
 s.relationshipHome.currentManagerId='other';
 s.people.push({...s.people[0],id:'other'});
 assert.ok(offered(s));
}
console.log('PASS doctor supervisor leave across four stages');
