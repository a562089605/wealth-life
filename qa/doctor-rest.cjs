// Check the doctor rest scene, shared controls and persisted effects.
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
 for(const job of ['住院医师 / Resident','独立执业医生','资深医生','科室负责人']){
  const [width,height]=({'独立执业医生':[320,568],'资深医生':[1280,800],'科室负责人':[430,932]})[job]||[390,844];
  await p.setViewportSize({width,height});
  const before=await p.evaluate(job=>{
   Object.assign(state,{job,housing:'family',townMode:true,energy:72,stress:40,health:82,happiness:68,extraRest:null});
   render();openRoom();
   return [currentCareerTime().free,state.cash]
  },job);
  const rest=p.locator('[data-room="rest"]:visible').first();
  await rest.click();
  const scene=p.locator('#paintedView .doctor-rest-scene');
  await scene.evaluate(i=>i.decode());
  await p.locator('#paintedView .painted-image').evaluate(i=>i.decode());
  if(process.env.REST_PREVIEW&&width===390)await p.screenshot({path:process.env.REST_PREVIEW});
  const back=p.locator('#paintedView [data-painted="room"]');
  await back.first().click();
  await rest.click();
  await p.locator('[data-painted="rest-confirm"]').click();
  a.deepEqual(await p.evaluate(()=>{
   const saved=load(slot);
   return [currentCareerTime().free,saved.cash,saved.energy,saved.stress,saved.health,saved.happiness,saved.extraRest.entries.length];
  }),[before[0]-4,before[1],76,38,83,69,1]);
  await back.last().click();
  await rest.waitFor();
  console.log('PASS',job,width,height);
 }
 for(const job of ['咖啡师 Barista','注册护士 RN','主厨']){
  await p.evaluate(job=>{state.job=job;openExtraRest()},job);
  a.equal(await p.locator('#paintedView .doctor-rest-scene').count(),0);
  a.match(await p.locator('#paintedView .painted-image').getAttribute('src'),job==='主厨'?/chef-rest/:/rest-corgi/);
 }
 a.deepEqual(report.errors,[]);
 console.log('PASS non-doctor rest scenes');
 }finally{await browser.close()}
})()
