// Conditional selection only: caller must not use this to decide map trigger odds.
(function(root){'use strict';
 const D=root.SharedInterestCardData||(typeof require==='function'?require('./shared-interest-card-data'):null);
 const H=root.HobbyLearning||(typeof require==='function'?require('./hobby-learning'):null);
 const copy=x=>JSON.parse(JSON.stringify(x));
 // The original chat option earned intimacy but did not complete a trial.
 const fitnessTrialCompleted=s=>(s.sharedInterestCards?.receipts||[]).some(r=>
  r.kind==='fitness-news'&&r.phase==='pending'&&r.choice===0&&r.effects?.hours===1);
 const yogaTrialCompleted=s=>(s.sharedInterestCards?.receipts||[]).some(r=>r.kind==='yoga-trial'&&r.choice===0);
 const contactCards=[...D.cards,...D.nailCards];
 const used=(s,pid,id)=>(s.sharedInterestCards?.used||[]).some(r=>r.kind===id&&(r.personId===pid||contactCards.some(c=>c.id===id&&c.oncePerSave)));
 function groups(s){
  const groups=H.hobbies.flatMap(hobby=>{
   if(hobby==='nailArt'&&!s.hobbyLearning?.tools?.nailArt)return [];
   const trial=hobby==='yoga'&&!yogaTrialCompleted(s)?[{personId:null,cards:[D.cards.find(c=>c.id==='yoga-trial')]}]:[];
   if(H.xp(s,hobby)<50)return trial.length?[{hobby,people:trial}]:[];
   const name=H.activities[hobby].name;
   const people=(s.people||[]).filter(p=>p.id!=null&&H.interestRows(p).some(r=>r.name===name)).flatMap(p=>{
    const cards=contactCards.filter(c=>c.hobby===hobby&&(!c.minXP||H.xp(s,hobby)>=c.minXP)&&c.id!=='yoga-trial'&&(c.above==null||p.relation>c.above)&&(c.id!=='fitness-news'||!fitnessTrialCompleted(s))&&(!c.minIntimacy||p.relation>=c.minIntimacy)&&!used(s,p.id,c.id));
    return cards.length?[{personId:p.id,cards}]:[];
   });
   people.push(...trial);
   return people.length?[{hobby,people}]:[];
  });
  const chefJobs=typeof CHEF_STAGES==='undefined'?['备料厨工','厨师','副主厨','主厨']:CHEF_STAGES.map(stage=>stage.job);
  if(chefJobs.includes(s.job)&&!s.retired&&!s.unemployedMonths){
   const cards=D.cookingCards.filter(card=>!used(s,null,card.id));
   if(cards.length)groups.push({hobby:'cooking',people:[{personId:null,cards}]});
  }
  return groups;
 }
 function choose(s,random=Math.random){
  const pick=xs=>{const n=random();if(!Number.isFinite(n)||n<0||n>=1)throw Error('invalid random');return xs[Math.floor(n*xs.length)];};
  const pool=groups(s);if(!pool.length)return null;
  const group=pick(pool),person=pick(group.people),card=pick(person.cards);
  return copy({hobby:group.hobby,personId:person.personId,card});
 }
 // Pure quote snapshot; reserve/settlement integration must persist it atomically.
 function options(s,card){const gain=Math.max(0,card.hobby==='cooking'?H.cookingMapGain(s,Infinity):H.maxXP(card.hobby)-H.xp(s,card.hobby));return card.options.map(q=>({...copy(q),effects:{...q.effects,...(q.yogaLesson?H.yogaEffects(H.level(H.xp(s,'yoga'))):{}),...(q.effects.xp?{xp:Math.min(q.effects.xp,gain)}:{})}}));}
 const api={groups,choose,options,used,fitnessTrialCompleted,yogaTrialCompleted};root.SharedInterestSelection=api;
 if(typeof module!=='undefined')module.exports=api;
})(typeof window==='undefined'?globalThis:window);
