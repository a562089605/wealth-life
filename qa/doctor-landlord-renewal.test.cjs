const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const cards=require('../relationship-life-cards');
const ctx={window:{},document:{addEventListener(){}},calcMetrics(){},necessaryBills(){},syncFinance(){},
 housingOptions:()=>['shared','studio','rent1'].map(key=>[key,1400,0,key]),
 roundCash:Math.round,save:()=>true,openHousing(){}};
for(const file of ['hospital-careers.js','housing-lease.js'])
 vm.runInNewContext(fs.readFileSync(require.resolve('../'+file),'utf8'),ctx);
global.HospitalCareers=ctx.window.HospitalCareers;
global.RelationshipHomeRules=require('../relationship-rules');
global.SchoolCareer={working:s=>s.job==='小学教师'&&!s.retired&&!s.unemployedMonths};
const jobs=HospitalCareers.stageFor({job:'住院医师 / Resident'}).stages.map(stage=>stage.job);
assert.equal(jobs.length,4);
const kind='school-landlord-renewal',opts={save:()=>true,free:0};
const offered=s=>cards.mapCandidates(s).some(c=>c.kind===kind);
for(const job of jobs)for(const housing of ['shared','studio','rent1']){
 const s={month:12,job,housing,housingCost:1200,cash:6000,happiness:60,energy:55,stress:40,
  housingLease:{key:housing,monthly:1200,depositHeld:1200,startMonth:1,renewalMonth:13},
  relationshipHome:{landlordId:'p',leaseKey:housing+'-1'},
  people:[{id:'p',name:'Pat',status:'房东',relationshipRole:'landlord',relation:80}],
  town:{movement:{month:12,id:1,resolved:false}}};
 assert.ok(offered(s),job+housing);
 assert.ok(!cards.mapCandidates(s).some(c=>c.kind==='landlord-introduction'));
 assert.ok(offered({...s,job:'小学教师'}));
 for(const patch of [{month:11},{month:13},{retired:true},{unemployedMonths:1},{pendingHousingMove:{}},
  {job:'注册护士 RN'},{job:'咖啡师 Barista'},{relationshipHome:{landlordId:'other'}},
  {people:[{...s.people[0],relation:79}]},{housing:'family'},{housing:'own'}])
  assert.ok(!offered({...s,...patch}),JSON.stringify(patch));
 const teacher=structuredClone(s);
 const card=cards.saveCard(s,kind,'p',1,opts);
 assert.equal(card.art,'assets/career/hospital/doctor/landlord-renewal.png');
 teacher.job='小学教师';teacher.town.movement={id:2,month:12,resolved:false};
 assert.equal(cards.saveCard(teacher,kind,'p',2,opts).art,cards.cards[kind].art);
 const saved=JSON.parse(JSON.stringify(s));
 assert.ok(cards.confirm(saved,card.id,0,opts).ok);
 assert.ok(!cards.confirm(saved,card.id,0,opts).ok);
 assert.deepEqual([saved.cash,saved.energy,saved.housingCost],[6000,55,1200]);
 assert.deepEqual(saved.housingLease.renewalDiscount,{amount:100,startMonth:13});
 ctx.state=saved;
 for(const month of [12,13,14,25]){
  saved.month=month;ctx.syncFinance();ctx.syncFinance();
  assert.equal(saved.housingCost,month===12?1200:1300);
  assert.equal(saved.housingLease.depositHeld,1200);
 }
 saved.pendingHousingMove={key:housing==='studio'?'shared':'studio',monthly:1500,deposit:1500,effectiveMonth:26,requestedMonth:25};
 saved.month=26;assert.ok(ctx.confirmHousingHandover());ctx.syncFinance();
 assert.equal(saved.housingCost,1500);
 assert.equal(saved.housingLease.renewalDiscount,undefined);
 saved.month=37;saved.job='小学教师';saved.people[0].relation=100;
 assert.ok(!offered(saved));
}
console.log('PASS doctor renewal across 4 stages and 3 rental types');
