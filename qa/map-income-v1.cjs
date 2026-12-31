// Run from the repository root with node qa/map-income-v1.cjs.
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const game=vm.createContext({roundCash:n=>Math.round(n*100)/100,priceText:String,
 slot:1,window:{},render(){},showEvent(...args){game.actions=args[4]},save:()=>true});
for(const f of ['career-learning-rules','small-opportunity-cards','small-opportunities','town-projects','town-market']){
 vm.runInContext(fs.readFileSync(f+'.js','utf8'),game,{filename:f});
}
game.CareerLearningRules=game.window.CareerLearningRules;
const rules=vm.runInContext("SMALL_OPPORTUNITY_RULES['market-tents']",game);
const projects=vm.runInContext('TOWN_PROJECTS',game);
const tent={id:'market-tents',start:2,monthly:rules.monthly,recovery:rules.recovery,periods:rules.periods};
for(const legacy of [true,false]){
 const s=game.state={month:1,cash:0,smallOpportunityContracts:[legacy?{id:tent.id,start:2}:{...tent}],
  townProjects:['advertising','chamber'].map((id,i)=>({id,status:'active',started:1,due:13,
   monthly:legacy?[330,20][i]:projects[id].monthly,recovery:legacy?undefined:projects[id].recovery}))};
 for(let m=1;m<=26;m++,s.month++){
  const rent=m===1?0:legacy?1000:m<=25?450:0;
  const passive=(m<=12?(legacy?350:95):0)+(legacy?rent:rent?200:0);
  const cash=(m<=12?(legacy?350:395):0)+rent+(m===12?6000:0);
  const before=s.cash;
  assert.equal(game.townMonthForecast(s),cash);
  assert.equal(game.townProjectPassiveIncome(s)+game.townMarketMonthlyIncome(s,{forecast:true,passiveOnly:true}),passive);
  const receipt={month:m+1,netCF:0,dreamMapIncome:0};
  game.settleTownProjects(s,receipt);
  game.settleSmallOpportunities(s,receipt);
  assert.equal(receipt.dreamMapIncome,passive);
  assert.equal(s.cash-before,cash);
  assert.equal(receipt.netCF,cash);
  assert.equal(s.financeLedger.reduce((n,r)=>n+r.amount,0),s.cash);
 }
 assert.equal(game.smallOpportunityAvailable(tent.id,s),false);
}
const s=game.state={month:7,cash:0,smallOpportunityContracts:[{...tent}]};
for(const ok of [false,true]){
 game.save=()=>ok;
 game.previewEquipmentTransfer(s.smallOpportunityContracts[0],()=>{});
 const confirm=game.actions[0][1];
 confirm();confirm();
 assert.equal(s.cash,ok?3800:0);
 assert.equal(game.smallOpportunityAvailable(tent.id,s),false);
 assert.equal(game.smallOpportunityForecast(s,{passiveOnly:true}).length,ok?0:1);
}
console.log('Map cash, passive forecasts, legacy contracts, exit rollback and duplicate confirmation passed.');
