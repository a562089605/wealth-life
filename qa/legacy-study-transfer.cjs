const assert=require('node:assert/strict');
global.window=global;
require('../hospital-careers');
require('../hobby-learning');
const R=require('../relationship-rules');
require('../relationship-card-data');
require('../teacher-card-data');
require('../teacher-relationships');
const L=require('../relationship-life-cards');
global.SchoolCareer={working:s=>s.job==='小学教师',role:j=>j==='小学教师',canScheduleTransfer:()=>true};
const id='tuition-1';
const mentor={id:'t',studyProjectId:id,relationshipRole:'teacher',teacherLabel:'导师',status:'教师',job:'导师',education:'未记录',relation:87};
const peer={id:'c',studyProjectId:id,relationshipRole:'classmate',status:'同学',job:'学生',education:'bachelor',relation:77,interestProfile:{version:2,skills:{摄影:88}}};
const sync=s=>{
 TeacherRelationships.syncMentors(s);
 L.syncClassmates(s);
 R.sync(s);
};
const offer=s=>L.eligible(s,s.people[0],L.cards['school-recommendation']);
const initial={month:31,job:'小学教师',schoolCareer:{leadershipDegree:true},people:[mentor,peer],
 educationPlans:{graduates:[{id,target:'master',month:30,seen:true}]}};
let s=structuredClone(initial);
assert.ok(offer(s));
for(const job of ['注册护士 RN','护士长','小学教师']){
 s.job=job;
 sync(s);
 s=JSON.parse(JSON.stringify(s));
 assert.deepEqual(s.people,initial.people);
 assert.equal(offer(s),job==='小学教师');
}
for(const course of [null,{id,target:'doctorate'},{id,target:'master',field:'educationLeadership'}]){
 const old=structuredClone({job:'护士',study:course,people:[mentor,peer],town:{movement:{relationshipLifeCard:{newClassmate:peer}}}});
 const before=structuredClone(old);
 sync(old);
 assert.deepEqual(old.people,before.people);
 assert.deepEqual(old.town,before.town);
}
const known=structuredClone(initial);
delete known.schoolCareer;
known.people[0].mentorSourceJob='资深护士';
sync(known);
assert.equal(known.people[0].job,'护理学教授');
assert.equal(known.people[1].job,'注册护士');
assert.ok(!offer(known));
console.log('Legacy study contact transfer regression passed');
