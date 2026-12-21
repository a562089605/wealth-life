const assert=require('node:assert/strict');
global.window=global;
require('../hospital-careers');
require('../career-learning-rules');
require('../hobby-learning');
const R=require('../relationship-rules');
require('../relationship-card-data');
require('../teacher-card-data');
require('../teacher-relationships');
const L=require('../relationship-life-cards');
const school=['小学教师','资深小学教师','年级组长','小学副校长','小学校长'];
global.SchoolCareer={role:j=>school.includes(j),working:s=>school.includes(s.job),canScheduleTransfer:()=>true};
const coffee=['咖啡师 Barista','值班主管 Shift Lead','店长 Store Manager','在店管理合伙人'];
const chef=['备料厨工','厨师','副主厨','主厨'];
const tracks=[coffee,school,chef,['注册护士 RN','护士长'],['住院医师 / Resident','科室负责人'],['酒店前台']];
const regular={id:'coffee-regular-americano',relationshipRole:'regular',relation:87};
const s={month:5,people:[regular],cash:500,energy:90,health:100,housing:'studio',town:{movement:{id:7,month:5}}};
const sync=job=>{
 s.job=job;
 R.sync(s,{makePerson:kind=>({id:job+'-'+kind,sourceJob:job,relationshipRole:kind,relation:90})});
 return s.people.find(p=>p.id===s.relationshipHome.currentManagerId);
};
const kinds=p=>L.mapCandidates(s).filter(c=>c.personId===p.id).map(c=>c.kind);
const draw=(id,p)=>L.saveCard(structuredClone(s),id,p.id,7,{save:()=>true});
const contacts=tracks.map(([job])=>{
 const p={id:job,origin:'work',status:'同事',sourceJob:job,relation:88};
 s.people.push(p);
 return p;
});
const landlord={id:'owner',relationshipRole:'landlord',relation:88};
s.people.push(landlord);
sync(coffee[0]);s.relationshipHome.landlordId=landlord.id;
for(const track of tracks)for(const job of track){
 const boss=sync(job);
 for(const [i,p] of contacts.entries()){
  assert.equal(R.formerWorkRole(s,p),tracks[i]===track?'':'前同事');
  assert.equal(kinds(p).includes('school-coworker-duty'),track===school&&i===1);
  assert.ok(kinds(p).includes('coworker-chat'));
 }
 assert.equal(kinds(boss).includes('manager-tasting'),track===coffee);
 if(track===chef){
  const pool=kinds(boss);
  assert.ok(pool.includes('chef-manager-taste')&&pool.every(k=>k.startsWith('chef-manager-')));
  for(const kind of ['chat','order','snack','bookshelf','job']){
   assert.equal(draw('coworker-'+kind,contacts[2]).coworkerVariant,'chef');
   assert.equal(draw('coworker-'+kind,contacts[3]).coworkerVariant,'generic');
  }
 }
 assert.equal(kinds(landlord).includes('landlord-private-chef'),chef.indexOf(job)>0);
 assert.equal(!!draw('regular-americano-peach',regular),track===coffee);
 assert.equal(!!L.regularCandidates(s).length,track===coffee);
 assert.ok(R.quote(s,'chat',[R.identity(regular)],{free:5}).ok);
}
const old=sync('咖啡师');
s.job='小学教师';
assert.equal(R.formerWorkRole(s,old),'前上司');
assert.deepEqual(kinds(old),[]);
delete old.sourceJob;
assert.deepEqual(kinds(old),[]);
old.sourceJob='咖啡师';
s.coffee={managerTrust:20,progression:{shiftMonths:18},skills:{service:{xp:999},management:{xp:999}}};
s.hobbyLearning={xp:{latte:999,pourOver:999}};
for(const job of ['护士','小学教师','咖啡师']){
 sync(job);
 const st=s.study={id:job,version:4,target:'master'};
 TeacherRelationships.enroll(s,st);L.enroll(s,st);
 const [mentor,peer]=s.people.slice(-2);
 sync('年级组长');
 assert.equal(kinds(mentor).includes('school-recommendation'),job==='小学教师');
 assert.equal(kinds(peer).includes('school-classmate-morning'),job==='小学教师');
 assert.equal(!!draw('teacher-01-after-class-question',mentor).schoolMentor,job==='小学教师');
 sync('值班主管');
 assert.equal(kinds(mentor).includes('teacher-05-manager-introduction'),job==='咖啡师');
 sync('资深护士');
 assert.equal(draw('classmate-library',peer).nurseCourse,job==='护士');
 s.study=null;
}
assert.equal(regular.relation,87);
console.log('Other career transfer regression passed');
