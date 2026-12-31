(function(){
 'use strict';
 const overviews={
  barista:{size:[805,1425],rows:[495,784,1072],rowHeight:275,badge:[635,34,150,65],date:[480,340,255,55],back:[28,22,365,94]},
  teacher:{size:[852,1575],rows:[526,823,1148],rowHeight:281,badge:[649,26,151,66],date:[495,367,280,50],back:[47,41,354,108]},
  doctor:{size:[852,1575],rows:[526,823,1148],rowHeight:281,badge:[649,26,151,66],back:[47,41,354,108]}
 };
 const details={
  latte:{size:[512,768],roleBadge:[318,189,133,34],level:[40,346,116,73],xp:[174,340,290,36],track:[179,378,293,26],effect:[183,628,264,40],action:[199,676,219,57]},
  pourOver:{size:[512,768],roleBadge:[318,189,133,34],level:[39,346,117,73],xp:[174,340,290,36],track:[179,378,293,26],effect:[183,628,264,40],action:[198,676,218,57]},
  management:{size:[512,768],roleBadge:[327,202,126,34],level:[40,351,116,73],xp:[174,347,290,36],track:[179,378,293,26],effect:[183,623,266,40],action:[198,698,221,55],count:[202,662,238,30]},
  service:{size:[512,768],roleBadge:[319,189,133,34],level:[39,351,117,73],xp:[174,347,290,36],track:[178,386,295,28]}
 };
 const wide={size:[591,887],level:[43,348,145,76],xp:[202,347,333,39],track:[215,393,319,19],effect:[198,654,367,46]};
 for(const id of ['instruction','communication','administration']){
  details[id]={...wide,action:[231,788,273,69],school:true};
 }
 for(const id of ['clinicalJudgment','coordination','teamwork']){
  details[id]={...wide,effect:[198,648,352,44],action:[138,797,329,67],doctor:true};
 }
 function place(node,[x,y,w,h],[width,height],name){
  node.classList.add('skill-art-position',name);
  for(const [key,value,total] of [['left',x,width],['top',y,height],['width',w,width],['height',h,height]]){
   node.style[key]=100*value/total+'%';
  }
  return node;
 }
 function stage(parent,id,[width,height],folder='skill-cards-confirmed',extension='webp'){
  const frame=document.createElement('div'),img=document.createElement('img');
  frame.className='skill-art-stage';
  img.src='assets/'+folder+'/'+id+'.'+extension;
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
  if(name==='skill-art-role-label'&&value.length>5)element.classList.add('skill-art-role-label-long');
  frame.append(place(element,rect,size,name));
  return element;
 }
 function control(frame,button,rect,size,expected){
  place(button,rect,size,'skill-art-control');
  if(expected&&button.textContent.trim()!==expected)button.classList.add('skill-art-control-label');
  frame.append(button);
 }
 function finishDetail(frame,content){
  content.removeAttribute("tabindex");
  const status=content.querySelector('[role="status"]');
  if(status){
   status.classList.add('skill-art-feedback');
   frame.append(status);
  }
 }
 function overview(p,id,heading,list,origin,roleLabel){
  const {size,rows,rowHeight,badge,date,back}=overviews[id];
  const paper=p.content.parentElement;
  const frame=stage(paper,id,size);
  p.section.classList.add('skill-confirmed-overview');
  if (id==='teacher') p.section.classList.add('school-skilled-overview');
  const header=heading.querySelector('header'),button=header.querySelector('button');
  const dateText=header.querySelector('time')?.textContent||header.lastElementChild?.textContent;
  button.textContent=origin==='career'?'← 返回我的职业':'← 返回学习';
  control(frame,button,back,size,'← 返回学习');
  if(date&&dateText)field(frame,dateText,date,size,'skill-art-date');
  if(roleLabel)field(frame,roleLabel,[487,284,232,44],size,'skill-art-role-label');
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
  if(data.roleLabel&&config.roleBadge)field(frame,data.roleLabel,config.roleBadge,size,'skill-art-role-label');
  const back=header.querySelector('button');
  control(frame,back,[17,19,w*.48,school||doctor?65:53],size,
   id==='service'?'← 返回我的职业':'← 返回职业技能');
  field(frame,'Lv.'+data.level,level,size,'skill-art-level');
  field(frame,data.progressText||data.xp+' / '+data.max+' XP',xp,size,'skill-art-xp');
  const progress=content.querySelector('progress');
  if(config.roleBadge){
   const slot=document.createElement('div');
   slot.append(progress);
   progress.classList.add('skill-art-track');
   frame.append(place(slot,track,size,'skill-art-track-slot'));
  }else{
   frame.append(place(progress,track,size,'skill-art-track'));
  }
  const stats=content.querySelector('.approved-skill-stats');
  if(effect&&stats){
   const last=stats.lastElementChild;
   const experience=last.querySelector('dt').textContent+' '+last.querySelector('dd').textContent;
   if(id==='coordination'||id==='teamwork'){
    const results=document.createElement('div');
    const benefit=id==='teamwork'?['每升一级，次月起有效','在岗月结算少 1 点压力']:['每升一级，次月起每月','多 1 小时自由时间'];
    for(const text of [experience,'每月最多一次 · 压力不变',...benefit]){
     const line=document.createElement('span');
     line.textContent=text;
     results.append(line);
    }
    frame.append(place(results,[225,648,322,146],size,'doctor-practice-effects'));
   }else field(frame,experience,effect,size,'skill-art-effect');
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
  finishDetail(frame,content);
  header.hidden=true;
  paper.querySelector('.hobby-scene').hidden=true;
  back.focus({preventScroll:true});
 }
 function rehabOverview(p,topics,note,origin){
  const {size,rows,date,back}=overviews.barista;
  const paper=p.content.parentElement;
  const frame=stage(paper,'rehab',size);
  p.section.classList.add('skill-confirmed-overview','rehab-skill-overview');
  const header=p.content.querySelector('header');
  const button=header.querySelector('button');
  button.textContent=origin==='career'?'← 返回我的职业':'← 返回学习';
  control(frame,button,back,size,'← 返回学习');
  field(frame,header.lastElementChild.textContent,date,size,'skill-art-date');
  frame.append(topics);
  [...topics.children].forEach((topic,index)=>{
   place(topic,[280,rows[index]+32,470,192],size,'rehab-skill-copy');
  });
  paper.append(note);
  paper.querySelector('.career-scene').hidden=true;
  p.content.hidden=true;
  button.focus({preventScroll:true});
 }
 function hobbyOverview(p,role,heading,list,cooking,cookingLevel,roleLabel){
  const size=[852,2036],rows=[491,678,860,1046,1228,1403,1590];
  const levels=[543,731,916,1104,1278,1457,1644];
  const recommended={barista:[0,1],teacher:[3,4],doctor:[6],rehab:[]}[role];
  const paper=p.content.parentElement;
  const frame=stage(paper,'hobby-'+role,size,'hobby-cards-confirmed');
  p.section.classList.add('skill-confirmed-overview','hobby-confirmed-overview');
  const header=heading.querySelector('header'),back=header.querySelector('button');
  if(roleLabel)field(frame,roleLabel,[513,285,250,49],size,'skill-art-role-label');
  field(frame,header.lastElementChild.textContent,[495,346,290,49],size,'skill-art-date');
  back.textContent='← 返回学习';
  control(frame,back,[42,25,338,99],size,'← 返回学习');
  [...list.children].forEach((button,index)=>{
   const status=button.querySelector('small').textContent;
   if(recommended.includes(index))button.setAttribute('aria-label',button.querySelector('strong').textContent+' '+status+' 推荐');
   field(frame,status.split(' · ')[0],[667,levels[index],134,61],size,'skill-art-badge');
   control(frame,button,[16,rows[index],820,170],size);
  });
  field(frame,'',[55,1789,215,158],size,'hobby-art-cooking-icon').ariaHidden='true';
  field(frame,'',[317,1810,149,69],size,'hobby-art-cooking-title').ariaHidden='true';
  field(frame,'',[297,1889,228,34],size,'hobby-art-cooking-underline').ariaHidden='true';
  field(frame,'Lv.'+cookingLevel,[667,1831,134,61],size,'skill-art-badge');
  cooking.classList.remove('cooking-shared-entry');
  control(frame,cooking,[16,1778,820,172],size);
  paper.querySelector('.career-scene').hidden=true;
  heading.hidden=true;
  p.content.hidden=true;
  back.focus({preventScroll:true});
 }
 function rehabFitnessCard(paper,content,data){
  const size=[948,1659];
  const frame=stage(paper,'fitness',size,'career/hospital/rehab-therapist','png');
  frame.classList.add('pt-fitness-card');
  const back=content.querySelector('.fitness-back');
  back.textContent='← 返回个人爱好';
  control(frame,back,[25,21,368,91],size,back.textContent);
  // Keep the printed values whenever they match the player's state.
  function value(text,printed,rect,cls){
   if(text!==printed)field(frame,text,rect,size,cls);
  }
  value('Lv.'+data.level,'Lv.0',[80,609,181,100],'skill-art-level');
  value(data.progress,'0 / 50 XP',[349,607,504,52],'skill-art-xp');
  frame.append(place(content.querySelector('progress'),[334,673,544,32],size,'skill-art-track'));
  value('−'+data.energy,'−4',[714,969,118,56],'hobby-art-value');
  value(data.xp,'+10 XP',[700,1151,191,55],'hobby-art-value');
  value('+'+data.health,'+1',[699,1211,93,54],'hobby-art-value');
  value(content.querySelector('.fitness-milestone').textContent,'Lv.2 起，每次能量消耗降为 3 点',[166,1363,613,61],'hobby-art-milestone');
  control(frame,content.querySelector('.hobby-primary'),[163,1468,614,151],size,data.action);
  finishDetail(frame,content);
  paper.querySelector('.hobby-scene').hidden=true;
  back.focus({preventScroll:true});
 }
 // Visible area and controls in original pixels. Only the empty lower margin is hidden.
 const rehabHobbyLayouts={
  personalReading:{size:[1049,1500],back:[24,23,352,81],level:[73,582,184,94],progress:[360,576,506,53],
   track:[323,645,597,29],gain:[716,1099,199,60],action:[150,1334,674,144]},
  drawing:{size:[1050,1498],back:[24,23,352,81],level:[73,581,184,94],progress:[360,576,506,52],
   track:[323,644,597,29],gain:[716,1098,199,60],action:[150,1333,674,144]},
  tasting:{size:[992,1508],back:[25,21,356,83],level:[78,587,179,93],progress:[348,581,487,53],
   track:[326,647,535,31],gain:[682,1108,193,59],action:[152,1342,610,146]},
  baking:{size:[1024,1462],back:[24,22,346,80],level:[71,569,178,91],progress:[352,562,490,52],
   track:[315,627,582,30],gain:[699,1071,194,59],action:[146,1300,657,141]}
 };
 rehabHobbyLayouts.photography=rehabHobbyLayouts.baking;
 rehabHobbyLayouts.gardening={...rehabHobbyLayouts.personalReading,size:[1049,1499]};
 function rehabHobbyCard(paper,content,id,data){
  const layout=rehabHobbyLayouts[id],size=layout.size;
  const frame=stage(paper,id,size,'career/hospital/rehab-therapist','png');
  frame.classList.add('pt-hobby-card','pt-'+id+'-card');
  frame.style.aspectRatio=size.join('/');
  const header=paper.querySelector('header'),back=header.querySelector('button');
  back.textContent='← 返回个人爱好';
  control(frame,back,layout.back,size,back.textContent);
  if(data.level)field(frame,'Lv.'+data.level,layout.level,size,'skill-art-level');
  if(data.progress!=='0 / 50 XP')field(frame,data.progress,layout.progress,size,'skill-art-xp');
  const track=content.querySelector('progress')||document.createElement('progress');
  if(!track.isConnected){track.max=1;track.value=1;track.setAttribute('aria-label','当前等级经验');}
  frame.append(place(track,layout.track,size,'skill-art-track'));
  if(data.xp!=='+10 XP')field(frame,data.xp,layout.gain,size,'hobby-art-value');
  control(frame,content.querySelector('.hobby-primary'),layout.action,size,data.action);
  finishDetail(frame,content);
  header.hidden=true;
  paper.querySelector('.hobby-scene').hidden=true;
  back.focus({preventScroll:true});
 }
 // Keep the original guarded buttons and live values usable without the illustration.
 function nailFallback(frame,content,header,back,track,data){
  const paper=content.parentElement,section=paper.parentElement;
  if(!section.isConnected)return;
  const action=frame.querySelector('.hobby-primary'),status=frame.querySelector('[role="status"]');
  for(const el of [back,action,track]){
   el.classList.remove('skill-art-position','skill-art-control','skill-art-track');
   el.removeAttribute('style');
  }
  status.classList.remove('skill-art-feedback');
  section.className='hobby-overlay nail-practice';
  header.hidden=false;
  back.textContent='← 返回个人爱好';
  header.append(back,content.querySelector('h1'));
  const level=content.querySelector('.hobby-level');
  level.querySelector('span')?.remove();
  const xp=document.createElement('span');
  xp.textContent=data.progress;
  level.append(track,xp);
  const topic=document.createElement('strong');
  topic.className='nail-topic';
  topic.textContent=data.topic;
  level.after(topic);
  const kit=document.createElement('p');
  kit.className='nail-desc';
  kit.textContent=data.buyKit?'首次购买全套美甲工具，之后练习免费。':'已拥有美甲工具套装，练习免费。';
  content.append(kit,status,action);
  frame.remove();
  back.focus({preventScroll:true});
 }
 function hobbyDetail(ctx,id,data){
  const {content}=ctx,paper=content.parentElement,section=paper.parentElement;
  const nails=id==='nailArt',fitness=id==='fitness',size=[948,1660];
  if(nails)section.classList.add('nail-card');
  section.classList.remove('fitness-illustrated','hobby-latte-card','hobby-crayon-card','personal-hobby-card');
  section.classList.add('skill-confirmed-detail','hobby-confirmed-detail');
  const barista=window.CareerLearningRules?.role(state.job)==='barista';
  const teacher=window.SchoolCareer?.working(state);
  if(teacher)section.classList.add('teacher-hobby-detail');
  const hospitalRole=window.HospitalCareers?.roleFor(state.job);
  const doctor=['tasting','baking','photography','drawing','personalReading','gardening','fitness'].includes(id)&&hospitalRole==='doctor';
  const nurse=['tasting','baking','photography','drawing','personalReading','gardening','fitness'].includes(id)&&hospitalRole==='nurse';
  if(doctor)section.classList.add('doctor-hobby-detail');
  if(nurse)section.classList.add('nurse-hobby-detail');
  const rehab=['tasting','baking','photography','drawing','personalReading','gardening','fitness'].includes(id)&&hospitalRole==='rehab-therapist';
  if(rehab)section.classList.add('rehab-hobby-detail');
  const chef=['tasting','baking','photography','drawing','personalReading','gardening','fitness'].includes(id)&&CHEF_STAGES.some(stage=>stage.job===state.job);
  if(chef)section.classList.add('chef-hobby-detail');
  if(nails||(barista&&!fitness)||teacher||doctor||nurse||rehab||chef){
   section.classList.add('barista-hobby-over-home');
   window.showRoomBehindPanel?.();
  }
  if(rehab&&rehabHobbyLayouts[id])return rehabHobbyCard(paper,content,id,data);
  if(rehab&&fitness)return rehabFitnessCard(paper,content,data);
  const frame=stage(paper,nails?id+'-'+data.level:chef?id+'-chef':rehab?id+'-rehab':nurse?id+'-nurse':doctor?id+'-doctor':teacher?id+'-teacher':barista&&id==='drawing'?'drawing-barista':id,size,'hobby-cards-confirmed');
  const header=paper.querySelector('header');
  const back=fitness?content.querySelector('.fitness-back'):header.querySelector('button');
  back.textContent='← 返回个人爱好';
  control(frame,back,[33,25,407,105],size,'← 返回个人爱好');
  field(frame,'Lv.'+data.level,[64,654,222,119],size,'skill-art-level');
  field(frame,data.progress,[332,647,546,62],size,'skill-art-xp');
  const track=content.querySelector('progress')||document.createElement('progress');
  if(!track.isConnected){track.max=1;track.value=1;track.setAttribute('aria-label','当前等级经验');}
  frame.append(place(track,[338,720,537,28],size,'skill-art-track'));
  field(frame,data.xp,[677,1228,198,63],size,'hobby-art-value');
  if(nails){
   const [fee,time,energy]=data.stats;
   field(frame,data.topic,[317,756,580,43],size,'nail-caption');
   for(const [i,item] of [fee,time,energy].entries()){
    const value=field(frame,item[1],[38+i*301,1030,279,69],size,'hobby-art-value');
    value.setAttribute('aria-label',item.join(' '));
   }
   frame.querySelector('img').alt='美甲 · 个人爱好。幸福度 +4，压力 −4';
   field(frame,data.buyKit?'工具只买一次，之后免费':'已拥有美甲工具套装',[125,1588,698,55],size,'nail-caption');
  }
  if(fitness){
   field(frame,'−'+data.energy,[725,1034,112,58],size,'hobby-art-value');
   field(frame,'+'+data.health,[569,1280,104,60],size,'hobby-art-value');
   const hint=content.querySelector('.fitness-milestone');
   field(frame,hint.textContent,[240,1417,466,52],size,'hobby-art-milestone');
  }
  control(frame,content.querySelector('.hobby-primary'),fitness?[219,1481,508,133]:[219,1450,508,133],size,nails?null:data.action);
  finishDetail(frame,content);
  if(header)header.hidden=true;
  paper.querySelector('.hobby-scene').hidden=true;
  back.focus({preventScroll:true});
  if(nails){
   const img=frame.querySelector('img');
   const fallback=()=>nailFallback(frame,content,header,back,track,data);
   if(img.complete&&!img.naturalWidth)fallback();
   else img.addEventListener('error',fallback,{once:true});
  }
 }
 window.SkillCardArt={overview,detail,hobbyOverview,hobbyDetail,rehabOverview};
})();
