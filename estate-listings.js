globalThis.EstateListings=(()=>{
 // Keep the four viewing scenarios compatible with existing customers and saves.
 const stock=[
  [
   ['河畔公寓','一室一厅',1450,'客厅朝河，卧室临街。'],
   ['桥南公馆','一室一厅',1380,'二楼无电梯，卧室朝主街。'],
   ['松溪里','一室一厅',1510,'卧室临街，有双层玻璃和独立阳台。'],
   ['云杉新居','两室一厅',1580,'带小书房，主卧临街。']
  ],[
   ['枫林小筑','两室一厅',285000,'联排住宅，业主希望两个月内交割。'],
   ['湖滨雅苑','两室两厅',298000,'电梯直达地下车库，带独立餐厅。'],
   ['锦园里','三室一厅',307000,'次卧可做书房，车库入口有弯道。'],
   ['南岸花园','两室一厅',273000,'一楼带露台，厨房需要翻新。']
  ],[
   ['晴川公寓','两室一厅',1980,'楼下有咖啡厅，无电梯。'],
   ['青藤小区','两室两厅',2090,'电梯房，阳台尚未封窗。'],
   ['月桂苑','两室一厅',1890,'三楼步梯房，两个卧室均朝南。'],
   ['香樟里','三室一厅',2170,'带储物间，步行可到宠物医院。']
  ],[
   ['白橡庭院','三室两厅',425000,'独栋住宅，屋顶去年刚翻修。'],
   ['石楠别院','两室两厅',398000,'单层住宅，院门连通车道。'],
   ['红枫庄园','四室两厅',452000,'带花园和工具房，木院门较旧。'],
   ['榆树湾','三室一厅',415000,'联排端户，后院通向小区步道。']
  ]
 ];
 const slots=['周六下午','工作日傍晚','周日上午','周六上午'];
 const features=['步行到地铁站约十分钟。','带独立车位。','业主同意养猫。','后院有围栏。'];
 const term=r=>r.exclusive?(r.rent?5:9):(r.rent?3:6);
 const canPitch=(r,job)=>job==='资深房产经纪人'&&r.stage===2&&!r.closed&&!r.expired&&!r.reserved&&r.exclusive==null;
 const pitchChance=({market,client})=>Math.min(85,35+5*(market-1)+5*(client-1));
 function pitch(r,job,skills){
  if(!canPitch(r,job))throw Error('当前房源无法洽谈独家委托');
  // Older verified properties have no saved owner preference.
  const roll=r.ownerRoll??((r.id*37+(r.marketMonth||0)*19+r.price+13)%100);
  return roll<pitchChance(skills);
 }
 const active=r=>r.stage===3&&!r.closed&&!r.expired;
 function next(s,source){
  const rows=s.agentCareer?.listings||[];
  const index=source==='门店咨询'?1+2*(rows.filter(r=>r.source===source).length%2):source==='社区走访'?2:0;
  const rent=index%2===0,n=rows.filter(r=>r.index===index).length;
  const [name,layout,base,note]=stock[index][n%stock[index].length];
  const number=rows.filter(r=>r.name===name).length+1;
  const address=rent?(Math.floor((number-1)/4)+2)+'0'+((number-1)%4+1)+' 室':(number*2+7)+' 号';
  const market=[0,4,-2,-5,3][s.economy]??0;
  const shift=market+((s.month+index+n*3)%5)-2;
  const step=rent?5:500;
  const price=Math.round(base*(1+shift/100)/step)*step;
  return {id:rows.length+1,index,source,name,address,layout,slot:slots[index],note:features[index]+note,rent,price,stage:0,marketMonth:s.month};
 }
 function refresh(s){
  const a=s.agentCareer;
  if(!a?.listings)return;
  const clients=Object.values(a.clients||{});
  for(const r of a.listings){
   if(!active(r))continue;
   // Legacy mandates get a full notice period from migration.
   r.until??=s.month+term(r);
   if(s.month<r.until)continue;
   const linked=clients.filter(c=>c.interest===r.id);
   if(linked.some(c=>c.tour?.deal)){r.reserved=true;continue}
   r.expired=true;
   for(const c of linked){
    const h=c.history?.findLast(item=>item.house===r.id);
    if(h){h.expired=true;if(c.tour)h.tour=c.tour}
    delete c.interest;delete c.tour;delete c.viewing;
    c.lastContact=a.leads?.round??0;
   }
  }
 }
 return {next,term,active,refresh,canPitch,pitchChance,pitch};
})();
