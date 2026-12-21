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
for(const [job,to,base] of [['护士','资深护士',73440],['注册护士 RN','资深护士',73440],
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
// The outgoing payroll may include a raise and/or an active doctoral allowance.
for(const [from,to,annual,expected] of [
 ['注册护士 RN','资深护士',81000,87480],
 ['资深护士','当班组长',102000,102000],
 ['当班组长','护士长',96000,125000],
 ['当班组长','护士长',105000,125000],
 ['当班组长','护士长',115000,128800],
 ['当班组长','护士长',132000,147840],
 ['当班组长','护士长',132000.12,147840.13]
]){
 for(const mode of ['bachelor','doctorate','graduating']){
  const s=employee(from);
  s.annualSalary=annual;
  s.salary=Math.round(annual*100/12)/100;
  if(mode==='doctorate'){s.education='doctorate';H.syncService(s);}
  const current=s.annualSalary;
  assert(H.advance(s,to));
  assert.equal(s.annualSalary,current);
  if(mode==='graduating'){s.education='doctorate';s.nurseDoctorateStart=s.month+1;}
  const restored=JSON.parse(JSON.stringify(s));
  restored.month++;
  H.startNurseMonth(restored);
  H.startNurseMonth(restored);
  const total=mode==='bachelor'?expected:Math.round(expected*110)/100;
  assert.equal(restored.annualSalary,total);
  assert.equal(restored.salary,Math.round(total*100/12)/100);
 }
}
const early=employee('注册护士 RN');
early.nurseSkills={observation:{xp:100}};
early.hospitalService.months=30;
assert(H.advance(early,'资深护士'));
assert.equal(early.annualSalary,68000);
// Annual raise at the same rollover must precede the 8% promotion raise.
Object.assign(early,{month:12,annualSalary:70380,salary:5865});
H.startNurseMonth(early);
assert.equal(early.annualSalary,76010.40);
assert.equal(early.salary,6334.20);
const reloaded=JSON.parse(JSON.stringify(early));
H.syncService(reloaded);
reloaded.month++;
H.startNurseMonth(reloaded);
assert.equal(reloaded.annualSalary,76010.40);
const raised=employee('当班组长');
Object.assign(raised,{annualSalary:120000,salary:10000});
assert(H.advance(raised,'护士长'));
Object.assign(raised,{month:12,annualSalary:123000,salary:10250});
H.startNurseMonth(raised);
assert.equal(raised.annualSalary,137760);
for(const change of [{job:null},{job:'小学教师'},{retired:true},{unemployedMonths:2}]){
 const s=employee('当班组长');
 assert(H.advance(s,'护士长'));
 Object.assign(s,change,{month:12});
 H.startNurseMonth(s);
 assert.notEqual(s.job,'护士长');
 assert.equal(s.pendingNursePromotion,undefined);
}
const manager=employee('护士长');
Object.assign(manager,{annualSalary:125000,salary:10416.67});
assert.equal(H.nursePay(manager).annual,125000);
manager.salary=10364.59;
assert.equal(H.nursePay(manager).annual,124375.08);
assert.equal(manager.annualSalary,125000);
manager.education='doctorate';
H.syncService(manager);
assert.equal(H.nursePay(manager).annual,136812.59);
const doctor=employee('住院医师 / Resident');
const next=H.stageFor(doctor).next.job;
assert(H.advance(doctor,next));
assert.equal(doctor.job,next);
console.log('Nurse promotion regression passed');
