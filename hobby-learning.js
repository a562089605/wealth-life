// Confirmed 2026-11-13 activities; career progression remains independent.
(function(root){'use strict';
 const thresholds=[0,50,150,300,500,800],clamp=n=>Math.max(0,Math.min(100,n));
 const activities={
  cooking:{name:'厨艺',kind:'recipe'},
  tasting:{name:'咖啡品鉴',kind:'hobby',cost:30,hours:2,energy:1,xp:10,happiness:4,stress:-4,art:'coffee-tasting-10xp-confirmed',action:'参加品鉴',description:'尝试不同的咖啡，认识香气、酸甜与口感。'},
  baking:{name:'烘焙',kind:'hobby',cost:45,hours:3,energy:2,xp:10,happiness:4,stress:-4,art:'baking-confirmed',action:'开始烘焙',description:'亲手制作饼干、蛋糕或面包，享受揉面与烘烤的乐趣。'},
  photography:{name:'摄影',kind:'hobby',cost:20,hours:2,energy:1,xp:10,happiness:4,stress:-4,art:'photography-confirmed',action:'开始摄影',description:'记录咖啡、甜点与街景，发现光线与构图的乐趣。'},
  drawing:{name:'绘画',kind:'hobby',cost:25,hours:2,energy:1,xp:10,happiness:4,stress:-4,art:'drawing-confirmed',action:'开始绘画',description:'画下咖啡、甜点与店内一角，享受线条与色彩的乐趣。'},
  personalReading:{name:'个人阅读',kind:'hobby',cost:10,hours:2,energy:1,xp:10,happiness:4,stress:-4,art:'personal-reading-crayon',practiceArt:'assets/hobbies/personal-reading-crayon.webp',action:'开始阅读',description:'挑一本自己想看的书，留一点时间慢慢读。'},
  gardening:{name:'园艺',kind:'hobby',cost:15,hours:2,energy:1,xp:10,happiness:4,stress:-4,art:'gardening-crayon',practiceArt:'assets/hobbies/gardening-crayon.webp',action:'开始园艺',description:'给阳台上的花草浇水、修枝，看看新长出来的叶子。'},
  fitness:{name:'健身',kind:'hobby',cost:15,hours:2,xp:10,happiness:0,stress:-4,repeatAtMax:true,art:'fitness',action:'去健身房',description:'到健身房完成一次训练。'},
  yoga:{name:'瑜伽',kind:'hobby',cost:20,hours:2,energy:2,xp:10,repeatAtMax:true,action:'去瑜伽馆'},
  nailArt:{name:'美甲',kind:'hobby',cost:120,kit:'美甲工具套装',repeatAtMax:true,thresholds:[0,100,200,300,400,500],hours:1,energy:1,xp:10,happiness:4,stress:-4,practiceArt:'assets/career/restaurant/nail-art.webp',action:'开始练习',stages:[
   {topic:'基础修甲与单色',practiceArt:'assets/career/restaurant/nail-art-0.webp',description:'把甲片边缘磨圆，再薄薄地涂上一层珊瑚粉。',hours:1,energy:1},
   {topic:'法式与简单装饰',hours:2,energy:1},
   {topic:'渐变与猫眼',hours:2,energy:2},
   {topic:'手绘、精细彩绘',hours:3,energy:2},
   {topic:'立体雕花、原创设计',hours:4,energy:3},
   {topic:'自由创作',hours:2,energy:1,action:'开始自由创作'}
  ]},
  latte:{name:'拉花',kind:'specialist',cost:40,hours:2,energy:2,xp:10,happiness:0,stress:0,art:'latte-art-confirmed',action:'开始练习',description:'练习奶泡与注奶，让一杯咖啡开出心形。'},
  pourOver:{name:'手冲咖啡',kind:'specialist',cost:35,hours:2,energy:2,xp:10,happiness:0,stress:0,art:'pour-over-confirmed',action:'开始练习',description:'练习研磨、水温与注水，找到一杯咖啡的好风味。'}
 };
 // Proposed per-attempt costs and effects for the local review.
 const recipes=[
  {id:'egg',name:'蒸水蛋',cost:4,hours:1,energy:2,stress:-3,skill:'cooking'},
  {id:'loofah',name:'蒜蓉蒸丝瓜',cost:5,hours:1,energy:2,stress:-3,skill:'prep'},
  {id:'beef',name:'西芹炒牛肉',cost:9,hours:2,energy:3,stress:-3,skill:'prep'},
  {id:'fish',name:'清蒸鲈鱼',cost:12,hours:2,energy:3,stress:-3,skill:'cooking'},
  {id:'chicken',name:'白切鸡',cost:14,hours:3,energy:4,stress:-3,skill:'cooking'}
 ];
 const cookingXP=s=>Math.max(0,Math.min(500,Math.floor(xp(s,'cooking')/10)*10));
 const cookingLevel=s=>Math.floor(cookingXP(s)/100);
 // Only cooking the current recipe may advance its level and award completion.
 const cookingMapGain=(s,gain)=>Math.min(gain,cookingLevel(s)>=5?0:90-cookingXP(s)%100);
 function cookingCollection(s){
  const completed=new Set((s.hobbyLearning?.receipts||[]).filter(r=>r.activity==='cooking'&&r.first).map(r=>r.recipe));
  return recipes.filter(recipe=>completed.has(recipe.id));
 }
 const cookingSkillName=id=>({prep:'备料与刀工',cooking:'烹饪技法',management:'厨房管理'})[id];
 const hobbies=Object.keys(activities).filter(id=>activities[id].kind==='hobby');
 const contactHobbies=['tasting','baking','photography','drawing','personalReading','fitness','gardening','yoga','nailArt'];
 const hobbyByName=name=>hobbies.find(id=>activities[id].name===name);
 const copy=x=>JSON.parse(JSON.stringify(x));
 const levelsFor=id=>activities[id]?.thresholds||thresholds;
 const maxXP=id=>levelsFor(id).at(-1);
 const level=(xp,id)=>levelsFor(id).reduce((lv,t,i)=>xp>=t?i:lv,0);
 const yogaEffects=lv=>({stress:-[5,6,6,7,8,8][lv],happiness:[3,3,4,4,4,5][lv]});
 const fitnessEffects=lv=>({energy:lv>=4?2:lv>=2?3:4,health:lv===5?2:1});
 function xp(s,id){const a=activities[id],saved=s.hobbyLearning?.xp?.[id];if(Number.isFinite(saved))return a?.thresholds?Math.min(maxXP(id),saved):saved;
  // Preserve same-name legacy experience without rewriting its original fields.
  const legacy=a?.kind==='hobby'?s.hobbyXP?.[a.name]:0;return Number.isFinite(legacy)&&legacy>=0?(a?.thresholds?Math.min(maxXP(id),legacy):legacy):0;
 }
 const hours=s=>(s.hobbyLearning?.receipts||[]).filter(r=>r.month===s.month).reduce((n,r)=>n+r.hours,0);
 const token=(s,id,recipe)=>JSON.stringify([s.month,id,s.hobbyLearning?.sequence||0,xp(s,id),...(id==='cooking'?[recipe]:[])]);
 function practiceCost(s,id){
  const a=activities[id];
  return a.kit&&s.hobbyLearning?.tools?.[id]?0:a.cost;
 }
 function practice(s,id){
  const a=activities[id];
  if(!a?.stages)return a;
  return {...a,...a.stages[level(xp(s,id),id)],cost:practiceCost(s,id)};
 }
 function quote(s,id,{free=0,reserve=0,recovery=false,recipe}={}){let a=practice(s,id);const fail=reason=>({ok:false,reason});
  if(!a)return fail('activity');
  let cooking;
  if(id==='cooking'){
   const idx=recipes.findIndex(entry=>entry.id===recipe),lv=cookingLevel(s);
   if(idx<0||idx>lv)return fail('activity');
   const item=recipes[idx],first=lv===idx&&cookingXP(s)%100>=80;
   const xpGain=idx<lv?0:first?100-cookingXP(s)%100:10;
   const skillXP=Math.max(0,Math.min(500,Math.floor(Number(s.chefCareer?.xp?.[item.skill])||0)));
   cooking={recipe:item.id,dish:item.name,skill:item.skill,first,skillXP,
    skillGain:first?Math.min(10,500-skillXP):0,gain:xpGain};
   a={...a,kind:'hobby',cost:item.cost,hours:item.hours,energy:item.energy,stress:item.stress,happiness:0};
  }
  const experience=xp(s,id);
  if(id!=='cooking'&&experience>=maxXP(id)&&!a.repeatAtMax)return fail('max');
  const effects=id==='fitness'?fitnessEffects(level(experience)):id==='yoga'?yogaEffects(level(experience)):{};
  if(recovery||!Number.isFinite(s.health)||s.health<30)return fail('recovery');
  if(!Number.isFinite(s.cash)||s.cash<a.cost)return fail('funds');
  if(!Number.isFinite(free)||free<a.hours||free-a.hours<reserve)return fail('time');
  if(!Number.isFinite(s.energy)||s.energy<(effects.energy??a.energy))return fail('energy');
  return {ok:true,...a,...effects,id,gain:Math.max(0,Math.min(a.xp,maxXP(id)-experience)),...cooking};
 }
 function confirm(s,id,expected,opts){if(expected!==token(s,id,opts?.recipe))return {ok:false,reason:'stale'};const q=quote(s,id,opts);if(!q.ok)return q;
  if(typeof opts?.save!=='function')return {ok:false,reason:'save'};
  const before=copy(s);try{const d=s.hobbyLearning??={version:1,xp:{},sequence:0,receipts:[]};
   const receipt={id:'hobby-learning-'+(++d.sequence),activity:id,name:q.name,kind:q.kind,month:s.month,cost:q.cost,hours:q.hours,energy:q.energy,xp:q.gain};
   if(id==='cooking'){
    Object.assign(receipt,{recipe:q.recipe,dish:q.dish,first:q.first,skill:q.skill,skillGain:q.skillGain});
    if(q.skillGain){
     const chef=s.chefCareer??={};
     (chef.xp??={})[q.skill]=q.skillXP+q.skillGain;
    }
   }
   d.xp[id]=(id==='cooking'?cookingXP(s):xp(s,id))+q.gain;s.cash=Math.round((s.cash-q.cost)*100)/100;s.energy=clamp(s.energy-q.energy);
   s.happiness=clamp(s.happiness+q.happiness);s.stress=clamp(s.stress+q.stress);if(q.health)s.health=clamp(s.health+q.health);d.receipts.push(receipt);
   if(q.kit&&q.cost){(d.tools??={})[id]=true;receipt.purchase=q.kit;}
   if(q.cost)(s.financeLedger??=[]).push({id:receipt.id,kind:q.kind==='hobby'?'hobbyPractice':'specialistPractice',hobby:receipt.purchase||q.name,month:s.month,amount:q.cost,...(q.dish?{dish:q.dish}:{})});
   if(opts.save()===false)throw Error('save');return {ok:true,receipt};
  }catch(e){for(const k of Object.keys(s))delete s[k];Object.assign(s,before);return {ok:false,reason:'save'};}
 }
 const hasInterests=p=>p.interestProfile!=null||p.interests!=null||p.hobbies!=null||p.hobbyXP!=null;
 function generate(p,random=Math.random){if(hasInterests(p))return false;
  const draw=()=>{const n=random();if(!Number.isFinite(n)||n<0||n>=1)throw Error('invalid interest draw');return n;};
  const count=draw()<.5?1:2,pool=[...contactHobbies],skills={};
  drawSkills(skills,pool,count,draw);
  p.interestProfile={version:2,skills};return true;
 }
 // Only for new contacts whose peers should have distinct hobby combinations.
 function generateDistinct(p,peers,random=Math.random){
  if(hasInterests(p))return false;
  if(!peers.length)return generate(p,random);
  const key=names=>names.sort().join('|');
  const used=new Set(peers.map(q=>key(interestRows(q).map(row=>row.name))));
  const sets=contactHobbies.flatMap((id,i)=>[[id],...contactHobbies.slice(i+1).map(other=>[id,other])]);
  const choices=sets.filter(ids=>!used.has(key(ids.map(id=>activities[id].name))));
  if(!choices.length){
   // When all hobby sets are represented, distinguish proficiency as well.
   const signature=q=>key(interestRows(q).map(r=>r.name+':'+r.level));
   const seen=new Set(peers.map(signature));
   generate(p,random);
   if(!seen.has(signature(p)))return true;
   for(const ids of sets)for(const first of levelsFor(ids[0]))for(const second of ids.length===2?levelsFor(ids[1]):[0]){
    const skills=Object.fromEntries(ids.map((id,i)=>[activities[id].name,i?second:first]));
    const candidate={interestProfile:{version:2,skills}};
    if(seen.has(signature(candidate)))continue;
    p.interestProfile=candidate.interestProfile;
    return true;
   }
   return true;
  }
  const count=random()<.5?1:2,preferred=choices.filter(ids=>ids.length===count);
  const available=preferred.length?preferred:choices;
  const pool=available[Math.floor(random()*available.length)],skills={};
  drawSkills(skills,pool,pool.length,random);
  p.interestProfile={version:2,skills};
  return true;
 }
 function drawSkills(skills,pool,count,draw){
  const edges=[.10,.35,.65,.85,.95,1];
  for(let i=0;i<count;i++){const id=pool.splice(Math.floor(draw()*pool.length),1)[0],n=draw(),lv=edges.findIndex(e=>n<e),steps=levelsFor(id),lo=steps[lv],hi=steps[lv+1]==null?lo:steps[lv+1]-1;skills[activities[id].name]=lo+Math.floor(draw()*(hi-lo+1));}
 }
 function fillNursingInterests(p,random=Math.random){
  const names=new Set(interestRows(p).map(row=>row.name==='烹饪'?'厨艺':row.name));
  if(names.size>=2)return;
  const pool=[...contactHobbies,'cooking'].filter(id=>!names.has(activities[id].name));
  // Preserve legacy interests and their original level scale.
  if(!hasInterests(p))p.interestProfile={version:2,skills:{}};
  const skills=p.interestProfile?.version===2&&p.interestProfile.skills
   ?p.interestProfile.skills:(p.nursingExtraSkills??={});
  drawSkills(skills,pool,2-names.size,random);
 }
 function pendingPerson(s){return s.town?.movement?.relationshipLifeCard?.newClassmate;}
 function syncNewContacts(s,prior,{random=Math.random}={}){
  const old=[...(prior?.people||[]),pendingPerson(prior||{})].filter(Boolean),wasKnown=p=>old.some(q=>(p.id!=null&&q.id===p.id)||(q.id==null&&q.name===p.name&&q.origin===p.origin));
  for(const p of [...(s.people||[]),pendingPerson(s)].filter(Boolean))if(!wasKnown(p))generate(p,random);
 }
 function interestRows(p){
  const rows=storedRows(p);
  if(p.nursingExtraSkills)for(const [name,xp] of Object.entries(p.nursingExtraSkills))rows.push({name,xp,level:level(xp,hobbyByName(name))});
  return rows;
 }
 function storedRows(p){
  if(p.interestProfile?.skills)return Object.entries(p.interestProfile.skills).map(([name,n])=>({name,xp:Number.isFinite(n)?n:null,level:Number.isFinite(n)?p.interestProfile.version===2?level(n,hobbyByName(name)):Math.floor(n/100):null}));
  const old=p.interests??p.hobbies,names=Array.isArray(old)?old:typeof old==='string'?[old]:old&&typeof old==='object'?Object.keys(old):Object.keys(p.hobbyXP||{});
  return names.filter(n=>typeof n==='string').map(name=>{const n=p.hobbyXP?.[name],stored=old&&!Array.isArray(old)&&typeof old==='object'?old[name]:null;return {name,xp:Number.isFinite(n)?n:null,level:Number.isFinite(n)?Math.floor(n/100):Number.isFinite(stored)?stored:null};});
 }
 const api={recipes,cookingXP,cookingLevel,cookingMapGain,cookingCollection,cookingSkillName,activities,hobbies,hobbyByName,thresholds,levelsFor,maxXP,practice,level,fitnessEffects,yogaEffects,xp,hours,token,practiceCost,quote,confirm,generate,generateDistinct,syncNewContacts,interestRows,fillNursingInterests};root.HobbyLearning=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window==='undefined'?globalThis:window);
