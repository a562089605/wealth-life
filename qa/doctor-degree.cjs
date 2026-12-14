// Local, isolated browser. Verify the doctor degree notice and ordinary enrollment.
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
   Object.assign(state,{job,health:85,housing:'family'});
   render();CareerPages.learning();
   return [state.cash,state.study,state.education,state.medicalDegree,currentCareerTime().free];
  },job);
  const paper=p.locator('.doctor-study-menu .career-paper');
  a.match(await paper.evaluate(async el=>{
   const img=new Image();img.src=getComputedStyle(el).backgroundImage.slice(5,-2);
   await img.decode();return img.src;
  }),/doctor\/study-menu.webp/);
  await p.getByRole('button',{name:'学历学习'}).click();
  const dialog=p.locator('.education-overlay');
  const art=dialog.locator('.doctor-degree-card.ready img');
  await art.waitFor();
  a.equal(await dialog.getByRole('button').count(),1);
  const rect=await art.boundingBox(),button=await dialog.getByRole('button',{name:'返回房屋'}).boundingBox();
  a.ok(Math.abs(rect.width/rect.height-2/3)<0.001);
  a.ok(Math.abs((button.y+button.height/2-rect.y)/rect.height-0.929)<0.005);
  a.ok(rect.y>=0&&rect.y+rect.height<=p.viewportSize().height+1);
  a.match(await dialog.innerText(),/医学专业博士（MD\/DO）/);
  a.match(await dialog.innerText(),/最高学历等级/);
  a.doesNotMatch(await dialog.innerText(),/报名|学费|副学士|AA/);
  a.deepEqual(await p.evaluate(()=>[state.cash,state.study,state.education,state.medicalDegree,currentCareerTime().free]),before);
  await dialog.locator('.education-primary').click();
  a.equal(await dialog.count(),0);
  console.log(job,'PASS');
 }
 for(const name of ['职业技能','兴趣爱好','返回房屋']){
  await p.evaluate(()=>{state.month=13;CareerPages.learning()});
  a.equal(await p.locator('.doctor-study-menu .career-study-date').innerText(),'第2年 · 2月');
  await p.getByRole('button',{name,exact:true}).click();
  a.equal(await p.locator('.doctor-study-menu').count(),0);
 }
 await p.evaluate(()=>{clearModals();slot=949;$('job').value='barista';$('start').click();clearModals();state.health=85;CareerPages.learning()});
 await p.getByRole('button',{name:'学历学习'}).click();
 a.match(await p.locator('.career-overlay').innerText(),/副学士/);
 a.deepEqual(report.errors,[]);
 console.log('Barista PASS');
 }finally{console.log(report.errors);await browser?.close()}})()
