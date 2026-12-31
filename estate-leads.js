// Only licensed months advance the lead queue. IDs are independent of display names.
globalThis.EstateLeads=(()=>{
 const types=['lin','zhou','su','xu'];
 const surnames='陈赵江何杨高韩宋杜黄叶吴沈陆刘方徐秦丁马许王蒋唐郑罗顾';
 const names=['宁','嘉树','晓桐','宇航','雨欣','景明','安然','一帆','可心','浩然','思涵','向阳','书瑶','博文','欣怡','文杰','芷晴','子墨'];
 function add(q,index,source,referrer){
  const n=q.serial++,name=surnames[n%surnames.length]+names[(n+2*Math.floor(n/surnames.length))%names.length];
  q.active.push({id:'lead'+n,index,name,source,referrer,arrival:q.round});
 }
 function supply(q,closings){
  const offset=q.batch++%2;
  add(q,2*offset,'门店到访');
  add(q,3-2*offset,'线上咨询');
  if(closings.length>=2*(q.referrals+1)){
   const from=closings[2*q.referrals+1];
   add(q,2*(1-offset)+q.referrals%2,'老客转介绍',from.customer);
   q.referrals++;
  }
 }
 function refresh(s){
  if(!['持牌房产经纪人','资深房产经纪人','经纪团队负责人'].includes(s.job)||s.retired||s.unemployedMonths)return;
  const a=s.agentCareer??={},db=a.clients||{},closings=a.closings||[];
  const migrating=!a.leads;
  const q=a.leads??={month:s.month,round:0,batch:0,serial:0,referrals:0,lost:[],
   active:types.map((id,index)=>({id,index,arrival:0,source:'门店分配'}))};
  const advance=q.month!==s.month;
  if(advance){q.round++;q.month=s.month;q.lost=[]}
  q.active=q.active.filter(l=>{
   const c=db[l.id],stage=c?.tour?.deal?.stage;
   if(stage==='closed')return false;
   if(stage||c?.tour?.feedback?.status==='ready'||!advance||q.round-(c?.lastContact??l.arrival)<3)return true;
   q.lost.push(l);
   delete db[l.id];
   return false;
  });
  if(advance||(migrating&&!q.active.length))supply(q,closings);
  return q;
 }
 return {refresh};
})();
