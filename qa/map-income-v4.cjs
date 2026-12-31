// Run from the repository root with node qa/map-income-v4.cjs.
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const game=vm.createContext({roundCash:n=>Math.round(n*100)/100,priceText:String,
 slot:1,window:{},render(){},showEvent(...args){game.actions=args[4]},save:()=>true});
for(const f of ['career-learning-rules','small-opportunity-cards','small-opportunities','town-projects','town-market']){
 vm.runInContext(fs.readFileSync(f+'.js','utf8'),game,{filename:f});
}
game.CareerLearningRules=game.window.CareerLearningRules;
let move,success;
Object.assign(game,{
 townOpportunityMove:()=>move,currentCareerTime:()=>({free:100}),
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
function settle(s,amount,passive){
 const before=s.cash,st={netCF:0,dreamMapIncome:0};
 assert.equal(game.townMarketMonthlyIncome(s,{forecast:true,passiveOnly:true}),passive);
 game.settleSmallOpportunities(s,st);
 assert.equal(s.cash-before,amount);
 assert.equal(st.dreamMapIncome,passive);
 s.month++;
}
const fresh=()=>game.state={cash:12000,month:1,energy:79};
let s=fresh();
buy('craft',false);
assert.equal(s.cash,11910);
assert.equal(s.energy,74);
assert.equal(s.opportunityTime.hours,3);
assert.equal(game.smallOpportunityAvailable('craft'),true);
buy('craft');
for(let m=1;m<=3;m++)settle(s,30,12);
buy('craft');
buy('craft');
assert.equal(s.smallOpportunityContracts.length,2);
assert.equal(s.cash,11100);
for(let m=4;m<=6;m++)settle(s,60,24);
s=game.state=JSON.parse(JSON.stringify(s));
game.previewEquipmentTransfer(s.smallOpportunityContracts[1],()=>{});
const transfer=game.actions[0][1];
transfer();transfer();
assert.equal(s.cash,11596.8);
for(let m=7;m<=25;m++)settle(s,30,12);
settle(s,0,0);
assert.equal(game.smallOpportunityAvailable('craft'),false);
s=fresh();
buy('resale');
settle(s,0,0);
for(let m=2;m<=31;m++)settle(s,40,20);
settle(s,0,0);
assert.equal(game.smallOpportunityAvailable('resale'),false);
s=fresh();
s.smallOpportunityContracts=[{id:'resale',start:2},...Array.from({length:5},()=>({id:'craft',start:1}))];
buy('craft');
assert.equal(s.cash,12000);
settle(s,150,150);
for(let m=2;m<=72;m++)settle(s,190,190);
console.log('Contract limits, failed buyback, staggered transfer, expiry and legacy payments passed.');
