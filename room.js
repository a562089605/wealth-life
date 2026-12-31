// Approved phone room (2026-11-01). UI adapter; existing actions own all costs and saves.
(function(){
 let visible=false;
 const el=id=>document.getElementById(id);
 const roomArtwork={
  family:'assets/confirmed-20261128/room-family.webp',
  shared:'assets/confirmed-20261128/room-shared.webp',
  studio:'assets/confirmed-20261128/room-studio.webp',
  rent1:'assets/confirmed-20261128/room-apartment.webp'
 };
 const teacherRooms = {
  family: {art:'assets/school-career/teacher-home-family.webp', width:911, height:1726},
  shared: {art:'assets/school-career/teacher-home-shared.webp', width:910, height:1727},
  studio: {art:'assets/school-career/teacher-home-studio.webp', width:922, height:1706}
 };
 window.roomArtworkForHousing=housing=>Object.hasOwn(roomArtwork,housing)?roomArtwork[housing]:roomArtwork.rent1;
 // Label centers in percent of each chef illustration, placed beside its objects.
 const chefRoomAnchors={
  family:{work:[84,36],study:[16,36],rest:[15,57],life:[45,71.5],relations:[23,71.5],finance:[50,37],pets:[34,81]},
  shared:{work:[82,35],study:[43,64],rest:[45,36],life:[66,71.5],relations:[65,54],finance:[20,74],pets:[60,81]},
  studio:{work:[76,34],study:[40,46.5],rest:[12,50],life:[75,58],relations:[24,36.5],finance:[88,78],pets:[52,81]},
  rent1:{work:[83,37],study:[36,69],rest:[60,49],life:[88,49],relations:[30,81.5],finance:[88,71.5],pets:[57,71]},
  own:{work:[34,49],study:[36,63],rest:[69,42],life:[88,54],relations:[14,78],finance:[74,64],pets:[52,81]}
 };
 const serverJobs=new Set(['餐厅服务员','资深服务员','领班','前厅主管']);
 const serverAnchors={
  family:{work:[87,43],study:[40,42],finance:[52,52],rest:[10,46],relations:[21,65],life:[49,77],pets:[86,82]},
  shared:{work:[75,35],study:[90,40],finance:[91,51],rest:[13,61],relations:[80,68],life:[49,76],pets:[14,69]},
  studio:{work:[71,33],study:[74,25],finance:[92,28],rest:[12,48],relations:[89,38],life:[46,69],pets:[82,79]},
  rent1:{work:[13,38],study:[17,51],finance:[31,56],rest:[13,61],relations:[33,47],life:[18,83],pets:[67,70]}
 };
 const agentAnchors={
  family:{work:[15,45],study:[24,30],rest:[15,57],life:[85,39],relations:[73,72],finance:[50,37],pets:[34,81]},
  shared:{work:[43,73],study:[12,34],rest:[34,35],life:[85,33],relations:[88,52],finance:[18,73],pets:[65,81]},
  studio:{work:[85,30],study:[37,46],rest:[12,51],life:[76,59],relations:[22,35],finance:[87,79],pets:[34,82]},
  rent1:{work:[76,31],study:[21,39],rest:[60,49],life:[87,50],relations:[17,75],finance:[87,75],pets:[56,70]}
 };
 const chefJobs=new Set(['备料厨工','厨师','副主厨','主厨']);
 function activeGame(){return !!state&&!el('game').classList.contains('hidden');}
 function syncRoom(){
  const active=visible&&activeGame();
  document.body.classList.toggle('room-screen',active);
  let box=el('roomView');
  if(!active){if(box)box.hidden=true;return;}
  if(!box){
   box=document.createElement('section');box.id='roomView';box.setAttribute('aria-label','房屋：本月安排');
   box.innerHTML='<div class="room-canvas"><img src="assets/confirmed-20261128/room-apartment.webp" width="853" height="1844" alt="温暖的手绘房间：人物坐在绿沙发阅读，柯基在地毯上休息。地毯上的三色柯基旁有宠物入口。"><div class="room-date"><strong id="roomCalendar"></strong><span id="roomHousingTitle">房屋 · 本月安排</span></div><button type="button" class="room-menu" data-room="menu" aria-label="打开游戏菜单">菜单</button><button type="button" class="room-hotspot room-work" data-room="work" aria-label="工作">工作</button><button type="button" class="room-hotspot room-study" data-room="study" aria-label="学习">学习</button><button type="button" class="room-hotspot room-rest" data-room="rest" aria-label="休息">休息</button><button type="button" class="room-hotspot room-life" data-room="life" aria-label="生活">生活</button><button type="button" class="room-hotspot room-relations" data-room="relations" aria-label="关系">关系</button><button type="button" class="room-hotspot room-finance" data-room="finance" aria-label="财务">财务</button><button type="button" class="room-hotspot room-pets" data-room="pets" aria-label="宠物">宠物</button><div class="room-month-actions"><button type="button" data-room="month-leave">请假一个月</button><button type="button" data-room="settle">结算本月</button><button type="button" data-room="leave" aria-label="进入城镇">现在出门</button></div></div>';
   const stats=document.createElement('dl');
   stats.className='room-status';
   stats.setAttribute('aria-label','当前状态');
   const metrics=[
    ['可用现金','<g transform="translate(1 1) scale(.92)"><circle cx="13" cy="3" r="2.2"/><path fill-rule="evenodd" d="M5.1 9.5 4.8 6l4 2c1.2-.6 2.5-.8 4-.8 4.1 0 7 2.2 7.5 5.3 1.1.1 1.7-.5 1.6-1.2-.1-.5-.6-.5-.8-.3l-.8-1.1c1-.8 2.6-.5 3 1 .4 1.6-.9 3.3-2.9 3.1-.3 2-1.4 3.4-3 4.3l-.6 3.1h-3l-.5-1.9c-1 .1-2.1.1-3.1-.1l-.6 2H6.5l-.7-3.4a7.3 7.3 0 0 1-2.1-2.2H2a1 1 0 0 1-1-1v-2.9a1 1 0 0 1 1-1h1.5c.4-.5.9-1 1.6-1.4Zm2.9 3a.85.85 0 1 0-1.7 0 .85.85 0 0 0 1.7 0Zm3.1-3.1a.65.65 0 1 0 0 1.3h3.7a.65.65 0 1 0 0-1.3h-3.7Z"/></g>'],
    ['幸福度','<path d="M12 21 3.7 12.8A5.6 5.6 0 0 1 12 5.2a5.6 5.6 0 0 1 8.3 7.6Z" fill="currentColor"/>'],
    ['压力','<path d="M3 12c3-5 5 5 9 0s6 5 9 0" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>'],
    ['自由时间','<circle cx="12" cy="12" r="8.6" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 6.5v5.7h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'],
    ['能量','<path d="M11.5 2.5 5.5 13h5l-1 8.5 9-12h-5l1.5-7Z" fill="currentColor"/>']
   ];
   for(const [label,icon] of metrics){
    const cell=document.createElement('div'),term=document.createElement('dt');
    const symbol=document.createElement('span');
    symbol.setAttribute('aria-hidden','true');
    symbol.innerHTML='<svg viewBox="0 0 24 24" fill="currentColor" focusable="false">'+icon+'</svg>';
    term.append(symbol,label);
    cell.append(term,document.createElement('dd'));
    if(label==='自由时间'){
     const bonus=document.createElement('small');
     bonus.className='room-coordination-bonus';
     bonus.hidden=true;
     cell.append(bonus);
    }
    stats.append(cell);
   }
   box.querySelector('.room-date').after(stats);
   el('game').append(box);
  }
  const apartment=state.housing==='rent1',studio=state.housing==='studio',shared=state.housing==='shared',family=state.housing==='family';
  const agentRoom=['房产经纪人助理','持牌房产经纪人','资深房产经纪人','经纪团队负责人','房地产经纪公司负责人'].includes(state.job)&&Object.hasOwn(agentAnchors,state.housing);
  const serverRoom=serverJobs.has(state.job)&&Object.hasOwn(serverAnchors,state.housing);
  const chefRoom=chefJobs.has(state.job)&&Object.hasOwn(chefRoomAnchors,state.housing);
  const anchors=serverRoom?serverAnchors[state.housing]:agentRoom?agentAnchors[state.housing]:chefRoom?chefRoomAnchors[state.housing]:null;
  box.classList.toggle('room-restaurant-chef',!!anchors);
  box.classList.toggle('room-restaurant-server',serverRoom);
  const hospitalRoom=window.HospitalCareers.roomFor(state.job,state.housing);
  const hadHospitalRoom=box.classList.contains('room-hospital');
  box.classList.toggle('room-hospital',!!hospitalRoom);
  if(hospitalRoom||hadHospitalRoom)window.HospitalCareers.positionRoom(box,hospitalRoom);
  if(anchors){
   for(const [action,[x,y]] of Object.entries(anchors)){
    const button=box.querySelector('[data-room="'+action+'"]');
    button.style.setProperty('--room-anchor-x',x+'%');
    button.style.setProperty('--room-anchor-y',y+'%');
   }
  }
  if(hospitalRoom)box.style.setProperty('--hospital-room-ratio',hospitalRoom.width+'/'+hospitalRoom.height);
  else box.style.removeProperty('--hospital-room-ratio');
  const school=!!window.SchoolCareer?.role(state.job);
  const schoolApartment=school&&apartment;
  const teacherRoom=school&&Object.hasOwn(teacherRooms,state.housing)?teacherRooms[state.housing]:null;
  box.classList.toggle('room-teacher-illustrated',!!teacherRoom);
  if(teacherRoom)box.style.setProperty('--teacher-room-ratio',teacherRoom.width+'/'+teacherRoom.height);
  else box.style.removeProperty('--teacher-room-ratio');
  box.classList.toggle('room-school-apartment',schoolApartment);
  box.classList.toggle('room-apartment',apartment);
  box.classList.toggle('room-studio',studio);
  box.classList.toggle('room-shared',shared);
  box.classList.toggle('room-family',family);
  const img=box.querySelector('.room-canvas>img');
  // Use the approved corgi scene as the default art without selecting housing.
  const src=serverRoom?'assets/career/restaurant/server-room-'+state.housing+'.webp':
   agentRoom?'assets/career/real-estate/'+state.housing+'.webp':chefRoom?'assets/career/restaurant/chef-room-'+state.housing+'.webp?v='+(state.housing==='shared'?'shared1':state.housing==='studio'?'studio2':state.housing==='rent1'?'rentcat1':'bluecat1'):hospitalRoom?.art??teacherRoom?.art??(schoolApartment?'assets/school-career/teacher-apartment.webp':window.roomArtworkForHousing(state.housing));
  if(img.getAttribute('src')!==src)img.setAttribute('src',src);
  img.width=anchors?1024:hospitalRoom?.width??teacherRoom?.width??(family?935:853);img.height=anchors?1536:hospitalRoom?.height??teacherRoom?.height??(family?1683:1844);
  img.alt=serverRoom?'服务员和三花猫在家。':agentRoom?state.job+'和蓝猫在家。':chefRoom?'暖色蜡笔插画：主厨路线角色在家，蓝猫在身边。':hospitalRoom?'医院职业住房插画。':teacherRoom?'暖色蜡笔插画：小学教师在房间阅读，柯基在地毯上休息。':'温暖的手绘房间：人物在沙发阅读，柯基在地毯上休息。';
  box.classList.toggle('room-default',!(apartment||studio||shared||family));
  el('roomHousingTitle').textContent=(family?'与家人同住':shared?'合租':studio?'Studio':apartment?'小公寓':state.housing==='own'?'自住房':'房屋')+' · 本月安排';
  const time=currentCareerTime(),hoursBonus=time.coordinationBonus??0;
  const bonus=box.querySelector('.room-coordination-bonus');
  bonus.hidden=hoursBonus===0;
  bonus.textContent=hoursBonus?'沟通协调 +'+hoursBonus+' 小时':'';
  const values=[priceText(state.cash),state.happiness??0,state.stress??0,time.free+'小时',state.energy??0];
  box.querySelectorAll('.room-status dd').forEach((entry,index)=>{
   const value=String(values[index]);
   entry.textContent=value;
   entry.style.setProperty('--room-value-size',Math.min(4,30/Math.max(1,value.length))+'cqw');
  });
  box.hidden=false;el('roomCalendar').textContent=townCalendar();
 }
 window.openRoom=function(){
  if(!state)return;
  if(state.gameOver?.final)return showGameOver();
  visible=true;townVisible=false;state.roomLocation='home';save();
  clearModals();el('game').classList.remove('v24-running');
  document.body.classList.remove('town-map');
  render();syncRoom();window.DreamOpening?.welcome();
 };
 window.hideRoom=function(){visible=false;syncRoom();};
 window.showRoomBehindPanel=function(){
  if(state?.roomLocation!=='home'||townVisible||!activeGame())return;
  visible=true;syncRoom();
 };
 function confirmRoomSettlement(){
  if(!activeGame()||state.roomLocation!=='home'||el('roomSettlementConfirm'))return;
  const owner=state,month=state.month,activeSlot=slot;
  const dialog=document.createElement('dialog');
  dialog.id='roomSettlementConfirm';
  dialog.setAttribute('aria-labelledby','roomSettlementTitle');
  dialog.innerHTML='<form method="dialog"><h2 id="roomSettlementTitle">结算本月</h2><p>本月将不再探索小镇。确认结算？</p><div><button value="cancel" autofocus>继续安排</button><button value="settle" class="room-settle-button">确认结算</button></div></form>';
  dialog.addEventListener('close',()=>{
   const confirmed=dialog.returnValue==='settle';
   dialog.remove();
   if(!confirmed||state!==owner||state.month!==month||slot!==activeSlot||state.roomLocation!=='home')return;
   window.PetPages?.close();
   window.PetAdoptionEntry?.close();
   window.HobbyPages?.close();
   window.CareerPages?.close();
   window.EducationPages?.close();
   window.RelationshipLifePages?.close();
   window.RelationshipPages?.close();
   window.SharedInterestPages?.close();
   window.closePaintedRoomPage?.();
   clearModals();
   leaveRoom(false,true);
  },{once:true});
  document.body.append(dialog);
  dialog.showModal();
 }

 function settleFromRoom(){
  const t=townState();
  t.movement={id:++t.rolls,to:t.position,die:0,type:'payday',month:state.month,resolved:false,payExpected:state.month+1,returnReason:'home'};
  state.turn={month:state.month,index:9,startCash:state.turn?.month===state.month?state.turn.startCash:state.cash};
  visible=false;syncRoom();
  clearModals();settleMonth();
 }

 function leaveRoom(allowOverdueClean=false,settleAtHome=false){
  const resume=()=>leaveRoom(allowOverdueClean,settleAtHome);
  const skipOptionalCare=()=>leaveRoom(true,settleAtHome);
  if(state.gameOver?.final)return showGameOver();
  if(state.requiredIncident)return openRequiredIncident();
  if(window.OwnerHousing?.saleDue())return OwnerHousing.show();
  if(window.HomeInsurance?.premiumBill().home>0)return HomeInsurance.openPremiumPayment(openRoom,resume);
  if(window.HomeInsurance?.checkOnLeave())return;

  if(healthTreatmentKind(state.health)||unfinishedTreatment()||isRecoveryMonth(state))return openHealthTreatment();
  if(window.EducationPlans?.current(state.study)&&EducationPlans.due(state.study)>0)return openEducation();
  syncFinance();
  if(unpaidLoanRows().length)return openLoanPayments();
  const bill=livingBillQuote();
  if(!bill.selected||bill.blocked||bill.total>0)return window.openLifeOverview();
  // A paused map event retains its identity and resumes instead of being re-rolled.
  if(townPending() && HomeInsurance.premiumBill().total>0)return HomeInsurance.openPremiumPayment(openRoom,resume);
  if(townPending()){state.roomLocation='town';save();visible=false;syncRoom();return showTown();}
  if(necessaryBills().length)return openNecessaryBills();
  if(settleAtHome&&state.homeArrival&&state.month>=state.homeArrival.targetMonth&&state.homeArrival.status!=='completed')return openRoom();
  const reasons=settleAtHome?[]:explorationReturnReasons();
  if(reasons.length)return showEvent('暂时不能出门','先在房屋调整状态',reasons.join('；'),[],[['返回房屋',openRoom,true]]);
  const vetDue=typeof PetHealth==='undefined'?[]:(state.pets||[]).map((p,index)=>({p,index,q:PetHealth.quoteVet(state,index)})).filter(x=>x.q);
  if(!settleAtHome&&allowOverdueClean!==true&&vetDue.length&&typeof PetPages!=='undefined'&&typeof PetPages.openVetReminder==='function'&&PetPages.openVetReminder(vetDue,{treat:index=>PetPages.openHealth(index),bank:()=>openBankLoan(Math.max(1,Math.ceil(vetDue.reduce((n,x)=>n+x.q.due,0)-state.cash)),{after:openRoom}),later:skipOptionalCare,back:openRoom}))return;
  if(allowOverdueClean!==true&&vetDue.length)return showEvent('宠物健康','宠物需要就医','请在截止月份结束前完成治疗；三个月内未治疗，宠物将离世。现金不足可申请银行贷款。',vetDue.map(x=>[String(x.p.name||x.p.type).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),'截止第'+(Math.floor(x.q.deadlineMonth/12)+1)+'年'+(x.q.deadlineMonth%12+1)+'月末']),[['前往治疗',()=>PetPages.openHealth(vetDue[0].index),true],['前往银行贷款',()=>openBankLoan(Math.max(1,Math.ceil(vetDue.reduce((n,x)=>n+x.q.due,0)-state.cash)),{after:openRoom}),false,state.cash>=vetDue.reduce((n,x)=>n+x.q.due,0)],[settleAtHome?'稍后治疗，继续结算':'稍后治疗，继续出门',skipOptionalCare,false],['返回房屋',openRoom,false]]);
  const cleanDue=typeof petCareTasks==='function'?petCareTasks().filter(t=>t.kind==='Clean'):[];
  if(allowOverdueClean!==true&&cleanDue.length)return showEvent('宠物护理','清洁护理到期','',cleanDue.map(t=>[t.pet.name||t.pet.type,'健康 '+PetHealth.value(t.pet)+'/100']),[['前往清洁护理',()=>openPetCare(),true],[settleAtHome?'暂不护理，继续结算':'暂不护理，继续出门',skipOptionalCare,false],['返回房屋',openRoom,false]]);
  if(settleAtHome){
   if(timeReturnPending())return openForcedTimeReturn();
   if(state.crisis&&state.crisis.ackMonth!==state.month)return showRecovery();
   return settleFromRoom();
  }
  state.townMode=true;state.roomLocation='town';townState();save();visible=false;syncRoom();showTown();
 }
 window.leaveTownRoom=()=>townVisible&&state.roomLocation!=='home'?showTown():leaveRoom();
 function learning(){
  showEvent('学习','学习与技能','',[],[
   ['学历学习',openEducation,true],['职业技能课程',openCoffeeCourses,false],
   ['兴趣爱好',()=>el('hobbyBtn').click(),false],['饮品制作专项',()=>window.HobbyPages?.open('specialist'),false],['返回房屋',openRoom,false]
  ]);
 }
 function living(){
  if(window.openLifeOverview)return window.openLifeOverview();
  showEvent('生活','本月生活安排','',[],[
   ['住房',openHousing,true],['基本生活费',openTownLiving,false],
   ['保险与保障',()=>openInsurance(),false],['宠物生活',()=>el('petBtn').click(),false],['到期宠物照护',openPetCare,false],
   ['生活活动',()=>el('lifestyleBtn').click(),false],['返回房屋',openRoom,false]
  ]);
 }
 function openWealth(){
  state.roomLocation='overview';save();visible=false;syncRoom();clearModals();el('qAssets').click();
 }
 window.openFinanceAssets=()=>window.FinancePages.open(openWealth,true);
 const actions={'month-leave':openMonthLeave,work:()=>openWorkAdjustment(),study:learning,rest:()=>openExtraRest(),life:living,
  relations:()=>el('networkBtn').click(),finance:()=>window.FinancePages.open(openWealth),pets:()=>el('petBtn').click(),leave:leaveRoom,settle:confirmRoomSettlement,menu:()=>el('wlMenu').click()};
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-room]');if(!b||b.disabled||!visible||!activeGame())return;
  if(document.querySelector('.event-active')||!el('wlDrawer').hidden)return;
  actions[b.dataset.room]?.();
 });
 const renderBefore=render;render=function(){const result=renderBefore();syncRoom();return result;};
 const homeBefore=home;home=function(){visible=false;syncRoom();return homeBefore();};
 // All existing "return home" actions now lead to the illustrated room.
 townHome=window.openRoom;
 const startBefore=el('start').onclick;
 el('start').onclick=function(...args){startBefore.apply(this,args);if(activeGame())openRoom();};
 // Preserve a pending map event/recovery dialog on load; new games enter here above.
 const openBefore=openGame;openGame=function(){visible=false;syncRoom();const result=openBefore();
  if(state?.roomLocation==='home'&&!townPending()&&!state.requiredIncident&&!state.gameOver?.final&&!timeReturnPending()&&!healthTreatmentKind(state.health)&&!unfinishedTreatment()&&!isRecoveryMonth(state)){
   // Loading a saved room is navigation, not a new return from the map.
   townVisible=false;openRoom();
  }
  return result;};
 for(const id of ['qOverview','qCareer','qLife','qAssets'])el(id).addEventListener('click',()=>{visible=false;syncRoom();},true);
 const nextBefore=el('qNext').onclick;
 el('qNext').onclick=function(...args){if(state.roomLocation==='home'&&townPending())return leaveRoom();if(townPending())return nextBefore?.apply(this,args);return openRoom();};
 el('hubNext').onclick=el('qNext').onclick;
 el('wlResume').onclick=()=>{el('wlCloseMenu').click();if(townPending()&&state.roomLocation==='home')leaveRoom();else if(townPending())showTown();else openRoom();};
})();
