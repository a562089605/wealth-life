const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');const root=path.resolve(__dirname,'..'),checks=[];let ctx,nodes;
function boot(state){nodes=new Map();const node=id=>{if(!nodes.has(id))nodes.set(id,{innerHTML:'',textContent:'',style:{},classList:{add(){},remove(){}},closest(){return this},insertAdjacentHTML(_,s){this.innerHTML+=s}});return nodes.get(id)};ctx={
 CareerLearningRules:require('../career-learning-rules'),
 isMonthOnLeave(s=ctx.state){return s.monthLeave?.month===s.month},
 state:state||fresh(),CAREERS:[],structuredClone,Math:Object.create(Math),document:{addEventListener(){},querySelector(){return null}},$:node,roundCash:n=>Math.round(n*100)/100,priceText:n=>'$'+Number(n).toFixed(2),save(){ctx.saved=JSON.stringify(ctx.state)},showEvent(kind,title,desc,data,actions){ctx.modal={kind,title,desc,data,actions}},finish(){},openRequiredIncident(){},showGameOver(){},window:{v26Choices(){return''}},openWorkAdjustment(){},learningCareerCard(){return''},workplaceEvent(){},settleMonth(){},showMonthlyAudit(){},openGame(){},townEnabled(){return false},careerMissing(){return[]},careerSalary(c){return c.salary},applyCareerProgression(){},educationRaiseRate(t){return{associate:.08,bachelor:.12,master:.18,professional:.25}[t]||0}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(root+'/recovery-rules.js','utf8'),ctx);vm.runInContext(fs.readFileSync(root+'/coffee.js','utf8').split('// Register one background')[0],ctx);vm.runInContext(fs.readFileSync(root+'/shift-lead.js','utf8'),ctx);vm.runInContext(fs.readFileSync(root+'/coffee-career.js','utf8'),ctx);ctx.Math.random=()=>.99;return ctx}
function fresh(){return{month:0,job:'咖啡师 Barista',salary:32000/12,annualSalary:32000,cash:10000,energy:80,stress:20,happiness:80,education:'highschool',history:[],timeline:[],turn:{index:9}}}
function setup(id,month=0){boot();ctx.state.month=month;ctx.coffeeCareerData();const r=ctx.ensureCoffeeMonth();Object.assign(r,{eventId:id,status:'pending',quotes:null});ctx.coffeeEnsureQuotes(r);return r}
function month(){ctx.coffeeCareerData();const x=ctx.coffeeMonthlyIncome();const s={careerIncome:structuredClone(x)};ctx.state.month++;ctx.state.history.push(s);ctx.finalizeCoffeeMonth(s);return s}
for(let m=0;m<13;m++)for(const id of ['staff','busy','cut','tip','departure']){let r=setup(id,m);const q=r.quotes[0],tip=[225,300,450].includes(ctx.coffeeSeason(m%12+1).tips);assert(tip);assert(ctx.resolveCoffeeEvent(m,id,0));assert.equal(ctx.state.cash,10000);assert.equal(ctx.currentCareerTime().free,100-q.hours);assert.equal(ctx.state.energy,80+q.energy);assert.equal(ctx.state.stress,20+q.stress);assert.equal(ctx.coffeeMonthlyIncome().extraWages,q.wages);assert.equal(ctx.coffeeMonthlyIncome().extraTips,q.tips);const saved=JSON.parse(ctx.saved);boot(saved);const before=JSON.stringify(ctx.state);assert(!ctx.resolveCoffeeEvent(m,id,0));assert.equal(JSON.stringify(ctx.state),before);const x=ctx.coffeeMonthlyIncome();ctx.state.month++;ctx.finalizeCoffeeMonth({careerIncome:x});assert.equal(ctx.currentCareerTime().free,100);}
checks.push('13 months × five Barista events: quote, payroll, tips, state, reload, duplicate prevention, temporary hours reset');
// Four 40-hour weeks per game month. Keep examples independent of shiftRates.
const monthlyHours=4*40;
const overtime=(annual,hours)=>Math.round(annual/12/monthlyHours*hours*1.5*100)/100;
// Exercise the production map cards as well as the legacy coffee adapters below.
const cards=require('../career-event-data').cards;
const eventContext={CareerLearningRules:require('../career-learning-rules')};
vm.runInNewContext(fs.readFileSync(root+'/career-event-rules.js','utf8'),eventContext);
for(const [id,hours,wages,tips] of [
 ['barista-staff',8,200,22.50],
 ['barista-departure',32,800,75],
 ['barista-cut',-8,-133.33,-15],
 ['shift-acting',8,324.50,19.50]
]){
 const lead=id==='shift-acting';
 const worker={...fresh(),workHoursPerWeek:40};
 if(lead)Object.assign(worker,{job:'值班主管 Shift Lead',annualSalary:51920});
 const quote=eventContext.CareerEventRules.quote(worker,cards[id].options[0].effects);
 assert.equal(quote.hours,hours,id);
 assert.equal(quote.wages,wages,id);
 assert.equal(quote.tips,tips,id);
 if(hours>0)assert.equal(quote.wages,overtime(worker.annualSalary,hours),id);
}
checks.push('four-week payroll: live Barista and Shift Lead card quotes');
setup('staff');
assert.equal(ctx.coffeeRecord().quotes[0].wages,200);assert.equal(ctx.coffeeRecord().quotes[0].tips,22.50);assert.equal(ctx.coffeeRecord().quotes[0].coffee,2);setup('busy');assert.equal(ctx.coffeeRecord().quotes[0].tips,50);setup('departure');assert.equal(ctx.coffeeRecord().quotes[0].wages,800);assert.equal(ctx.coffeeRecord().quotes[0].tips,75);setup('cut');assert.equal(ctx.coffeeRecord().quotes[0].wages,-133.33);assert.equal(ctx.coffeeRecord().quotes[0].tips,-15);assert.equal(ctx.coffeeRecord().quotes[0].stress,0);assert.equal(ctx.coffeeRecord().quotes[1].energy,-1);checks.push('all locked ordinary-month monetary examples, extra XP and cut options');
for(let m of [0,8,10]){setup('tip',m);assert.equal(ctx.coffeeRecord().quotes[0].tips,20);setup('busy',m);assert.equal(ctx.coffeeRecord().quotes[0].tips,m===8?37.5:m===10?75:50);const d=ctx.coffeeEventDistribution(m+1);assert.equal(d.staff,.2);assert.equal(d.departure,.05);assert(Math.abs(Object.values(d).reduce((a,b)=>a+b,0)-1)<1e-10)}checks.push('special tips fixed; busy total tips season-scaled; personnel probabilities unchanged');
setup('staff');let q=ctx.coffeeRecord().quotes[0];ctx.state.salary*=1.18;ctx.state.annualSalary*=1.18;ctx.state.job='值班主管 Shift Lead';assert.equal(q.wages,200);ctx.state.job='咖啡师 Barista';assert(ctx.resolveCoffeeEvent(0,'staff',0));assert.equal(ctx.coffeeRecord().extraWages,200);
assert.equal(ctx.coffeeRecord().extraTips,22.50);
assert.equal(ctx.coffeeMonthlyIncome().total,3669.17); // Raised base, original shift quote.
setup('staff');
assert(ctx.resolveCoffeeEvent(0,'staff',0));
assert.equal(ctx.coffeeMonthlyIncome().total,3189.17);
checks.push('event quote frozen at trigger despite later pay/role changes');
boot();ctx.state.annualSalary=44000*1.18;ctx.state.salary=ctx.state.annualSalary/12;ctx.state.job='值班主管 Shift Lead';ctx.shiftData();let r=ctx.ensureShiftMonth();r.eventId='acting';r.status='pending';r.quotes=null;ctx.openShiftEvent();assert.equal(r.quotes[0].wages,324.50);assert.equal(r.quotes[0].tips,19.50);checks.push('higher effective salary applied to new quote; Shift Lead tips exactly 1.3 × weekday pool');
boot();for(let i=0;i<9;i++){month();assert(ctx.coffeePromotionMissing().length>0)}month();assert.equal(ctx.state.coffee.progression.baristaMonths,10);assert.equal(ctx.state.coffee.skills.coffee.xp,200);assert.equal(ctx.state.coffee.managerTrust,5);assert.deepEqual(Array.from(ctx.coffeePromotionMissing()),[]);checks.push('normal no-event/no-course route meets promotion after ten working months');
assert(ctx.confirmCoffeePromotion());assert(!ctx.confirmCoffeePromotion());assert.equal(ctx.state.job,'咖啡师 Barista');const pending=JSON.parse(ctx.saved);boot(pending);month();assert.equal(ctx.state.job,'值班主管 Shift Lead');assert.equal(ctx.state.salary,3666.67);assert.equal(ctx.state.coffee.progression.shiftMonths,0);const applied=JSON.stringify(ctx.state);ctx.finalizeCoffeeMonth({careerIncome:{cycle:10,baseWages:2666.67}});assert.equal(JSON.stringify(ctx.state),applied);assert(ctx.careerMissing({name:'值班主管 Shift Lead'}).length);checks.push('confirmation persists; promotion next month once; market cannot bypass qualifications');
boot();for(let i=0;i<6;i++){if(i<3){const r=ctx.ensureCoffeeMonth();r.eventId='staff';r.status='pending';r.quotes=null;ctx.coffeeEnsureQuotes(r);assert(ctx.resolveCoffeeEvent(i,'staff',0));}assert(ctx.completeCoffeeCourse('coffee',0,i));assert(!ctx.completeCoffeeCourse('coffee',0,i));assert(ctx.completeCoffeeCourse('service',1,i));month();if(i<5)assert(ctx.coffeePromotionMissing().length>0)}assert.deepEqual(Array.from(ctx.coffeePromotionMissing()),[]);checks.push('active learning can qualify at month six, never earlier; repeat confirmation with stale quote is rejected');
boot();ctx.coffeeCareerData();ctx.state.cash=0;assert(!ctx.completeCoffeeCourse('coffee'));ctx.state.cash=10000;ctx.previewCoffeeCourse('coffee');assert.equal(ctx.state.cash,10000);ctx.completeCoffeeCourse('coffee');assert.equal(ctx.currentCareerTime().free,92);month();assert.equal(ctx.currentCareerTime().free,100);checks.push('course preview no deduction; cash/time gates; temporary course time clears');
setup('cut');ctx.resolveCoffeeEvent(0,'cut',0);month();assert.equal(ctx.state.coffee.skills.coffee.xp,19);assert.equal(ctx.state.coffee.skills.service.xp,19);const unchanged=JSON.stringify(ctx.state);ctx.finalizeCoffeeMonth({careerIncome:{cycle:0,baseWages:2666.67}});assert.equal(JSON.stringify(ctx.state),unchanged);checks.push('cut shift reduces unissued monthly XP proportionally; month growth idempotent');
boot();ctx.coffeeCareerData();ctx.state.unemployedMonths=2;month();assert.equal(ctx.state.coffee.progression.baristaMonths,0);assert.equal(ctx.state.coffee.skills.coffee.xp,0);checks.push('unemployed month does not award work tenure or XP');
boot();ctx.state.history=Array.from({length:10},(_,cycle)=>({careerIncome:{cycle,baseWages:2666.67,workHoursDelta:0}}));ctx.state.month=10;ctx.coffeeCareerData();assert.equal(ctx.state.coffee.progression.baristaMonths,10);assert.equal(ctx.state.coffee.skills.coffee.xp,200);const migrated=JSON.stringify(ctx.state);ctx.coffeeCareerData();assert.equal(JSON.stringify(ctx.state),migrated);checks.push('old recorded coffee payroll migrates tenure and growth once without inventing unrelated experience');
const sw={self:{addEventListener(){}}};vm.createContext(sw);vm.runInContext(fs.readFileSync(root+'/sw.js','utf8'),sw);
// A sparse checkout omits tracked artwork. Only accept explicitly skipped paths.
let sparse;
for(const a of vm.runInContext('ASSETS',sw)){
 const f=a.split('?')[0].replace(/^\.\//,'')||'index.html';
 if(fs.existsSync(path.join(root,f)))continue;
 if(!sparse){
  const files=require('node:child_process').execFileSync('git',['ls-files','-t','-z'],{cwd:root,encoding:'utf8',maxBuffer:16*1024*1024});
  sparse=new Set(files.split('\0').filter(x=>x.startsWith('S ')).map(x=>x.slice(2)));
 }
 assert(sparse.has(f),f);
}
checks.push('service worker assets present on disk or tracked outside sparse checkout');
for(const id of ['staff','busy','departure']){const r=setup(id);ctx.openCoffeeCareerEvent();assert(nodes.get('eventData').innerHTML.includes('assets/career/barista-'+id+'.webp'));const html=ctx.coffeeChoiceMarkup(r,r.quotes[1],1,ctx.currentCareerTime());assert(!html.includes('本次收入调整'));assert(!html.includes('无变化'));assert(!html.includes('$0'));assert(!html.includes(' XP'));}
checks.push('decline cards hide every zero effect; approved art used with live native choices');
setup('staff');
ctx.state.energy=0;
ctx.state.coffee.skills.coffee.xp=400;
ctx.state.coffee.skills.service.xp=400;
assert(ctx.resolveCoffeeEvent(0,'staff',0));
// The event now saves the applied effects and closes without a second modal.
const effects=JSON.parse(ctx.saved).coffee.monthly.resolvedEffects;
for(const key of ['energy','coffee','service'])assert.strictEqual(effects[key],0,key);
checks.push('clamped energy and maxed legacy skills record zero changes');
boot();ctx.state.education='master';assert.equal(ctx.careerSalary({name:'咖啡师 Barista',salary:32000}),37760);assert.equal(ctx.careerSalary({name:'值班主管 Shift Lead',salary:44000}),51920);assert.equal(ctx.coffeeBusinessRates(11).busy,.7);assert.equal(ctx.coffeeBusinessRates(9).busy,.3);assert.equal(ctx.coffeeBusinessRates(11).cut,.2);assert.equal(ctx.coffeeBusinessRates(9).cut,.8);checks.push('highest-degree salary bases and exact independent seasonal business eligibility rates');
const out={passed:true,checks,count:checks.length,browserTested:false};if(!process.argv.includes('--no-report'))fs.writeFileSync(root+'/qa-coffee-rules-v282.json',JSON.stringify(out,null,2));console.log(JSON.stringify(out,null,2));
