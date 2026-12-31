globalThis.EstatePromotion=(()=>{
 const roles=['持牌房产经纪人','资深房产经纪人','经纪团队负责人','房地产经纪公司负责人'];
 const targets=[
  [['累计执业（月）',12],['个人累计成交（单）',8],['客户沟通',3],['专业素养',3],['市场洞察',2],['商务谈判',2]],
  [['累计执业（月）',24],['资深岗任职（月）',6],['个人累计成交（单）',24],['客户沟通',4],['专业素养',4],['市场洞察',3],['商务谈判',3],['团队管理',2]],
  [['累计执业（月）',48],['带队任职（月）',12],['近 12 个月成员成交（单）',36],['专业素养',5],['市场洞察',4],['团队管理',4]]
 ];
 const rank=s=>roles.indexOf(s.job);
 const rate=s=>[50,70,80,0][rank(s)]??0;
 const licensed=s=>rank(s)>=0&&!s.retired&&!s.unemployedMonths&&s.licenses?.includes('房地产经纪人');
 function service(s){
  const a=s.agentCareer||{};
  if(a.service)return a.service;
  // Older saves retain only the start date of the current appointment.
  const elapsed=licensed(s)&&Number.isInteger(a.roleSince)?Math.max(0,s.month-a.roleSince):0;
  return {total:elapsed,senior:rank(s)===1?elapsed:0,lead:rank(s)===2?elapsed:0};
 }
 function closeMonth(s,offWork){
  if(rank(s)<0)return;
  const a=s.agentCareer??={},m=a.service??=service(s);
  if(m.last===s.month)return;
  m.last=s.month;
  if(!licensed(s)||offWork)return;
  m.total++;
  if(rank(s)===1)m.senior++;
  if(rank(s)===2)m.lead++;
 }
 function teamEntries(s,month=s.month){
  const a=s.agentCareer||{};
  return (a.teamClosings||[]).filter(x=>x.month>=month-11&&x.month<=month&&x.month>=a.roleSince);
 }
 function teamShare(s){
  if(rank(s)!==2)return 0;
  const fees=teamEntries(s).reduce((n,x)=>n+(x.month===s.month?x.fee:0),0);
  return Math.round(fees*5)/100;
 }
 function values(s,k,month=s.month){
  const a=s.agentCareer||{},m=service(s);
  const skill=key=>1+RelationshipLifeCards.estateProgress(a.skills?.[key]).tier;
  const deals=(a.closings||[]).length;
  const levels=['clientXP','dealXP','marketXP','negotiationXP','teamXP'].map(skill);
  if(k===0)return [m.total,deals,...levels.slice(0,4)];
  if(k===1)return [m.total,m.senior,deals,...levels];
  const count=teamEntries(s,month).length;
  return [m.total,m.lead,count,levels[1],levels[2],levels[4]];
 }
 function block(s,k,month=s.month){
  if(!targets[k]||rank(s)!==k)return '需先担任'+roles[k];
  if(!licensed(s))return '需持有效执照并在岗';
  const progress=values(s,k,month);
  if(targets[k].some(([,min],i)=>progress[i]<min))return '晋升条件尚未满足';
  return '';
 }
 function deliver(s,p,settlement){
  const k=rank(s);
  if(p.from!==s.job||p.effectiveMonth!==s.month||p.offer?.name!==roles[k+1]||block(s,k,s.month-1)||jobChangeBlock(s))return;
  s.job=p.offer.name;
  s.salary=k===2?5000:0;s.annualSalary=s.salary*12;
  s.agentCareer.roleSince=s.month;
  settlement.jobChange={from:p.from,to:s.job,effectiveMonth:s.month,estatePromotion:true};
  (s.timeline??=[]).push('晋升为'+s.job);
 }
 return {roles,targets,rank,rate,teamShare,service,closeMonth,values,block,deliver};
})();
