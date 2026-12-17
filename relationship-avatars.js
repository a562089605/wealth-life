// Approved portrait resources. Bind only within the existing whole-save transaction.
(function(root){'use strict';
 const roles=['manager','coworker','classmate','petfriend','landlord','teacher'];
 const catalog=roles.flatMap(role=>['female','male'].flatMap(gender=>Array.from({length:role==='teacher'?5:6},(_,i)=>{
  const id=role+'-'+gender+'-'+String(i+1).padStart(2,'0');
  return {id,role,gender,file:'assets/relationships/avatars/'+id+'.webp'};
 })));
 const revised=['coworker','classmate'].flatMap(role=>['female','male'].flatMap(gender=>
  Array.from({length:5},(_,index)=>{
   const id=role+'-'+gender[0]+'-'+(index+1);
   return {id,role,gender,file:'assets/confirmed-redraws/'+id+'.webp'};
  })));
 const mapContacts=Array.from({length:20},(_,index)=>{
  const id='map-contact-'+String(index).padStart(2,'0');
  return {id,file:'assets/relationships/avatars/'+id+'.webp'};
 });
 const byId=new Map([...catalog,...revised,...mapContacts].map(a=>[a.id,a]));
 function group(p){
  const label=root.RelationshipHomeRules?.role(p)||p.status;
  const role=roles.includes(p.relationshipRole)?p.relationshipRole:({'经理':'manager','上司':'manager','同事':'coworker','同学':'classmate','宠友':'petfriend','养宠物的朋友':'petfriend','房东':'landlord'})[label];
  const gender=({female:'female',male:'male','女':'female','男':'male'})[p.gender];
  if(p.origin==='landlord-introduction'&&p.status==='业内人士'&&p.job==='资深护士')return {role:'coworker',gender};
  return role?{role,gender}:null;
 }
 function used(s){return new Set([...(s.relationshipAvatars?.used||[]),...(s.people||[]).map(p=>p.relationshipAvatarId).filter(Boolean)]);}
 const candidates=(p,taken)=>{
  if(p.origin==='map-life'||String(p.id||'').startsWith('map-life-')){
   return mapContacts.filter(avatar=>!taken.has(avatar.id));
  }
  const g=group(p);
  if(!g?.gender)return [];
  const matches=a=>a.role===g.role&&a.gender===g.gender;
  const existing=catalog.filter(matches);
  const available=existing.length-existing.filter(a=>taken.has(a.id)).length
   -revised.filter(a=>matches(a)&&taken.has(a.id)).length;
  if(available<=0)return [];
  const fresh=revised.filter(a=>matches(a)&&!taken.has(a.id));
  return (fresh.length?fresh:existing.filter(a=>!taken.has(a.id))).slice(0,available);
 };
 const legacyFace=p=>!p.gender&&root.RelationshipHomeRules?.nurseCoworker?.(p)&&portrait(p);
 function needsSync(s){const taken=used(s);return (s.people||[]).some(p=>legacyFace(p)?.gender||(!p.relationshipAvatarId&&candidates(p,taken).length));}
 function sync(s,{random=Math.random}={}){
  const taken=used(s);let count=0;
  for(const p of s.people||[]){
   const face=legacyFace(p);
   if(face?.gender){
    p.gender=face.gender;
    if(!p.relationshipAvatarId&&!taken.has(face.id)){
     p.relationshipAvatarId=face.id;taken.add(face.id);count++;
    }
   }
   // Existing identities stay fixed, including unknown legacy bindings.
   if(p.relationshipAvatarId)continue;
   const pool=candidates(p,taken);if(!pool.length)continue;
   const n=random();if(!Number.isFinite(n)||n<0||n>=1)throw Error('invalid portrait choice');
   p.relationshipAvatarId=pool[Math.floor(n*pool.length)].id;taken.add(p.relationshipAvatarId);count++;
  }
  if(count)s.relationshipAvatars={...(s.relationshipAvatars||{}),version:1,used:[...taken]};
  return count;
 }
 // Story contacts keep a fixed portrait across new and existing saves.
 const regularPortraits=new Map(['oat','americano'].map(key=>{
  const id='regular-'+key;
  return ['coffee-regular-'+key,{id,role:'regular',file:'assets/relationships/avatars/'+id+'.webp'}];
 }));
 function portrait(p){
  const regular=regularPortraits.get(p.id);
  if(regular)return regular;
  const assigned=byId.get(p.relationshipAvatarId);
  if(assigned){
   const redrawn=['manager','petfriend','landlord','teacher'].includes(assigned.role);
   return redrawn?{...assigned,file:'assets/relationships/avatars-crayon/'+assigned.id+'.webp'}:assigned;
  }
  const g=group(p);
  const choices=revised.filter(a=>a.role===g?.role&&(!g.gender||a.gender===g.gender));
  if(!choices.length)return null;
  const identity=String(p.id||p.name||'');
  const hash=Array.from(identity).reduce((value,char)=>(Math.imul(value,31)+char.codePointAt(0))>>>0,0);
  return choices[hash%choices.length];
 }
 const api={catalog,group,needsSync,sync,portrait};root.RelationshipAvatars=api;
 if(typeof module!=='undefined')module.exports=api;
})(typeof window==='undefined'?globalThis:window);
