// Coffee career draws on mixed town tiles, in an isolated browser.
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
  $('enterGame').click();slot=948;$('job').value='barista';$('start').click();clearModals();
 });
 await p.evaluate(()=>{
  const base=JSON.stringify(state),random=Math.random;
  const check=(ok,msg)=>{if(!ok)throw Error(state.job+' '+msg)};
  try{
   for(const job of [COFFEE_ROLE,SHIFT_ROLE]){
    const record=job===COFFEE_ROLE?coffeeRecord:shiftRecord;
    const expected=job===COFFEE_ROLE?'staff':'training';
    function start(to,roll=.1){
     clearModals();state=JSON.parse(base);
     Object.assign(state,{job,workContacts:{[job]:2},month:2,townMode:true,roomLocation:'town',health:90,energy:70,stress:40,housing:'family',
      town:{position:to,rolls:1,explorationMonth:2,history:[],movement:{id:1,month:2,die:3,to,resolved:false}}});
     const m=state.town.movement;
     if(to!==10){m.tile=TOWN_TYPES[to];m.type=townLandingType(m.tile,()=>roll)}
     return m;
    }
    Math.random=()=>.1;
    for(const to of [3,5,9,13,15,19,20,23,10]){
     const move=start(to,.249999);
     check(!isTownCareerLanding({...move,resolved:true})&&!isTownCareerLanding({...move,month:1}),'invalid movement');
     openTownLanding();
     check(record()?.status==='pending'&&record().eventId===expected,'draw '+to+' '+JSON.stringify(record()));
     check(unfinishedCareerGroup(),'pending protection');
    }
    start(3,.25);openTownLanding();check(!record(),'life branch');
    start(3);Math.random=()=>.999;openTownLanding();
    check(record()?.status==='none','miss');
    clearModals();Math.random=()=>.1;
    state.town.movement={id:2,to:5,type:'career',tile:'lifeWork',month:2};
    openTownLanding();check(record()?.status==='none','miss rerolled');
    start(3);openTownLanding();
    state.energy=0;check(!markExplorationReturn(),'forced return');state.energy=70;
    clearModals();state=load(slot);Math.random=()=>.999;openTownLanding();
    check(record()?.eventId===expected&&unfinishedCareerGroup(),'reload');
    const button=document.querySelector('.career-event-option:not(:disabled)');
    check(button,'no option '+$('eventTitle').textContent);
    button.click();
    check(record()?.status==='resolved'&&!unfinishedCareerGroup(),'settlement');
    const settled=JSON.stringify(state);
    button.click();check(JSON.stringify(state)===settled,'duplicate click');
    clearModals();Math.random=()=>.1;
    state.town.movement={id:2,to:5,type:'career',tile:'lifeWork',month:2};
    openTownLanding();check(record()?.status==='resolved','same month redraw');
    state.energy=0;check(markExplorationReturn(),'return after settlement');
    clearModals();state.energy=70;state.month++;state.forcedTimeReturn=null;
    state.town.movement={id:3,to:9,type:'career',tile:'lifeWork',month:3};
    openTownLanding();check(record()?.status==='pending','next month draw');
   }
  }finally{Math.random=random}
 });
 a.deepEqual(report.errors,[]);
 console.log('PASS coffee mixed town landings');
 }finally{await browser.close()}
})()
