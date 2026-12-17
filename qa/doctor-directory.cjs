// Doctor garden directory: responsive layout, real contacts and navigation.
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
  try{await route.fulfill({path:file})}catch{console.log('MISS',file);await route.fulfill({status:404})}
 });
 await p.goto('http://localhost/index.html',{waitUntil:'domcontentloaded'});
 await p.evaluate(()=>{
  $('enterGame').click();slot=948;$('job').value='doctor';$('start').click();clearModals();
 });
 const seed=await p.evaluate(()=>JSON.stringify(state));
 for(const [width,height] of [[390,844],[320,568],[430,932],[1280,800]]){
  await p.setViewportSize({width,height});
  for(const n of [1,2,3,4,9]){
   await p.evaluate(({seed,n})=>{
    state=JSON.parse(seed);
    state.housing='family';state.townMode=true;state.month=n===1?0:2;
    Object.assign(state.people[0],{name:'Alex',gender:'female',relationshipAvatarId:'manager-female-04',interestProfile:{version:2,skills:{'咖啡品鉴':377}}});
    for(let i=1;i<n;i++){
     const pet=i===2;
     state.people.push({id:'sample-'+i,name:['','Leo','Maya','Nora','Chris','Morgan','Susan','Ethan','Daniel'][i],
      gender:pet?'female':'male',status:pet?'宠友':'同事',relationshipRole:pet?'petfriend':'coworker',
      relationshipAvatarId:pet?'petfriend-female-01':'coworker-m-'+(i%5+1),relation:i===1?32:58});
    }
    render();openRoom();
   },{seed,n});
   await p.locator('[data-room=relations]').click();
   const page=p.locator('.garden-page'),list=page.locator('.relationship-list');
   await page.locator('img').evaluateAll(imgs=>Promise.all(imgs.map(i=>i.decode())));
   const scene=await page.locator('.garden-scene').boundingBox();
   const expected=(await page.boundingBox()).height*[0,.56,.47,.40,.39][Math.min(n,4)];
   a.ok(Math.abs(scene.height-expected)<1,'garden illustration must fill the header row');
   a.equal(await p.locator('.room-subpage-settle').isVisible(),false);
   a.equal(await list.locator('button').count(),n);
   a.match(await list.innerText(),/带教医师/);
   a.ok(await list.evaluate((e,n)=>e.scrollWidth===e.clientWidth&&(n>3||e.scrollHeight<=e.clientHeight+1),n));
   if(process.env.GARDEN_SHOTS)await p.screenshot({path:path.join(process.env.GARDEN_SHOTS,'garden-'+width+'-'+n+'.png')});
   const back=page.locator('.relationship-secondary'),pos=await back.boundingBox();
   const last=list.locator('button').last(),name=await last.locator('strong').textContent();
   await last.scrollIntoViewIfNeeded();
   a.deepEqual(await back.boundingBox(),pos);
   if(n===9)a.ok(await list.evaluate(e=>e.scrollTop>0));
   await last.locator('.relationship-contact-link').click({timeout:2000});
   a.equal(await p.locator('.relationship-detail h1').textContent(),name);
   const file=p.locator('.garden-file');
   a.equal(await file.locator('.relationship-option').count(),4);
   a.equal(await file.locator('.meal').isDisabled(),n===1);
   a.equal(await file.locator('.visit').isDisabled(),n<=2);
   a.equal(await file.locator('.file-reason').count(),n===1?2:n===2?1:0);
   a.ok(await file.evaluate(e=>e.scrollWidth<=e.clientWidth));
   a.ok(await file.locator('.relationship-avatar.large').evaluate(e=>{
    const r=e.getBoundingClientRect();
    return r.width>0&&r.width===r.height&&getComputedStyle(e).borderRadius==='50%';
   }));
   a.equal(await p.locator('.room-subpage-settle').isVisible(),false);
   if(n===1){
    a.match(await file.innerText(),/咖啡品鉴.*377 XP/);
    a.match(await file.locator('.chat').innerText(),/1小时 .*能量−2/);
    a.match(await file.locator('.meal').innerText(),/45.00/);
   }
   if(process.env.GARDEN_SHOTS){
    await p.waitForTimeout(160);
    await p.screenshot({path:path.join(process.env.GARDEN_SHOTS,'contact-'+width+'-'+n+'.png')});
   }
   const footer=file.locator('.relationship-secondary'),body=file.locator('.garden-file-body');
   const posBefore=await footer.boundingBox();
   a.ok(posBefore.y+posBefore.height<=height+1);
   if(n===1&&width===390)a.ok(await body.evaluate(e=>e.scrollHeight<=e.clientHeight+1));
   if(n===9){
    // Stress the scroll area without changing any saved contact.
    await body.evaluate(e=>{
     const row=e.querySelector('.relationship-profile>div');
     for(let i=0;i<12;i++)row.parentElement.append(row.cloneNode(true));
    });
    const expanded=await footer.boundingBox();
    await body.evaluate(e=>{
     e.scrollTop=e.scrollHeight;
    });
    a.ok(await body.evaluate(e=>e.scrollTop>0&&e.querySelector('.relationship-contact-options').getBoundingClientRect().bottom<=e.getBoundingClientRect().bottom+1));
    a.deepEqual(await footer.boundingBox(),expanded);
    a.ok(await footer.evaluate(e=>{const r=e.getBoundingClientRect();return e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}));
   }
   if(width===390&&n!==9){
    const kind=['','chat','walk','meal','visit'][n];
    await file.locator('.'+kind).click();
    a.equal(await p.locator('.relationship-overlay').getAttribute('aria-label'),
      ['','聊天','散步交流','一起吃饭','邀请来家做客'][n]);
    await p.keyboard.press('Escape');
   }
   if(n!==4||width!==390)await p.getByRole('button',{name:'返回关系网',exact:true}).click({timeout:2000});
   await page.locator(n===2?'.relationship-close':'.relationship-secondary').click({timeout:2000});
   a.equal(await page.count(),0);
   a.ok(await p.locator('[data-room=relations]').isVisible());
   a.equal(await p.evaluate(()=>state.people[0].relation),10);
  }
  for(const [kind,cost,hours,energy] of [['chat',0,1,2],['meal',45,2,2],['walk',0,1,2],['visit',60,3,4]]){
   const snapshot=()=>p.evaluate(()=>[state.cash,state.energy,currentCareerTime().free]);
   const open=()=>p.evaluate(kind=>{
    RelationshipPages.detail(RelationshipHomeRules.identity(state.people[0]));
    document.querySelector('.garden-file .'+kind).click();
   },kind);
   await p.evaluate(seed=>{
    state=JSON.parse(seed);state.housing='family';state.townMode=true;
    Object.assign(state.people[0],{name:'Alex',gender:'female',relationshipAvatarId:'manager-female-04',relation:60});
    state.people.push({id:'guest',name:'Leo',status:'同事',gender:'male',relationshipRole:'coworker',relation:56});
    render();openRoom();
   },seed);
   const before=await snapshot();
   await open();
   const action=p.locator('.garden-action');
   if(kind==='chat'){
    await action.locator('.chat-sheet').waitFor({state:'visible',timeout:2500});
    a.equal(await action.locator('.chat.with-mentor').count(),1);
    a.match(await action.locator('.garden-caption').innerText(),/Alex · 带教医师 · 较好朋友/);
    a.equal(await action.locator('.garden-caption').evaluate(e=>getComputedStyle(e).opacity),'1');
   }
   {
    a.equal(await p.locator('.room-subpage-settle').isVisible(),false);
    const hits=await action.evaluate(e=>{
     const r=e.getBoundingClientRect();
     if(r.left<6||r.top<6||Math.abs(r.top+r.height/2-innerHeight/2)>1)return false;
     if(Math.abs(r.height-r.width*1492/1054)>1)return false;
     return [[981,69,'close'],[527,1243,'primary'],[527,1384,'secondary']].every(([x,y,key])=>
      document.elementFromPoint(r.x+r.width*x/1054,r.y+r.height*y/1492)?.matches('.relationship-'+key));
    });
    a.ok(hits,kind+' artwork button alignment '+width);
   }
   if(kind==='visit'){
    await p.evaluate(()=>{
     for(let i=0;i<4;i++)state.people.push({...state.people[1],id:'extra'+i,name:'Guest '+i});
     RelationshipPages.visit([RelationshipHomeRules.identity(state.people[0])]);
    });
    const guests=action.locator('input');
    for(let i=1;i<5;i++)await guests.nth(i).check({timeout:2000});
    a.ok(await guests.last().isDisabled());
    a.match(await action.locator('.relationship-stats').innerText(),/150.00[\s\S]*−3[\s\S]*−10/);
    await p.evaluate(()=>state.people.splice(2));
   }
   await action.locator('.relationship-secondary').click({timeout:2000});
   a.deepEqual(await snapshot(),before);
   const asset={chat:'chat-cafe',meal:'meal-dinner',walk:'walk-river'}[kind];
   if(asset){
    a.equal(await action.count(),0);
    await p.evaluate(()=>RelationshipPages.detail(RelationshipHomeRules.identity(state.people[1])));
    await p.locator('.garden-file .'+kind).click({timeout:2000});
    if(kind==='chat')await action.locator('.chat-sheet').waitFor({state:'visible',timeout:2500});
    const art=await action.locator('.'+kind+':not(.with-mentor)').evaluate(async e=>{
     const img=new Image(),style=getComputedStyle(e);
     img.src=style.backgroundImage.split('"')[1];
     await img.decode();
     return {src:img.src,size:style.backgroundSize,mask:style.maskImage};
    });
    a.ok(art.src.endsWith('/doctor/'+asset+'.webp'));
    if(kind!=='chat'){
     a.equal(art.size,'contain');
     a.equal(art.mask,'none');
    }
    await action.locator('.relationship-secondary').click();
    a.deepEqual(await snapshot(),before);
   }
   await open();
   if(kind==='visit')await action.locator('input').last().check();
   if(process.env.GARDEN_SHOTS){
    await p.waitForTimeout(150);
    await action.screenshot({path:path.join(process.env.GARDEN_SHOTS,kind+'-card'+width+'.png')});
    await p.screenshot({path:path.join(process.env.GARDEN_SHOTS,kind+width+'.png')});
   }
   a.ok(await action.evaluate(e=>e.scrollWidth<=e.clientWidth));
   a.ok(await action.evaluate(e=>e.getBoundingClientRect().bottom<=innerHeight+1),"card overflow "+kind+width);
   await action.locator('.relationship-primary').click({timeout:2000});
   a.deepEqual(await snapshot(),[before[0]-cost,before[1]-energy,before[2]-hours]);
   await p.evaluate(()=>RelationshipPages.close());
  }
  console.log('PASS',width,height);
 }
 a.deepEqual(report.errors,[]);
 }finally{await browser.close()}
})();
