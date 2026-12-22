// Approved five-page batch, 2026-11-01. Existing finance and recovery engines remain authoritative.
(function(){
 const el=id=>document.getElementById(id),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let page=null,restQuote=null;
 let detailKey='family',billQuote=null,rentQuote=null,billFunding=null,rentFunding=null;
 function close(){page=null;document.body.classList.remove('painted-screen');const box=el('paintedView');if(box)box.hidden=true;}
 function button(action,label,style,disabled=false){return '<button type="button" class="painted-hotspot" data-painted="'+action+'" aria-label="'+esc(label)+'" style="'+style+'" '+(disabled?'disabled':'')+'>'+esc(label)+'</button>';}
 function patch(text,style,kind=''){return '<div class="painted-value '+kind+'" style="'+style+'">'+esc(text)+'</div>';}
 const image=name=>'<img class="painted-image" src="'+(name==='rest'?'assets/pages/rest-corgi-20261117.webp':'assets/pages/'+name+'-20261101.webp')+'" width="853" height="1844" alt="'+({rest:'休息安排：人物在绿色沙发上休息，柯基睡在旁边',housing:'四种住房选择',family:'与家人同住：阳光照进绿色格纹床铺的卧室'}[name]||'生活与住房详情')+'">';
 function stats(name,teacherRest=false){
  const free=currentCareerTime().free+'h';
  const health=Math.round(state.health),energy=Math.round(state.energy);
  const happiness=Math.round(state.happiness),stress=Math.round(state.stress);
  if(name==='rest'){
   const positions=teacherRest?[8.5,26.35,43.65,61,78.5]:[7.1,25.9,43.5,61.3,79.4];
   const top=teacherRest?61.65:60;
   return [free,energy,stress,health,happiness]
    .map((value,i)=>patch(value,'left:'+positions[i]+'%;top:'+top+'%;width:14.5%;height:2.7%','rest-stat')).join('');
  }
  return patch(health,'left:26%;top:27.2%;width:15%;height:4%','life-stat life-stat-health')
   +patch(energy,'left:72%;top:27.2%;width:15%;height:4%','life-stat life-stat-energy')
   +patch(happiness,'left:26%;top:39.7%;width:15%;height:4%','life-stat life-stat-happiness')
   +patch(stress,'left:72%;top:39.7%;width:15%;height:4%','life-stat life-stat-stress')
   +patch(free,'left:35.5%;top:52.9%;width:29%;height:4.4%','life-stat life-stat-time');
 }
 const doctorLifeArt='assets/career/hospital/doctor/life/';
 function doctorLifeOverview(housingSelected){
  const icon=name=>'<img src="'+doctorLifeArt+name+'.webp" alt="">';
  const stat=(kind,label,value,action,detail)=>'<button type="button" class="doctor-life-stat '+kind+'" data-painted="'+action+'">'+
   icon(kind)+'<span><span>'+label+'</span><strong>'+Math.round(value)+'</strong><small>'+detail+' ›</small></span></button>';
  return '<div class="doctor-life-hero"><img src="'+doctorLifeArt+'header.webp" alt=""><h1 class="doctor-life-title">生活</h1>'+
   '<span class="doctor-life-date">'+esc(townCalendar())+'</span></div>'+
   '<section class="doctor-life-section"><h2>个人状态</h2><div class="doctor-life-stats">'+
   stat('health','健康',state.health,'health','治疗与康复')+
   stat('energy','能量',state.energy,'rest','安排休息')+
   stat('happiness','幸福度',state.happiness,'activities','生活活动')+
   stat('stress','压力',state.stress,'rest','放松减压')+
   '</div><div class="doctor-life-time">'+icon('time')+'<span>剩余自由时间</span><strong>'+esc(currentCareerTime().free)+'h</strong></div></section>'+
   '<section class="doctor-life-section"><h2>生活安排</h2><button type="button" class="doctor-life-home" data-painted="current-home" aria-label="'+
   (housingSelected?'查看当前住房详情':'选择住房')+'">'+icon('home')+'<span><strong>当前住房：'+esc(housingName())+
   '</strong><small>查看住房 / 更换住房</small></span><span aria-hidden="true">›</span></button></section>';
 }
 function housingName(){return ({family:'与家人同住',shared:'合租',studio:'Studio',rent1:'小公寓',own:'自住房'})[state.housing]||'尚未选择';}
 const housingTitles={family:'与家人同住',shared:'合租',studio:'Studio',rent1:'小公寓'};
 function housingArt(key){
  return Object.hasOwn(housingTitles,key)?HousingMoveCards.art(key):window.roomArtworkForHousing(key);
 }
 const currentHousingSamples={family:500,shared:900,studio:1400,rent1:1600};
 const currentHousingArt=kind=>'assets/pages/current-housing-20261213/'+kind+'.webp';
 function fundingRows(funding){
  const row=(label,value,cls='')=>'<div class="painted-funding-row '+cls+'"><span>'+esc(label)+'</span><b>'+esc(money(value))+'</b></div>';
  const terms=EmergencyPayment.loanMonths+' 期 · 固定年利率 '+(funding.apr*100).toFixed(2)+'%';
  return '<section class="painted-funding" aria-label="应急金与借款明细"><p class="painted-funding-cash"><span>当前现金 '+esc(money(funding.cash))+'</span><span>每月基本开支 '+esc(money(funding.basics))+'</span></p>'+
   row('应急金可用',funding.available)+row('本次使用应急金',funding.used)+
   (funding.principal?'<div class="painted-funding-terms"><strong>借款明细</strong><span>'+esc(terms)+'</span></div>'+
   row('借款本金',funding.principal)+row('利息',funding.interest)+row('应还总额',funding.total,'painted-funding-total'):'')+'</section>';
 }
 function fundedHousing(kind,q,funding){
  const expense=kind==='family'?'家用':'房租';
  const label=funding.principal?'借款交'+expense:'用应急金交'+expense;
  const art=currentHousingArt(kind);
  const shared=kind==='shared';
  const roommate=state.roommate;
  const roomRow=shared?'<div class="funded-roommate"><span>'+esc(roommate?'舍友 · '+roommate.name:'舍友')+'</span>'+(roommate?'<span>亲密度 '+esc(roommate.affinity)+'/100</span>':'')+'</div>':'';
  return '<article class="painted-funded-page housing-funded-page" aria-label="当前住房 · '+esc(housingName())+'">'+
   '<div class="funded-housing-art"><img src="'+art+'" alt=""></div>'+
   '<section class="funded-housing-bill"><div class="painted-funding-row painted-funding-total"><strong>本月待付'+expense+'</strong><b>'+esc(money(q.housing))+'</b></div>'+
   fundingRows(funding)+'<button type="button" class="funded-rent-action" data-painted="rent-pay">'+label+'<span aria-hidden="true">›</span></button></section>'+roomRow+
   '<div class="funded-housing-footer" style="--funded-art:url('+art+')">'+
   '<button type="button" data-painted="housing-list" class="funded-housing-change">更换住房</button>'+
   '<button type="button" data-painted="life" class="funded-housing-back">返回生活</button></div></article>';
 }
 function expandFundedLife(box,funding){
  const canvas=box.querySelector('.painted-canvas.life');
  const bill=canvas.querySelector('.life-bill');
  const actions=canvas.querySelector('.life-actions');
  const pay=actions.querySelector('.life-payment-button');
  const wrapper=document.createElement('article');wrapper.className='painted-funded-page life-funded-page';
  const crop=document.createElement('div');crop.className='funded-life-art';
  crop.append(canvas);
  bill.insertAdjacentHTML('beforeend',fundingRows(funding));
  pay.textContent=funding.principal?'确认借款并支付账单':'用应急金支付账单';
  wrapper.append(crop,bill,actions);
  box.append(wrapper);
  box.classList.add('painted-funded-scroll');
 }
 function currentHousingCard(kind){
  const q=rentQuote=livingBillQuote();
  const expense=kind==='family'?'家用':'房租';
  const name=housingName();
  const amount=state.housingCost||0;
  rentFunding=q.selected&&!q.blocked?(window.EmergencyPayment?.quote(q.housing)||null):null;
  if(rentFunding)return fundedHousing(kind,q,rentFunding);
  const printed=q.housing<=0&&amount===currentHousingSamples[kind];
  const status=q.housing>0
   ? '<button type="button" data-painted="rent-pay">交本月'+expense+' · '+esc(money(q.housing))+'</button>'
   : '<div role="status">✓ 本月'+expense+'已支付</div>';
  const roommate=state.roommate;
  const roommateRow=kind==='shared'
   ? '<div class="housing-card-roommate">'+(roommate
      ? '<span>舍友 · '+esc(roommate.name)+'</span><span>亲密度 '+esc(roommate.affinity)+'/100</span>'
      : '')+'</div>'
   : '';
  return '<article class="painted-canvas housing-current-card" aria-label="当前住房 · '+esc(name)+'">'+
   '<img class="painted-image" src="'+currentHousingArt(kind)+'" width="935" height="1683" alt="">'+
   '<section class="housing-card-bill'+(printed?' housing-card-bill-printed':'')+'">'+
   '<div class="housing-card-amount"><span>本月'+expense+'</span><strong>'+esc(money(amount))+'</strong></div>'+status+'</section>'+
   roommateRow+
   button('housing-list','更换住房','left:14%;width:72%;top:77.4%;height:7.4%')+
   button('life','返回生活','left:14%;width:72%;top:86.5%;height:7.4%')+'</article>';
 }
 function moveButton(action,label,disabled=false){
  return '<button type="button" data-painted="'+action+'"'+(disabled?' disabled':'')+'>'+esc(label)+'</button>';
 }
 function moveImage(key){
  return '<img class="housing-move-scene" src="'+HousingMoveCards.art(key)+'" alt="">';
 }
 function housingChangeCard(){
  const kind=state.housing,selected=livingBillQuote().selected,move=state.pendingHousingMove;
  const options=Object.entries(housingTitles).filter(([key])=>key!==kind);
  const ownerLabel=state.pendingHomePurchase?'查看自住房入住预约':'查看自住房';
  if(!selected){
   return '<article class="housing-move-card housing-first-choice"><h1>选择住房</h1>'+
    options.map(([key,name])=>'<button type="button" class="housing-first-row housing-first-'+key+'" data-painted="housing-'+key+'" aria-label="查看'+esc(name)+'详情">'+
     (key==='family'?'<span aria-hidden="true">'+esc(name)+'</span>':'')+'</button>').join('')+
    '<div class="housing-move-buttons">'+
    (window.OwnerHousing?moveButton('owner-home',ownerLabel):'')+
    moveButton('life','返回生活')+'</div></article>';
  }
  return '<article class="housing-move-card"><h1>更换住房</h1>'+
   (move?'<section class="housing-move-booked">'+moveImage('booked')+
    '<h2>已预约下月入住</h2><p>'+esc(move.key==='rent1'?'小公寓':move.name)+' · 预约未扣款</p>'+
    moveButton('booking-receipt','查看预约回执')+moveButton('cancel-move','取消预约')+'</section>':'')+
   '<div class="housing-move-options">'+options.map(([key,name])=>
    '<button type="button" data-painted="housing-'+key+'" aria-label="查看'+esc(name)+'详情">'+
    moveImage(key)+'<strong>'+esc(key==='shared'?'2B2B 合租':name)+'</strong><span aria-hidden="true">›</span></button>').join('')+'</div>'+
   '<div class="housing-move-buttons">'+
   (window.OwnerHousing&&kind!=='own'?moveButton('owner-home',ownerLabel):'')+
   moveButton(selected?'current-home':'life',selected?'返回当前住房':'返回生活')+'</div></article>';
 }
 function housingPanel(){
  const kind=state.housing, q=rentQuote=livingBillQuote();
  const action=(id,label,cls='')=>'<button type="button" class="'+cls+'" data-painted="'+id+'">'+esc(label)+'</button>';
  const expense=kind==='family'?'家用':kind==='own'?'房贷':'房租';
  const art=kind==='family'?'assets/pages/family-current-redraw.webp':housingArt(kind);
  const monthly='<div class="housing-monthly"><span>本月'+expense+'</span><strong>'+esc(money(state.housingCost||0))+'</strong></div>';
  const roommate=kind==='shared'&&state.roommate?'<div class="housing-monthly"><span>舍友 · '+esc(state.roommate.name)+'</span><strong>亲密度 '+esc(state.roommate.affinity)+'/100</strong></div>':'';
  const payment=q.housing>0?action('rent-pay','交本月'+expense+' · '+money(q.housing),'housing-primary'):'<p role="status" class="housing-paid">✓ 本月'+expense+'已支付</p>';
  return '<h1>当前住房</h1><h2>'+esc(housingName())+'</h2><div class="housing-hero" style="background-image:url('+art+')"></div>'+
   (kind==='family'?'<section class="housing-family-bill">'+monthly+payment+'</section>':monthly+payment)+roommate+
   action('housing-list','更换住房',kind==='family'?'housing-primary':'')+
   (kind==='own'&&window.OwnerHousing?action('owner-home','管理自住房'):'')+action('life','返回生活');
 }
 const housingEntryArt={
  family:'assets/pages/family-20261101.webp',
  shared:'assets/pages/housing-entry-approved/shared.png',
  studio:'assets/pages/housing-entry-approved/studio.png',
  rent1:'assets/pages/housing-entry-approved/rent1.png'
 };
 function housingDetailCard(){
  const choice=housingChoices().find(option=>option[3]===detailKey),q=housingQuote(choice);
  const booked=state.pendingHousingMove?.key===detailKey,short=state.cash<q.total;
  const family=detailKey==='family';
  const total=q.first?q.total:q.monthly+q.deposit;
  const label=booked?'已预约下月入住':q.scheduled?'预约下月入住':'确认入住';
  const rows=[[family?'每月家用':'每月房租',q.monthly],['押金',q.deposit],['搬入时合计',total]];
  return '<article class="housing-entry-card housing-entry-'+detailKey+'" aria-label="'+esc(housingTitles[detailKey]+'入住详情')+'">'+
   '<div class="housing-entry-art"><img src="'+housingEntryArt[detailKey]+'" alt="'+esc(housingTitles[detailKey])+'">'+
   button('housing','返回住房选择','left:3%;top:1%;width:37%;height:44px')+'</div>'+
   '<div class="housing-entry-info"><h2>住房费用</h2>'+
   '<dl>'+rows.map(([title,value])=>'<div><dt>'+esc(title)+'</dt><dd>'+esc(money(value))+'</dd></div>').join('')+'</dl>'+
   (booked?'<p>已预约下月入住 · 预约未扣款</p>':q.scheduled?'<p>下月搬入 · 预约不扣款</p>':'')+
   (short&&!booked?'<p role="status">可用现金不足，尚需 '+esc(money(q.total-state.cash))+'</p>':'')+
   '<div class="housing-entry-actions">'+
   (booked?moveButton('cancel-move','取消预约'):short?moveButton('funding','筹措住房资金'):moveButton('detail-confirm',label))+
   moveButton('housing','返回住房选择')+'</div></div></article>';
 }
 function bookingReceipt(){
  const move=state.pendingHousingMove,month=move.effectiveMonth;
  const date='第'+(Math.floor(month/12)+1)+'年 · 第'+(month%12+1)+'月';
  return '<article class="housing-booking-card" aria-label="已预约下月入住">'+
   '<img src="assets/pages/housing-booking-approved/'+move.key+'.png" alt="预约房型：'+esc(housingTitles[move.key])+'">'+
   '<time class="housing-booking-date'+(month===1?' housing-booking-date-printed':'')+'">'+esc(date)+'</time>'+
   '<span class="housing-booking-status">预约未扣款</span>'+
   button('housing','返回更换住房','left:3%;top:1.6%;width:30%;height:3.4%')+
   button('current-home','返回当前住房','left:8%;top:86.5%;width:84%;height:5.2%')+
   button('cancel-move','取消预约','left:8%;top:92.5%;width:84%;height:5.2%')+'</article>';
 }
 function openBookingReceipt(){
  if(housingHandoverDue())return openHousingHandover();
  return state.pendingHousingMove&&Object.hasOwn(housingTitles,state.pendingHousingMove.key)
   ?open('booking'):openHousingSelection();
 }
 function draw(){
  const active=!!page&&!!state&&!el('game').classList.contains('hidden');
  document.body.classList.toggle('painted-screen',active);
  let box=el('paintedView');if(!active){if(box)box.hidden=true;return;}
  if(!box){box=document.createElement('section');box.id='paintedView';el('game').append(box);}
  if(page==='booking'&&(!state.pendingHousingMove||!Object.hasOwn(housingTitles,state.pendingHousingMove.key)||housingHandoverDue()))page='housing';
  const labels={booking:'住房预约回执',rest:'休息安排',life:'生活安排',housing:'住房选择',detail:'住房详情'};
  box.hidden=false;box.classList.remove('painted-funded-scroll');box.setAttribute('aria-label',labels[page]);
  const roomArt=['life','rest','current'].includes(page)?window.roomArtworkForHousing?.(state.housing):null;
  if(roomArt)box.style.setProperty('--painted-room-art','url("'+roomArt+'")');
  else box.style.removeProperty('--painted-room-art');
  box.classList.toggle('painted-room-backdrop',!!roomArt);
  if(page==='booking'){
   box.innerHTML=bookingReceipt();
   box.classList.add('painted-funded-scroll');
   box.scrollTop=0;
   return;
  }
  if(page==='housing'||page==='detail'){
   box.innerHTML=page==='housing'?housingChangeCard():housingDetailCard();
   box.classList.add('painted-funded-scroll');
   return;
  }
  if(page==='current'){
   box.setAttribute('aria-label',page==='current'?'当前住房':'更换住房');
   const hasCard=page==='current'&&Object.hasOwn(currentHousingSamples,state.housing);
   if(hasCard){box.innerHTML=currentHousingCard(state.housing);box.classList.toggle('painted-funded-scroll',!!rentFunding);return;}
   rentFunding=null;
   box.innerHTML='<div class="housing-flow">'+housingPanel()+'</div>';
   return;
  }
  if(page==='rest'&&(priorityRestScheduled()||canSchedulePriorityRest())){
   const scheduled=priorityRestScheduled();
   const energy=batchEscape(String(Math.round(state.energy)));
   const free=batchEscape(String(currentCareerTime().free));
   const stats='<p><span aria-hidden="true">▰</span> 当前能量 <strong>'+energy+' / 100</strong></p>';
   box.classList.add('painted-funded-scroll');
   box.innerHTML='<article class="priority-rest-card"><h1>'+(scheduled?'已安排下月休息':'先休息一下')+'</h1>'+
    '<img src="assets/pages/priority-rest/'+(scheduled?'scheduled':'prompt')+'.webp" alt="">'+
    (scheduled?'':stats+'<p><span aria-hidden="true">▦</span> 本月剩余自由时间 <strong>'+free+' 小时</strong></p>')+
    '<p>'+(scheduled?'下月先预留 4 小时休息。':'本月时间不够，可先安排下月休息。')+'</p>'+
    '<div class="priority-rest-effects"><p><span aria-hidden="true">◷</span> '+(scheduled?'下月自由时间 −4 小时':'下月优先预留 4 小时')+'</p>'+
    '<p><span aria-hidden="true">⚡</span> 休息后能量 +4</p></div>'+
    (scheduled?stats:'<button type="button" data-painted="rest-schedule">下月优先休息</button>')+
    '<p class="priority-rest-message" role="status"></p><button type="button" data-painted="room">返回房屋</button></article>';
   return;
  }
  const teacherRest=page==='rest'&&!!window.SchoolCareer?.role(state.job);
  const chefRest=page==='rest'&&['备料厨工','厨师','副主厨','主厨'].includes(state.job);
  let html=chefRest
   ? '<img class="painted-image" src="assets/career/restaurant/chef-rest.webp" width="853" height="1844" alt="休息安排：主厨在沙发上盖着毯子休息，蓝猫睡在旁边">'
   : teacherRest
   ? '<img class="painted-image" src="assets/school-career/teacher-rest.webp" width="868" height="1742" alt="休息安排：小学教师在橄榄绿沙发上休息，柯基睡在旁边">'
   : image(page==='life'?'life-monthly-bill':page);
  const restRole=page==='rest'&&window.HospitalCareers?.roleFor(state.job);
  if(restRole==='doctor'||restRole==='nurse'){
   // Cover just the illustration above the shared status panel and controls.
   const scene=restRole==='nurse'?'nurse/rest.png':'doctor/rest.webp';
   html+='<img class="'+restRole+'-rest-scene" src="assets/career/hospital/'+scene+'" alt="" style="position:absolute;left:0;top:0;width:100%;height:46.8%;pointer-events:none">';
  }
  const doctorLife=page==='life'&&window.HospitalCareers?.roleFor(state.job)==='doctor';
  const approvedScene=page==='life'&&!doctorLife?'life-overview':null;
  if(approvedScene){
   const artFolder = page==='life' && window.SchoolCareer?.role(state.job)
    ? 'assets/school-career/review-20261211/' : 'assets/confirmed-20261128/';
   html+='<img class="painted-approved-scene painted-scene-'+approvedScene+'" src="'+artFolder+approvedScene+'.webp" alt="">';
  }
  if(page==='rest'){
   const missing=restMissing(),blockedLabel=missing.join('；').replace('不足4h','不足 4 小时');restQuote={cycle:state.month,count:monthlyRest().entries.length};
   html+=stats(page,teacherRest)
    +button('room','返回房屋',teacherRest?'left:4%;top:3.9%;width:24%;height:3.6%':'left:3%;top:2.2%;width:25%;height:4%')
    +button('rest-confirm',blockedLabel||'确认休息4小时',teacherRest?'left:11.6%;top:86.6%;width:76.6%;height:5.6%':'left:11%;top:84.7%;width:78%;height:5%',!!missing.length)
    +button('room','返回房屋',teacherRest?'left:11.6%;top:92.9%;width:76.6%;height:5.3%':'left:11%;top:90.5%;width:78%;height:5%');
   if(!teacherRest)html+='<div class="painted-preview-cover" style="left:30%;top:96%;width:40%;height:2.5%"></div>';
  }else if(page==='life'){
   html=doctorLife?'':html+patch(townCalendar(),'','painted-date')+stats(page);
   billQuote=livingBillQuote();const q=billQuote,paid=paymentReceipt();
   billFunding=q.selected&&!q.blocked?(window.EmergencyPayment?.quote(q.total)||null):null;
   if(doctorLife)html+=doctorLifeOverview(q.selected);
   else html+=patch('当前住房：'+housingName(),'left:31%;top:65.9%;width:53%;height:3%','painted-caption life-current');
   const status=q.blocked?'待交接':!q.selected?'待选住房':q.total>0?'待支付':'已支付';
   html+='<div class="life-bill" aria-live="polite"><header><strong>本月生活账单</strong><span>'+status+'</span></header><div><span>'+(livingTotal()>livingBaseAmount(state)?'基本生活及日常养护':'基本生活费')+'</span><b>'+esc(money(livingTotal()))+(q.living<=0?' · 已支付':paid.living>0?' · 待付 '+esc(money(q.living)):'')+'</b></div><div><span>'+esc(state.housing==='family'?'与家人同住 · 家用':state.housing==='own'?'自住房房贷':housingName()+'租金')+'</span><b>'+(!q.selected?'待选择':q.blocked?'待交接':esc(money(state.housingCost||0))+(q.housing<=0?' · 已支付':paid.housing>0?' · 待付 '+esc(money(q.housing)):''))+'</b></div><footer><strong>本月待付</strong><b>'+(!q.selected?'先选择住房':q.blocked?'先办理交接':esc(money(q.total)))+'</b></footer></div>';
   if(doctorLife&&billFunding)html+=fundingRows(billFunding);
   html+='<div class="life-actions">';
   if(q.selected&&!q.blocked&&q.total<=0){
    html+='<p class="life-payment-button life-payment-complete">本月已支付</p>';
   }else{
    const label=doctorLife&&billFunding?(billFunding.principal?'确认借款并支付账单':'用应急金支付账单'):q.blocked?'办理住房交接':!q.selected?'先选择住房':state.cash<q.total?'资金不足 · 查看补救':'确认支付本月生活账单';
    html+='<button type="button" class="life-payment-button" data-painted="life-confirm">'+esc(label)+'</button>';
   }
   html+='<button type="button" class="life-back-button" data-painted="room">返回房屋</button></div>';
   if(!doctorLife){
   html+=button('health','健康：治疗与康复','left:4%;top:23.5%;width:45%;height:11.5%')+button('rest','能量：安排休息','left:51%;top:23.5%;width:45%;height:11.5%')+button('activities','幸福度：生活活动','left:4%;top:35.5%;width:45%;height:12%')+button('rest','压力：放松减压','left:51%;top:35.5%;width:45%;height:12%');
   html+=button('current-home',q.selected?'查看当前住房详情':'选择住房','left:4%;top:64.3%;width:92%;height:7.6%');
   }
  }
  if(doctorLife){
   box.innerHTML='<article class="doctor-life-card" aria-label="生活">'+html+'</article>';
   return;
  }
  box.innerHTML='<div class="painted-canvas '+page+(teacherRest?' teacher-rest':'')+'">'+html+'</div>';
  if(page==='life'&&billFunding)expandFundedLife(box,billFunding);
 }
 function open(name){if(!state)return;window.hideRoom?.();clearModals();page=name;townVisible=false;el('game').classList.remove('v24-running');document.body.classList.remove('town-map');draw();}
 window.closePaintedRoomPage=close;
 window.openLifeOverview=()=>open('life');
 window.openHousingSelection=()=>open('housing');
 window.openHousingDetail=openDetail;
 el('qLife').onclick=()=>openLifeOverview();
 const roomBefore=window.openRoom;window.openRoom=function(){close();return roomBefore();};townHome=window.openRoom;
 openExtraRest=function(){if(state.health<30||isRecoveryMonth(state))return openHealthTreatment();open('rest');};
 openHousing=function(){if(window.OwnerHousing?.saleDue())return OwnerHousing.show();if(housingHandoverDue())return openHousingHandover();return livingBillQuote().selected?openCurrentHome():openHousingSelection();};el('housingBtn').onclick=openHousing;
 function openDetail(key){detailKey=key;if(!Object.hasOwn(housingTitles,key))return openHousingSelection();if(state?.housing===key)return openCurrentHome();open('detail');}
 function openCurrentHome(){
  if(window.OwnerHousing?.saleDue()||housingHandoverDue())return openHousing();
  return livingBillQuote().selected?open('current'):openHousingSelection();
 }
 function confirmRent(){
  if(window.OwnerHousing?.saleDue()||housingHandoverDue())return openHousing();
  const q=rentQuote,key=detailKey;
  if(!q||(page!=='current'&&(page!=='detail'||state.housing!==key)))return;
  const fresh=livingBillQuote();
  if(q.month!==fresh.month||q.token!==fresh.token)return draw();
  if(page==='current'&&Object.hasOwn(currentHousingSamples,state.housing)&&JSON.stringify(rentFunding)!==JSON.stringify((window.EmergencyPayment?.quote(q.housing)||null)))return draw();
  if(!rentFunding&&state.cash<q.housing)return showFundingOptions(q.housing,()=>openCurrentHome());
  confirmCurrentRent(q.month,q.token,rentFunding);draw();
 }
 function confirmLife(){
  if(window.OwnerHousing?.saleDue())return OwnerHousing.show();
  const q=livingBillQuote();if(q.blocked)return openHousingHandover();if(!q.selected)return openHousing();
  if(!billQuote||billQuote.token!==q.token||JSON.stringify(billFunding)!==JSON.stringify((window.EmergencyPayment?.quote(q.total)||null)))return draw();
  if(!billFunding&&state.cash<q.total)return showFundingOptions(q.total,openLifeOverview);
  confirmLivingBill(billQuote.month,billQuote.token,billFunding);draw();
 }
 // Native handover retains its atomic ledger and refund logic; return to the new life bill afterward.
 const handoverBefore=confirmHousingHandover;confirmHousingHandover=function(){const r=handoverBefore();if(r===true)openLifeOverview();return r;};
 const actions={'owner-home':()=>window.OwnerHousing.show(),room:()=>openRoom(),life:()=>openLifeOverview(),rest:()=>openExtraRest(),housing:()=>openHousingSelection(),'housing-list':()=>openHousingSelection(),living:()=>openTownLiving(),health:()=>openHealthTreatment(),activities:()=>el('lifestyleBtn').click(),
  'booking-receipt':openBookingReceipt,'cancel-move':()=>{cancelHousingMove();draw();},'life-confirm':confirmLife,'current-home':openCurrentHome,'rent-pay':confirmRent,'detail-confirm':()=>{const key=detailKey;if(confirmHousing(key)!==false){if(state.housing===key)openCurrentHome();else if(state.pendingHousingMove?.key===key)openBookingReceipt();else openHousingSelection();}else draw();},
  'rest-schedule':()=>{if(schedulePriorityRest())draw();else el('paintedView').querySelector('.priority-rest-message').textContent='未能安排休息，请重试。';},
  'rest-confirm':()=>{const quote=restQuote;const result=confirmExtraRest(quote.cycle,quote.count);draw();return result;},
  funding:()=>{const h=housingChoices().find(x=>x[3]===detailKey);showFundingOptions(housingQuote(h).total,()=>openDetail(detailKey),{housing:true});}
 };
 document.addEventListener('click',e=>{const b=e.target.closest('[data-painted]');if(!b||b.disabled||!page||document.querySelector('.event-active')||!el('wlDrawer').hidden)return;
  const action=b.dataset.painted;if(action!=='housing-list'&&action.startsWith('housing-')){const key=action.slice(8);openDetail(key);return;}
  if(action==='rest-confirm'||action==='detail-confirm')b.disabled=true;
  actions[action]?.();
 });
 const finishBefore=finish;finish=function(){const r=finishBefore();draw();return r;};
 const renderBefore=render;render=function(){const r=renderBefore();draw();return r;};
 const homeBefore=home;home=function(){close();return homeBefore();};
 const gameBefore=openGame;openGame=function(){close();return gameBefore();};
 for(const id of ['qOverview','qCareer','qLife','qAssets'])el(id).addEventListener('click',close,true);
})();
