// Saved offers must keep their original effects through reload and failed saves.
const assert=require('node:assert/strict');
global.window=globalThis;
global.openGame=()=>{};
global.currentCareerTime=()=>({free:10});
require('../hospital-careers');
require('../doctor-map');
const cards=require('../relationship-life-cards');
const kind='doctor-manager-lecture';
const opts={free:10,save:()=>true};
for(const {job} of HospitalCareers.stageFor({job:'住院医师 / Resident'}).stages){
 for(const choice of [0,1])for(const xp of [0,95,100]){
  const initial={job,month:1,energy:60,happiness:50,stress:40,cash:50,
   doctorClinicalJudgment:{xp},doctorEventXpRemainder:4,relationshipHome:{currentManagerId:'p'},
   people:[{id:'p',name:'Alex',relationshipRole:'manager',relation:49,lastContactMonth:0}],
   town:{movement:{id:1,month:1}}};
  const offered=()=>cards.mapCandidates(initial).some(c=>c.kind===kind);
  assert.ok(!offered());
  initial.people[0].relation=50;
  assert.ok(offered());
  const record=cards.saveCard(initial,kind,'p',1,opts);
  assert.equal(record.quotes[0].doctorClinicalXP,10);
  const s=JSON.parse(JSON.stringify(initial));
  const before=structuredClone(s);
  assert.equal(cards.confirm(s,record.id,choice,{free:10,save:()=>false}).ok,false);
  assert.deepEqual(s,before);
  assert.ok(cards.confirm(s,record.id,choice,opts).ok);
  const gain=choice===0?10:0;
  const pool=4+Math.max(0,xp+gain-100);
  assert.equal(s.doctorClinicalJudgment.xp,Math.min(100,xp+gain));
  assert.equal(s.happiness,50+Math.floor(pool/5));
  assert.equal(s.doctorEventXpRemainder,pool%5);
  assert.equal(s.people[0].relation,choice===0?53:50);
  assert.equal(s.people[0].lastContactMonth,choice===0?1:0);
  assert.equal(s.energy,choice===0?58:60);
  assert.equal(s.relationshipLife.hours[1],choice===0?2:undefined);
  assert.ok(!cards.mapCandidates(s).some(c=>c.kind===kind));
  const after=structuredClone(s);
  assert.equal(cards.confirm(s,record.id,choice,opts).ok,false);
  assert.deepEqual(s,after);
 }
}
console.log('PASS doctor supervisor lecture: 24 cases');
