// Saved offers must keep their original effects through reload and failed saves.
const assert=require('node:assert/strict');
global.window=globalThis;
global.openGame=()=>{};
global.currentCareerTime=()=>({free:10});
require('../hospital-careers');
require('../doctor-map');
const cards=require('../relationship-life-cards');
const kind='manager-experience';
const opts={free:10,save:()=>true};
for(const {job} of HospitalCareers.stageFor({job:'住院医师 / Resident'}).stages){
 for(const choice of [0,1])for(const xp of [0,99,100]){
  const initial={job,month:1,energy:60,happiness:50,stress:40,cash:50,
   doctorCoordination:{xp},doctorEventXpRemainder:4,relationshipHome:{currentManagerId:'p'},
   people:[{id:'p',name:'Alex',relationshipRole:'manager',relation:29}],
   town:{movement:{id:1,month:1}}};
  const offered=()=>cards.mapCandidates(initial).some(c=>c.kind===kind);
  assert.ok(!offered());
  initial.people[0].relation=30;
  assert.ok(offered());
  const record=cards.saveCard(initial,kind,'p',1,opts);
  assert.equal(record.quotes[0].doctorCoordinationXP,1);
  const s=JSON.parse(JSON.stringify(initial));
  const before=structuredClone(s);
  assert.equal(cards.confirm(s,record.id,choice,{free:10,save:()=>false}).ok,false);
  assert.deepEqual(s,before);
  assert.ok(cards.confirm(s,record.id,choice,opts).ok);
  const converted=choice===0&&xp===100;
  assert.equal(s.doctorCoordination.xp,Math.min(100,xp+(choice===0?1:0)));
  assert.equal(s.happiness,converted?51:50);
  assert.equal(s.doctorEventXpRemainder,converted?0:4);
  assert.equal(s.people[0].relation,choice===0?34:30);
  const after=structuredClone(s);
  assert.equal(cards.confirm(s,record.id,choice,opts).ok,false);
  assert.deepEqual(s,after);
 }
}
console.log('PASS doctor supervisor experience: 24 cases');
