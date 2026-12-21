const assert=require('node:assert/strict');
global.window=global;
require('../hospital-careers');
require('../relationship-rules');
const L=require('../relationship-life-cards');
const kind='coworker-job',opts={save:()=>true,free:10};
const jobs=['护士','注册护士 RN','资深护士','当班组长','护士长'];
function game(job,sourceJob,relation=80){
 return {job,month:6,cash:100,energy:40,people:[{id:'c',name:'Alex',origin:'work',status:'同事',sourceJob,job:sourceJob,relation}],town:{movement:{month:6,id:1}}};
}
const draw=s=>L.saveCard(s,kind,'c',1,opts);
const candidates=s=>L.mapCandidates(s).map(c=>c.kind);
for(const job of jobs){
 for(const source of ['小学教师','咖啡师','医生',undefined]){
  const s=game(job,source,100);
  if(source)s.people[0].job=job;
  const list=candidates(s);
  assert.ok(!list.includes(kind));
  for(const k of ['chat','snack','bookshelf','order'])assert.ok(list.includes('coworker-'+k));
  assert.equal(draw(s),null);
  assert.ok(!s.relationshipLife);
 }
 for(const source of jobs){
  assert.ok(!candidates(game(job,source,79)).includes(kind));
  const s=game(job,source);
  assert.ok(candidates(s).includes(kind));
  const r=draw(s);
  assert.ok(r.nurseRace);
  assert.equal(r.quotes[0].hours,3);
  assert.ok(!candidates(s).includes(kind));
  const loaded=JSON.parse(JSON.stringify(s));
  assert.ok(L.confirm(loaded,r.id,0,opts).ok);
  assert.ok(!L.confirm(loaded,r.id,0,opts).ok);
  assert.equal(loaded.cash,300);
  assert.equal(loaded.energy,34);
 }
}
const legacy=game('护士长','护士');
delete legacy.people[0].sourceJob;
const pending=draw(legacy);
assert.ok(pending.nurseRace);
legacy.people[0].job='小学教师';
assert.ok(L.confirm(legacy,pending.id,1,opts).ok);
assert.equal(legacy.cash,100);
assert.equal(legacy.energy,40);
for(const job of ['医生','咖啡师']){
 const s=game(job,'护士');
 const r=draw(s);
 assert.equal(r.title,'帮忙布置画展');
 s.job='注册护士 RN';
 assert.ok(L.confirm(s,r.id,0,opts).ok);
 assert.ok(!candidates(s).includes(kind));
}
console.log('Nurse race contact regression passed');
