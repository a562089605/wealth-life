// Run from repository root with Playwright. Verify the live time calculation after accepting leave.
const {chromium}=require('playwright'),a=require('node:assert/strict');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true});
 const report={errors:[]};
 try{
 const p=await browser.newPage({viewport:{width:390,height:844},serviceWorkers:'block',ignoreHTTPSErrors:true});
 p.on('pageerror',e=>report.errors.push(e.message));
await p.route('**/*',route=>{
 const u=new URL(route.request().url());
 if(u.hostname!=='localhost'||u.pathname.startsWith('/api/'))return route.abort();
 if(!require("fs").existsSync(path.join(process.cwd(),u.pathname)))return route.fulfill({status:404});
 return route.fulfill({path:path.join(process.cwd(),u.pathname==='/'?'index.html':u.pathname)});
});
 for(let stage=0;stage<4;stage++){
  await p.goto('http://localhost/',{waitUntil:'domcontentloaded'});
  await p.waitForLoadState("load");
  const initial=await p.evaluate(stage=>{
   $('enterGame').click();slot=920+stage;$('job').value='doctor';$('start').click();clearModals();
   state.job=HospitalCareers.stageFor(state).stages[stage].job;
   state.month=12;
   Object.assign(state,{energy:60,happiness:50,stress:40,monthlyPayments:{month:12,housing:1200,living:0,premiums:0},housing:"studio",housingCost:1200,housingLease:{key:"studio",monthly:1200,depositHeld:1200,startMonth:1,renewalMonth:13}});
   state.town??={};
   RelationshipHomeRules.sync(state,()=>({id:"boss",name:"Alex",relationshipRole:"manager",status:"经理",sourceJob:state.job,relation:81}));
   state.town.movement={month:state.month,id:1,resolved:false};
   const boss=state.people.find(x=>x.id===state.relationshipHome.currentManagerId);
   boss.relation=81;
   const card=RelationshipLifeCards.saveCard(state,'doctor-manager-leave',boss.id,1,{save:()=>true});
   if(!card||!RelationshipLifePages.open())throw Error('Missing leave card');
   return currentCareerTime().free;
  },stage);
  await p.locator('.relationship-life-canvas button').first().click({timeout:3000});
  const result=await p.evaluate(()=>{
   const free=()=>currentCareerTime().free;
   const saved=JSON.stringify(state), total=free();
   state.health=25;
   const low=free();
   state=JSON.parse(saved);
   state.treatments={test:{paid:true,startMonth:state.month,status:'active'}};
   const recovery=free();
   state=JSON.parse(saved);
   const rest=()=>confirmExtraRest(state.month,monthlyRest().entries.length);
   for(let i=0;i<total-8;i+=4)if(!rest())throw Error('Rest blocked too early');
   const trace=[free(),rest(),free()];
   state=JSON.parse(JSON.stringify(state));
   trace.push(free(),rest(),free(),rest(),free());
   return {total,low,recovery,trace};
  });
  a.deepEqual(result,{total:initial+8,low:0,recovery:0,trace:[8,true,4,4,true,0,false,0]});
  a.deepEqual(report.errors,[]);
  console.log('PASS stage',stage+1,result);
 }
 }finally{await browser.close()}
})();
