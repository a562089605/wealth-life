// Run from the repository root with node qa/map-income-v2.cjs.
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const game=vm.createContext({roundCash:n=>Math.round(n*100)/100,priceText:String,
 slot:1,window:{},render(){},showEvent(...args){game.actions=args[4]},save:()=>true});
for(const f of ['career-learning-rules','small-opportunity-cards','small-opportunities','town-projects','town-market']){
 vm.runInContext(fs.readFileSync(f+'.js','utf8'),game,{filename:f});
}
game.CareerLearningRules=game.window.CareerLearningRules;
const rules=vm.runInContext('SMALL_OPPORTUNITY_RULES',game);
const projects=vm.runInContext('TOWN_PROJECTS',game);
const dryer={id:'dryer-partnership',start:2,monthly:40,recovery:20,periods:25};
const coffee={id:'apartment-coffee',start:2,monthly:90,pausable:true,misses:0};
const empty=()=>({cash:0,month:1,offerSeed:42,energy:80});
const receipt=s=>({month:s.month+1,netCF:0,dreamMapIncome:0});
let free=3;
game.currentCareerTime=()=>({free});
assert.equal(rules[coffee.id].monthly,90);
assert.equal(rules[dryer.id].periods,25);
assert.equal(projects.truck.repairHours,4);
for(const legacy of [true,false]){
 const s=game.state=empty();
 const machine=legacy?{id:coffee.id,start:2,misses:0}:{...coffee};
 s.smallOpportunityContracts=[legacy?{id:dryer.id,start:2}:{...dryer},machine];
 s.townProjects=[{id:'charging',moveId:1,started:1,status:'active',...legacy?{}:{monthly:projects.charging.monthly}}];
 let charge=0;
 for(let m=1;m<=72;m++,s.month++){
  const st=receipt(s);
  game.prepareSmallOpportunityMonth(s,st);
  const active=m>=2&&(legacy||m<=26);
  const passive=active?(legacy?40:20):0;
  const paid=m===1?0:legacy?55:90;
  assert.equal(game.townMarketMonthlyIncome(s,{forecast:true,passiveOnly:true}),passive);
  assert.equal(game.townMarketMonthlyIncome(s,{forecast:true}),(active?40:0)+paid);
  assert.equal(game.townProjectPassiveIncome(s),legacy?190:316);
  const before=s.cash;
  game.settleSmallOpportunities(s,st);
  assert.equal(s.cash-before,paid+(active?40:0));
  assert.equal(st.dreamMapIncome,passive);
  const balance=s.cash;
  game.settleTownProjects(s,st);
  const actual=s.cash-balance;
  assert.ok([legacy?310:490,-90].includes(actual));
  assert.equal(st.dreamMapIncome,passive+actual);
  charge+=actual;
  if(m===12)assert.equal(charge,legacy?2120:3560);
 }
 assert.equal(charge,legacy?13520:22520);
 assert.equal(game.smallOpportunityAvailable(dryer.id,s),false);
 assert.equal(s.townProjects[0].recentReceipts.length,12);
}
const s=game.state=empty();
s.month=7;s.smallOpportunityContracts=[{...dryer}];
for(const ok of [false,true]){
 game.save=()=>ok;
 game.previewEquipmentTransfer(s.smallOpportunityContracts[0],()=>{});
 const confirm=game.actions[0][1];
 confirm();confirm();
 assert.equal(s.cash,ok?320:0);
 assert.equal(game.townMarketMonthlyIncome(s,{forecast:true}),ok?0:40);
}
for(const legacy of [true,false]){
 const c=legacy?{id:coffee.id,start:2,misses:0}:{...coffee};
 const s=game.state={...empty(),smallOpportunityContracts:[c]};
 free=2;
 for(s.month=2;s.month<=4;s.month++)game.prepareSmallOpportunityMonth(s,receipt(s));
 assert.equal(!!c.cancelled,false);
 assert.equal(c.paused,true);
 free=3;
 game.prepareSmallOpportunityMonth(s,receipt(s));
 assert.equal(s.opportunityTime,undefined);
 const manage=()=>game.manageBusiness(c,()=>{});
 manage();game.actions[0][1]();
 assert.equal(c.paused,false);
 assert.equal(c.misses,0);
 s.month++;
 game.prepareSmallOpportunityMonth(s,receipt(s));
 assert.equal(s.opportunityTime.hours,3);
 manage();game.actions[0][1]();
 assert.equal(c.paused,true);
 game.settleSmallOpportunities(s,receipt(s));
 assert.equal(s.cash,legacy?55:90);
 s.month++;
 game.prepareSmallOpportunityMonth(s,receipt(s));
 game.settleSmallOpportunities(s,receipt(s));
 assert.equal(s.cash,legacy?55:90);
 manage();game.actions[0][1]();
 s.month++;
 game.prepareSmallOpportunityMonth(s,receipt(s));
 manage();game.actions[1][1]();game.actions[0][1]();
 assert.equal(c.cancelled,true);
 game.settleSmallOpportunities(s,receipt(s));
 assert.equal(s.cash,legacy?110:180);
 assert.equal(game.smallOpportunityAvailable(c.id,s),false);
}
console.log('72 monthly payments, old contracts, dryer sale and coffee management passed.');
