// Run from the repository root with node qa/map-income-v5.cjs.
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const game=vm.createContext({roundCash:n=>Math.round(n*100)/100,priceText:String,
 slot:1,window:{},render(){},showEvent(...args){game.actions=args[4]},save:()=>true});
for(const f of ['career-learning-rules','small-opportunity-cards','small-opportunities','town-projects','town-market']){
 vm.runInContext(fs.readFileSync(f+'.js','utf8'),game,{filename:f});
}
game.CareerLearningRules=game.window.CareerLearningRules;
let move,success,free=100,roll=.5;
game.Math=Object.create(Math);game.Math.random=()=>roll;
Object.assign(game,{
 townOpportunityMove:()=>move,currentCareerTime:()=>({free}),
 spendConfirmed(kind,amount){game.state.cash-=amount;return true},
 opportunityChance:()=>success?1:0,
 showMapContract(id,actions){game.actions=actions},showContractRows(){},finish(){}
});
function buy(id,ok=true){
 success=ok;
 move={offers:{deck:'small'}};
 game.openSmallOpportunity(move,move.offers,{id});
 const confirm=game.actions[0][1];
 confirm();confirm();
}
const fresh=()=>game.state={month:1,cash:12000,energy:79,stress:28};
function manage(c,end=false){
 game.manageBusiness(c,()=>{});
 if(end){
  game.actions[1][1]();game.actions[1][1](); // Cancel and reopen.
  game.actions[1][1]();
 }
 const confirm=game.actions[0][1];
 confirm();confirm();
}
function month(expected,hours,afterWork=()=>{}){
 const s=game.state,st={netCF:0,dreamMapIncome:0};
 const before=s.cash;
 game.prepareSmallOpportunityMonth(s,st);
 game.prepareSmallOpportunityMonth(s,st);
 assert.equal(s.opportunityTime?.month===s.month?s.opportunityTime.hours:0,hours);
 afterWork();
 assert.equal(game.townMarketMonthlyIncome(s,{forecast:true}),expected);
 assert.equal(game.townMarketMonthlyIncome(s,{forecast:true,passiveOnly:true}),0);
 game.settleSmallOpportunities(s,st);
 assert.equal(s.cash-before,expected);
 assert.equal(st.dreamMapIncome,0);
 s.month++;
}
for(const [id,amount,legacyAmount,hours] of [
 ['breakfast-pickup',50,35,2],['photo',80,50,2],['editing',95,95,3],
 ['bakery-bulk',400,400,12],['swap-market',80,0,3],['apartment-coffee',90,55,3]
]){
 for(const legacy of [false,true]){
  fresh();
  if(legacy)game.state.smallOpportunityContracts=[{id,start:2,misses:0}];
  else buy(id);
  const s=game.state=JSON.parse(JSON.stringify(game.state)),c=s.smallOpportunityContracts[0];
  const h=legacy&&id==='bakery-bulk'?16:hours,pay=legacy?legacyAmount:amount;
  s.month=2;
  month(pay,h,()=>manage(c));
  assert.equal(c.paused,true);
  month(0,0);
  manage(c);
  free=0;
  for(let i=0;i<3;i++)month(0,0);
  free=100;
  assert.ok(c.paused&&!c.cancelled);
  month(0,0);
  manage(c);
  month(pay,h,()=>manage(c,true));
  assert.equal(c.cancelled,true);
  month(0,0);
 }
}
for(const id of ['photo','editing']){
 fresh();roll=.99;buy(id,false);roll=.5;
 assert.equal(game.state.cash,11880);
 assert.equal(game.state.smallOpportunityContracts,undefined);
 assert.equal(game.state.financeLedger[0].amount,id==='photo'?480:180);
}
for(const [id,count] of [['editing',2],['bakery-bulk',1]]){
 const s=fresh();
 for(let i=0;i<count;i++)buy(id);
 manage(s.smallOpportunityContracts[0]);
 buy(id);
 assert.equal(s.smallOpportunityContracts.length,count);
 manage(s.smallOpportunityContracts[0],true);
 buy(id);
 assert.equal(s.smallOpportunityContracts.length,count+1);
}
fresh();buy('swap-market');game.state.month=2;
roll=0;month(-10,3);
roll=.999;month(170,3);
console.log('Six businesses, legacy terms, auto-pause, resume, closure, refunds, limits and market extremes passed.');
