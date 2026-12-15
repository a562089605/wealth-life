// Regression for changes of doctor schedule during a full month of leave.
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
 const rows=await p.evaluate(()=>{
  Object.assign(state,{housing:'family',townMode:true});
  const results=[];
  function click(label){
   const button=[...document.querySelectorAll('button')].find(b=>b.textContent.trim()===label&&b.getBoundingClientRect().width);
   if(!button||button.disabled)throw Error(label);
   button.click();
  }
  function career(month,months){
   state.month=month;state.hospitalService.months=months;
   render();CareerPages.career();
  }
  function leave(){
   CareerPages.close();clearModals();openRoom();openMonthLeave();click('确认请假');clearModals();
   state.turn={month:state.month,index:9,startCash:state.cash};
   pending=false;settleMonthUnsafe();clearModals();render();openRoom();
   if(!isMonthOnLeave(state))throw Error('Expected leave');
  }
  function check(){
   const {baseFree,free,weeklyHours,leaveHours}=currentCareerTime();
   results.push([state.job,baseFree,free,weeklyHours,leaveHours]);
  }
  function reload(){
   state=load(slot);check();
   CareerPages.close();clearModals();openRoom();openMonthLeave();
   results.push($('eventData').innerText.match(/\+\d+ 小时/)?.[0]);
   clearModals();
  }
  career(35,35);leave();check();CareerPages.career();
  click('完成培训，转为独立执业');check();reload();
  career(96,60);click('确认晋升');
  state.doctorCoordination={xp:60};
  career(132,36);click('提交竞聘申请');leave();check();
  if(!HospitalCareers.practiceDoctorSkill(state,'coordination',currentCareerTime()))throw Error('Practice failed');
  check();CareerPages.career();click('查看院方评估');click('接受任命');check();reload();
  state.month++;check();
  return results;
 });
 const attending=['独立执业医生',260,260,0,176],director=['科室负责人',260,262,0,192];
 a.deepEqual(rows,[
  ['住院医师 / Resident',260,260,0,192],attending,attending,'+176 小时',
  ['资深医生',260,263,0,176],['资深医生',260,262,0,176],director,director,'+192 小时',
  ['科室负责人',68,71,48,undefined]
 ]);
 a.deepEqual(report.errors,[]);
 console.log('Doctor leave, promotions, reload and return to work passed');
 }finally{await browser.close()}
})();
