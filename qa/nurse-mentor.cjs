const assert=require('node:assert/strict');
global.window=global;
require('../hospital-careers');
const H=require('../hobby-learning');
require('../teacher-relationships');
const T=TeacherRelationships;
const load=s=>JSON.parse(JSON.stringify(s));
for(const job of ['护士','注册护士 RN','资深护士','当班组长','护士长']){
 const s={job,month:7,people:[]};
 for(const target of ['master','doctorate']){
  const course={version:4,id:target,target};
  T.enroll(s,course);
  T.enroll(s,course);
  const p=s.people.at(-1);
  assert.equal(p.teacherLabel,'导师');
  assert.equal(p.relation,10);
  assert.equal(p.job,'护理学教授');
  assert.equal(p.education,'doctorate');
  assert.equal(new Set(H.interestRows(p).map(r=>r.name)).size,2);
  const restored=load(s);
  T.syncMentors(restored);
  assert.deepEqual(restored,load(s));
 }
 assert.equal(s.people.length,2);
}
const all=new Set();
for(let i=0;i<9;i++){
 const p={};
 H.fillNursingInterests(p,()=>i/9);
 all.add(H.interestRows(p)[0].name);
}
assert.equal(all.size,9);
assert(all.has('厨艺'));
const legacy={id:'a',name:'苏老师',gender:'female',teacherLabel:'导师',relationshipRole:'teacher',education:'未记录',job:'导师',relation:86,relationshipAvatarId:'teacher-female-03'};
for(const old of [{interestProfile:{version:2,skills:{健身:130}}},{interests:['摄影'],hobbyXP:{摄影:73}},{hobbies:{瑜伽:4}},{interestProfile:{version:1,skills:{绘画:112}}}]){
 const p={...legacy,...old,sourceJob:'注册护士 RN',educationLevel:'master',job:'副教授'};
 const s={job:'资深护士',people:[p]},row=H.interestRows(p)[0];
 T.syncMentors(s);
 assert.equal(H.interestRows(p).length,2);
 assert.deepEqual(H.interestRows(p)[0],row);
 assert.equal(p.education,'master');
 assert.equal(p.job,'副教授');
 for(const key of ['name','gender','relation','relationshipAvatarId'])assert.equal(p[key],legacy[key]);
 const before=load(s);
 T.syncMentors(s);
 assert.deepEqual(s,before);
}
const s={job:'小学教师',people:[]};
T.enroll(s,{id:'school',version:4,target:'master'});
s.job='护士长';
T.enroll(s,{id:'other',version:4,target:'bachelor'});
const before=load(s);
T.syncMentors(s);
assert.deepEqual(load(s),before);
console.log('Nurse mentor regression passed');
