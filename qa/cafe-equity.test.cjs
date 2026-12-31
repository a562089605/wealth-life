const assert=require('node:assert/strict');
global.HobbyLearning=require('../hobby-learning');
global.CareerLearningRules=require('../career-learning-rules');
global.CareerEventData=require('../career-event-data');
global.CareerEventRules=require('../career-event-rules');
const E=require('../cafe-equity');
const save=()=>true, id='test-store';
function fixture(){
 return {month:4,job:'店长 Store Manager',cash:150000,cpiIndex:100,
  coffee:{storeId:id,managerTrust:18,progression:{managerMonths:12},skills:{service:{xp:400},management:{xp:400}}}};
}
function pay(role){return role==='partner'?{baseWages:5833.33}:{baseWages:4833.33,fixedBonus:500};}
function close(s){const settlement={month:s.month+1,careerIncome:s.job?{...pay(CareerLearningRules.role(s.job)),eventWages:CareerEventRules.earned(s).wages}:null};
 E.closeMonth(s,settlement);
 E.closeMonth(s,settlement);
 s.month++;
 E.deliver(s,settlement);
 E.deliver(s,settlement);
 return settlement;
}
const s=fixture();
assert.equal(E.eligible(s),true);
const newManager=fixture();
newManager.careerStartedAt=newManager.month;
newManager.coffee.progression.managerMonths=0;
assert.equal(E.quote(newManager,id,10,'keep').ok,false);
newManager.month++;
assert.equal(E.quote(newManager,id,10,'keep').ok,false); // A calendar month passed without working as manager.
newManager.coffee.progression.managerMonths=1;
assert.equal(E.quote(newManager,id,10,'keep').ok,true);
newManager.pendingResignation={from:newManager.job,effectiveCycle:newManager.month+1};
assert.equal(E.quote(newManager,id,10,'keep').ok,false);
s.coffee.managerTrust=0;
s.coffee.skills={};
assert.equal(E.eligible(s),true);
for(const target of [10,20,30,40]){
 assert.equal(E.quote(s,id,target,'manage').amount,target*2000);
 assert.equal(E.quote(s,id,target,'shareholder').ok,false);
}
const t=E.quote(s,id,51,'manage');
assert.equal(t.amount,102000);
const before=structuredClone(s);
assert.equal(E.confirm(s,t,()=>false).ok,false);
assert.deepEqual(s,before);
assert.equal(E.confirm(s,t,save).ok,true);
assert.equal(E.assetValue(s),102000);
assert.equal(s.cash,48000);
assert.equal(E.confirm(s,t,save).ok,false);
assert.equal(close(s).cafeDividend,undefined);
const store=E.current(s);
assert.equal(store.shares,51);
assert.equal(store.cash,50000);
assert.equal(s.annualSalary,70000);
assert.equal(s.job,'在店管理合伙人');
assert.equal(close(s).cafeDividend,3315);
assert.equal(s.cash,51315);
s.cpiIndex=108;
assert.equal(close(s).cafeDividend,3818.2);
for(const target of [10,20,30])assert.equal(E.quote(s,id,target).ok,false);
assert.deepEqual(store.lots.map(x=>x.cost),[102000]);
for(const [mode,expectedJob] of [['manager','店长 Store Manager'],['leave',null]]){
 const seller=structuredClone(s);
 const cashBefore=seller.cash;
 const sale=E.quote(seller,id,0,mode);
 assert.equal(sale.mode,mode);
 assert.equal(E.confirm(seller,sale,save).ok,true);
 assert.equal(seller.cash,cashBefore);
 assert.equal(seller.job,'在店管理合伙人');
 assert.equal(E.current(seller).shares,51);
 const sold=close(seller);
 assert.equal(sold.cafeDividend,3818.2);
 assert.equal(seller.cash,Math.round((cashBefore+sale.amount+sold.cafeDividend)*100)/100);
 assert.equal(seller.job,expectedJob);
 assert.equal(E.current(seller).shares,0);
 assert.equal(E.current(seller).managing,false);
 assert.equal(seller.financeLedger.filter(row=>row.kind==='cafeEquitySale').length,1);
}

const shareholder=fixture();
assert.equal(E.confirm(shareholder,E.quote(shareholder,id,51,'shareholder'),save).ok,true);
close(shareholder);
assert.equal(shareholder.job,null);
shareholder.job='其他工作';
assert.equal(close(shareholder).cafeDividend,3570);
assert.equal(shareholder.job,'其他工作');
shareholder.job=null;
assert.equal(E.handover(shareholder,id,save).ok,true);
close(shareholder);
assert.equal(shareholder.job,'在店管理合伙人');
assert.equal(E.current(shareholder).shares,51);
assert.equal(E.handover(shareholder,id,save).ok,true);
assert.equal(close(shareholder).cafeDividend,3315);
assert.equal(shareholder.job,null);
assert.equal(E.current(shareholder).shares,51);

const refund=fixture();
assert.equal(E.confirm(refund,E.quote(refund,id,51,'manage'),save).ok,true);
refund.job=null;
close(refund);
assert.equal(refund.cash,150000);
assert.equal(refund.cafeEquity.stores[id].shares,0);

const legacy=fixture();
close(legacy);
const legacyStore=E.current(legacy);
legacyStore.trade={buy:true,from:0,target:20,amount:40000,mode:'shareholder',effectiveMonth:legacy.month+1};
legacy.cash-=40000;
close(legacy);
assert.equal(legacyStore.shares,20);
assert.equal(close(legacy).cafeDividend,1400);
assert.deepEqual(E.purchaseTargets(legacyStore),[30,40,51]);
assert.equal(E.quote(legacy,id,30).ok,true);
assert.equal(E.quote(legacy,id,40).ok,true);
assert.equal(E.quote(legacy,id,51).ok,true);
assert.equal(E.confirm(legacy,E.quote(legacy,id,0),save).ok,true);
close(legacy);
assert.equal(legacyStore.shares,0);

const staged=fixture();
assert.equal(E.confirm(staged,E.quote(staged,id,10,'manage'),save).ok,true);
close(staged);
assert.equal(E.managesStore(staged),true);
assert.equal(E.handover(staged,id,save).ok,false);
assert.equal(E.quote(staged,id,40).amount,60000);
assert.equal(E.confirm(staged,E.quote(staged,id,40),save).ok,true);
assert.equal(close(staged).cafeDividend,650);
assert.equal(E.current(staged).shares,40);
assert.equal(E.confirm(staged,E.quote(staged,id,51),save).ok,true);
assert.equal(close(staged).cafeDividend,2600);
assert.equal(E.current(staged).shares,51);
assert.equal(staged.job,'在店管理合伙人');
assert.equal(E.managesStore(staged),true);
assert.equal(E.handover(staged,id,save).ok,true);
assert.equal(close(staged).cafeDividend,3315);
assert.equal(E.hasDelegatedControl(staged),true);
assert.equal(E.managesStore(staged),false);
assert.equal(staged.job,null);

const market=fixture();
market.coffee.progression.managerMonths=0;
assert.equal(E.quote(market,id,10,'manage').ok,false);
market.marketIndex=80;
close(market);
market.coffee.progression.managerMonths=1;
assert.equal(E.eligible(market),true);
const firstMarketQuote=E.quote(market,id,10,'manage');
assert.equal(firstMarketQuote.amount,19000);
assert.equal(market.cash,150000);
market.marketIndex=120;
close(market);
const marketQuote=E.quote(market,id,10,'manage');
assert.equal(marketQuote.amount,20000);
assert.equal(E.confirm(market,firstMarketQuote,save).ok,false);
assert.equal(E.confirm(market,marketQuote,save).ok,true);
market.marketIndex=80;
assert.equal(close(market).cafeDividend,undefined);
market.coffee.progression.managerMonths=1;
assert.equal(E.current(market).lots[0].cost,20000);
const strongerMarket=structuredClone(market);
strongerMarket.marketIndex=120;
assert.equal(close(market).cafeDividend,475);
assert.equal(close(strongerMarket).cafeDividend,825);

const reserve=fixture();
close(reserve);
E.current(reserve).cash=40000;
E.current(reserve).reserve=40000;
const m=reserve.month;
close(reserve);
assert.equal(E.current(reserve).months[m].reserve,43500);
assert.equal(E.current(reserve).months[m].pool,3500);
E.current(reserve).cash=24000;
E.current(reserve).reserve=24000;
const n=reserve.month;
close(reserve);
assert.equal(E.current(reserve).months[n].pool,0);
assert.equal(E.current(reserve).months[n].reserve,31000);
assert.equal(CareerLearningRules.trust(22),20);
assert.equal(CareerLearningRules.trust(-2),0);
function partnerFixture(month=4){
 const player=fixture();
 player.month=month;
 player.job='在店管理合伙人';
 player.annualSalary=70000;
 player.workHoursPerWeek=45;
 player.cafeEquity={stores:{[id]:{id,shares:20,managing:true,cash:50000,reserve:50000,loss:0,months:{},lots:[]}}};
 return player;
}
const events=CareerEventRules,eventOpts={save,free:80};
function reserveEvent(player,card,roll=0){
 return events.reserve(player,'partner-'+card,{save,random:()=>roll}).record;
}
const retaining=partnerFixture(7);
assert.equal(events.reserve(retaining,'manager-equipment',eventOpts).ok,false);
assert.equal(events.choose(retaining,reserveEvent(retaining,'reserve').id,1,eventOpts).ok,true);
assert.equal(close(retaining).cafeDividend,866.67);
assert.equal(E.current(retaining).reserve,50000);
assert.equal(E.current(retaining).months[7].deferredDividend,433.33);
assert.equal(events.reserve(retaining,'partner-reserve',eventOpts).ok,false);
assert.equal(close(retaining).cafeDividend,1627.99);
const september=E.current(retaining).months[8];
assert.equal(september.revenue,49000);
assert.equal(september.pool,5756.67);
assert.equal(september.deferredPaid,476.66);
assert.equal(september.delayReward,43.33);
const nextAfterPayout=retaining.month;
close(retaining);
assert.equal(E.current(retaining).months[nextAfterPayout].deferredPaid,0);

const constrained=partnerFixture(7);
const constrainedEvent=reserveEvent(constrained,'reserve');
assert.equal(events.choose(constrained,constrainedEvent.id,1,eventOpts).ok,true);
close(constrained);
events.store(constrained).expenses.push({month:8,amount:60000});
assert.equal(close(constrained).cafeDividend,476.66);
assert.equal(E.current(constrained).months[8].payoutShortfall,476.66);
assert.equal(E.current(constrained).dividendFundingDue,476.66);
events.store(constrained).expenses.push({month:9,amount:6300});
assert.equal(close(constrained).cafeDividend,undefined);
assert.equal(E.current(constrained).months[9].fundingRepaid,200);
assert.equal(E.current(constrained).dividendFundingDue,276.66);
assert.equal(close(constrained).cafeDividend,undefined);
assert.equal(E.current(constrained).months[10].fundingRepaid,276.66);
assert.equal(E.current(constrained).dividendFundingDue,0);

for(const [card,cost] of [['machine',2000],['beans',1200]]){
 const player=partnerFixture(),account=E.current(player),event=reserveEvent(player,card);
 account.cash=cost-25;
 assert.match(events.choose(player,event.id,1,eventOpts).reason,/25.00/);
 account.cash=50000;
 assert.equal(events.choose(player,event.id,1,eventOpts).ok,true);
 assert.equal(player.cash,150000);
 close(player);
 assert.equal(account.months[4].expenses,cost);
 assert.equal(account.months[4].adjustment,0);
 for(let month=5;month<=10;month++){
  close(player);
  assert.equal(account.months[month].adjustment,card==='beans'?300:0);
 }
 close(player);
 assert.equal(account.months[11].adjustment,0);
}

const order=partnerFixture();
order.energy=80;
order.stress=30;
const orderEvent=reserveEvent(order,'order');
assert.equal(events.choose(order,orderEvent.id,0,{...eventOpts,free:3}).ok,false);
assert.equal(events.choose(order,orderEvent.id,0,eventOpts).ok,true);
assert.deepEqual([events.earned(order).hours,events.earned(order).wages,order.energy,order.stress],[4,194.44,72,35]);
assert.equal(order.cash,150000);
assert.equal(close(order).cafeDividend,1351.11);
assert.equal(E.current(order).months[4].profit,6755.56);
const bakery=partnerFixture();
const bakeryEvent=reserveEvent(bakery,'bakery',.9999);
assert.equal(events.choose(bakery,bakeryEvent.id,1,eventOpts).ok,true);
close(bakery);
assert.equal(E.current(bakery).months[4].adjustment,1300);
assert.equal(E.current(bakery).months[4].expenses,600);
console.log('PASS cafe equity eligibility, locked quotes, settlement order, dividend, management, refund and reserves');

{
 const events=CareerEventRules, card='partner-machine';
 const options={save,random:()=>.99};
 const s=partnerFixture(), originalMonth=s.month;
 const initial=events.reserve(s,card,options).record;
 assert.ok(initial);
 assert.equal(events.eventOptions(s,initial).length,2);
 assert.equal(events.choose(s,initial.id,2,options).ok,false);
 assert.equal(events.choose(s,initial.id,0,{...options,save:()=>false}).ok,false);
 assert.equal(events.sales(s).expenses,0);
 assert.equal(events.choose(s,initial.id,0,options).ok,true);
 assert.equal(events.sales(s).expenses,500);
 const repaired=structuredClone(s);
 function drawAt(offset,selection,trigger=0){
  const visit=structuredClone(repaired);
  visit.month=originalMonth+offset;
  const rolls=[trigger,selection,0];
  return events.drawManager(visit,{save,random:()=>rolls.shift()}).record?.cardId;
 }
 assert.equal(drawAt(1,.35),card);
 assert.notEqual(drawAt(2,.45),card);
 assert.equal(drawAt(3,.45),card);
 assert.notEqual(drawAt(3,.8),card);
 assert.equal(drawAt(3,0,.99),undefined);

 const loan=partnerFixture();
 events.store(loan).machine={dueMonth:loan.month,onLoan:true};
 const due=events.drawManager(loan,options).record;
 assert.equal(due.cardId,card);
 assert.equal(events.eventOptions(loan,due).length,2);
 E.current(loan).cash=0;
 assert.equal(events.choose(loan,due.id,1,options).ok,false);
 assert.equal(events.choose(loan,due.id,0,options).ok,true);
 assert.equal(events.sales(loan).expenses,500);

 const replaced=partnerFixture(), boughtAt=replaced.month;
 const purchase=events.reserve(replaced,card,options).record;
 assert.equal(events.choose(replaced,purchase.id,1,options).ok,true);
 assert.equal(events.sales(replaced).expenses,2000);
 assert.equal(events.partnerEffects(replaced,boughtAt+1,id).adjustment,0);
 replaced.month=boughtAt+23;
 assert.equal(events.reserve(replaced,card,options).ok,false);
 const rolls=[0,.01,0];
 assert.notEqual(events.drawManager(replaced,{...options,random:()=>rolls.shift()}).record?.cardId,card);
 replaced.month++;
 assert.equal(events.reserve(replaced,card,options).record?.cardId,card);
 console.log('PASS espresso machine repair weights, replacement protection, saved loan follow-up and rollback');
}

// Only the partner's full month off uses a substitute. Never charge the owner twice.
{
 const partner=structuredClone(before);
 assert.equal(E.confirm(partner,E.quote(partner,id,51,'manage'),save).ok,true);
 close(partner);
 partner.monthLeave={month:partner.month};
 const leave={month:partner.month+1,careerIncome:null};
 E.closeMonth(partner,leave);
 const result=E.current(partner).months[partner.month];
 assert.equal(result.leaveManagementCost,5333.33);
 assert.equal(result.fixed,28000);
 assert.equal(result.shares,51);
 assert.equal(leave.cafeDividend,3570);
 const balance=partner.cash;
 E.closeMonth(partner,leave);
 assert.equal(partner.cash,balance);
 partner.month++;
 E.deliver(partner,leave);
 assert.equal(E.current(partner).managing,true);
 assert.equal(close(partner).cafeDividend,3315);
}
