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
 await p.evaluate(()=>{resetMove();state.doctorClinicalJudgment={xp:99};state.doctorTeamwork={xp:100};openTownLanding()});
 await A.click();
 a.deepEqual(await p.evaluate(()=>stats()),[68,40,before[2]-1,100,100,1]);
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
 a.deepEqual(report.errors,[]);console.log("PASS resident handoff");
 }finally{console.log(report.errors);await browser?.close()}})()
