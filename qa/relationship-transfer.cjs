const assert=require('node:assert/strict');
global.window=global;
require('../hospital-careers');
const R=require('../relationship-rules');
const L=require('../relationship-life-cards');
const copy=x=>JSON.parse(JSON.stringify(x));
const colleague=job=>({id:job,status:'同事',origin:'work',sourceJob:job,job,relation:87,relationshipAvatarId:'saved',interestProfile:{version:2,skills:{摄影:225}}});
const nurse=colleague('注册护士 RN'),doctor=colleague('住院医师 / Resident');
const s={month:3,cash:1000,energy:100,health:100,housing:'family',people:[copy(nurse),copy(doctor)]};
function start(job){
 s.job=job;
 R.sync(s,{makePerson:()=>({id:'boss-'+job,relationshipRole:'manager',sourceJob:job,relation:85})});
 return s.people.find(p=>p.id===s.relationshipHome.currentManagerId);
}
function draw(person,kind){
 const game=copy(s);
 game.town={movement:{month:game.month,id:42}};
 return L.saveCard(game,kind,person.id,42,{save:()=>true});
}
const boss=start(nurse.job);
assert.ok(draw(boss,'nurse-charity'));
for(const job of [doctor.job,'独立执业医生','资深医生','科室负责人']){
 const manager=start(job);
 assert.equal(R.formerWorkRole(s,boss),'前上司');
 assert.equal(R.formerWorkRole(s,manager),'');
 assert.equal(R.formerWorkRole(s,nurse),'前同事');
 assert.equal(R.formerWorkRole(s,doctor),'');
 assert.ok(!L.mapCandidates(s).some(c=>c.kind.startsWith('nurse-')||c.personId===boss.id));
 for(const action of ['visit','chat','meal','walk']){
  for(const p of [nurse,boss])assert.ok(R.quote(s,action,[R.identity(p)],{free:10}).ok);
 }
 for(const id of ['order','chat','snack','job','bookshelf']){
  const old=draw(nurse,'coworker-'+id),current=draw(doctor,'coworker-'+id);
  assert.equal(old.coworkerVariant,'generic');
  assert.ok(!old.doctorBirthday&&!old.nurseRace);
  assert.equal(current.coworkerVariant,'doctor');
  if(id==='order')assert.ok(current.doctorBirthday);
 }
}
assert.equal(start('当班组长').id,boss.id);
assert.equal(R.formerWorkRole(s,nurse),'');
assert.equal(R.formerWorkRole(s,doctor),'前同事');
assert.equal(draw(doctor,'coworker-order').coworkerVariant,'generic');
assert.ok(!draw(doctor,'coworker-job'));
assert.ok(draw(nurse,'coworker-job').nurseRace);
start('护士长');
assert.equal(R.formerWorkRole(s,boss),'前上司');
assert.equal(R.formerWorkRole(s,nurse),'');
for(const [first,last] of [['咖啡师 Barista','店长 Store Manager'],['小学教师','小学校长'],['备料厨工','主厨']]){
 start(last);
 assert.equal(R.formerWorkRole(s,colleague(first)),'');
 assert.equal(R.formerWorkRole(s,nurse),'前同事');
}
assert.equal(s.people[0].relation,87);
assert.equal(s.people[0].relationshipAvatarId,nurse.relationshipAvatarId);
assert.deepEqual(s.people[0].interestProfile,nurse.interestProfile);
assert.equal(boss.relation,85);
console.log('Career transfer relationship regression passed');
