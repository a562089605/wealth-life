// Check visible doctor practice gains against saved XP, including the final partial gain.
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
 const cases=await p.evaluate(()=>{
  const initial=JSON.stringify(state),rows=[];
  for(const skill of Object.values(HospitalCareers.doctorSkills)){
   for(const xp of [0,85,90,95,99,100]){
    clearModals();
    state=JSON.parse(initial);
    Object.assign(state,{housing:'family',townMode:true,[skill.saveKey]:{xp}});
    render();openRoom();CareerPages.skills('career');
    const button=prefix=>[...document.querySelectorAll('button')].find(b=>b.textContent.startsWith(prefix)&&b.getBoundingClientRect().width);
    button(skill.name).click();
    const text=cls=>document.querySelector('.clinical-judgment-over-home .'+cls).innerText;
    const effect=()=>text('skill-art-effect');
    const action=()=>button('完成'+skill.lesson);
    const preview=effect(),disabled=action().disabled,energy=state.energy,happiness=state.happiness;
    action().click();
    const saved=disabled?state:load(slot);
    rows.push({name:skill.name,xp,preview,disabled,result:effect(),feedback:text('skill-art-feedback'),
     locked:action().disabled,final:saved[skill.saveKey].xp,energySpent:energy-saved.energy,cost:skill.energy,happy:saved.happiness-happiness});
   }
  }
  return rows;
 });
 a.equal(cases.length,18);
 for(const row of cases){
  const {name,xp}=row,gain=Math.min(10,100-xp);
  const label=name+(gain?' +'+gain+' XP':' 已满级');
  a.equal(row.preview,label);
  a.equal(row.result,label);
  a.equal(row.disabled,xp===100);
  a.equal(row.locked,true);
  a.equal(row.final,xp+gain);
  a.equal(row.energySpent,gain?row.cost:0);
  a.equal(row.happy,0);
  a.ok(row.feedback.includes(gain?label+'。':'已达 Lv.5'),row.feedback);
 }
 a.deepEqual(report.errors,[]);
 console.log('PASS',cases.length,'doctor skill practice cases');
 }finally{await browser.close()}
})();
