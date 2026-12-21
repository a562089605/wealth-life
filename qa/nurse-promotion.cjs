const assert=require('node:assert/strict');
global.window=global;
require('../hospital-careers');
const H=HospitalCareers;
function employee(job,education='bachelor'){
 const s={job,month:11,education,licenses:['RN'],hospitalService:{job,months:120},
  annualSalary:68000,salary:5666.67,workHoursPerWeek:36};
 H.syncService(s);
 return s;
}
for(const [job,to,base] of [['护士','资深护士',68000],['注册护士 RN','资深护士',68000],
 ['资深护士','当班组长',96000],['当班组长','护士长',125000]]){
 for(const degree of ['bachelor','master','doctorate']){
  const s=employee(job,degree);
  s.hospitalService.months=H.nursePlan(s).required-1;
  assert.equal(H.advance(s,to),false);
  s.hospitalService.months++;
  const before=structuredClone(s);
  assert(H.advance(s,to));
  assert.equal(H.advance(s,to),false);
  H.startNurseMonth(s);
  const {pendingNursePromotion,...unchanged}=s;
  assert.deepEqual(unchanged,before);
  assert.deepEqual(pendingNursePromotion,{from:job,to,effectiveMonth:12});
  const restored=JSON.parse(JSON.stringify(s));
  restored.month++;
  H.startNurseMonth(restored);
  assert.equal(restored.pendingNursePromotion,undefined);
  assert.equal(restored.job,to);
  assert.equal(restored.annualSalary,degree==='doctorate'?base*11/10:base);
  assert.equal(restored.workHoursPerWeek,to==='护士长'?40:36);
  assert.deepEqual(restored.hospitalService,{job:to,months:0});
  assert.equal(restored.careerStartedAt,12);
  H.recordWorkMonth(restored);
  H.startNurseMonth(restored);
  assert.equal(restored.hospitalService.months,1);
  assert.deepEqual(restored.timeline,['晋升'+to]);
 }
}
for(const change of [{job:null},{job:'小学教师'},{retired:true},{unemployedMonths:2}]){
 const s=employee('当班组长');
 assert(H.advance(s,'护士长'));
 Object.assign(s,change,{month:12});
 H.startNurseMonth(s);
 assert.notEqual(s.job,'护士长');
 assert.equal(s.pendingNursePromotion,undefined);
}
const doctor=employee('住院医师 / Resident');
const next=H.stageFor(doctor).next.job;
assert(H.advance(doctor,next));
assert.equal(doctor.job,next);
console.log('Nurse promotion regression passed');
