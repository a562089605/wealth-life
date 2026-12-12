// Approved five-page batch, 2026-11-01. Existing finance and recovery engines remain authoritative.
(function(){
 const el=id=>document.getElementById(id),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let page=null,restQuote=null;
 let detailKey='family',billQuote=null,rentQuote=null,billFunding=null,rentFunding=null;
 const detailAssets={family:['family','family-occupied-500'],shared:['shared-reservation-900','shared-occupied-900'],studio:['studio-reservation-1400','studio-occupied-1400'],rent1:['one-bedroom-reservation-1600-inlaid','one-bedroom-occupied-1600-inlaid']};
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
 function housingName(){return ({family:'与家人同住',shared:'合租',studio:'Studio',rent1:'小公寓',own:'自住房'})[state.housing]||'尚未选择';}
 const housingTitles={family:'与家人同住',shared:'合租',studio:'Studio',rent1:'小公寓'};
 function housingArt(key){
  const name=detailAssets[key]?.[0];
  return name?'assets/pages/'+name+'-20261101.webp':window.roomArtworkForHousing(key);
 }
 const currentHousingFaces={
  family:{sample:500,bill:59.7,billHeight:15.4,change:77.6,back:88.2},
  shared:{sample:900,bill:60.5,billHeight:13.5,roommate:74.7,change:80.6,back:89.5},
  studio:{sample:1400,bill:60.7,billHeight:14.8,change:77.8,back:88.4},
  rent1:{sample:1600,bill:60.7,billHeight:14.8,change:77.8,back:88.4}
 };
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
  const art='assets/pages/current-housing-20261209/'+kind+'.png';
  const shared=kind==='shared';
  const roommate=state.roommate;
  const roomRow=shared?'<div class="funded-roommate"><span>'+esc(roommate?'舍友 · '+roommate.name:'舍友')+'</span>'+(roommate?'<span>亲密度 '+esc(roommate.affinity)+'/100</span>':'')+'</div>':'';
  return '<article class="painted-funded-page housing-funded-page'+(shared?' housing-funded-shared':'')+'" aria-label="当前住房 · '+esc(housingName())+'">'+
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
  const pay=canvas.querySelector('.life-payment-button');
  const back=canvas.querySelector('[data-painted="room"]');
  const wrapper=document.createElement('article');wrapper.className='painted-funded-page life-funded-page';
  const crop=document.createElement('div');crop.className='funded-life-art';
  const footer=document.createElement('div');footer.className='funded-life-footer';
  crop.append(canvas);
  bill.insertAdjacentHTML('beforeend',fundingRows(funding));
  pay.textContent=funding.principal?'确认借款并支付账单':'用应急金支付账单';
  footer.append(pay,back);
  wrapper.append(crop,bill,footer);
  box.append(wrapper);
  box.classList.add('painted-funded-scroll');
 }
 function currentHousingCard(kind,face){
  const q=rentQuote=livingBillQuote();
  const expense=kind==='family'?'家用':'房租';
  const name=housingName();
  const amount=state.housingCost||0;
  rentFunding=q.selected&&!q.blocked?(window.EmergencyPayment?.quote(q.housing)||null):null;
  if(rentFunding)return fundedHousing(kind,q,rentFunding);
  const printed=q.housing<=0&&amount===face.sample;
  const status=q.housing>0
   ? '<button type="button" data-painted="rent-pay">交本月'+expense+' · '+esc(money(q.housing))+'</button>'
   : '<div role="status">✓ 本月'+expense+'已支付</div>';
  const roommate=state.roommate;
  const roommateRow=kind==='shared'
   ? '<div class="housing-card-roommate" style="top:'+face.roommate+'%">'+(roommate
      ? '<span>舍友 · '+esc(roommate.name)+'</span><span>亲密度 '+esc(roommate.affinity)+'/100</span>'
      : '')+'</div>'
   : '';
  return '<article class="painted-canvas housing-current-card" aria-label="当前住房 · '+esc(name)+'">'+
   '<img class="painted-image" src="assets/pages/current-housing-20261209/'+kind+'.png" width="1024" height="1536" alt="">'+
   '<section class="housing-card-bill'+(printed?' housing-card-bill-printed':'')+'" style="top:'+face.bill+'%;height:'+face.billHeight+'%">'+
   '<div class="housing-card-amount"><span>本月'+expense+'</span><strong>'+esc(money(amount))+'</strong></div>'+status+'</section>'+
   roommateRow+
   button('housing-list','更换住房','left:4%;width:92%;top:'+face.change+'%;height:8%')+
   button('life','返回生活','left:4%;width:92%;top:'+face.back+'%;height:8%')+'</article>';
 }
 function housingPanel(list){
  const kind=state.housing, q=rentQuote=livingBillQuote();
  const action=(id,label,cls='')=>'<button type="button" class="'+cls+'" data-painted="'+id+'">'+esc(label)+'</button>';
  if(list){
   const options=Object.entries(housingTitles).filter(([key])=>key!==kind);
   return '<h1>更换住房</h1><div class="housing-alternatives">'+options.map(([key,name])=>
    '<button type="button" data-painted="housing-'+key+'"><span class="housing-thumbnail" style="background-image:url('+(key==='rent1'?housingArt(key):window.confirmedFinanceArt?.url('housing-change-'+key)||housingArt(key))+')"></span><strong>'+esc(name)+'</strong><span aria-hidden="true">›</span></button>'
   ).join('')+'</div>'+(window.OwnerHousing&&kind!=='own'?action('owner-home',state.pendingHomePurchase?'查看自住房入住预约':'查看自住房'):'')+action('current-home','返回当前住房');
  }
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
 function sharedReservation(){
  const choice=housingChoices().find(option=>option[3]==='shared'),q=housingQuote(choice);
  const booked=state.pendingHousingMove?.key==='shared',short=state.cash<q.total;
  const total=q.first?q.total:q.monthly+q.deposit;
  const label=booked?'已预约下月入住':q.scheduled?'预约下月入住':'确认入住';
  const action=(id,title,cls='',disabled=false)=>'<button type="button" class="'+cls+'" data-painted="'+id+'"'+(disabled?' disabled':'')+'>'+esc(title)+'</button>';
  return '<article class="shared-reservation-page" aria-label="合租 · 自己的房间，共享生活空间"><div class="shared-reservation-content">'+
   '<h2>住房费用</h2><strong class="shared-monthly-rent">'+esc(money(q.monthly))+' / 月</strong>'+
   '<dl><div><dt>押金</dt><dd>'+esc(money(q.deposit))+'</dd></div><div><dt>搬入时合计</dt><dd>'+esc(money(total))+'</dd></div></dl>'+
   (booked?action('cancel-move','已预约下月入住 · 取消预约','shared-reservation-note'):'<p class="shared-reservation-note">'+(q.scheduled?'下月搬入 · 预约不扣款':'确认后入住')+'</p>')+
   (short?'<p role="status">可用现金不足，尚需 '+esc(money(q.total-state.cash))+'</p>'+action('funding','筹措住房资金'):'')+
   action('detail-confirm',label,'shared-reservation-primary',booked||short)+
   action('housing','返回住房选择')+'</div></article>';
 }
 function draw(){
  const active=!!page&&!!state&&!el('game').classList.contains('hidden');
  document.body.classList.toggle('painted-screen',active);
  let box=el('paintedView');if(!active){if(box)box.hidden=true;return;}
  if(!box){box=document.createElement('section');box.id='paintedView';el('game').append(box);}
  const labels={rest:'休息安排',life:'生活安排',housing:'住房选择',detail:'住房详情'};
  box.hidden=false;box.classList.remove('painted-funded-scroll');box.setAttribute('aria-label',labels[page]);
  const roomArt=['life','rest','current'].includes(page)?window.roomArtworkForHousing?.(state.housing):null;
  if(roomArt)box.style.setProperty('--painted-room-art','url("'+roomArt+'")');
  else box.style.removeProperty('--painted-room-art');
  box.classList.toggle('painted-room-backdrop',!!roomArt);
  if(page==='current' || (page==='housing' && livingBillQuote().selected)){
   box.setAttribute('aria-label',page==='current'?'当前住房':'更换住房');
   const face=page==='current'&&Object.hasOwn(currentHousingFaces,state.housing)?currentHousingFaces[state.housing]:null;
   if(face){box.innerHTML=currentHousingCard(state.housing,face);box.classList.toggle('painted-funded-scroll',!!rentFunding);return;}
   rentFunding=null;
   box.innerHTML='<div class="housing-flow'+(page==='current'&&state.housing==='family'?' housing-family-current':'')+'">'+housingPanel(page==='housing')+'</div>';
   return;
  }
  const current=state.housing===detailKey;
  if(page==='detail'&&detailKey==='shared'&&!current){box.innerHTML=sharedReservation();return;}
  const teacherRest=page==='rest'&&!!window.SchoolCareer?.role(state.job);
  const chefRest=page==='rest'&&['备料厨工','厨师','副主厨','主厨'].includes(state.job);
  let html=chefRest
   ? '<img class="painted-image" src="assets/career/restaurant/chef-rest.webp" width="853" height="1844" alt="休息安排：主厨在沙发上盖着毯子休息，蓝猫睡在旁边">'
   : teacherRest
   ? '<img class="painted-image" src="assets/school-career/teacher-rest.webp" width="868" height="1742" alt="休息安排：小学教师在橄榄绿沙发上休息，柯基睡在旁边">'
   : image(page==='life'?'life-monthly-bill':page==='detail'?detailAssets[detailKey][current?1:0]:page);
  const approvedScene=page==='life'?'life-overview':page==='detail'&&detailKey==='rent1'?'housing-apartment-detail':null;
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
   html+=patch(townCalendar(),'','painted-date')+stats(page);
   billQuote=livingBillQuote();const q=billQuote,paid=paymentReceipt();
   billFunding=q.selected&&!q.blocked?(window.EmergencyPayment?.quote(q.total)||null):null;
   html+=patch('当前住房：'+housingName(),'left:31%;top:65.9%;width:53%;height:3%','painted-caption life-current');
   const status=q.blocked?'待交接':!q.selected?'待选住房':q.total>0?'待支付':'已支付';
   html+='<div class="life-bill" aria-live="polite"><header><strong>本月生活账单</strong><span>'+status+'</span></header><div><span>'+(livingTotal()>livingBaseAmount(state)?'基本生活及日常养护':'基本生活费')+'</span><b>'+esc(money(livingTotal()))+(q.living<=0?' · 已支付':paid.living>0?' · 待付 '+esc(money(q.living)):'')+'</b></div><div><span>'+esc(state.housing==='family'?'与家人同住 · 家用':state.housing==='own'?'自住房房贷':housingName()+'租金')+'</span><b>'+(!q.selected?'待选择':q.blocked?'待交接':esc(money(state.housingCost||0))+(q.housing<=0?' · 已支付':paid.housing>0?' · 待付 '+esc(money(q.housing)):''))+'</b></div><footer><strong>本月待付</strong><b>'+(!q.selected?'先选择住房':q.blocked?'先办理交接':esc(money(q.total)))+'</b></footer></div>';
   if(q.selected&&!q.blocked&&q.total<=0){
    html+='<p class="life-payment-button life-payment-complete">本月已支付</p>';
   }else{
    const label=q.blocked?'办理住房交接':!q.selected?'先选择住房':state.cash<q.total?'资金不足 · 查看补救':'确认支付本月生活账单';
    html+='<button type="button" class="life-payment-button" data-painted="life-confirm">'+esc(label)+'</button>';
   }
   html+=button('health','健康：治疗与康复','left:4%;top:23.5%;width:45%;height:11.5%')+button('rest','能量：安排休息','left:51%;top:23.5%;width:45%;height:11.5%')+button('activities','幸福度：生活活动','left:4%;top:35.5%;width:45%;height:12%')+button('rest','压力：放松减压','left:51%;top:35.5%;width:45%;height:12%');
   html+=button('current-home',q.selected?'查看当前住房详情':'选择住房','left:4%;top:64.3%;width:92%;height:7.6%')+button('room','返回房屋','left:35%;top:95%;width:30%;height:3.5%');
  }else if(page==='housing'){
   html+=button('life','返回生活','left:3%;top:2%;width:25%;height:3.6%');
   for(const [key,name,y] of [['family','与家人同住',26],['shared','合租',41.6],['studio','Studio',57.4],['rent1','小公寓',73.1]]){
    html+=patch(name,'top:'+(y+1.9)+'%','housing-option-title');
    html+=button('housing-'+key,'查看'+name+'详情','left:4%;top:'+y+'%;width:92%;height:14.1%');
   }
   html+='<div class="painted-preview-cover housing-rule-cover" aria-hidden="true"></div>';
   if(window.OwnerHousing)html+='<button type="button" class="owner-housing-entry" data-painted="owner-home">'+
    (state.housing==='own'?'我的自住房':state.pendingHomePurchase?'查看自住房入住预约':'查看自住房')+'</button>';
   if(state.pendingHousingMove)html+=button('cancel-move','已预约次月入住'+(state.pendingHousingMove.key==='rent1'?'小公寓':state.pendingHousingMove.name)+' · 取消预约','left:19%;top:88.8%;width:62%;height:3.4%');
   html+=button('life','返回生活','left:28%;top:92.2%;width:45%;height:5%');
  }else if(page==='detail'){
   const h=housingChoices().find(x=>x[3]===detailKey),q=housingQuote(h),occupied=q.current;
   const family=detailKey==='family',studio=detailKey==='studio';
   if(detailKey==='rent1')html+='<span class="housing-printed-rent">小公寓</span>';
   const booked=state.pendingHousingMove?.key===detailKey;
   const label=occupied?'更换住房':booked?'已预约下月入住':q.scheduled?'预约下月入住':'确认入住';
   const monthlyTop=family?(occupied?76:75.1):studio?(occupied?75.8:74.5):76;
   const printedRent={family:500,shared:900,studio:1400,rent1:1600}[detailKey];
   const monthlyLabel=money(q.monthly)+' / 月';
   html+=q.monthly===printedRent&&(!family||occupied)
    ?'<span class="housing-printed-rent">'+esc(monthlyLabel)+'</span>'
    :patch(monthlyLabel,'top:'+(monthlyTop-.55)+'%','housing-detail-rent');
   const bill=rentQuote=occupied?livingBillQuote():null;
   if(!family){
    const detailsTop=studio?82.4:83.2,deposit=occupied?heldHousingDeposit():q.deposit;
    const total=q.first?q.total:q.monthly+q.deposit;
    html+=deposit===printedRent
     ?'<span class="housing-printed-rent">'+esc((occupied?'押金已缴 ':'押金 ')+money(deposit))+'</span>'
     :patch(money(deposit),'top:'+(occupied?83.3:detailsTop)+'%','housing-deposit-value');
    if(!occupied)html+=total===2*printedRent
     ?'<span class="housing-printed-rent">'+esc('搬入时合计 '+money(total))+'</span>'
     :patch(money(total),'left:53%;top:'+detailsTop+'%;width:23%;height:3.1%','housing-small');
   }
   rentFunding=null;
   if(bill){
    const placement=family?' housing-payment-family':' housing-payment-compact';
    const statusClass='housing-payment-status'+placement;
    if(bill.blocked||bill.housing>0){
     const paymentLabel=bill.blocked?'查看住房交接':(family?'交本月家用':'交本月房租')+' · '+money(bill.housing);
     html+='<button type="button" class="'+statusClass+'" data-painted="rent-pay" aria-label="'+esc(paymentLabel)+'">'+esc(paymentLabel)+'</button>';
    }else{
     html+='<div class="'+statusClass+' is-paid" role="status"><span aria-hidden="true">✓</span> '+(family?'本月家用已支付':'本月住房已支付')+'</div>';
    }
   }
   const primaryTop=family&&!occupied?84.2:studio?88.5:occupied?88.5:90.2;
   const secondaryTop=family&&!occupied?91:studio?94:occupied?94:95;
   // Occupied artwork already prints 更换住房; only changing booking/confirmation labels need a caption.
   if(!occupied)html+=patch(label,'left:23%;top:'+(primaryTop+.5)+'%;width:54%;height:3.7%','painted-button-caption');
   html+=button(occupied?'housing':'detail-confirm',label,'left:18%;top:'+primaryTop+'%;width:64%;height:5.3%',!occupied&&(booked||state.cash<q.total));
   html+=button(occupied?'life':'housing',occupied?'返回生活':'返回住房选择','left:18%;top:'+secondaryTop+'%;width:64%;height:4.5%');
   html+=button(occupied?'life':'housing',occupied?'返回生活':'返回住房选择','left:3%;top:2%;width:31%;height:3.8%');
   if(!occupied&&!family){const note=booked?'已预约下月入住 · 取消预约':q.scheduled?'下月搬入 · 预约不扣款':'确认后入住';
    html+=patch(note,'left:27%;top:'+(studio?86.1:87.3)+'%;width:46%;height:2.2%','painted-caption');
    if(booked)html+=button('cancel-move','取消预约','left:25%;top:'+(studio?85.3:86.5)+'%;width:50%;height:3%');
   }
   if(!occupied&&family&&booked)html+=button('cancel-move','取消预约','left:30%;top:81%;width:40%;height:3%');
   if(!occupied&&state.cash<q.total)html+='<div class="painted-alert" role="status">可用现金不足，尚需 '+esc(money(q.total-state.cash))+'</div>'+button('funding','筹措住房资金','left:18%;top:79%;width:64%;height:4%');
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
 function openDetail(key){detailKey=key;if(!detailAssets[key])return openHousingSelection();open('detail');}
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
  if(page==='current'&&currentHousingFaces[state.housing]&&JSON.stringify(rentFunding)!==JSON.stringify((window.EmergencyPayment?.quote(q.housing)||null)))return draw();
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
  'cancel-move':()=>{cancelHousingMove();draw();},'life-confirm':confirmLife,'current-home':openCurrentHome,'rent-pay':confirmRent,'detail-confirm':()=>{const key=detailKey;if(confirmHousing(key)!==false){if(state.housing===key)openCurrentHome();else openHousingSelection();}else draw();},
  'rest-confirm':()=>{const quote=restQuote;const result=confirmExtraRest(quote.cycle,quote.count);draw();return result;},
  funding:()=>{const h=housingChoices().find(x=>x[3]===detailKey);showFundingOptions(housingQuote(h).total,()=>openDetail(detailKey));}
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
