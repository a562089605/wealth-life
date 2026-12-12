(function(){
 'use strict';
 const overviews={
  barista:{size:[805,1425],rows:[495,784,1072],rowHeight:275,badge:[635,34,150,65],date:[480,340,255,55],back:[28,22,365,94]},
  teacher:{size:[852,1575],rows:[526,823,1148],rowHeight:281,badge:[649,26,151,66],date:[495,367,280,50],back:[47,41,354,108]},
  doctor:{size:[852,1575],rows:[526,823,1148],rowHeight:281,badge:[649,26,151,66],back:[47,41,354,108]}
 };
 const details={
  latte:{size:[512,768],level:[40,346,116,73],xp:[174,340,290,36],track:[184,383,280,17],effect:[183,628,264,40],action:[199,676,219,57]},
  pourOver:{size:[512,768],level:[39,346,117,73],xp:[174,340,290,36],track:[183,383,280,17],effect:[183,628,264,40],action:[198,676,218,57]},
  management:{size:[512,768],level:[40,351,116,73],xp:[174,347,290,36],track:[184,387,280,17],effect:[183,623,266,40],action:[198,698,221,55],count:[202,662,238,30]},
  service:{size:[512,768],level:[39,351,117,73],xp:[174,347,290,36],track:[183,388,280,17]}
 };
 const wide={size:[591,887],level:[43,348,145,76],xp:[202,347,333,39],track:[215,393,319,19],effect:[198,654,367,46]};
 for(const id of ['instruction','communication','administration']){
  details[id]={...wide,action:[231,788,273,69],school:true};
 }
 for(const [id,index] of ['clinicalJudgment','coordination','teamwork'].map((id,index)=>[id,index])){
  details[id]={...wide,action:index===0?[138,797,329,67]:[124,797,360,67],doctor:true};
 }
 function place(node,[x,y,w,h],[width,height],name){
  node.classList.add('skill-art-position',name);
  for(const [key,value,total] of [['left',x,width],['top',y,height],['width',w,width],['height',h,height]]){
   node.style[key]=100*value/total+'%';
  }
  return node;
 }
 function stage(parent,id,[width,height]){
  const frame=document.createElement('div'),img=document.createElement('img');
  frame.className='skill-art-stage';
  img.src='assets/skill-cards-confirmed/'+id+'.webp';
  img.width=width;
  img.height=height;
  img.alt='';
  frame.append(img);
  parent.prepend(frame);
  return frame;
 }
 function field(frame,value,rect,size,name){
  const element=document.createElement('span');
  element.textContent=value;
  frame.append(place(element,rect,size,name));
  return element;
 }
 function control(frame,button,rect,size,expected){
  place(button,rect,size,'skill-art-control');
  if(expected&&button.textContent.trim()!==expected)button.classList.add('skill-art-control-label');
  frame.append(button);
 }
 function overview(p,id,heading,list,origin){
  const {size,rows,rowHeight,badge,date,back}=overviews[id];
  const paper=p.content.parentElement;
  const frame=stage(paper,id,size);
  p.section.classList.add('skill-confirmed-overview');
  const header=heading.querySelector('header'),button=header.querySelector('button');
  const dateText=header.querySelector('time')?.textContent||header.lastElementChild?.textContent;
  button.textContent=origin==='career'?'← 返回我的职业':'← 返回学习';
  control(frame,button,back,size,'← 返回学习');
  if(date&&dateText)field(frame,dateText,date,size,'skill-art-date');
  [...list.children].forEach((entry,index)=>{
   const status=entry.querySelector('small').textContent;
   if(!entry.disabled&&!(id==='teacher'&&index===2)){
    const [x,y,w,h]=badge;
    field(frame,status.split(' · ')[0],[x,rows[index]+y,w,h],size,'skill-art-badge');
   }
   if(id==='teacher'&&index===2&&!entry.disabled)field(frame,status,[650,rows[index]+24,148,69],size,'skill-art-school-lock');
   control(frame,entry,[18,rows[index],size[0]-36,rowHeight],size);
  });
  paper.querySelector('.career-scene').hidden=true;
  heading.hidden=true;
  p.content.hidden=true;
  button.focus({preventScroll:true});
 }
 function detail(ctx,id,header,data){
  const config=details[id];
  if(!config)return;
  const {size,level,xp,track,effect,action,count,school,doctor}=config;
  const {content}=ctx,paper=content.parentElement,section=paper.parentElement;
  section.classList.add('skill-confirmed-detail');
  const frame=stage(paper,id,size);
  const [w]=size;
  const back=header.querySelector('button');
  control(frame,back,[17,19,w*.48,school||doctor?65:53],size,
   id==='service'?'← 返回我的职业':'← 返回职业技能');
  field(frame,'Lv.'+data.level,level,size,'skill-art-level');
  field(frame,data.progressText||data.xp+' / '+data.max+' XP',xp,size,'skill-art-xp');
  frame.append(place(content.querySelector('progress'),track,size,'skill-art-track'));
  const stats=content.querySelector('.approved-skill-stats');
  if(effect&&stats){
   const last=stats.lastElementChild;
   field(frame,last.querySelector('dt').textContent+' '+last.querySelector('dd').textContent,effect,size,'skill-art-effect');
  }
  if(school){
   const notes=content.querySelector('.approved-skill-note').textContent.split(' · ');
   const available=notes.find(text=>text.startsWith('本月可练习'));
   const allowance=notes.find(text=>text.startsWith('再获 ')||text.startsWith('本项技能津贴'));
   if(available)field(frame,available,[215,706,347,38],size,'skill-art-count');
   if(allowance)field(frame,allowance,[210,744,361,38],size,'skill-art-allowance');
  }
  if(count)field(frame,content.querySelector('.approved-skill-note').textContent,count,size,'skill-art-count');
  if(action){
   const button=content.querySelector('.hobby-primary');
   const expected=id==='management'?'确认学习':doctor?undefined:'开始练习';
   control(frame,button,action,size,expected);
  }
  header.hidden=true;
  paper.querySelector('.hobby-scene').hidden=true;
  back.focus({preventScroll:true});
 }
 window.SkillCardArt={overview,detail};
})();
