// Hospital room footer must remain a single row with three equal click targets.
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
 for(const [width,height] of [[390,844],[320,568],[430,932],[1280,800]]){
  await p.setViewportSize({width,height});
  const failures=await p.evaluate(async()=>{
   const failed=[];
   for(const role of ['doctor','nurse','rehab-therapist']){
    for(const housing of ['family','shared','studio','rent1']){
     Object.assign(state,{job:HospitalCareers.byId(role).jobs[0],housing,townMode:true});
     render();openRoom();
     if(role==='doctor')await document.querySelector('#roomView .room-canvas>img').decode();
     const buttons=[...document.querySelectorAll('#roomView .room-month-actions button')];
     if(role==='doctor'){
      const box=document.querySelector('#roomView');
      box.scrollTop=0;
      const art=box.querySelector('.room-canvas>img').getBoundingClientRect();
      const panel=box.querySelector('.room-status').getBoundingClientRect();
      const footer=buttons[2].parentElement.getBoundingClientRect();
      const date=box.querySelector('.room-date').getBoundingClientRect();
      const study=box.querySelector('.room-study').getBoundingClientRect();
      const cells=[...box.querySelectorAll('.room-status div')];
      if(date.bottom>panel.top||panel.bottom>study.top||cells.length!==5||
         cells.some(cell=>Math.abs(cell.getBoundingClientRect().top-panel.top)>1))
       failed.push(['header',date.bottom,panel.top,panel.bottom,study.top]);
      if(Math.abs(footer.bottom-innerHeight)>1)
       failed.push(['footer',footer.bottom,innerHeight]);
      const labels=housing==='rent1'?[['work',239,924],['study',286,692],['rest',564,654],['life',787,940],['relations',151,1663],['finance',786,1415],['pets',489,1675]]:
       housing==='studio'?[['work',116,762],['study',282,469],['rest',698,507],['life',889,703],['relations',106,1040],['finance',884,1148],['pets',536,1384]]:
       housing==='family'?[['study',200,271],['work',95,637],['pets',469,1182]]:
       [['study',108,490],['rest',366,511],['life',859,494],['work',310,1170],['relations',670,1170],['finance',835,1586],['pets',414,1780]];
      const frame=housing==='studio'?box.querySelector('.room-canvas').getBoundingClientRect():art;
      const image=box.querySelector('.room-canvas>img');
      for(const [name,x,y] of labels){
       const hit=document.elementFromPoint(frame.left+x*frame.width/image.naturalWidth,art.top+y*art.height/image.naturalHeight);
       if(hit?.dataset.room!==name)failed.push(['art',name,hit?.className]);
      }
     }
     buttons[2].scrollIntoView({block:'nearest',behavior:'instant'});
     if(role==='doctor'){
      const bar=buttons[2].parentElement.getBoundingClientRect();
      for(const hotspot of document.querySelectorAll('#roomView .room-hotspot')){
       const rect=hotspot.getBoundingClientRect();
       if(rect.bottom>bar.top||!hotspot.contains(document.elementFromPoint(rect.x+rect.width/2,rect.y+rect.height/2)))
        failed.push([role,housing,hotspot.dataset.room,rect.bottom,bar.top]);
      }
     }
     const rects=buttons.map(b=>b.getBoundingClientRect());
     if(buttons[2].dataset.room!=='leave'||!rects.every((r,i)=>
       Math.abs(r.top-rects[0].top)<1&&Math.abs(r.width-rects[0].width)<1&&r.height>=44&&
       (!i||rects[i-1].right<=r.left)&&buttons[i].contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))
     ))failed.push([role,housing,rects.map(r=>[r.x,r.y,r.width,r.height])]);
    }
   }
   return failed;
  });
  a.deepEqual(failures,[]);
  console.log('PASS',width,height);
 }
 a.deepEqual(report.errors,[]);
 }finally{await browser.close()}
})();
