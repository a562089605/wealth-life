// Local resident career landing and save regression.
const {chromium}=require('playwright'),a=require('node:assert/strict');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true});
 const report={errors:[]};
 try{
 const p=await browser.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});
 p.on('pageerror',e=>report.errors.push(e.message));
 await p.route('**/*',async route=>{
  const url=new URL(route.request().url());
  if(url.origin!=='http://localhost')return route.abort();
  const file=path.resolve(__dirname,'..','.'+url.pathname);
  try{await route.fulfill({path:file})}catch{await route.fulfill({status:404})}
 });
 await p.goto('http://localhost/index.html');
 await p.evaluate(()=>{
  $('enterGame').click();slot=948;$('job').value='doctor';$('start').click();clearModals();
 });
 p.setDefaultTimeout(3500);
 const card=p.locator('dialog.resident-handoff'),A=card.locator('[data-choice=A]'),B=card.locator('[data-choice=B]');
 await p.evaluate(()=>{
  Object.assign(state,{month:2,townMode:true,roomLocation:'town',health:90,energy:70,stress:40,housing:'family',town:{position:5,rolls:1,history:[],movement:{type:'career',id:1,month:2,die:5,to:5,resolved:false}}});
  // Load a specific pending card for settlement/layout checks, independent of random draws.
  window.freshResident=JSON.stringify(state);
  window.pendingResident=art=>{
   state.residentDraw={cycle:state.month,moveId:state.town.movement.id,eventId:'resident-'+art,status:'pending'};
  };
  pendingResident('night-handoff');
  window.base=JSON.stringify(state);
  window.stats=()=>[state.energy,state.stress,currentCareerTime().free,HospitalCareers.doctorSkillXP(state,'clinicalJudgment'),HospitalCareers.doctorSkillXP(state,'teamwork'),state.town.history.length];
  window.resetMove=()=>{clearModals();state=JSON.parse(base)};
  openTownLanding();
 });
 await card.waitFor();
 const before=await p.evaluate(()=>stats());
 await card.locator('img').evaluate(i=>i.decode());
 for(const [width,height] of [[320,568],[1280,800],[390,844]]){
  await p.setViewportSize({width,height});
  const r=await card.boundingBox();
  a.ok(r.height<=height&&r.width<=width);
  for(const [choice,y] of [['A',.69],['B',.90]]){
   a.equal(await p.evaluate(({x,y})=>document.elementFromPoint(x,y)?.dataset.choice,{x:r.x+r.width/2,y:r.y+r.height*y}),choice);
  }
 }
 await p.evaluate(()=>{state=JSON.parse(localStorage.getItem(key(slot)));openTownLanding()});
 await p.evaluate(()=>{window.oldSave=save;save=()=>false});
 await A.click();
 a.deepEqual(await p.evaluate(()=>stats()),before);
 a.match(await card.innerText(),/重试/);
 await p.evaluate(()=>{save=oldSave;window.stale=document.querySelector('[data-choice=B]')});
 await A.click();
 await p.evaluate(()=>stale.click());
 a.deepEqual(await p.evaluate(()=>stats()),[68,40,before[2]-1,5,5,1]);
 a.deepEqual(await p.evaluate(()=>{state=JSON.parse(localStorage.getItem(key(slot)));return stats()}),[68,40,before[2]-1,5,5,1]);
 await p.evaluate(()=>{state.town.movement={type:'career',id:2,die:5,month:2,to:10,resolved:false};openTownLanding()});
 a.equal(await card.count(),0);
 a.match(await p.locator('#eventTitle').textContent(),/认识新的同事/);
 await p.evaluate(()=>{resetMove();openTownLanding()});
 await B.click();
 a.deepEqual(await p.evaluate(()=>stats()),[73,38,before[2],0,0,1]);
 await p.evaluate(()=>{resetMove();state.doctorMapTime={month:2,hours:500};openTownLanding()});
 a.ok(await A.isDisabled());await B.click();
 await p.evaluate(()=>{resetMove();state.energy=1;state.stress=1;openTownLanding()});
 a.ok(await A.isDisabled());await B.click();
 a.deepEqual(await p.evaluate(()=>stats()),[4,0,before[2],0,0,1]);
 await p.evaluate(()=>{resetMove();state.happiness=50;state.doctorClinicalJudgment={xp:99};state.doctorTeamwork={xp:100};openTownLanding()});
 await A.click();
 a.deepEqual(await p.evaluate(()=>stats()),[68,40,before[2]-1,100,100,1]);
 a.deepEqual(await p.evaluate(()=>[state.happiness,state.doctorEventXpRemainder]),[51,4]);
 a.equal(await p.evaluate(()=>{resetMove();state.job='独立执业医生';return DoctorMapCards.open(state.town.movement)}),false);
 await p.evaluate(()=>{resetMove();state.energy=99;openTownLanding()});
 await B.click();
 a.equal(await p.evaluate(()=>state.energy),100);
 await p.evaluate(()=>{resetMove();state.doctorTeamwork={xp:15,lastPracticeMonth:2,levelBeforePractice:0};openTownLanding()});
 await A.click();
 a.equal(await p.evaluate(()=>state.doctorTeamwork.lastPracticeMonth),2);
 a.equal(await p.evaluate(()=>{state.month++;return HospitalCareers.doctorSkillBenefitLevel(state,'teamwork')}),1);
 a.deepEqual(report.errors,[]);
 // Follow a contact encounter with rounds, even after reloading the pending move.
 await p.evaluate(()=>{
  window.startRounds=(energy=70,stress=40,xp=0)=>{
   resetMove();
   state.town.history.push({type:'career',offerId:'resident-night-handoff'},{type:'career',offerId:null});
   pendingResident('morning-rounds');
   state.energy=energy;state.stress=stress;
   state.doctorClinicalJudgment={xp};
   if(!energy)state.doctorMapTime={month:state.month,hours:500};
   openTownLanding();
  };
  startRounds();
 });
 a.equal(await card.getAttribute('data-card'),'morning-rounds');
 await card.locator('img').evaluate(i=>i.decode());
 a.doesNotMatch(await card.textContent(),/能量|自由时间/);
 for(const [width,height] of [[320,568],[390,844],[1280,800]]){
  await p.setViewportSize({width,height});
  const r=await card.boundingBox();
  for(const [choice,y] of [['A',.68],['A',.794],['B',.85],['B',.96]]){
   a.equal(await p.evaluate(({x,y})=>document.elementFromPoint(x,y)?.dataset.choice,{x:r.x+r.width/2,y:r.y+r.height*y}),choice);
  }
 }
 await p.evaluate(()=>{state=JSON.parse(localStorage.getItem(key(slot)));openTownLanding();save=()=>false});
 a.equal(await card.getAttribute('data-card'),'morning-rounds');
 await A.click();
 a.deepEqual(await p.evaluate(()=>stats()),[70,40,before[2],0,0,2]);
 await p.evaluate(()=>{save=oldSave;window.stale=document.querySelector('[data-choice=A]')});
 await A.click();
 await p.evaluate(()=>stale.click());
 a.deepEqual(await p.evaluate(()=>stats()),[70,42,before[2],10,0,3]);
 a.deepEqual(await p.evaluate(()=>{
  state=JSON.parse(localStorage.getItem(key(slot)));
  const last=state.town.history.at(-1);
  return [last.offerId,last.outcome,state.town.movement.resolved,...stats()];
 }),['resident-morning-rounds','A',true,70,42,before[2],10,0,3]);
 await p.evaluate(()=>{state.workContacts={[state.job]:2};state.town.movement={id:4,type:'career',month:state.month,to:10};pendingResident('family-update');openTownLanding()});
 a.equal(await card.getAttribute('data-card'),'family-update');
 await card.locator('img').evaluate(i=>i.decode());
 a.match(await B.textContent(),/沟通协调 [+]3 XP，团队协作 [+]3 XP/);
 for(const [width,height] of [[320,568],[390,844],[1280,800]]){
  await p.setViewportSize({width,height});
  const r=await card.boundingBox();
  for(const [choice,y] of [[undefined,.63],['A',.68],['A',.794],['B',.85],['B',.96]]){
   a.equal(await p.evaluate(({x,y})=>document.elementFromPoint(x,y)?.dataset.choice,{x:r.x+r.width/2,y:r.y+r.height*y}),choice);
  }
 }
 await p.evaluate(()=>{window.pendingFamily=JSON.stringify(state);save=()=>false});
 await B.click();
 a.deepEqual(await p.evaluate(()=>[...stats(),HospitalCareers.doctorSkillXP(state,'coordination')]),[70,42,before[2],10,0,3,0]);
 await p.evaluate(()=>{save=oldSave;window.stale=document.querySelector('[data-choice=B]')});
 await B.click();
 a.deepEqual(await p.evaluate(()=>{
  stale.click();
  state=JSON.parse(localStorage.getItem(key(slot)));
  const last=state.town.history.at(-1);
  return [last.offerId,last.outcome,...stats(),state.doctorCoordination.xp];
 }),['resident-family-update','B',70,42,before[2],10,3,4,3]);
 await p.evaluate(()=>{state.town.movement={id:5,type:'career',month:state.month,to:10};pendingResident('overtime');openTownLanding()});
 a.equal(await card.getAttribute('data-card'),'overtime');
 await card.locator('img').evaluate(i=>i.decode());
 for(const [width,height] of [[320,568],[390,844],[1280,800]]){
  await p.setViewportSize({width,height});
  const r=await card.boundingBox();
  for(const [choice,y] of [[undefined,.52],['A',.57],['A',.73],['B',.81],['B',.93],[undefined,.97]]){
   a.equal(await p.evaluate(({x,y})=>document.elementFromPoint(x,y)?.dataset.choice,{x:r.x+r.width/2,y:r.y+r.height*y}),choice);
  }
 }
 const cash=await p.evaluate(()=>{
  window.pendingOT=JSON.stringify(state);
  window.startOT=(energy,free,stress=40,xp=0)=>{
   clearModals();state=JSON.parse(pendingOT);
   state.energy=energy;state.stress=stress;
   state.doctorMapTime={month:state.month,hours:currentCareerTime().free-free};
   state.doctorClinicalJudgment={xp};state.doctorTeamwork={xp};
   openTownLanding();
  };
  save=()=>false;
  return state.cash;
 });
 await A.click();
 a.deepEqual(await p.evaluate(()=>stats()),[70,42,before[2],10,3,4]);
 await p.evaluate(()=>{save=oldSave;window.stale=document.querySelector('[data-choice=A]')});
 await A.click();
 a.deepEqual(await p.evaluate(()=>{
  stale.click();state=JSON.parse(localStorage.getItem(key(slot)));
  const last=state.town.history.at(-1);
  return [last.offerId,last.outcome,state.cash,...stats()];
 }),['resident-overtime','A',cash,64,45,before[2]-3,20,13,5]);
 await p.evaluate(()=>{state.town.movement={id:6,type:'career',month:state.month,to:10};pendingResident('thank-you-letter');openTownLanding()});
 const accept=card.locator('[data-choice=accept]');
 async function checkSingleAction(art,label){
  a.equal(await card.getAttribute('data-card'),art);
  a.equal(await card.locator('button').count(),1);
  a.match(await accept.textContent(),label);
  await card.locator('img').evaluate(i=>i.decode());
  for(const [width,height] of [[320,568],[390,844],[1280,800]]){
   await p.setViewportSize({width,height});
   const r=await card.boundingBox();
   for(const [choice,y] of [[undefined,.80],['accept',.875],['accept',.95],[undefined,.98]]){
    a.equal(await p.evaluate(({x,y})=>document.elementFromPoint(x,y)?.dataset.choice,{x:r.x+r.width/2,y:r.y+r.height*y}),choice);
   }
  }
 }
 await checkSingleAction('thank-you-letter',/收下这份感谢，能量 [+]5，压力 −5，幸福度 [+]5/);
 await p.evaluate(()=>{
  state.happiness=60;
  window.singleActionStats=()=>[...stats(),state.happiness,state.doctorCoordination.xp,state.cash];
  window.pendingLetter=JSON.stringify(state);
  save=()=>false;
 });
 await accept.click();
 a.deepEqual(await p.evaluate(()=>singleActionStats()),[64,45,before[2]-3,20,13,5,60,3,cash]);
 await p.evaluate(()=>{save=oldSave;window.stale=document.querySelector('[data-choice=accept]')});
 await accept.click();
 a.deepEqual(await p.evaluate(()=>{
  stale.click();state=JSON.parse(localStorage.getItem(key(slot)));
  const last=state.town.history.at(-1);
  return [last.offerId,last.outcome,state.town.movement.resolved,...singleActionStats()];
 }),['resident-thank-you-letter','accept',true,69,40,before[2]-3,20,13,6,65,3,cash]);
 await p.evaluate(()=>{
  // At 98 XP, accepting the letter must not level up coordination or grant free time.
  state=JSON.parse(pendingLetter);
  Object.assign(state,{happiness:99,energy:99,stress:2,doctorCoordination:{xp:98}});
  window.freeBeforeLetter=currentCareerTime().free;
  openTownLanding();
 });
 await accept.click();
 a.equal(await p.evaluate(()=>currentCareerTime().free-freeBeforeLetter),0);
 a.deepEqual(await p.evaluate(()=>singleActionStats()),[100,0,before[2]-3+4,20,13,6,100,98,cash]);
 console.log('PASS resident thank-you letter');
 await p.evaluate(()=>{state.town.movement={id:7,type:'career',month:state.month,to:10};pendingResident('patient-dispute');openTownLanding()});
 await checkSingleAction('patient-dispute',/调整心态，继续工作，能量 −5，压力 [+]8，幸福度 −5/);
 const salary=await p.evaluate(()=>{
  window.pendingDispute=JSON.stringify(state);
  save=()=>false;
  return state.salary;
 });
 await accept.click();
 a.deepEqual(await p.evaluate(()=>singleActionStats()),[100,0,before[2]+1,20,13,6,100,98,cash]);
 await p.evaluate(()=>{save=oldSave;window.stale=document.querySelector('[data-choice=accept]')});
 await accept.click();
 a.deepEqual(await p.evaluate(()=>{
  stale.click();
  state=JSON.parse(localStorage.getItem(key(slot)));
  const last=state.town.history.at(-1);
  return [last.offerId,last.outcome,state.town.movement.resolved,state.salary,...singleActionStats()];
 }),['resident-patient-dispute','accept',true,salary,95,8,before[2]+1,20,13,7,95,98,cash]);
 await p.evaluate(()=>{
  state=JSON.parse(pendingDispute);
  Object.assign(state,{energy:2,stress:99,happiness:4,doctorCoordination:{xp:8}});
  openTownLanding();
 });
 await accept.click();
 a.deepEqual(await p.evaluate(()=>singleActionStats()),[0,100,before[2]-3,20,13,7,0,8,cash]);
 console.log('PASS resident patient dispute');
 await p.evaluate(()=>{state.town.movement={id:8,type:'career',month:state.month,to:10};pendingResident('night-handoff');openTownLanding()});
 a.equal(await card.getAttribute('data-card'),'night-handoff');
 await B.click();
 await p.evaluate(()=>startOT(6,3,99,95));
 await A.click();
 a.deepEqual(await p.evaluate(()=>stats()),[0,100,0,100,100,5]);
 for(const [energy,free,reason] of [[5,3,'能量不足 6 点'],[99,2,'可用自由时间不足 3 小时']]){
  await p.evaluate(([energy,free])=>startOT(energy,free,1),[energy,free]);
  a.ok(await A.isDisabled());
  a.equal(await card.locator('output').textContent(),reason);
  await B.click();
  a.deepEqual(await p.evaluate(()=>[state.cash,...stats()]),[cash,Math.min(100,energy+2),0,free,0,0,5]);
 }
 await p.evaluate(()=>startOT(70,5));
 await B.click();
 a.deepEqual(await p.evaluate(()=>stats()),[72,38,5,0,0,5]);
 console.log('PASS resident overtime');
 for(const [choice,xp,stress] of [['A',0,40],['A',98,99],['B',99,40]]){
  await p.evaluate(({xp,stress})=>{
   clearModals();state=JSON.parse(pendingFamily);
   state.energy=0;state.stress=stress;state.doctorMapTime={month:state.month,hours:500};
   state.doctorCoordination={xp};state.doctorTeamwork={xp};openTownLanding();
  },{xp,stress});
  await (choice==='A'?A:B).click();
  a.deepEqual(await p.evaluate(()=>[...stats(),state.doctorCoordination.xp]),
   [0,choice==='A'?Math.min(100,stress+2):stress,0,10,choice==='A'?xp:100,4,Math.min(100,xp+(choice==='A'?10:3))]);
 }
 console.log('PASS resident family update');
 await p.evaluate(()=>startRounds());
 await B.click();
 a.deepEqual(await p.evaluate(()=>stats()),[70,39,before[2],5,0,3]);
 await p.evaluate(()=>startRounds(0,99,95));
 await A.click();
 a.deepEqual(await p.evaluate(()=>stats()),[0,100,0,100,0,3]);
 await p.evaluate(()=>startRounds(0,0,100));
 await B.click();
 a.deepEqual(await p.evaluate(()=>stats()),[0,0,0,100,0,3]);
 console.log('PASS resident morning rounds');
 // Real forced settlement, including the saved interval before the month audit closes.
 for(const scenario of ['normal','reload','legacy','duplicate','stress','time','happiness']){
  await p.evaluate(scenario=>{
   resetMove();townVisible=true;
   // Isolate monthly settlement from the independent random family event.
   state.familyEvents={records:{3:{status:"resolved"}}};
   state.town.explorationMonth=state.month;
   state.energy=21;state.stress=40;state.happiness=60;
   if(scenario==='reload'||scenario==='legacy')state.workContacts={[state.job]:2};
   if(scenario==='stress'){
    state.energy=80;state.stress=78;
    state.town.history.push({id:0,type:'career',offerId:'resident-night-handoff'},{id:-1,type:'career',offerId:null});
   }
   if(scenario==='time'){state.energy=80;state.doctorMapTime={month:2,hours:currentCareerTime().free-1};}
   if(scenario==='happiness'){
    state.energy=80;state.happiness=24;
    state.town.history.push({id:0,type:'career',offerId:'resident-thank-you-letter'});
    state.workContacts={[state.job]:2};
   }
   if(scenario==='stress')pendingResident('morning-rounds');
   if(scenario==='happiness')pendingResident('patient-dispute');
   openTownLanding();
  },scenario);
  const dispute=scenario==='happiness';
  await (dispute?accept:A).click();
  a.equal(await p.locator('#eventTitle').textContent(),'返回房屋结算',scenario);
  const effect=await p.evaluate(()=>[state.energy,state.stress,state.happiness]);
  if(dispute)a.deepEqual(effect,[75,48,19]);
  else if(scenario==='stress')a.equal(effect[1],80);
  else if(scenario==='time')a.equal(await p.evaluate(()=>currentCareerTime().free),0);
  else a.equal(effect[0],19);
  if(scenario==='reload'){
   await p.evaluate(()=>{clearModals();state=load(slot);openGame()});
   a.equal(await card.count(),0);
   a.equal(await p.locator('#eventTitle').textContent(),'返回房屋结算');
  }
  await p.evaluate(()=>$('actions').querySelector('button').click());
  await p.waitForFunction(()=>state.month===3);
  const settled=await p.evaluate(()=>[state.cash,state.energy,state.happiness,state.stress,state.doctorClinicalJudgment?.xp]);
  if(scenario==='normal'){
   await p.evaluate(()=>$('actions').querySelectorAll('button')[1].click());
  }else{
   await p.evaluate(scenario=>{
    clearModals();state=load(slot);
    if(scenario==='legacy'||scenario==='duplicate'){
     const m=state.town.movement;
     Object.assign(m,{type:'career',die:5,opened:true,completedMonth:2});
     delete m.settlementOnly;
     if(scenario==='duplicate'){
      m.resolved=true;m.completedMonth=3;
      state.town.history.push({id:1,die:5,to:5,month:3,type:'career',offerId:null,outcome:null});
     }
     save();state=load(slot);
    }
    openGame();
   },scenario);
  }
  a.equal(await card.count(),0,scenario);
  a.deepEqual(await p.evaluate(()=>[state.cash,state.energy,state.happiness,state.stress,state.doctorClinicalJudgment?.xp]),settled,scenario);
  a.deepEqual(await p.evaluate(()=>[state.month,state.town.rolls,state.town.movement.resolved,
   state.town.history.filter(h=>h.id===1).map(h=>[h.offerId,h.outcome])]),
   [3,1,true,[[dispute?'resident-patient-dispute':scenario==='stress'?'resident-morning-rounds':'resident-night-handoff',dispute?'accept':'A']]],scenario);
  await p.evaluate(scenario=>{
   clearModals();state.energy=75;state.stress=20;state.happiness=70;
   state.town.movement={id:++state.town.rolls,type:'career',month:3,to:10,die:5};
   if(['reload','legacy','happiness'].includes(scenario))pendingResident(scenario==='happiness'?'night-handoff':'morning-rounds');
   else state.residentDraw={cycle:3,moveId:2,eventId:null,status:'none'};
   openTownLanding();
  },scenario);
  if(['reload','legacy','happiness'].includes(scenario)){
   a.equal(await card.getAttribute('data-card'),dispute?'night-handoff':'morning-rounds');
   await B.click();
   a.equal(await card.count(),0);
  }else{
   a.equal(await card.count(),0);
   a.equal(await p.locator('#eventTitle').textContent(),'认识新的同事');
  }
  console.log('PASS resident forced return',scenario);
 }
 // Exercise the real monthly sampler, including misses and retry before a card appears.
 await p.evaluate(()=>{
  window.drawCalls=[];
  window.drawLanding=rolls=>{
   const original=DoctorMapCards.open;
   DoctorMapCards.open=move=>{
    const random=Math.random,initialCount=rolls.length;
    Math.random=()=>{
     if(!rolls.length)return random();
     if(rolls.length===initialCount)drawCalls.push(state.month%12+1);
     return rolls.shift();
    };
    try{return original(move)}finally{Math.random=random}
   };
   try{openTownLanding()}finally{DoctorMapCards.open=original}
  };
  window.nextLanding=(cycle,id)=>{
   clearModals();state.month=cycle;
   state.town.movement={id,type:'career',month:cycle,to:10,die:5,resolved:false};
  };
  window.newResident=()=>{clearModals();state=JSON.parse(freshResident);drawCalls.length=0};
  newResident();
 });
 const arts=['night-handoff','morning-rounds','family-update','overtime','thank-you-letter','patient-dispute'];
 for(const index of [4,2,0,5,1,3]){
  await p.evaluate(index=>{newResident();drawLanding([.1,(index+.5)/6])},index);
  a.equal(await card.getAttribute('data-card'),arts[index]);
  await p.evaluate(()=>{state=load(slot);drawLanding([.1,0])});
  a.equal(await card.getAttribute('data-card'),arts[index]);
  await (index>=4?accept:B).click();
  await p.evaluate(()=>{state=load(slot);nextLanding(2,2);drawLanding([.1,0])});
  a.equal(await card.count(),0);
  a.equal(await p.locator('#eventTitle').textContent(),'认识新的同事');
  a.deepEqual(await p.evaluate(()=>drawCalls),[3]);
 }
 // Same 85% threshold in all 12 months, even when extra shifts were offered.
 for(let cycle=0;cycle<12;cycle++){
  for(const roll of [.85,.849999]){
   const status=await p.evaluate(({cycle,roll})=>{
    newResident();nextLanding(cycle,1);
    state.relationshipLife={used:[{kind:'manager-extra-shifts',month:cycle}],receipts:[]};
    drawLanding([roll,.1]);
    return load(slot).residentDraw.status;
   },{cycle,roll});
   a.equal(status,roll<.85?'pending':'none');
   if(roll<.85)await B.click();
   else a.equal(await card.count(),0);
  }
 }
 await p.evaluate(()=>{newResident();drawLanding([.85])});
 a.equal(await p.locator('#eventTitle').textContent(),'认识新的同事');
 a.equal(await p.evaluate(()=>load(slot).residentDraw.status),'none');
 await p.evaluate(()=>{
  clearModals();state=load(slot);drawLanding([.1,0]);
  clearModals();state.workContacts={[state.job]:2};nextLanding(2,2);drawLanding([.1,0]);
 });
 a.deepEqual(await p.evaluate(()=>[drawCalls,state.town.movement.resolved]),[[3],true]);
 for(const month of [8,10]){
  await p.evaluate(month=>{nextLanding(month,month);drawLanding([.8,.51])},month);
  a.equal(await card.getAttribute('data-card'),'overtime');
  await B.click();
 }
 a.deepEqual(await p.evaluate(()=>drawCalls),[3,9,11]);
 await p.evaluate(()=>{
  newResident();state.town.history.push({month:2,type:'career',offerId:'resident-night-handoff',id:0});
  drawLanding([.1,.95]);
 });
 a.deepEqual(await p.evaluate(()=>drawCalls),[]);
 a.equal(await p.locator('#eventTitle').textContent(),'认识新的同事');
 await p.evaluate(()=>{
  newResident();save=()=>false;drawLanding([.1,.95]);save=oldSave;
 });
 a.equal(await card.count(),0);
 a.equal(await p.locator('#eventTitle').textContent(),'职业事件尚未保存');
 await p.evaluate(()=>$('actions').querySelector('button').click());
 a.equal(await card.getAttribute('data-card'),'patient-dispute');
 a.equal(await p.evaluate(()=>load(slot).residentDraw.eventId),'resident-patient-dispute');
 await accept.click();
 console.log('PASS resident 85% threshold across 12 months, six random cards, contacts, repeat, reload and retry');
 await p.evaluate(()=>{
  window.startAttending=(energy=70,free=null,xp=0,roll=.4,pick=.1,months=12)=>{
   newResident();state.job='独立执业医生';state.energy=energy;
   state.hospitalService={job:state.job,months};
   state.doctorCoordination={xp};state.doctorTeamwork={xp};
   if(free!==null)state.doctorMapTime={month:state.month,hours:currentCareerTime().free-free};
   drawLanding([roll,pick]);
  };
  window.teachingStats=()=>[...stats(),HospitalCareers.doctorSkillXP(state,'coordination'),state.cash,state.happiness];
  startAttending(70,null,0,.849999);
 });
 a.equal(await card.getAttribute('data-card'),'mentoring');
 a.equal(await card.getAttribute('aria-label'),'独立执业医生 · 带教新人');
 async function checkAttendingLayout(points=[[undefined,.54],['A',.57],['A',.775],[undefined,.795],['B',.82],['B',.965]]){
  await card.locator('img').evaluate(i=>i.decode());
  for(const [width,height] of [[320,568],[390,844],[1280,800]]){
   await p.setViewportSize({width,height});
   const r=await card.boundingBox();
   for(const [choice,y] of points){
    a.equal(await p.evaluate(({x,y})=>document.elementFromPoint(x,y)?.dataset.choice,{x:r.x+r.width/2,y:r.y+r.height*y}),choice);
   }
  }
 }
 await checkAttendingLayout();
 const initial=await p.evaluate(()=>teachingStats());
 const free=initial[2],unchanged=initial.slice(-2);
 await p.evaluate(()=>{state=load(slot);drawLanding([.99]);save=()=>false});
 await A.click();
 a.deepEqual(await p.evaluate(()=>teachingStats()),initial);
 await p.evaluate(()=>{save=oldSave;window.stale=document.querySelector('[data-choice=B]')});
 await A.click();
 a.deepEqual(await p.evaluate(()=>{
  stale.click();state=load(slot);
  return [state.town.history.at(-1).offerId,...teachingStats()];
 }),['attending-mentoring',68,40,free-1,0,5,1,10,...unchanged]);
 await p.evaluate(()=>{nextLanding(2,2);drawLanding([0,0])});
 a.equal(await card.count(),0);
 a.equal(await p.locator('#eventTitle').textContent(),'认识新的同事');
 await p.evaluate(()=>startAttending(70,null,0,.85));
 a.equal(await card.count(),0);
 a.equal(await p.evaluate(()=>load(slot).residentDraw.status),'none');
 for(const [energy,hours] of [[70,free],[1,free],[70,0]]){
  await p.evaluate(args=>startAttending(...args),[energy,hours]);
  a.equal(await A.isDisabled(),energy<2||hours<1);
  await B.click();
  a.deepEqual(await p.evaluate(()=>teachingStats()),[energy,40,hours,0,3,1,0,...unchanged]);
 }
 await p.evaluate(()=>startAttending(2,1,99));
 await A.click();
 a.deepEqual(await p.evaluate(()=>teachingStats()),[0,40,0,0,100,1,100,unchanged[0],unchanged[1]+2]);
 a.equal(await p.evaluate(()=>state.doctorEventXpRemainder),3);
 await p.evaluate(()=>{startAttending(21);state.town.explorationMonth=state.month;townVisible=true});
 await A.click();
 a.equal(await p.locator('#eventTitle').textContent(),'返回房屋结算');
 a.equal(await p.evaluate(()=>state.town.history.length),1);
 console.log('PASS attending mentoring, layout, both choices, monthly gate, limits, forced return and save retry');
 await p.evaluate(()=>{
  window.consult=(energy=70,hours=null)=>startAttending(energy,hours,0,.4,.28);
  consult();
 });
 a.equal(await card.getAttribute('data-card'),'consultation');
 await checkAttendingLayout();
 await A.click();
 a.deepEqual(await p.evaluate(()=>teachingStats()),[66,40,free-2,10,10,1,0,...unchanged]);
 await p.evaluate(()=>{consult();state=load(slot);drawLanding([0,0]);save=()=>false});
 a.equal(await card.getAttribute('data-card'),'consultation');
 await B.click();
 a.deepEqual(await p.evaluate(()=>teachingStats()),initial);
 await p.evaluate(()=>{save=oldSave;window.stale=document.querySelector('[data-choice=B]')});
 await B.click();
 a.deepEqual(await p.evaluate(()=>{
  stale.click();state=load(slot);
  return [state.town.history.at(-1).offerId,state.town.history.at(-1).outcome,...teachingStats()];
 }),['attending-consultation','B',64,44,free-3,15,0,1,0,...unchanged]);
 await p.evaluate(()=>{nextLanding(2,2);drawLanding([0,0])});
 a.equal(await card.count(),0);
 for(const [energy,hours] of [[3,5],[70,1],[4,2],[5,3],[6,2],[6,3]]){
  await p.evaluate(args=>consult(...args),[energy,hours]);
  if(energy<4||hours<2){
   a.equal(await card.getAttribute('data-card'),'mentoring');
   await B.click();
   continue;
  }
  a.equal(await card.getAttribute('data-card'),'consultation');
  a.equal(await A.isEnabled(),true);
  const canB=energy>=6&&hours>=3;
  a.equal(await B.isEnabled(),canB);
  if(!canB)a.match(await card.locator('output').textContent(),/B .*不足/);
  await (canB?B:A).click();
  a.deepEqual(await p.evaluate(()=>stats()),[energy-(canB?6:4),canB?44:40,hours-(canB?3:2),canB?15:10,canB?0:10,1]);
 }
 await p.evaluate(()=>{consult(25);state.stress=98;state.town.explorationMonth=state.month;townVisible=true});
 await B.click();
 a.equal(await p.locator('#eventTitle').textContent(),'返回房屋结算');
 a.deepEqual(await p.evaluate(()=>[state.stress,state.town.history.length]),[100,1]);
 console.log('PASS consultation, layout, both costs, eligibility, reload, retry, forced return');
 await p.evaluate(()=>{
  window.insurance=(energy=70,hours=null,xp=0)=>startAttending(energy,hours,xp,.4,.56);
  insurance();
 });
 a.equal(await card.getAttribute('data-card'),'insurance-review');
 await checkAttendingLayout();
 await p.evaluate(()=>{state=load(slot);drawLanding([0,0]);save=()=>false});
 a.equal(await card.getAttribute('data-card'),'insurance-review');
 await A.click();
 a.deepEqual(await p.evaluate(()=>teachingStats()),initial);
 await p.evaluate(()=>{save=oldSave;window.stale=document.querySelector('[data-choice=B]')});
 await A.click();
 a.deepEqual(await p.evaluate(()=>{
  stale.click();state=load(slot);
  return [state.town.history.at(-1).offerId,state.town.history.at(-1).outcome,...teachingStats()];
 }),['attending-insurance-review','A',66,43,free-2,0,0,1,15,...unchanged]);
 await p.evaluate(()=>{nextLanding(2,2);drawLanding([0,.99])});
 a.equal(await card.count(),0);
 for(const [energy,hours] of [[1,3],[70,0],[2,1],[3,2],[4,1],[4,2],[70,free]]){
  await p.evaluate(args=>insurance(...args),[energy,hours]);
  if(energy<2||hours<1){
   a.equal(await card.getAttribute('data-card'),'extra-shift');
   await B.click();
   continue;
  }
  a.equal(await card.getAttribute('data-card'),'insurance-review');
  const canA=energy>=4&&hours>=2;
  a.equal(await A.isEnabled(),canA);
  a.equal(await B.isEnabled(),true);
  if(!canA)a.match(await card.locator('output').textContent(),/A .*不足/);
  await B.click();
  a.deepEqual(await p.evaluate(()=>teachingStats()),[energy-2,40,hours-1,5,5,1,0,...unchanged]);
 }
 await p.evaluate(()=>{insurance(23,null,98);state.stress=99;state.town.explorationMonth=state.month;townVisible=true});
 await A.click();
 a.equal(await p.locator('#eventTitle').textContent(),'返回房屋结算');
 a.deepEqual(await p.evaluate(()=>[state.stress,state.doctorCoordination.xp,state.town.history.length]),[100,100,1]);
 console.log('PASS insurance review, layout, both costs, eligibility, caps, reload, retry, forced return');
 await p.evaluate(()=>{
  window.extraShift=(energy=70,hours=null)=>startAttending(energy,hours,0,.4,.82);
  extraShift();
 });
 a.equal(await card.getAttribute('data-card'),'extra-shift');
 await checkAttendingLayout([[undefined,.52],['A',.54],['A',.80],[undefined,.818],['B',.84],['B',.97]]);
 await p.evaluate(()=>{state=load(slot);drawLanding([0,0]);save=()=>false});
 a.equal(await card.getAttribute('data-card'),'extra-shift');
 await A.click();
 a.deepEqual(await p.evaluate(()=>teachingStats()),initial);
 await p.evaluate(()=>{save=oldSave;window.stale=document.querySelector('[data-choice=A]')});
 await A.click();
 a.deepEqual(await p.evaluate(()=>{
  stale.click();state=load(slot);
  return [state.town.history.at(-1).offerId,state.town.history.at(-1).outcome,...teachingStats()];
 }),['attending-extra-shift','A',58,45,free-8,10,5,1,0,unchanged[0]+1200,unchanged[1]]);
 await p.evaluate(()=>{nextLanding(2,2);drawLanding([0,.99])});
 a.equal(await card.count(),0);
 for(const [energy,hours] of [[11,8],[70,7],[12,8],[70,free],[99,0]]){
  await p.evaluate(args=>extraShift(...args),[energy,hours]);
  a.equal(await card.getAttribute('data-card'),'extra-shift');
  a.equal(await A.isEnabled(),energy>=12&&hours>=8);
  a.equal(await B.isEnabled(),true);
  if(energy===99)await p.evaluate(()=>state.stress=1);
  await B.click();
  a.deepEqual(await p.evaluate(()=>teachingStats()),[Math.min(100,energy+5),energy===99?0:37,hours,0,0,1,0,...unchanged]);
 }
 await p.evaluate(()=>{extraShift(31);state.stress=98;state.town.explorationMonth=state.month;townVisible=true});
 await A.click();
 a.equal(await p.locator('#eventTitle').textContent(),'返回房屋结算');
 a.deepEqual(await p.evaluate(()=>[state.stress,state.cash,state.town.history.length]),[100,unchanged[0]+1200,1]);
 console.log('PASS extra shift, layout, payment once, limits, reload, retry, forced return');
 // Identical random draws before and after completing 12 attending months.
 for(const months of [0,11]){
  await p.evaluate(months=>startAttending(70,null,0,.4,.94,months),months);
  a.equal(await card.getAttribute('data-card'),'extra-shift');
  await B.click();
 }
 await p.evaluate(()=>{
  newResident();state.job='独立执业医生';state.workMonths=48;
  state.hospitalService={job:JOBS.doctor[0],months:36};
  drawLanding([.4,.94]);
 });
 a.equal(await card.getAttribute('data-card'),'extra-shift');
 await B.click();
 await p.evaluate(()=>{
  newResident();state.job='独立执业医生';
  state.hospitalService={job:state.job,months:11};
  HospitalCareers.recordWorkMonth(state);
  save();state=load(slot);drawLanding([.4,.94]);
 });
 a.equal(await p.evaluate(()=>state.hospitalService.months),12);
 console.log('PASS award eligibility, residency excluded, 11 to 12 worked months and reload');
 a.equal(await card.getAttribute('data-card'),'annual-award');
 a.equal(await card.locator('button').count(),1);
 await checkAttendingLayout([[undefined,.83],['accept',.865],['accept',.947],[undefined,.97]]);
 await p.evaluate(()=>{state.happiness=60;save();state=load(slot);drawLanding([0,0]);save=()=>false});
 a.equal(await card.getAttribute('data-card'),'annual-award');
 await accept.click();
 a.deepEqual(await p.evaluate(()=>[state.doctorAwardYear,...teachingStats()]),[undefined,70,40,free,0,0,0,0,unchanged[0],60]);
 await p.evaluate(()=>{save=oldSave;window.stale=document.querySelector('[data-choice=accept]')});
 await accept.click();
 a.deepEqual(await p.evaluate(()=>{
  stale.click();state=load(slot);
  return [state.doctorAwardYear,state.town.history.at(-1).offerId,...teachingStats()];
 }),[1,'attending-annual-award',70,35,free,0,0,1,0,unchanged[0]+1000,70]);
 await p.evaluate(()=>{nextLanding(2,2);drawLanding([0,.99])});
 a.equal(await card.count(),0);
 await p.evaluate(()=>{nextLanding(11,3);drawLanding([0,.94])});
 a.equal(await card.getAttribute('data-card'),'extra-shift');
 await B.click();
 await p.evaluate(()=>{state=load(slot);nextLanding(12,4);state.happiness=99;state.stress=2;drawLanding([0,.94])});
 a.equal(await card.getAttribute('data-card'),'annual-award');
 await accept.click();
 a.deepEqual(await p.evaluate(()=>{state=load(slot);return [state.doctorAwardYear,state.cash,state.happiness,state.stress]}),[2,unchanged[0]+2000,100,0]);
 console.log('PASS annual award, layout, retry, reload, payment once, year rollover and caps');
 // Eligible awards get 5% both with and without lawsuit eligibility.
 for(const [energy,low,high] of [[70,.919999,.92],[7,.949999,.95]]){
  for(const pick of [low,high]){
   await p.evaluate(({energy,pick})=>startAttending(energy,null,0,.4,pick),{energy,pick});
   a.equal(await card.getAttribute('data-card'),pick===high?'annual-award':'extra-shift');
   await (pick===high?accept:B).click();
  }
 }
 await p.evaluate(()=>startAttending(7,null,0,.4,.999999,11));
 a.equal(await card.getAttribute('data-card'),'extra-shift');
 await B.click();
 console.log('PASS conditional award 5% boundary and no eligible annual cards');
 // Same 3% interval even if the annual award cannot be drawn.
 for(const months of [11,12]){
  for(const pick of [.969999,.97]){
   await p.evaluate(({months,pick})=>startAttending(70,null,0,.849999,pick,months),{months,pick});
   const art=pick>=.97?'medical-lawsuit':months===12?'annual-award':'extra-shift';
   a.equal(await card.getAttribute('data-card'),art);
   await (art==='extra-shift'?B:accept).click();
  }
 }
 console.log('PASS conditional lawsuit 3% boundary with and without award eligibility');
 await p.evaluate(()=>{
  window.lawsuit=(energy=70,hours=null)=>startAttending(energy,hours,0,.4,.99);
  lawsuit();
 });
 a.equal(await card.getAttribute('data-card'),'medical-lawsuit');
 a.equal(await card.locator('button').count(),1);
 await checkAttendingLayout([[undefined,.83],['accept',.865],['accept',.947],[undefined,.97]]);
 await p.evaluate(()=>{state=load(slot);drawLanding([0,0]);save=()=>false});
 a.equal(await card.getAttribute('data-card'),'medical-lawsuit');
 await accept.click();
 a.equal(await p.evaluate(()=>state.doctorLawsuitYear),undefined);
 a.deepEqual(await p.evaluate(()=>teachingStats()),initial);
 await p.evaluate(()=>{save=oldSave;window.stale=document.querySelector('[data-choice=accept]')});
 await accept.click();
 a.deepEqual(await p.evaluate(()=>{
  stale.click();state=load(slot);
  return [state.town.history.at(-1).offerId,...teachingStats()];
 }),['attending-medical-lawsuit',62,50,free-5,0,0,1,0,unchanged[0],unchanged[1]-5]);
 await p.evaluate(()=>{nextLanding(2,2);drawLanding([0,.99])});
 a.equal(await card.count(),0);
 a.equal(await p.evaluate(()=>load(slot).doctorLawsuitYear),1);
 await p.evaluate(()=>{state=load(slot);nextLanding(3,3);drawLanding([0,.99])});
 a.equal(await card.getAttribute('data-card'),'annual-award');
 await accept.click();
 await p.evaluate(()=>{state=load(slot);delete state.doctorLawsuitYear;nextLanding(11,4);drawLanding([0,.99])});
 a.equal(await card.getAttribute('data-card'),'extra-shift');
 await B.click();
 await p.evaluate(()=>{state=load(slot);nextLanding(12,5);drawLanding([0,.99])});
 a.equal(await card.getAttribute('data-card'),'medical-lawsuit');
 await accept.click();
 a.equal(await p.evaluate(()=>load(slot).doctorLawsuitYear),2);
 await p.evaluate(()=>{state=load(slot);state.town.history=[];nextLanding(13,6);drawLanding([0,.99])});
 a.equal(await card.getAttribute('data-card'),'annual-award');
 await accept.click();
 console.log('PASS annual lawsuit limit, independent award, legacy history and year rollover');
 for(const args of [[7,5],[8,4],[0,0]]){
  await p.evaluate(args=>lawsuit(...args),args);
  a.equal(await card.getAttribute('data-card'),'annual-award');
  await accept.click();
 }
 await p.evaluate(()=>{lawsuit(8,5);state.stress=96;state.happiness=3});
 a.equal(await card.getAttribute('data-card'),'medical-lawsuit');
 await accept.click();
 a.deepEqual(await p.evaluate(()=>teachingStats()),[0,100,0,0,0,1,0,unchanged[0],0]);
 await p.evaluate(()=>{lawsuit(27);state.town.explorationMonth=state.month;townVisible=true});
 await accept.click();
 a.equal(await p.locator('#eventTitle').textContent(),'返回房屋结算');
 a.deepEqual(await p.evaluate(()=>[state.energy,state.stress,state.town.history.length]),[19,50,1]);
 console.log('PASS medical lawsuit, layout, resource gate, caps, reload, retry, forced return');
 // Event XP is immediate. Passive benefits use the original level until next month.
 await p.evaluate(()=>{
  window.bonuses=()=>['coordination','teamwork'].map(id=>HospitalCareers.doctorSkillBenefitLevel(state,id));
  startAttending(70,null,15,.4,.56);
 });
 await A.click();
 a.deepEqual(await p.evaluate(()=>[currentCareerTime().free,state.doctorCoordination.xp,...bonuses()]),[free-2,30,0,0]);
 for(const practiceFirst of [true,false]){
  await p.evaluate(first=>{
   startAttending(70,null,15);
   window.practiceBoth=()=>['coordination','teamwork'].map(id=>HospitalCareers.practiceDoctorSkill(state,id,{free:20}));
   if(first)practiceBoth();
  },practiceFirst);
  await A.click();
  a.deepEqual(await p.evaluate(()=>{
   state=load(slot);
   const practiced=practiceBoth(),result=[...practiced,...bonuses(),state.doctorCoordination.xp,state.doctorTeamwork.xp];
   state.month++;
   return [...result,...bonuses()];
  }),[!practiceFirst,!practiceFirst,0,0,35,30,1,1]);
 }
 await p.evaluate(()=>{
  startAttending(70,1,35);
  state.familyEvents={records:{3:{status:'resolved'}}};
  state.town.explorationMonth=state.month;townVisible=true;
 });
 await A.click();
 a.equal(await p.locator('#eventTitle').textContent(),'返回房屋结算');
 a.deepEqual(await p.evaluate(()=>{
  clearModals();state=load(slot);openGame();
  return [currentCareerTime().free,...bonuses(),state.doctorCoordination.xp,state.doctorTeamwork.xp];
 }),[0,1,1,45,40]);
 await p.evaluate(()=>$('actions').querySelector('button').click());
 await p.waitForFunction(()=>state.month===3);
 a.deepEqual(await p.evaluate(()=>[state.lastSettlement.doctorTeamwork.level,...bonuses(),currentCareerTime().free]),[1,2,2,free+2]);
 console.log('PASS next-month passive benefits, practice order, save/reload and last-hour settlement');
 await p.evaluate(()=>{
  window.startSenior=(energy=70,hours=null,xp=15,roll=.4,pick=.1)=>{
   newResident();state.job='资深医生';state.energy=energy;
   const move=state.town.movement;
   state.town.position=move.to=3;
   move.tile=TOWN_TYPES[move.to];
   move.type=townLandingType(move.tile,()=>.249999);
   state.hospitalService={job:state.job,months:1};
   state.doctorCoordination={xp};
   if(hours!==null)state.doctorMapTime={month:state.month,hours:currentCareerTime().free-hours};
   drawLanding([roll,pick]);
  };
  startSenior(70,null,15,.849999);
 });
 a.equal(await card.getAttribute('data-card'),'invited-talk');
 a.equal(await card.getAttribute('aria-label'),'资深医生 · 受邀学术演讲');
 await checkAttendingLayout([[undefined,.52],['A',.54],['A',.80],[undefined,.818],['B',.84],['B',.97]]);
 const talkBefore=await p.evaluate(()=>teachingStats());
 await p.evaluate(()=>{state=load(slot);drawLanding([.99]);save=()=>false});
 await A.click();
 a.deepEqual(await p.evaluate(()=>teachingStats()),talkBefore);
 await p.evaluate(()=>{save=oldSave;window.stale=document.querySelector('[data-choice=A]')});
 await A.click();
 a.deepEqual(await p.evaluate(()=>{
  stale.click();state=load(slot);
  return [state.town.history.at(-1).offerId,...teachingStats(),...bonuses()];
 }),['senior-invited-talk',62,43,talkBefore[2]-6,0,0,1,25,talkBefore[7]+800,talkBefore[8]+3,0,0]);
 await p.evaluate(()=>{nextLanding(2,2);drawLanding([0,0])});
 a.equal(await card.count(),0);
 await p.evaluate(()=>startSenior(70,null,15,.85));
 a.equal(await card.count(),0);
 a.equal(await p.evaluate(()=>load(slot).residentDraw.status),'none');
 for(const [energy,hours] of [[7,6],[80,5],[70,10],[99,0]]){
  await p.evaluate(args=>startSenior(...args),[energy,hours]);
  a.equal(await A.isEnabled(),energy>=8&&hours>=6);
  if(energy===99)await p.evaluate(()=>state.stress=2);
  await B.click();
  a.deepEqual(await p.evaluate(()=>teachingStats()),[Math.min(100,energy+5),energy===99?0:37,hours,0,0,1,15,...unchanged]);
 }
 await p.evaluate(()=>{startSenior(8,6,99);state.stress=99;state.happiness=99;state.town.explorationMonth=state.month;townVisible=true});
 await A.click();
 a.deepEqual(await p.evaluate(()=>teachingStats()),[0,100,0,0,0,1,100,unchanged[0]+800,100]);
 a.equal(await p.locator('#eventTitle').textContent(),'返回房屋结算');
 for(const override of [{job:'咖啡师 Barista'},{retired:true},{unemployedMonths:1}]){
  a.equal(await p.evaluate(override=>{
   newResident();Object.assign(state,{job:'资深医生'},override);
   return DoctorMapCards.open(state.town.movement);
  },override),false);
 }
 console.log('PASS senior invited talk, role, layout, draw, both choices, limits, return, retry and reload');
 await p.evaluate(()=>{
  window.startDisagreement=(energy=70,hours=null)=>startSenior(energy,hours,15,.4,.22);
  startDisagreement();
 });
 a.equal(await card.getAttribute('data-card'),'treatment-disagreement');
 a.equal(await card.getAttribute('aria-label'),'资深医生 · 诊疗方案分歧');
 await checkAttendingLayout([[undefined,.48],['A',.5],['A',.745],[undefined,.761],['B',.777],['B',.975]]);
 await p.evaluate(()=>{state=load(slot);drawLanding([0,0]);save=()=>false});
 a.equal(await card.getAttribute('data-card'),'treatment-disagreement');
 await A.click();
 a.deepEqual(await p.evaluate(()=>teachingStats()),talkBefore);
 await p.evaluate(()=>{save=oldSave;window.stale=document.querySelector('[data-choice=A]')});
 await A.click();
 a.deepEqual(await p.evaluate(()=>{
  stale.click();state=load(slot);
  return [state.town.history.at(-1).offerId,...teachingStats()];
 }),['senior-treatment-disagreement',66,40,talkBefore[2]-2,10,10,1,15,unchanged[0],unchanged[1]+2]);
 await p.evaluate(()=>{nextLanding(2,2);drawLanding([0,0])});
 a.equal(await card.count(),0);
 for(const [energy,hours] of [[1,2],[4,0],[2,1],[3,2],[4,1],[4,2],[70,10]]){
  await p.evaluate(args=>startDisagreement(...args),[energy,hours]);
  if(energy<2||hours<1){
   a.equal(await card.getAttribute('data-card'),'invited-talk');
   await B.click();
   continue;
  }
  a.equal(await card.getAttribute('data-card'),'treatment-disagreement');
  a.equal(await A.isEnabled(),energy>=4&&hours>=2);
  a.equal(await B.isEnabled(),true);
  await B.click();
  a.deepEqual(await p.evaluate(()=>[...teachingStats(),...bonuses()]),[energy-2,40,hours-1,0,5,1,20,...unchanged,0,0]);
 }
 await p.evaluate(()=>{
  startDisagreement(70,2);state.doctorTeamwork={xp:98};state.doctorClinicalJudgment={xp:98};
  state.happiness=99;state.town.explorationMonth=state.month;townVisible=true;
 });
 await A.click();
 a.equal(await p.locator('#eventTitle').textContent(),'返回房屋结算');
 a.deepEqual(await p.evaluate(()=>teachingStats()),[66,40,0,100,100,1,15,unchanged[0],100]);
 console.log('PASS senior disagreement, layout, both costs, eligibility, caps, reload, retry and forced return');
 await p.evaluate(()=>startSenior(70,null,15,.4,.41));
 a.equal(await card.getAttribute('data-card'),'peer-review');
 a.equal(await card.getAttribute('aria-label'),'资深医生 · 医学期刊审稿邀请');
 await checkAttendingLayout([[undefined,.505],['A',.52],['A',.775],[undefined,.789],['B',.805],['B',.955]]);
 await p.evaluate(()=>{state=load(slot);drawLanding([0,0]);save=()=>false});
 a.equal(await card.getAttribute('data-card'),'peer-review');
 await A.click();
 a.deepEqual(await p.evaluate(()=>teachingStats()),talkBefore);
 await p.evaluate(()=>{save=oldSave;window.stale=document.querySelector('[data-choice=A]')});
 await A.click();
 a.deepEqual(await p.evaluate(()=>{
  stale.click();state=load(slot);
  return [state.town.history.at(-1).offerId,...teachingStats()];
 }),['senior-peer-review',65,42,talkBefore[2]-4,15,0,1,15,unchanged[0],unchanged[1]+3]);
 for(const [energy,hours] of [[4,4],[5,3],[5,4],[99,0]]){
  await p.evaluate(([e,h])=>{startSenior(e,h,15,.4,.41);if(e===99)state.stress=1},[energy,hours]);
  a.equal(await card.getAttribute('data-card'),'peer-review');
  a.equal(await A.isEnabled(),energy>=5&&hours>=4);
  await B.click();
  a.deepEqual(await p.evaluate(()=>teachingStats()),[Math.min(100,energy+3),energy===99?0:38,hours,0,0,1,15,...unchanged]);
 }
 await p.evaluate(()=>{
  startSenior(5,4,15,.4,.41);state.doctorClinicalJudgment={xp:98};
  state.happiness=99;state.stress=99;state.town.explorationMonth=state.month;townVisible=true;
 });
 await A.click();
 a.equal(await p.locator('#eventTitle').textContent(),'返回房屋结算');
 a.deepEqual(await p.evaluate(()=>teachingStats()),[0,100,0,100,0,1,15,unchanged[0],100]);
 console.log('PASS senior peer review, layout, both choices, limits, reload, retry and forced return');
 await p.evaluate(()=>{
  window.startReferral=(energy=70,hours=null)=>startSenior(energy,hours,15,.4,.55);
  startReferral();
 });
 a.equal(await card.getAttribute('data-card'),'complex-referral');
 a.equal(await card.getAttribute('aria-label'),'资深医生 · 疑难病例转诊');
 await checkAttendingLayout([[undefined,.48],['A',.50],['A',.696],[undefined,.708],['B',.723],['B',.98]]);
 await p.evaluate(()=>{state=load(slot);drawLanding([0,0]);save=()=>false});
 a.equal(await card.getAttribute('data-card'),'complex-referral');
 await A.click();
 a.deepEqual(await p.evaluate(()=>teachingStats()),talkBefore);
 await p.evaluate(()=>{save=oldSave;window.stale=document.querySelector('[data-choice=A]')});
 await A.click();
 a.deepEqual(await p.evaluate(()=>{
  stale.click();state=load(slot);
  return [state.town.history.at(-1).offerId,...teachingStats()];
 }),['senior-complex-referral',64,43,talkBefore[2]-4,20,0,1,15,...unchanged]);
 for(const [energy,hours] of [[3,4],[6,1],[4,2],[5,4],[6,3],[6,4],[70,10]]){
  await p.evaluate(args=>startReferral(...args),[energy,hours]);
  if(energy<4||hours<2){
   a.equal(await card.getAttribute('data-card'),'peer-review');
   await B.click();
   continue;
  }
  a.equal(await card.getAttribute('data-card'),'complex-referral');
  a.equal(await A.isEnabled(),energy>=6&&hours>=4);
  a.equal(await B.isEnabled(),true);
  await B.click();
  a.deepEqual(await p.evaluate(()=>teachingStats()),[energy-4,41,hours-2,5,10,1,15,...unchanged]);
 }
 await p.evaluate(()=>{
  startReferral(6,4);state.doctorClinicalJudgment={xp:98};state.stress=99;
  state.town.explorationMonth=state.month;townVisible=true;
 });
 await A.click();
 a.equal(await p.locator('#eventTitle').textContent(),'返回房屋结算');
 a.deepEqual(await p.evaluate(()=>teachingStats()),[0,100,0,100,0,1,15,unchanged[0],unchanged[1]+3]);
 console.log('PASS senior referral, layout, both choices, eligibility, limits, reload, retry and forced return');
 await p.evaluate(()=>startSenior(70,null,15,.4,.71));
 a.equal(await card.getAttribute('data-card'),'student-gratitude');
 a.equal(await card.getAttribute('aria-label'),'资深医生 · 昔日学生的感谢');
 a.equal(await card.locator('button').count(),1);
 a.equal(await accept.textContent(),'欣慰地接受感谢，幸福度 +8，压力 −5，团队协作 +10 XP');
 await checkAttendingLayout([[undefined,.847],['accept',.865],['accept',.948],[undefined,.967]]);
 await p.evaluate(()=>{state=load(slot);drawLanding([0,0]);save=()=>false});
 a.equal(await card.getAttribute('data-card'),'student-gratitude');
 await accept.click();
 a.deepEqual(await p.evaluate(()=>teachingStats()),talkBefore);
 await p.evaluate(()=>{save=oldSave;window.stale=document.querySelector('[data-choice=accept]')});
 await accept.click();
 a.deepEqual(await p.evaluate(()=>{
  stale.click();state=load(slot);
  return [state.town.history.at(-1).offerId,...teachingStats()];
 }),['senior-student-gratitude',70,35,talkBefore[2],0,10,1,15,unchanged[0],unchanged[1]+8]);
 await p.evaluate(()=>{nextLanding(2,2);drawLanding([0,.99])});
 a.equal(await card.count(),0);
 await p.evaluate(()=>{
  startSenior(70,0,15,.4,.71);state.doctorTeamwork={xp:97};state.stress=3;state.happiness=98;
  state.town.explorationMonth=state.month;townVisible=true;
 });
 await accept.click();
 a.deepEqual(await p.evaluate(()=>teachingStats()),[70,0,0,0,100,1,15,unchanged[0],100]);
 a.equal(await p.locator('#eventTitle').textContent(),'返回房屋结算');
 console.log('PASS senior student gratitude, layout, single reward, caps, reload, retry and forced return');
 await p.evaluate(()=>startSenior(70,null,15,.4,.99));
 a.equal(await card.getAttribute('data-card'),'patient-loss');
 a.equal(await card.getAttribute('aria-label'),'资深医生 · 老患者离世');
 a.equal(await card.locator('button').count(),1);
 a.equal(await accept.textContent(),'整理心情，继续工作，能量 −5，压力 +8，幸福度 −8');
 await checkAttendingLayout([[undefined,.847],['accept',.865],['accept',.948],[undefined,.967]]);
 await p.evaluate(()=>{state=load(slot);drawLanding([0,0]);save=()=>false});
 a.equal(await card.getAttribute('data-card'),'patient-loss');
 await accept.click();
 a.deepEqual(await p.evaluate(()=>teachingStats()),talkBefore);
 await p.evaluate(()=>{save=oldSave;window.stale=document.querySelector('[data-choice=accept]')});
 await accept.click();
 a.deepEqual(await p.evaluate(()=>{
  stale.click();state=load(slot);
  return [state.town.history.at(-1).offerId,...teachingStats()];
 }),['senior-patient-loss',65,48,talkBefore[2],0,0,1,15,unchanged[0],unchanged[1]-8]);
 await p.evaluate(()=>{nextLanding(2,2);drawLanding([0,.99])});
 a.equal(await card.count(),0);
 for(const [energy,stress,happiness] of [[3,40,60],[70,98,60],[70,40,6]]){
  await p.evaluate(([e,s,h])=>{
   startSenior(e,null,15,.4,.99);state.stress=s;state.happiness=h;
   state.town.explorationMonth=state.month;townVisible=true;
  },[energy,stress,happiness]);
  await accept.click();
  a.equal(await p.locator('#eventTitle').textContent(),'返回房屋结算');
  a.deepEqual(await p.evaluate(()=>teachingStats()),[Math.max(0,energy-5),Math.min(100,stress+8),talkBefore[2],0,0,1,15,unchanged[0],Math.max(0,happiness-8)]);
 }
 console.log('PASS senior patient loss, layout, single settlement, caps, reload, retry and forced return');
 // A full clinical skill turns the referral's 20 XP into happiness exactly once.
 await p.evaluate(()=>{
  startReferral();state.doctorClinicalJudgment={xp:100};state.happiness=50;
  save();state=load(slot);drawLanding([0,0]);save=()=>false;
  window.overflowStats=()=>[state.happiness,state.doctorClinicalJudgment.xp,state.doctorEventXpRemainder??0,state.town.history.length];
 });
 await A.click();
 a.deepEqual(await p.evaluate(()=>overflowStats()),[50,100,0,0]);
 await p.evaluate(()=>{save=oldSave;window.stale=document.querySelector('[data-choice=A]')});
 await A.click();
 a.deepEqual(await p.evaluate(()=>{stale.click();state=load(slot);return overflowStats()}),[54,100,0,1]);
 for(const [xp,happy,remainder] of [[80,50,0],[84,50,4],[85,51,0],[100,54,0]]){
  await p.evaluate(xp=>{startReferral();state.doctorClinicalJudgment={xp};state.happiness=50},xp);
  await A.click();
  a.deepEqual(await p.evaluate(()=>overflowStats()),[happy,100,remainder,1]);
 }
 await p.evaluate(()=>{
  startReferral();state.doctorClinicalJudgment={xp:84};state.happiness=50;
  state.doctorTeamwork={xp:91};
 });
 await A.click();
 await p.evaluate(()=>{state=load(slot);nextLanding(3,2);drawLanding([0,.71])});
 a.equal(await card.getAttribute('data-card'),'student-gratitude');
 await accept.click();
 a.deepEqual(await p.evaluate(()=>{state=load(slot);return overflowStats()}),[59,100,0,2]);
 await p.evaluate(()=>{startSenior(70,null,15,.4,.41);state.doctorClinicalJudgment={xp:100};state.happiness=50});
 await A.click();
 a.deepEqual(await p.evaluate(()=>overflowStats()),[56,100,0,1]);
 a.deepEqual(await p.evaluate(()=>{
  newResident();state.job='资深医生';
  const move=state.town.movement;
  move.to=3;move.tile=TOWN_TYPES[3];move.type=townLandingType(move.tile,()=>.25);
  return [move.type,DoctorMapCards.open(move),state.residentDraw??null];
 }),['life',false,null]);
 console.log('PASS doctor event overflow, thresholds, cross-skill carry, reload, rollback and duplicate click');
 await p.evaluate(()=>{
  window.startDirector=(xp=0,hours=10,energy=70,roll=.84,pick=0)=>{
   newResident();state.job='科室负责人';state.energy=energy;state.happiness=50;state.stress=40;
   state.doctorCoordination={xp};state.doctorTeamwork={xp};
   Object.assign(state.town.movement,{to:3,tile:'lifeWork',type:'career'});
   state.town.position=3;
   state.doctorMapTime={month:state.month,hours:currentCareerTime().free-hours};
   state.doctorClinicalJudgment={xp};
   drawLanding([roll,pick]);
  };
  window.directorStats=()=>[state.energy,state.stress,currentCareerTime().free,state.doctorCoordination.xp,state.doctorTeamwork.xp,state.happiness];
  startDirector();
 });
 a.equal(await card.getAttribute('aria-label'),'科室负责人 · 门诊预约爆满');
 await checkAttendingLayout([[undefined,.48],['A',.5],['A',.74],[undefined,.76],['B',.78],['B',.97]]);
 await p.evaluate(()=>{state=load(slot);drawLanding([.99,0]);window.stale=document.querySelector('[data-choice=A]')});
 await A.click();
 a.deepEqual(await p.evaluate(()=>{stale.click();state=load(slot);return directorStats()}),[64,43,6,10,10,50]);
 await p.evaluate(()=>{nextLanding(2,2);drawLanding([0,0])});
 a.equal(await card.count(),0);
 await p.evaluate(()=>startDirector(0,3));
 a.equal(await A.isEnabled(),false);
 await B.click();
 a.deepEqual(await p.evaluate(()=>directorStats()),[67,40,1,10,0,50]);
 for(const [button,happy] of [[A,54],[B,52]]){
  await p.evaluate(()=>startDirector(100));
  await button.click();
  a.equal(await p.evaluate(()=>state.happiness),happy);
 }
 for(const args of [[0,1],[0,10,1],[0,10,70,.85]]){
  await p.evaluate(args=>startDirector(...args),args);
  a.equal(await card.count(),0);
 }
 console.log('PASS director backlog, both choices, monthly limits, reload, costs and overflow');
 await p.evaluate(()=>startDirector(0,10,70,.84,.375));
 a.equal(await card.getAttribute('aria-label'),'科室负责人 · 医疗安全事件复盘');
 await checkAttendingLayout([[undefined,.48],['A',.5],['A',.74],[undefined,.76],['B',.78],['B',.97]]);
 await p.evaluate(()=>{state=load(slot);drawLanding([0,0]);window.stale=document.querySelector('[data-choice=A]');save=()=>false});
 a.equal(await card.getAttribute('data-card'),'safety-review');
 await A.click();
 a.deepEqual(await p.evaluate(()=>{save=oldSave;return directorStats()}),[70,40,10,0,0,50]);
 await A.click();
 a.deepEqual(await p.evaluate(()=>{
  stale.click();state=load(slot);
  return [...directorStats(),state.doctorClinicalJudgment.xp,state.town.history.at(-1).offerId];
 }),[64,44,6,0,15,50,10,'director-safety-review']);
 await p.evaluate(()=>{nextLanding(2,2);drawLanding([0,0])});
 a.equal(await card.count(),0);
 await p.evaluate(()=>startDirector(0,3,70,.84,.375));
 a.equal(await A.isEnabled(),false);
 await B.click();
 a.deepEqual(await p.evaluate(()=>[...directorStats(),state.doctorClinicalJudgment.xp]),[67,42,1,10,0,50,0]);
 for(const [button,happy] of [[A,55],[B,52]]){
  await p.evaluate(()=>startDirector(100,10,70,.84,.375));
  await button.click();
  a.equal(await p.evaluate(()=>state.happiness),happy);
 }
 console.log('PASS director safety review, both choices, limits, reload, rollback, duplicate click and overflow');
 const directorCash=await p.evaluate(()=>{startDirector(0,10,70,.84,.55);return state.cash});
 a.equal(await card.getAttribute('aria-label'),'科室负责人 · 优秀医师挽留');
 await checkAttendingLayout([[undefined,.48],['A',.5],['A',.74],[undefined,.76],['B',.78],['B',.97]]);
 await p.evaluate(()=>{state=load(slot);drawLanding([0,0]);window.stale=document.querySelector('[data-choice=A]');save=()=>false});
 a.equal(await card.getAttribute('data-card'),'physician-retention');
 await A.click();
 a.deepEqual(await p.evaluate(()=>{save=oldSave;return directorStats()}),[70,40,10,0,0,50]);
 await A.click();
 a.deepEqual(await p.evaluate(()=>{
  stale.click();state=load(slot);
  return [...directorStats(),state.cash,state.town.history.at(-1).offerId];
 }),[64,44,5,15,10,50,directorCash,'director-physician-retention']);
 await p.evaluate(()=>{nextLanding(2,2);drawLanding([0,0])});
 a.equal(await card.count(),0);
 await p.evaluate(()=>startDirector(0,4,70,.84,.55));
 a.equal(await A.isEnabled(),false);
 await B.click();
 a.deepEqual(await p.evaluate(()=>[...directorStats(),state.cash]),[68,42,2,0,10,50,directorCash]);
 for(const [button,happy] of [[A,55],[B,52]]){
  await p.evaluate(()=>startDirector(100,10,70,.84,.55));
  await button.click();
  a.equal(await p.evaluate(()=>state.happiness),happy);
 }
 await p.evaluate(()=>{startDirector(0,10,2,.84,0);state.town.explorationMonth=state.month;townVisible=true});
 a.equal(await card.getAttribute('data-card'),'physician-retention');
 a.equal(await A.isEnabled(),false);
 await B.click();
 a.equal(await p.locator('#eventTitle').textContent(),'返回房屋结算');
 console.log('PASS director retention, both choices, no cash change, limits, reload, rollback, duplicate click, overflow and return');
 await p.evaluate(()=>startDirector(0,10,70,.84,.77));
 a.equal(await card.getAttribute('aria-label'),'科室负责人 · 医院预算削减');
 await checkAttendingLayout([[undefined,.48],['A',.5],['A',.74],[undefined,.76],['B',.78],['B',.97]]);
 await p.evaluate(()=>{state=load(slot);drawLanding([0,0]);window.stale=document.querySelector('[data-choice=A]');save=()=>false});
 a.equal(await card.getAttribute('data-card'),'budget-cuts');
 await A.click();
 a.deepEqual(await p.evaluate(()=>{save=oldSave;return directorStats()}),[70,40,10,0,0,50]);
 await A.click();
 a.deepEqual(await p.evaluate(()=>{
  stale.click();state=load(slot);
  return [...directorStats(),state.cash,state.town.history.at(-1).offerId];
 }),[62,45,4,15,15,50,directorCash,'director-budget-cuts']);
 await p.evaluate(()=>{nextLanding(2,2);drawLanding([0,0])});
 a.equal(await card.count(),0);
 await p.evaluate(()=>startDirector(0,5,70,.84,.77));
 a.equal(await A.isEnabled(),false);
 await B.click();
 a.deepEqual(await p.evaluate(()=>[...directorStats(),state.cash]),[67,43,3,10,0,50,directorCash]);
 for(const [button,happy] of [[A,56],[B,52]]){
  await p.evaluate(()=>startDirector(100,10,70,.84,.77));
  await button.click();
  a.equal(await p.evaluate(()=>state.happiness),happy);
 }
 await p.evaluate(()=>{startDirector(0,10,7,.84,.77);state.town.explorationMonth=state.month;townVisible=true});
 a.equal(await A.isEnabled(),false);
 await B.click();
 a.equal(await p.locator('#eventTitle').textContent(),'返回房屋结算');
 console.log('PASS director budget cuts, costs and both choices, cash, monthly gate, reload, rollback, duplicate, overflow and return');
 // Department recognition is independent of the attending's personal award.
 await p.evaluate(()=>{
  window.directorAwardStart=(months,previousJob=false)=>{
   newResident();state.job='科室负责人';state.month=14;
   state.town.movement.month=state.month;
   Object.assign(state.town.movement,{to:3,tile:'lifeWork',type:'career'});
   state.town.position=3;state.doctorAwardYear=2;
   state.hospitalService={job:previousJob?'资深医生':state.job,months};
   state.happiness=65;state.stress=40;state.energy=70;
  };
  directorAwardStart(60,true);drawLanding([0,.94]);
 });
 a.equal(await card.getAttribute('data-card'),'budget-cuts');
 await B.click();
 await p.evaluate(()=>{directorAwardStart(11);drawLanding([0,.94])});
 a.equal(await card.getAttribute('data-card'),'budget-cuts');
 await B.click();
 const awardFree=await p.evaluate(()=>{
  directorAwardStart(11);HospitalCareers.recordWorkMonth(state);
  save();state=load(slot);drawLanding([.84,.94]);return currentCareerTime().free;
 });
 a.equal(await card.getAttribute('aria-label'),'科室负责人 · 科室荣获表彰');
 a.equal(await card.locator('button').count(),1);
 await checkAttendingLayout([[undefined,.84],['accept',.86],['accept',.95],[undefined,.97]]);
 await p.evaluate(()=>{state=load(slot);drawLanding([0,0]);save=()=>false});
 a.equal(await card.getAttribute('data-card'),'department-award');
 await accept.click();
 a.deepEqual(await p.evaluate(()=>[state.cash,state.happiness,state.stress,state.doctorDepartmentAwardYear]),[directorCash,65,40,undefined]);
 await p.evaluate(()=>{save=oldSave;window.stale=document.querySelector('[data-choice=accept]')});
 await accept.click();
 a.deepEqual(await p.evaluate(()=>{
  stale.click();state=load(slot);
  return [state.cash,state.happiness,state.stress,state.energy,currentCareerTime().free,state.doctorDepartmentAwardYear,state.doctorAwardYear,state.town.history.at(-1).offerId];
 }),[directorCash+3000,75,32,70,awardFree,2,2,'director-department-award']);
 await p.evaluate(()=>{nextLanding(14,2);drawLanding([0,.94])});
 a.equal(await card.count(),0);
 await p.evaluate(()=>{nextLanding(23,3);drawLanding([0,.94])});
 a.equal(await card.getAttribute('data-card'),'budget-cuts');
 await B.click();
 await p.evaluate(()=>{state=load(slot);nextLanding(24,4);state.happiness=99;state.stress=3;drawLanding([0,.94])});
 a.equal(await card.getAttribute('data-card'),'department-award');
 await accept.click();
 a.deepEqual(await p.evaluate(()=>{state=load(slot);return [state.doctorDepartmentAwardYear,state.cash,state.happiness,state.stress]}),[3,directorCash+6000,100,0]);
 console.log('PASS director award, tenure, independent yearly gate, layout, reload, rollback, duplicate, payment and caps');
 // A mandatory downtime event must be affordable, including reserved pet hours.
 for(const [hours,energy] of [[4,70],[5,9]]){
  await p.evaluate(([h,e])=>startDirector(0,h,e,.84,.99),[hours,energy]);
  a.equal(await card.getAttribute('data-card'),'budget-cuts');
  await B.click();
 }
 await p.evaluate(()=>{directorAwardStart(12);state.doctorDepartmentAwardYear=2;drawLanding([0,.99])});
 a.equal(await card.getAttribute('aria-label'),'科室负责人 · 医院系统瘫痪');
 a.equal(await card.locator('button').count(),1);
 await checkAttendingLayout([[undefined,.84],['accept',.86],['accept',.95],[undefined,.97]]);
 await p.evaluate(()=>{state=load(slot);drawLanding([0,0]);save=()=>false});
 a.equal(await card.getAttribute('data-card'),'ehr-downtime');
 await accept.click();
 a.deepEqual(await p.evaluate(()=>[state.energy,state.stress,state.happiness,currentCareerTime().free,state.doctorDowntimeYear]),[70,40,65,awardFree,undefined]);
 await p.evaluate(()=>{save=oldSave;window.stale=document.querySelector('[data-choice=accept]')});
 await accept.click();
 a.deepEqual(await p.evaluate(()=>{
  stale.click();state=load(slot);
  return [state.energy,state.stress,state.happiness,currentCareerTime().free,state.cash,state.doctorDowntimeYear,state.doctorDepartmentAwardYear,state.town.history.at(-1).offerId];
 }),[60,52,60,awardFree-5,directorCash,2,2,'director-ehr-downtime']);
 await p.evaluate(()=>{nextLanding(14,2);drawLanding([0,.99])});
 a.equal(await card.count(),0);
 await p.evaluate(()=>{nextLanding(23,3);drawLanding([0,.99])});
 a.equal(await card.getAttribute('data-card'),'budget-cuts');
 await B.click();
 await p.evaluate(()=>{state=load(slot);nextLanding(24,4);state.happiness=3;state.stress=95;drawLanding([0,.99])});
 a.equal(await card.getAttribute('data-card'),'ehr-downtime');
 await accept.click();
 a.deepEqual(await p.evaluate(()=>{state=load(slot);return [state.doctorDowntimeYear,state.happiness,state.stress]}),[3,0,100]);
 await p.evaluate(()=>{startDirector(0,5,10,.84,.99);state.town.explorationMonth=state.month;townVisible=true});
 a.equal(await card.getAttribute('data-card'),'ehr-downtime');
 await accept.click();
 a.deepEqual(await p.evaluate(()=>[state.energy,currentCareerTime().free]),[0,0]);
 a.equal(await p.locator('#eventTitle').textContent(),'返回房屋结算');
 console.log('PASS director downtime, eligibility, independent year, reload, retry, duplicate, caps and forced return');
 // Check both annual slots, each separate slot, and an award-only pool.
 for(const [hours,months,roll,expected] of [
  [10,12,.919999,'budget-cuts'],[10,12,.92,'department-award'],
  [10,12,.969999,'department-award'],[10,12,.97,'ehr-downtime'],
  [10,11,.969999,'budget-cuts'],[10,11,.97,'ehr-downtime'],
  [2,12,.949999,'budget-cuts'],[2,12,.95,'department-award'],
  [1,12,.95,'department-award'],[1,12,.949999,null]
 ]){
  await p.evaluate(([hours,months,roll])=>{
   directorAwardStart(months);
   state.doctorMapTime={month:state.month,hours:currentCareerTime().free-hours};
   drawLanding([.849999,roll]);
  },[hours,months,roll]);
  if(expected){
   a.equal(await card.getAttribute('data-card'),expected);
   await (expected==='budget-cuts'?B:accept).click();
  }else{
   a.equal(await card.count(),0);
   a.deepEqual(await p.evaluate(()=>{
    state=load(slot);nextLanding(14,2);drawLanding([0,.99]);
    return [state.residentDraw.status,state.residentDraw.eventId,state.cash];
   }),['none',null,directorCash]);
   a.equal(await card.count(),0);
  }
 }
 console.log('PASS director 5% award, 3% downtime, one-hour miss persisted and no reroll');
 a.deepEqual(report.errors,[]);console.log("PASS resident handoff");
 }finally{console.log(report.errors);await browser?.close()}})()
