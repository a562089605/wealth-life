const assert=require('node:assert/strict');
global.window=global;
require('../hospital-careers');
require('../relationship-rules');
const H=require('../hobby-learning');
const L=require('../relationship-life-cards');
const opts={save:()=>true,free:10};
for(const job of ['护士','注册护士 RN','资深护士','当班组长','护士长']){
 for(const target of ['master','doctorate']){
  const study={id:'course',target,version:4};
  const s={job,study,city:'Boston',month:6,energy:70,people:[],town:{movement:{id:5,month:6}}};
  L.enroll(s,study);L.enroll(s,study);
  assert.equal(s.people.length,1);
  const p=s.people[0];
  const r=L.saveCard(s,'classmate-library',p.id,5,opts);
  assert.ok(r);
  for(const q of [p,r.newClassmate]){
   assert.equal(q.job,'注册护士');
   assert.equal(q.education,target==='master'?'护理学本科（BSN）':'护理学硕士（MSN）');
   assert.equal(q.relation,10);
   assert.equal(new Set(H.interestRows(q).map(x=>x.name)).size,2);
  }
  assert.ok(L.confirm(s,r.id,0,opts).followup);
  const loaded=JSON.parse(JSON.stringify(s));
  assert.ok(L.confirmFollowup(loaded,r.id,opts).ok);
  assert.ok(!L.confirmFollowup(loaded,r.id,opts).ok);
  assert.equal(loaded.people.length,2);
  assert.deepEqual(loaded.people[1],r.newClassmate);
  loaded.job='医生';loaded.study=null;
  L.syncClassmates(loaded);
  assert.deepEqual(loaded.people[1],r.newClassmate);
  assert.equal(L.makeStudent(s,'other',null).job,'学生');
 }
}
const p={id:'old',sourceJob:'注册护士 RN',status:'同学',job:'学生',relation:83,education:'bachelor',interestProfile:{version:2,skills:{摄影:150}}};
const legacy={job:'护士长',people:[p],relationshipLife:{courses:{oldCourse:'old'}},educationPlans:{graduates:[{id:'oldCourse',target:'master'}]},study:{id:'new',target:'doctorate'}};
L.syncClassmates(legacy);
assert.equal(p.education,'护理学本科（BSN）');
assert.equal(p.relation,83);
assert.equal(p.interestProfile.skills.摄影,150);
assert.equal(H.interestRows(p).length,2);
for(const [job,target] of [['医生','master'],['护士','bachelor'],['小学教师','doctorate']]){
 const s={job,study:{id:'x',target}};
 L.enroll(s,s.study);s.job='护士长';L.syncClassmates(s);
 assert.equal(s.people[0].job,'学生');
}
console.log('Nurse classmate regression passed');
