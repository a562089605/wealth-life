// Approved images and real accessible controls for explicitly saved cards, never an automatic selector.
(function(){'use strict';const C=RelationshipLifeCards;let active=null;
 const current=()=>state?.town?.movement?.relationshipLifeCard;
 const waiting=()=>{const r=current();return r&&['pending','followup'].includes(r.status)&&r.month===state.month&&!state.town.movement.resolved;};
 const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e;};
 const redraws={
  'manager-care':'经理察觉你最近有些疲惫，问你要不要聊聊。',
  'manager-experience':'午休时，经理和同事们聊起刚入行时的趣事和经验。',
  'manager-tasting':'店里正在试做新饮品，经理请你试喝并提点意见。',
  'manager-bonus':'经理把奖金递给你，感谢你最近的努力。',
  'manager-pickup':'店里临时缺货，经理问你能不能去附近取货。全程算额外工作。',
  'manager-extra-shifts':'店里最近人手紧，经理问你能不能多上5天班，其中3天是周末、2天是平日。',
  'moving-meal':'搬完家后，同事请你一起吃顿饭，感谢你来帮忙。',
 };
 const managerArtBoxes={
  'manager-care':[[3,51.8,94,20.4],[3,73,94,23]],
  'manager-experience':[[3,52,94,20],[3,73,94,24]],
  'manager-tasting':[[3,59,94,22.6],[3,82.4,94,16.8]],
  'manager-bonus':[[3,89,94,10]],
  'manager-pickup':[[3,53,94,32],[3,87,94,9]],
  'manager-extra-shifts':[[3,51,94,38],[3,90,94,8]]
 };
 const schoolRelationshipGBoxes={
  'school-coworker-duty':[[3,62,93,16],[3,79,93,19]],
  'school-coworker-window':[[3,61,94,17.5],[3,80,94,18]],
  'school-coworker-basketball':[[3,60,93,17],[3,79,93,19]],
  'school-coworker-umbrella':[[3,71.5,94,24]],
  'school-coworker-carpool':[[3,62.5,94,10]],
  'school-director-late':[[3,58.5,93,18],[3,78,93,19]],
  'school-director-minutes':[[3,70,93,27]],
  'school-director-talk':[[3,61.5,93,16.5],[3,79.5,93,18]],
  'school-director-method':[[3,62.5,93,16],[3,80,93,18]],
  'school-director-lesson':[[3,60,93,18],[3,79,93,19]]
 };
 const schoolConfirmedBoxes={
  'school-classmate-morning':[[2,62.24,96,17.38],[2,80.92,96,16.86]],
  'school-classmate-comedy':[[2,62.24,96,17.38],[2,80.92,96,16.86]],
  'school-coworker-window':[[2,62.24,96,17.38],[2,80.92,96,16.86]],
  'school-director-late':[[2,52.07,96,21.81],[2,75.54,96,21.81]],
  'school-director-method':[[2,52.07,96,21.81],[2,75.54,96,21.81]],
  'school-director-minutes':[[2,67.89,96,28.22]],
  'school-director-talk':[[2,52.07,96,21.81],[2,75.54,96,21.81]],
  'school-director-lesson':[[2,50.89,96,22.39],[2,74.98,96,22.31]],
  'school-lead-grade-support':[[2,59.51,96,18.46],[2,79.37,96,18.39]],
  'school-lead-feedback':[[2,57.21,96,19.44],[2,78.12,96,19.51]],
  'school-lead-district-resources':[[2,57.21,96,19.44],[2,78.12,96,19.51]]
 };
 const unavailableSchoolRelationshipArt=new Set();
 const managerEffects=['hours','energy','intimacy','happiness','stress','cash'];
 const doctorCoworkerCards={
  'coworker-job':{
   title:'社区健康讲座',
   story:'一位关系不错的同事联系你，他认识的社区中心正在筹办一场健康科普讲座，想邀请你去做分享，并提供一笔讲课报酬。',
   labels:['好啊，我去试试！','最近没空，谢谢你想着我。'],
   boxes:[[2,59.5,96,25.6],[2,86.5,96,11.5]]
  },
  'moving-meal':{
   title:'同事的答谢',
   story:'忙完了家里的事，同事特意给你带来了一份热腾腾的晚餐：“今天多亏有你，这顿我请！”',
   labels:['那我就不客气啦！'],
   boxes:[[2,66.8,96,31.8]]
  },
  'coworker-bookshelf':{
   title:'同事请你帮忙顶班',
   story:'同事家里临时有急事，想请你帮忙顶半天班。他有些不好意思地问：“今天能不能麻烦你替我顶一下？”',
   labels:['没问题，你先去忙吧！','抱歉，我今天也有安排。'],
   boxes:[[2,59.3,96,26],[2,86.6,96,11.6]]
  },
  'coworker-chat':{
   story:'忙碌了一整天，刚交完班，同事笑着叫住了你：“医院附近新开了家餐厅，要不要一起去尝尝？”',
   labels:['好啊，一起去！','今天有点累，下次吧。'],
   boxes:[[2,61.9,96,24],[2,87,96,11]]
  },
  'coworker-snack':{
   title:'同事的及时相助',
   story:'今天的工作格外繁忙。正当你忙得不可开交时，同事主动走了过来：“有什么我能帮忙的吗？”',
   labels:['来得正好，麻烦你了！'],
   boxes:[[1.5,66.4,97,32.4]]
  }
 };
 const chefClassmateBoxes={
  'classmate-library':[[2.8,59.7,94,24.5],[2.6,85.5,94.8,11.6]],
  'classmate-notes':[[2.5,64.3,95,32.2]],
  'classmate-presentation':[[2.5,59.5,94.5,24.7],[2,86,95.5,11]],
  'classmate-snack':[[2.5,59.5,95,29],[2,89.4,96,9.5]],
  'classmate-plan':[[2.6,54.7,94.8,30.2],[2.6,87.1,94.8,9.2]]
 };
 const chefCoworkerBoxes={
  'coworker-chat':[[2,55,96,34.5],[2.5,90.4,95,7.4]],
  'coworker-snack':[[2,64,96,34]],
  'coworker-bookshelf':[[2,61,96,26.6],[2.5,88.6,95,9]],
  'coworker-order':[[2,60,96,28],[2.5,88.7,95,8.9]],
  'coworker-job':[[2,58.4,96,29.6],[2.5,88.8,95,8.8]]
 };
 const coworkerArtBoxes={
  'coworker-chat':[[2.2,55.2,95.6,34],[2.4,90.4,95.2,7.7]],
  'coworker-snack':[[2.2,64,95.6,33.5]],
  'coworker-bookshelf':[[2.2,64.4,95.6,22.3],[2.4,88.1,95.2,8.7]],
  'coworker-order':[[2.2,60.2,95.6,27.4],[2.4,89,95.2,8]],
  'coworker-job':[[2.2,58.7,95.6,29.1],[2.4,89,95.2,8.2]]
 };
 const petfriendArtBoxes={
  'petfriend-chat':[[2.2,53.7,95.6,25.2],[2.4,80.2,95.2,17.5]],
  'petfriend-organizer':[[2.2,60,95.6,37.7]],
  'petfriend-shop':[[2.2,53.7,95.6,25.2],[2.4,80.2,95.2,17.5]],
  'petfriend-late':[[2.2,53.7,95.6,25.2],[2.4,80.2,95.2,17.5]],
  'petfriend-job':[[2.2,53.7,95.6,25.2],[2.4,80.2,95.2,17.5]]
 };
 const regularArtBoxes={
  'regular-oat-meet':[[2.2,62.5,95.6,24.2],[2.4,87.9,95.2,9.6]],
  'regular-oat-taste':[[2.2,62.5,95.6,24.2],[2.4,87.9,95.2,9.6]],
  'regular-americano-meet':[[2.2,62.5,95.6,24.2],[2.4,87.9,95.2,9.6]],
  'regular-americano-peach':[[2.2,65.8,95.6,20.9],[2.4,87.9,95.2,9.6]],
  'regular-americano-bread':[[2.2,74,95.6,23.7]]
 };
 const mentorStories={
  'teacher-01-after-class-question':'下课后，你对学校管理案例还有一点疑问。导师正在收讲义，你想趁这会儿问清楚。',
  'teacher-02-assignment-encouragement':'导师把批改后的课程报告递给你。页边写着：「这次的分析比之前清楚多了，继续保持。」',
  'teacher-03-revise-assignment':'导师在研究初稿上圈出了几处论据不足的地方，请你修改后再交给她看看。',
  'teacher-04-campus-lecture':'导师转来一场教育研究讲座，正好和你最近读的内容有关。她也会去，散场后可以一起聊聊。',
  'school-recommendation':'导师得知一所小学正在招聘，觉得你的教学经验合适，主动写了一封推荐信。',
  'school-hired':'你收到了新学校的录取通知。下个月起，你将在新学校担任同级岗位，基础工资提高 10%。',
 };
 const teacherStories={
  "teacher-01-after-class-question":"下课后，你对刚才讲的一处内容还有些疑惑。老师正在整理讲义，还没有离开。",
  "teacher-02-assignment-encouragement":"你拿回批改后的作业，看到老师在旁边写了一句：“这次的思路比之前清楚了，继续保持。”",
  "teacher-03-revise-assignment":"作业发回来了，老师圈出了几处问题，还留了句话：“这部分再想想，改好后可以再交给我看看。”",
  "teacher-04-campus-lecture":"老师转发了一场校园公开讲座，主题让你有些兴趣。老师也会到场，你看看时间，正好可以安排。",
  "teacher-05-manager-introduction":"老师联系你：“你的一位师兄开了家咖啡店，正在找店长。你有兴趣的话，我帮你介绍，你们先聊聊。”"
 };
 const metricArt={
  hours:'assets/hobby-review/stat-time.webp',
  cash:'assets/hobby-review/stat-cost.webp',
  energy:'assets/hobby-review/stat-energy.webp',
  intimacy:'assets/approved-skills/leaf.webp',
  happiness:'assets/hobby-review/stat-happiness.webp',
  stress:'assets/hobby-review/stat-stress.webp'
 };
 function drawOption(button,q,def,teacherStyle){
  button.append(el('span',q.label,'relationship-redraw-label'));
  const fields=[
   ['hours','◷','自由时间','小时'],['cash','🪙',def.payMode==='pickup'?'额外工资':def.payMode==='shifts'?'工资＋小费':def.incomeKind==='bonus'?'奖金':q.cash>0?'报酬':'现金',''],
   ['energy','⚡','能量',''],['intimacy','🌿',(def.role==='教师'||def.schoolCoworker||def.schoolClassmate||def.schoolDirector||def.schoolSupervisorJob)?'亲密度':def.role+'亲密度',''],['happiness','♥','幸福度',''],
   ['stress','☁','压力',''],['observationXP','🩺','病情观察',' XP'],['instruction','📋','教学设计',' XP'],['communication','💬','沟通协调',' XP'],['administration','📋','学校管理',' XP'],['careCoupons','🎟','护理券','张']
  ].filter(([key])=>q[key]);
  if(fields.length){
   const effects=el('span',null,'relationship-redraw-effects');
   effects.dataset.count=fields.length;
   for(const [key,icon,label,unit] of fields){
    const value=key==='hours'?-q[key]:q[key];
    const metric=el('span',null,'relationship-redraw-metric'),mark=el('span',icon,'relationship-redraw-icon '+key),copy=el('span',null,'relationship-redraw-effect-text');
    mark.setAttribute('aria-hidden','true');
    const iconArt=teacherStyle?'assets/relationships/teacher-icons/'+key+'.svg':metricArt[key];
    if(iconArt){
     const iconImage=el('img');
     iconImage.src=iconArt;iconImage.alt='';mark.replaceChildren(iconImage);
    }
    const amount=el('strong',(value<0?'−':'+')+(key==='cash'?priceText(Math.abs(value)):Math.abs(value)));
    if(unit)amount.append(el('small',unit));
    copy.append(el('span',label),amount);metric.append(mark,copy);effects.append(metric);
   }
   button.append(effects);
  }
  if(q.lessonXP)button.append(el('span','次月完成'+(q.lessonHours?'备课（自由时间 −1 小时）':'听课')+'后，教学设计 +'+q.lessonXP+' XP','relationship-redraw-note'));
  if(q.commuteSaving)button.append(el('span','次月起，每月通勤支出 −$'+q.commuteSaving+'（永久）','relationship-redraw-note'));
  if(q.newRegular)button.append(el('span','熟客加入关系网','relationship-redraw-note'));
 }
 function close(){active?.remove();active=null;document.body.classList.remove('relationship-card-open');}
 const canOpen=()=>!!state&&!state.requiredIncident&&!state.gameOver?.final&&!unfinishedTreatment()&&!healthTreatmentKind(state.health)&&!isRecoveryMonth(state);
 function showTrainingRewards(canvas,img,r,person){
  const [a,b]=r.quotes.map(q=>C.trainingQuote(state,person,q));
  const {observation,handoff,coordination}=a.trainingGains;
  const xp=n=>n?'+'+n+' XP':'已满级';
  const reward=n=>n?'+'+n:'已满';
  img.alt=r.title+'。'+r.story+a.label+'，病情观察'+xp(observation)+'，护理交接'+xp(handoff)+'，当班协调'+xp(coordination)+'，幸福度'+reward(a.happiness)+'。'+b.label+'，上司亲密度'+reward(b.intimacy)+'，幸福度'+reward(b.happiness)+'。';
  // Locations in the approved 1060 × 1484 illustration. Leave unchanged values printed.
  function field(left,width,text,lower=false){
   const span=el('span',text,'training-reward'+(lower?' lower':''));
   span.style.left=left/10.6+'%';
   span.style.width=width/10.6+'%';
   span.setAttribute('aria-hidden','true');
   canvas.append(span);
  }
  if(observation!==20)field(55,210,xp(observation));
  if(handoff!==20)field(305,210,xp(handoff));
  if(coordination!==20)field(558,210,xp(coordination));
  if(a.happiness!==5)field(819,166,reward(a.happiness));
  if(b.intimacy!==3)field(454,101,reward(b.intimacy),true);
  if(b.happiness!==3)field(892,105,reward(b.happiness),true);
 }
 const schoolReviewArt='assets/relationships/school-reviewed/';
 const schoolReviewChoices={
  'school-classmate-credit':['继续'],
  'school-classmate-seat':['继续'],
  'school-classmate-paper':['继续'],
  'school-coworker-duty':['和她换班','照常值日'],
  'school-coworker-basketball':['一起打球','这次先不去'],
  'school-coworker-umbrella':['继续'],
  'school-coworker-carpool':['继续']
 };
 const schoolReviewEffects=[
  ['hours','自由时间','assets/shift-map-20261208/time.webp'],
  ['energy','能量','assets/shift-map-20261208/energy.webp'],
  ['cash','奖金','assets/hobby-review/stat-cost.webp'],
  ['intimacy','亲密度',schoolReviewArt+'intimacy.webp'],
  ['happiness','幸福度',schoolReviewArt+'happiness.webp'],
  ['stress','压力','assets/shift-map-20261208/stress.webp'],
  ['commuteSaving','每月通勤支出','assets/hobby-review/stat-cost.webp']
 ];
 function schoolReviewedCard(wrap,r,def,title){
  wrap.classList.add('school-relationship-wrap');
  const card=SchoolMapCards.compactCard(wrap,'关系生活卡 · '+def.role,title,
   r.story||def.story,r.kind,schoolReviewArt+r.kind.slice('school-'.length)+'.webp');
  const story=card.querySelector('.school-story');
  story.replaceChildren(...story.textContent.split(/\n{2,}/).map(copy=>el('span',copy)));
  if(def.minIntimacy){
   const text=def.oncePerSave?'与这位同学的亲密度达到 '+def.minIntimacy+' 才可触发 · 每个存档限领一次':
    '亲密度 ≥'+def.minIntimacy+' · 每个存档限一次';
   const note=el('p',text,'school-relationship-note');
   if(def.oncePerSave)story.after(note);
   else story.before(note);
  }
  return card;
 }
 function schoolReviewedOption(button,q,caption,kind){
  button.className='school-option';
  button.append(el('small',q.label));
  const effects=el('span',null,'school-effects');
  for(const [key,label,asset] of schoolReviewEffects){
   if(!q[key])continue;
   const row=el('span',null,'school-effect'),icon=el('img');
   icon.src=asset;icon.alt='';icon.className='school-effect-icon';
   const value=el('span',null,'school-value');
   const sign=key==='hours'||key==='commuteSaving'||q[key]<0?'−':'+';
   const amount=key==='cash'?priceText(Math.abs(q.cash)):
    key==='commuteSaving'?'$'+q[key]:Math.abs(q[key])+(key==='hours'?'小时':'');
   value.append(el('span',label),el('strong',sign+amount));row.append(icon,value);
   if(kind==='school-coworker-basketball'&&key==='happiness')effects.prepend(row);
   else effects.append(row);
  }
  effects.dataset.count=effects.childElementCount;
  if(effects.childElementCount)button.append(effects);
  if(q.commuteSaving)button.append(el('small','次月起生效 · 永久','school-relationship-timing'));
  button.append(SchoolMapCards.compactChoice(caption,kind));
 }

 const nurseMentorScenes={
  'teacher-01-after-class-question':[1,'。老师','。\n老师'],
  'teacher-02-assignment-encouragement':[2,'：“','：\n“'],
  'teacher-03-revise-assignment':[3,'还留了句话：','还留了句话：\n'],
  'teacher-04-campus-lecture':[4,'兴趣。','兴趣。\n']
 };
 function nurseMentorCard(canvas,title,story,[scene,phrase,lines]){
  canvas.className='nurse-mentor-card';
  canvas.dataset.scene=scene;
  const picture=el('img');
  picture.alt='';
  picture.src='assets/career/hospital/nurse/mentor-cards/'+scene+'.webp';
  canvas.append(el('div','关系生活卡 · 导师','mt-tag'),el('h2',title),picture,el('p',story.replace(phrase,lines)));
  for(const x of ['left','right'])for(const y of ['top','bottom']){
   const corner=el('i',null,'corner');
   corner.style[x]=corner.style[y]='0';
   corner.style.transform='scale('+(x==='left'?1:-1)+','+(y==='top'?1:-1)+')';
   canvas.append(corner);
  }
 }
 function nurseMentorOption(button,q,index){
  button.className=index?'later':'ask';
  const effects=el('span',null,'effects');
  for(const [icon,label,value,unit=''] of [
   ['time','自由时间',-q.hours,'小时'],['energy','能量',q.energy],
   ['bond','导师亲密度',q.intimacy],['joy','幸福度',q.happiness],['pressure','压力',q.stress]
  ]){
   if(!value)continue;
   const item=el('span',label,'effect '+icon);
   item.append(el('strong',(value>0?'+':'−')+Math.abs(value)+unit));
   effects.append(item);
  }
  if(!effects.childElementCount){button.textContent=q.label;return;}
  button.append(el('span',q.label,'caption'),effects);
 }
 // Approved doctor art replaces only the illustration. Keep the original
 // canvas, live labels, saved quotes, button hit areas and overtime strips.
 const doctorScenes={
  'coworker-chat':[1,.25,53],
  'coworker-snack':[1,50,56],
  'coworker-birthday':[1,99.75,49],
  'coworker-job':[2,.25,49],
  'coworker-bookshelf':[2,50,50],
  'moving-meal':[2,99.75,59],
  'manager-care':[3,.25,49],
  'manager-experience':[3,50.4,49],
  'manager-bonus':[3,99.75,50],
  'manager-lecture':[4,.35,50],
  'manager-leave':[4,99.65,56]
 };
 function addDoctorScene(canvas,art){
  const match=/^assets\/career\/hospital\/doctor\/([a-z-]+)\.png$/.exec(art);
  const scene=match&&doctorScenes[match[1]];
  if(!scene)return;
  const [sheet,position,height]=scene;
  const layer=el('span',null,'doctor-relationship-scene');
  layer.setAttribute('aria-hidden','true');
  layer.style.cssText='position:absolute;pointer-events:none;left:1%;width:98%;top:3px;border-radius:15px 15px 0 0;'+
   'mask-image:linear-gradient(black 92%,transparent);height:'+height+'cqw;'+
   'background:url(assets/career/hospital/doctor/q-scenes/'+sheet+'.webp) center '+position+'% / 100% '+(sheet===4?201.5:302)+'% no-repeat';
  canvas.append(layer);
 }
 function estateFace(node,wrap,canvas,r,options){
  node.classList.add('estate-overlay');
  wrap.className='estate-frame';
  canvas.className='estate-card';
  if(r.estatePeer)canvas.classList.add('estate-peer');
  const tag=el('header'),art=el('div',null,'estate-art');
  const face=r.status==='followup'?r.followup:r;
  tag.append(el('b','关系卡 · '+(r.estateLife?r.role:r.estatePeer?'同事':'上司')));
  if(r.estateLife){
   canvas.classList.add('estate-life');
   const key=face.key||r.kind;
   art.dataset.scene=key;
   art.style.backgroundImage='url("'+face.art+'")';
   canvas.append(tag,el('h2',face.title),art);
   for(const line of window.RelationshipCardData.estateStories[key].split('\n'))canvas.append(el('p',line));
   if(options.length>1)canvas.append(el('footer','你会怎么做？'));
   return;
  }
  if(face.half){
   art.style.backgroundSize='100% 202%';
   art.style.backgroundPosition='center '+face.half;
  }
  art.style.backgroundImage='url("'+C.cards[r.kind].art+'")';
  if(r.panel!=null){
   art.style.backgroundSize='100% 307%';
   art.style.backgroundPosition='center '+[0.2,r.kind==='agent-rain'?49.7:50.2,99.7][r.panel]+'%';
  }
  canvas.append(tag,el('h2',face.title),art);
  for(const paragraph of face.story.split('\n'))canvas.append(el('p',paragraph));
  if(r.kind==='agent-training')canvas.append(el('small','每个存档仅一次，婉拒后不再出现。'));
  if(options.length>1)canvas.append(el('footer','你会怎么做？'));
 }
 function estateButton(canvas,b,q,i,single){
  const rewards=el('span',null,'estate-values');
  const fields=[['hours','时间','◷'],['energy','能量','ϟ'],['intimacy','亲密度','♥'],
   ['happiness','幸福度','☀'],['stress','压力','☁'],['clientXP','客户沟通经验','★'],['dealXP','专业素养经验','★']];
  if(q.potentialListings)fields.unshift(['potentialListings','潜在房源','⌂']);
  if(q.studyMonths)fields.unshift(['studyMonths','剩余学制','◷']);
  if(!single&&q.cash)fields.splice(q.cash<0?1:2,0,['cash',q.cash<0?'现金':'兼职收入','＄']);
  for(const [key,label,icon] of fields){
   if(!q[key])continue;
   const skill=key.endsWith('XP');
   const n=skill?C.estateGain(state,key,q[key]):key==='hours'||key==='studyMonths'?-q[key]:q[key];
   const line=el('span',null,'estate-'+key+(n<0&&key!=='stress'&&key!=='studyMonths'?' estate-cost':''));
   line.append(el('i',icon),label,el('b',n===0?'已满级':(n>0?'+':'−')+Math.abs(n)+(key==='hours'?'小时':key==='studyMonths'?'个月':'')));
   rewards.append(line);
  }
  b.className='estate-option';
  if(single){
   if(q.cash)canvas.append(el('footer','奖金 +'+q.cash));
   canvas.append(rewards);
   b.classList.add('estate-accept');
   b.textContent=q.label;
   return;
  }
  const content=el('span',q.label);
  if(rewards.childElementCount)content.append(rewards);
  b.append(el('b','ABC'[i]),content);
 }
 function open(){const r=current();if(!waiting()||!canOpen())return false;
  if(window.townHousingBlocked?.())return true;
  close();clearModals();window.PetPages?.close();window.RelationshipPages?.close();const owner=state,chosen=slot,id=r.id,phase=r.status,def=C.cards[r.kind];if(!def)return false;
  const f=phase==='followup'?r.followup:null,options=f?f.options:r.quotes,boxes=f?f.boxes:r.boxes||(r.version===1?[[3,52,94,20],[3,72.5,94,23]]:def.boxes);
  const nurseCare=!f&&r.kind==='manager-care'&&window.HospitalCareers?.roleFor(state.job)==='nurse';
  const directorCare=nurseCare&&state.job==='护士长';
  const redrawKey=f?.key||r.kind;
  const mealOption=options[0];
  const useConfirmedMeal=f?.key==='moving-meal'&&options.length===1&&
   mealOption.label==='那我就不客气啦！'&&mealOption.energy===4&&mealOption.intimacy===2&&
   mealOption.happiness===3&&mealOption.stress===-2&&!mealOption.hours&&!mealOption.cash;
  const nurseRace=!f&&r.kind==='coworker-job'&&r.nurseRace;
  const nurseCourse=def.role==='同学'&&(r.nurseCourse??(window.HospitalCareers?.roleFor(state.job)==='nurse'))&&
   ['master','doctorate'].includes(state.study?.target)&&r.studyProjectId===(state.study.id||state.study.receipt?.id);
  const nurseLibraryCourse=nurseCourse&&r.kind==='classmate-library';
  const standardIntroduction=f?.key==='classmate'&&r.newClassmate?.relation===10&&
   options.length===1&&options[0].label==='你好，很高兴认识你！'&&managerEffects.every(key=>!options[0][key]);
  const nurseIntroduction=nurseLibraryCourse&&standardIntroduction;
  const matchingClassmate=nurseCourse&&!f&&
   options.length===def.options.length&&options.every((q,i)=>q.label===def.options[i].label&&
    managerEffects.every(key=>(q[key]||0)===(def.options[i][key]||0)));
  const rehabMhaCourse=(def.role==='同学'||def.role==='教师')&&
   window.HospitalCareers?.roleFor(state.job)==='rehab-therapist'&&
   state.study?.target==='master'&&state.study.field==='mha'&&
   r.studyProjectId===(state.study.id||state.study.receipt?.id);
  const rehabClassmateCourse=rehabMhaCourse&&def.role==='同学'&&!nurseCourse;
  const rehabProfessor=rehabMhaCourse&&def.role==='教师'&&!f&&!r.schoolMentor&&
   state.people?.some(p=>p.id===r.personId&&p.mhaProfessor&&p.studyProjectId===r.studyProjectId);
  const rehabLecture=rehabProfessor&&r.kind==='teacher-04-campus-lecture'&&options.length===2&&
   options[0].label==='去听讲座，结束后和老师聊聊'&&options[1].label==='这次先不去了'&&
   options.every((q,i)=>!q.followup&&managerEffects.every(k=>(q[k]||0)===(i?0:({hours:2,energy:-2,happiness:2,intimacy:4}[k]||0))));
  const rehabRevise=C.rehabRevision(state,r);
  const rehabEncouragement=rehabProfessor&&r.kind==='teacher-02-assignment-encouragement'&&options.length===1&&
   options[0].label==='受到鼓励，继续努力'&&!options[0].followup&&
   managerEffects.every(k=>(options[0][k]||0)===({happiness:3,stress:-2,intimacy:2}[k]||0));
  const rehabAfterClass=rehabProfessor&&r.kind==='teacher-01-after-class-question'&&
   options.length===2&&options[0].label==='上前请教，弄清楚疑惑'&&options[1].label==='先记下来，回去自己看看'&&
   options.every((q,i)=>!q.followup&&managerEffects.every(k=>(q[k]||0)===(i?0:({hours:1,stress:-3,intimacy:3}[k]||0))));
  const rehabNotes=rehabClassmateCourse&&!f&&r.kind==='classmate-notes'&&options.length===1&&
   mealOption.label==='谢谢，帮大忙了！'&&!mealOption.followup&&
   mealOption.intimacy===2&&mealOption.stress===-2&&!mealOption.hours&&!mealOption.energy&&!mealOption.cash&&!mealOption.happiness;
  const rehabQuestion=rehabClassmateCourse&&!f&&r.kind==='classmate-presentation'&&options.length===2&&
   options[0].label==='好呀，我们一起看看。'&&options[1].label==='这题我也不太会，不好意思。'&&
   options.every((q,i)=>!q.followup&&managerEffects.every(k=>(q[k]||0)===(i?0:({hours:1,energy:-1,intimacy:4}[k]||0))));
  const rehabSnack=rehabClassmateCourse&&!f&&r.kind==='classmate-snack'&&options.length===2&&
   options[0].label==='好呀，一起去'&&options[1].label==='我先回去啦'&&
   options.every((q,i)=>!q.followup&&managerEffects.every(k=>(q[k]||0)===(i?0:({hours:1,cash:-15,energy:2,happiness:2,intimacy:2}[k]||0))));
  const rehabPlan=rehabClassmateCourse&&!f&&r.kind==='classmate-plan'&&state.study.route==='mha'&&
   EducationPlans.current(state.study)&&options.length===2&&
   options[0].label==='谢谢，这下有方向了！'&&options[1].label==='暂时不用，谢谢你'&&
   options.every((q,i)=>!q.followup&&[...managerEffects,'studyMonths'].every(k=>
    (q[k]||0)===(i?0:({hours:3,stress:-5,happiness:2,intimacy:3,studyMonths:1}[k]||0))));
  const rehabLibraryCourse=rehabClassmateCourse&&r.kind==='classmate-library';
  // Use the contact already chosen for this event, including after reload.
  const rehabIntroduction=rehabLibraryCourse&&standardIntroduction&&(
   r.newClassmate.job==='医院行政协调员'?{
    art:'assets/career/hospital/rehab-therapist/classmate-introduction-admin.png',
    story:'在图书馆，同学向你介绍了一位医院行政协调员。聊了几句才知道，你们都在读医疗管理硕士！'
   }:r.newClassmate.job==='注册护士'?{
    art:'assets/career/hospital/rehab-therapist/classmate-introduction.png',
    story:'在图书馆，同学向你介绍了一位正在读医疗管理硕士的注册护士。原来，你们上的是同一门课！'
   }:null);
  const rehabLibrary=rehabLibraryCourse&&!f&&options.length===2&&options[0].followup==='classmate'&&!options[1].followup&&
   options[0].label==='好呀，一起去'&&options[1].label==='今天先不去了'&&
   options.every((q,i)=>managerEffects.every(k=>(q[k]||0)===(i?0:({hours:3,energy:-3,intimacy:3}[k]||0))));
  const nurseLibrary=matchingClassmate&&r.kind==='classmate-library';
  const nurseQuestion=matchingClassmate&&r.kind==='classmate-presentation';
  const nurseSnack=matchingClassmate&&r.kind==='classmate-snack';
  const nursePlan=matchingClassmate&&r.kind==='classmate-plan'&&options[0].studyMonths===1&&EducationPlans.current(state.study);
  const nurseTwoChoices=nurseLibrary||nurseQuestion||nurseSnack||nursePlan;
  const tuition=(nursePlan||rehabPlan)?EducationPlans.balance(state.study):0;
  const planAmount=rehabPlan&&tuition>0?tuition.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:Number.isInteger(tuition)?0:2}):'';
  const shortfall=nursePlan&&r.tuitionShortfall===true&&state.cash<tuition;
  const nurseNotes=matchingClassmate&&r.kind==='classmate-notes';
  // Older pending cards predate the saved variant.
  const coworkerVariant=r.coworkerVariant??(RelationshipHomeRules.workKey(state.job)==='chef-restaurant'?'chef':window.HospitalCareers?.roleFor(state.job));
  const doctorCoworker=!nurseRace&&(!f||useConfirmedMeal)&&coworkerVariant==='doctor'&&doctorCoworkerCards[redrawKey];
  const chefCoworker=!f&&!nurseRace&&coworkerVariant==='chef'&&chefCoworkerBoxes[r.kind];
  const coworkerBoxes=chefCoworker||(nurseRace?boxes:doctorCoworker?doctorCoworker.boxes:!f&&coworkerArtBoxes[r.kind]);
  const petfriendBoxes=!f&&petfriendArtBoxes[r.kind];
  const regularBoxes=!f&&regularArtBoxes[r.kind];
  const doctorExperience=!f&&r.kind==='manager-experience'&&options[0]?.doctorCoordinationXP===1;
  const doctorIllustrated=doctorExperience||(!f&&(def.doctorOnly||r.doctorBirthday));
  const nurseExperience=!f&&r.kind==='manager-experience'&&r.nurseExperience;
  const caseDiscussion=nurseExperience&&r.caseDiscussion;
  const training=!f&&r.kind==='nurse-training';
  const gathering=!f&&(r.kind==='nurse-charity'||r.kind==='nurse-bbq');
  const support=!f&&r.kind==='manager-experience'&&r.directorSupport;
  const managerBoxes=!f&&!doctorIllustrated&&!nurseExperience&&!support&&managerArtBoxes[r.kind];
  const useManagerArt=managerBoxes&&options.length===def.options.length&&options.every((option,i)=>{
   const approved=def.options[i];
   return option.label===approved.label&&managerEffects.every(key=>
    (key==='cash'&&def.payMode)||(option[key]||0)===(approved[key]||0));
  });
  const doctorManager=useManagerArt&&window.HospitalCareers?.roleFor(state.job)==='doctor';
  const doctorCare=doctorManager&&r.kind==='manager-care';
  const doctorBonus=doctorManager&&r.kind==='manager-bonus';
  const patientLetter=useManagerArt&&r.kind==='manager-bonus'&&
   window.HospitalCareers?.roleFor(state.job)==='nurse';
  const title=shortfall?'剩余学费不足':doctorCoworker?.title|| (doctorCare?'上司关心近况':patientLetter?'患者送来了感谢信':directorCare?'院长关心近况':nurseCare?'护士长关心近况':f?f.title:r.title||def.title);
  const node=el('section',null,'relationship-life-overlay');active=node;node.setAttribute('role','dialog');node.setAttribute('aria-modal','true');node.setAttribute('aria-label',title);document.body.append(node);document.body.classList.add('relationship-card-open');
  const nurseBoxes=[[2,54.8,96,24.5],[2,80.3,96,17.8]];
  const chefClassmate=!f&&RelationshipHomeRules.workKey(state.job)==='chef-restaurant'&&chefClassmateBoxes[r.kind];
  const confirmedSchoolBoxes=schoolConfirmedBoxes[r.kind];
  const schoolArtBoxes=confirmedSchoolBoxes||schoolRelationshipGBoxes[r.kind];
  const schoolRelationshipG=!f&&schoolArtBoxes&&(!confirmedSchoolBoxes||
   ((!r.story||r.story===def.story)&&(!r.title||r.title===def.title)))&&!unavailableSchoolRelationshipArt.has(r.kind)&&
   options.length===def.options.length&&options.every((q,i)=>q.label===def.options[i].label&&
    [...managerEffects,'instruction','communication','administration','commuteSaving','lessonXP','lessonHours'].every(key=>(q[key]||0)===(def.options[i][key]||0)))&&
   schoolArtBoxes;
  const illustratedBoxes=(rehabLecture&&[[2,61.5,96,26.5],[2,89.3,96,8.8]])||
   (rehabRevise&&[[2,57.2,96,20.1],[2,78.1,96,19.9]])||
   (rehabEncouragement&&[[2,66.8,96,30.8]])||
   (rehabAfterClass&&[[2,61.2,96,27.2],[2,89.4,96,9]])||
   (rehabPlan&&(planAmount?[[2,60.8,96,28.5],[2,90,96,8.2]]:[[2,64.4,96,24.3],[2,89.4,96,8.7]]))||
   (rehabSnack&&[[2,63.1,96,24.8],[2,89,96,9.2]])||
   (rehabQuestion&&[[2,64.4,96,23.7],[2,89.1,96,9]])||
   (rehabNotes&&[[2,67,96,31.2]])||(rehabIntroduction&&[[2,65.4,96,32.8]])||
   (rehabLibrary&&[[2,63.4,96,24.7],[2,89,96,9.5]])||schoolRelationshipG||chefClassmate||(doctorIllustrated&&boxes)||coworkerBoxes||((training||gathering)&&boxes)||(support&&[[2,55.2,96,26.3],[2,82.6,96,15]])||(caseDiscussion&&nurseBoxes)||(useConfirmedMeal&&[[2.4,61,95.2,35.5]])||
   petfriendBoxes||regularBoxes||(useManagerArt&&managerBoxes);
  const nurseMentor=!f&&!r.schoolMentor&&nurseMentorScenes[r.kind]&&
   state.people?.some(p=>p.id===r.personId&&p.nurseMentor)&&nurseMentorScenes[r.kind];
  const mentorScene=r.schoolMentor&&mentorStories[redrawKey];
  const teacherStory=(rehabAfterClass||rehabEncouragement||rehabRevise||rehabLecture)?null:mentorScene||(f?.key==='teacher-manager-offer'
   ? '当月按原岗位结算，下月到新店担任店长。小费和奖金按店长原规则计算。'
   : !f&&teacherStories[r.kind]);
  const redraw=!def.chefManager&&!def.chefPrivate&&!illustratedBoxes&&((!f&&r.story)||redraws[redrawKey]);
  const cardArtFolder='assets/relationships/cards/';
  const nurseCoworkerArt=!f&&['coworker-chat','coworker-snack','coworker-order'].includes(r.kind)&&coworkerVariant==='nurse';
  const nurseCareArt=nurseCare&&useManagerArt;
  const directorCareArt=directorCare&&useManagerArt;
  const labels=['聊聊最近的管理压力','谢谢院长关心'];
  const displayOptions=patientLetter?[{...options[0],label:'谢谢认可，我会继续努力！'}]:
   nurseExperience?[{...options[0],observationXP:C.observationGain(state)},options[1]]:directorCareArt?options.map((q,i)=>({...q,label:labels[i]})):options;
  const careFile=directorCare?'director-care.png':'manager-care.png';
  const art=rehabLecture?'assets/career/hospital/rehab-therapist/teacher-lecture.png':
   rehabRevise?'assets/career/hospital/rehab-therapist/teacher-revise.png':
   rehabEncouragement?'assets/career/hospital/rehab-therapist/teacher-encouragement.png':
   rehabAfterClass?'assets/career/hospital/rehab-therapist/teacher-after-class.png':
   rehabPlan?'assets/career/hospital/rehab-therapist/classmate-plan.png':
   rehabSnack?'assets/career/hospital/rehab-therapist/classmate-snack.png':
   rehabQuestion?'assets/career/hospital/rehab-therapist/classmate-presentation.png':
   rehabNotes?'assets/career/hospital/rehab-therapist/classmate-notes.png':
   rehabIntroduction?rehabIntroduction.art:
   rehabLibrary?'assets/career/hospital/rehab-therapist/classmate-library.png':
   schoolRelationshipG&&confirmedSchoolBoxes?'assets/relationships/school-confirmed/'+r.kind+'.webp':
   schoolRelationshipG?'assets/relationships/'+(def.schoolDirector?'school-director':'school-coworkers')+'/g/'+r.kind.split('-').at(-1)+'.webp':
   (chefClassmate||chefCoworker)?cardArtFolder+'chef-'+r.kind+'.webp':shortfall?'assets/career/hospital/nurse/classmate-tuition.png':nurseNotes?'assets/career/hospital/nurse/classmate-notes.png':
   nurseIntroduction?'assets/career/hospital/nurse/classmate-introduction.png':
   nurseTwoChoices?'assets/career/hospital/nurse/'+r.kind+'.png':
   (nurseRace||doctorIllustrated)?r.art:(doctorCare||doctorBonus||doctorCoworker)?'assets/career/hospital/doctor/'+redrawKey+'.png':
   patientLetter?'assets/career/hospital/nurse/patient-letter-universal.png':
   (training||gathering||support||caseDiscussion)?r.art:nurseCareArt?'assets/career/hospital/nurse/'+careFile:nurseCoworkerArt?'assets/career/hospital/nurse/'+r.kind+'.png':useConfirmedMeal?cardArtFolder+'coworker-moving-meal-confirmed.webp':useManagerArt?cardArtFolder+r.kind+'-archived.webp':illustratedBoxes?cardArtFolder+r.kind+(regularBoxes?'-confirmed.webp':petfriendBoxes?'-style-a.webp':'-style-c.webp'):f?f.art:def.introduction&&!r.nurseIntroduction?def.art:r.art;
  const outcomeArt={
   [cardArtFolder+'success-20261113.webp']:{file:'success-20261113-art.webp',bottom:56.5},
   [cardArtFolder+'failure-20261113.webp']:{file:'failure-20261113-art.webp',bottom:54.5}
  }[art];
  const visualBoxes=shortfall?[[10,80.9,80,8.6],[2,90.4,96,7.8]]:nursePlan?[[2,61.6,96,28.6],[2,91.2,96,7]]:(nurseNotes||nurseIntroduction)?[[2,63.6,96,34]]:nurseTwoChoices?[[2,61.6,96,26.5],[2,89.1,96,8.1]]:patientLetter?[[2,60.9,96,37.1]]:nurseCareArt?nurseBoxes:doctorBonus?[[2,61.3,96,35.1]]:doctorCare?[[2,63.1,96,17.1],[2,81.3,96,17.1]]:illustratedBoxes||(def.introduction?def.boxes:boxes);
  if(useManagerArt)node.classList.add('relationship-manager-original');
  const optionLabel=(q,i)=>shortfall&&i===0?'筹措学费':doctorCoworker?doctorCoworker.labels[i]:doctorCare&&i===1?'谢谢关心，我还应付得来':q.label;
  const cardStory=def.rehabReferral&&!f?'老师说：“我以前的一位学生现在是医院副院长。他们正在招聘康复科负责人。你的临床经验和管理能力很适合这个岗位，有兴趣的话，我可以帮你推荐。”':
   rehabLecture?'老师给你转发了一场校园公开讲座，主题是“如何改善患者出院后的康复服务”。主讲人是一位医院康复科负责人，老师也会到场。你对这个话题很感兴趣。':
   rehabRevise?'老师在你的康复科人员排班分析报告上圈出了几处问题：“你的建议很有想法，但还需要结合患者数量和治疗师的工作负荷，补充数据依据。”':
   rehabEncouragement?'老师在你分析康复科患者等待时间的作业上写道：“你能结合临床经验发现管理问题，提出的改进建议也很有实用价值，继续保持！”':
   rehabAfterClass?'下课后，你还有个疑问：两家医院的再入院率不同，是因为医疗质量有差距，还是因为收治的患者病情更重？老师正在整理讲义，还没离开。':
   rehabPlan?'最近医院工作繁忙，你的医疗管理课程复习进度有些落后。同学主动拿出自己的复习资料，提议帮你梳理课程重点，重新安排学习计划。':
   rehabSnack?'晚上的医疗管理课结束了。同学揉了揉肚子，笑着说：「下班就赶来上课，连晚饭都没顾上吃。附近有家三明治店，要不要一起去？」':
   rehabQuestion?'下课后，同学指着医院运营案例中的一张表格问你：「为什么患者平均住院时间缩短了，医院的运营成本却没有下降？我有点想不明白。」':
   rehabNotes?'医疗管理课上，教授讲到医院运营成本的分析方法。你有几处没记全，下课后向身旁的同学借笔记，对方爽快地递了过来。':
   rehabLibrary?'晚上的医疗管理课刚结束，同学收起电脑，转头问你：「今天那个医院床位周转的案例，我还有点没弄明白。要不要一起去图书馆研究一下？」':
   doctorCoworker?doctorCoworker.story:doctorBonus?'最近，你收到了好几封患者和家属写来的感谢信。上司特意找到你，转达了医院的表扬，并送上了一份小额奖励。':
   doctorCare?'结束了一天的工作，上司叫住了你。“最近工作挺忙的，还好吗？有什么困难，可以跟我聊聊。”':'';
  const reviewed=!schoolRelationshipG&&!f&&schoolReviewChoices[r.kind]?.length===displayOptions.length;
  const wrap=el('div',null,'relationship-life-wrap'),canvas=el('div',null,'relationship-life-canvas'),img=el('img');if(!nurseExperience||caseDiscussion)img.src=art;img.alt=title+'。'+cardStory+(regularBoxes||doctorIllustrated||nurseRace||def.chefPrivate||def.chefManager?(r.story||def.story||''):'')+(def.introduction?(r.nurseIntroduction?'我认识另一家医院的资深护士，可以介绍你们认识。认识资深护士，初始亲密度':'我认识另一家咖啡店的合伙人，可以介绍你们认识。认识咖啡店合伙人，初始亲密度')+r.newIndustryContact?.relation+'。':'')+(def.schoolRentRenewal?'现任房东亲密度达到 80，租约临近到期，每个存档限一次。续租后次月起，每月房租减 $100，搬离这套住房时优惠结束。':'')+displayOptions.map((q,i)=>optionLabel(q,i)+'：'+(q.newRegular?'熟客加入关系网，初始亲密度10。':'')+[['hours','自由时间−'],['freeHours','自由时间'],['cash','金钱'],['energy','能量'],['stress','压力'],['happiness','幸福'],['intimacy','亲密度'],['studyMonths','学习剩余时间−'],['doctorCoordinationXP','沟通协调经验'],['doctorClinicalXP','临床判断经验'],['chefCookingXP','烹饪技法经验'],['chefSkillXP',({prep:'备料与刀工',cooking:'烹饪技法',management:'厨房管理'})[q.chefSkill]+'经验'],['careCoupons','免费外出护理次数＋']].filter(([k])=>q[k]).map(([k,label])=>label+(q[k]>0&&!['hours','studyMonths'].includes(k)?'+':'')+q[k]+(['hours','freeHours'].includes(k)?'小时':k==='studyMonths'?'个月':'')).join('，')).join('；');
  if(schoolRelationshipG){
   canvas.classList.add('school-relationship-g');
   img.alt=title+'。'+def.story;
   img.addEventListener('error',()=>{
    unavailableSchoolRelationshipArt.add(r.kind);
    if(active===node&&node.isConnected)open();
   },{once:true});
  }
  if(r.estateManager||r.estatePeer||r.estateLife){
   estateFace(node,wrap,canvas,r,options);
  }else if(reviewed){
   schoolReviewedCard(wrap,r,def,title);
  }else if(nurseMentor){
   wrap.className='nurse-mentor-wrap';
   nurseMentorCard(canvas,title,teacherStory,nurseMentor);
  }else if(teacherStory){
   wrap.classList.add('relationship-teacher-wrap');
   canvas.classList.add('relationship-redraw','relationship-teacher-card');
   if(!f)canvas.classList.add('relationship-teacher-map');
   const scene=el('div',null,'relationship-teacher-scene');
   const chefLesson=!f&&!mentorScene&&RelationshipHomeRules.workKey(state.job)==='chef-restaurant'&&({
    'teacher-01-after-class-question':1,'teacher-02-assignment-encouragement':2,
    'teacher-03-revise-assignment':3,'teacher-04-campus-lecture':4
   })[r.kind];
   if(chefLesson){
    canvas.style.paddingBottom='32px';
    canvas.style.backgroundSize='clamp(34px,12%,57px) auto,38px auto,cover,auto';
    scene.style.aspectRatio='2';
   }
   img.src=chefLesson?'chef-class-'+chefLesson+'.webp':mentorScene?'assets/school-career/mentor/'+redrawKey+'.webp':'assets/relationships/teacher-scenes/'+(f?'':'warm/')+r.kind+'.webp';img.alt='';scene.append(img);
   if(def.managerOffer)scene.classList.add('relationship-teacher-offer-scene');
   const heading=el('header',null,'relationship-teacher-heading'),stationery=el('img');
   stationery.src='assets/relationships/teacher-icons/header.svg';stationery.alt='';
   heading.append(el('h2',title),stationery);
   canvas.append(heading,scene,el('p',teacherStory,'relationship-redraw-story'));
   if(f?.key==='school-hired')canvas.append(el('p','基础工资 +10%','relationship-teacher-offer-pay'));
  }else if(redraw){
   canvas.classList.add('relationship-redraw');
   if(def.agentChoice)canvas.classList.add('agent-map-card');
   else if(def.role==='经理'&&!def.schoolDirector&&!def.schoolSupervisorJob)canvas.classList.add('relationship-manager-card');
   if(def.schoolCoworker||def.schoolClassmate||def.schoolDirector||def.schoolSupervisorJob)canvas.classList.add('school-coworker-card');
   if(!r.story||f)img.src='assets/relationships/redraw/'+redrawKey+'.webp';
   img.alt='';
   if(nurseExperience)canvas.classList.add('nurse-experience');
   canvas.append(el('p',def.agentChoice?'关系卡 · '+r.personName:def.regular?'熟客关系卡':'关系生活卡 · '+(nurseExperience?'护士长':def.schoolDirector?'教务主任':r.role||def.role),'relationship-redraw-tag'),el('h2',title));
   if(!nurseExperience)canvas.append(img);
   if(!f&&!r.story){
    const conditions=[def.minIntimacy&&'亲密度 ≥'+def.minIntimacy,def.coffeeOnly&&'咖啡店限定'].filter(Boolean);
    if(conditions.length)canvas.append(el('p',conditions.join(' · '),'relationship-redraw-note'));
   }
   if(def.schoolCoworker&&def.minIntimacy)canvas.append(el('p','亲密度 ≥'+def.minIntimacy+' · 每个存档限一次','relationship-redraw-note'));
   canvas.append(el('p',redraw,'relationship-redraw-story'));
   if(def.schoolClassmate&&def.oncePerSave){
    canvas.append(el('p','与这位同学的亲密度达到 '+def.minIntimacy+' 才可触发 · 每个存档限领一次',
     'relationship-redraw-note'));
   }
  }else canvas.append(img);
  if(doctorCoworker||doctorIllustrated||doctorCare||doctorBonus)addDoctorScene(canvas,art);
  if(doctorCoworker&&redrawKey==='coworker-bookshelf'){
   const heading=el('span',title,'doctor-cover-title');
   heading.setAttribute('aria-hidden','true');
   canvas.append(heading);
  }
  if(doctorCare){
   canvas.classList.add('doctor-manager-care');
   canvas.style.backgroundImage='url("'+art+'")';
  }
  if(!chefCoworker&&!doctorCoworker&&r.kind==='coworker-bookshelf'&&coworkerBoxes){
   canvas.classList.add('moving-main');
   canvas.style.backgroundImage='url("'+art+'")';
  }
  if(shortfall){
   canvas.classList.add('nurse-tuition-gap');
   const amounts=[tuition,state.cash,tuition-state.cash].map(value=>value.toLocaleString('en-US',{style:'currency',currency:'USD'}));
   img.alt=title+'。接受帮助前，需要先付清剩余学费。剩余学费'+amounts[0]+'，当前现金'+amounts[1]+'，资金缺口'+amounts[2]+'。';
   amounts.forEach((amount,index)=>{
    const field=el('span',amount,'tuition-value');
    field.style.top=[59.7,66.4,73][index]+'%';
    field.setAttribute('aria-hidden','true');
    canvas.append(field);
   });
  }else if(nursePlan)img.alt=title+'。同学帮你理清了课程重点，还和你一起排好了复习计划。接受帮助需付清剩余学费，学习剩余时间减少1个月，自由时间减少3小时，压力减少5，幸福度增加2，同学亲密度增加3。';
  if(nurseSnack)img.alt=title+'。下课后，同学问你：“有点饿了，要不要一起去买点吃的？”'+options[0].label+'。自由时间减少1小时，金钱减少15美元，能量、幸福度和同学亲密度各增加2。'+options[1].label;
  if(nurseQuestion)img.alt=title+'。课后，同学指着生命体征记录表问你：“这里我没太弄懂，你能帮我讲讲吗？”'+options[0].label+'自由时间减少1小时，能量减少1，同学亲密度增加4。'+options[1].label;
  else if(nurseNotes)img.alt=title+'。课堂上有几处没记全，下课后，你向同学借笔记。对方爽快地递过来：“拿去看吧！”谢谢，帮大忙了！同学亲密度增加2，压力减少2。';
  else if(rehabIntroduction)img.alt=title+'。'+rehabIntroduction.story+'你好，很高兴认识你！新同学增加1位，初始亲密度10。';
  else if(nurseIntroduction)img.alt=title+'。在图书馆一起学习时，同学遇到一位同班同学，顺便介绍你们认识。你好，很高兴认识你！新同学增加1位，初始亲密度10。';
  else if(nurseLibrary)img.alt=title+'。下课后，同学问你：“我准备去图书馆看会儿书，一起吗？”好呀，一起去。自由时间减少3小时，能量减少3，同学亲密度增加3。今天先不去了。';
  else if(training)showTrainingRewards(canvas,img,r,state.people.find(p=>p.id===r.personId)||{relation:0});
  else if(!f&&r.kind==='nurse-bbq')img.alt=title+'。'+r.story+options[0].label+'自由时间减少2小时，能量减少2，上司亲密度增加6，幸福度增加5，压力减少5。'+options[1].label+'。';
  else if(gathering)img.alt=title+'。'+r.story+options[0].label+'自由时间减少2小时，能量减少3，上司亲密度增加5，幸福度增加5。'+options[1].label+'。';
  else if(patientLetter)img.alt=title+'。一位康复出院的患者特意写来感谢信，感谢你住院期间的悉心照顾。医院也为你颁发了优秀护理奖励。'+displayOptions[0].label+'现金奖励50美元，能量增加2，上司亲密度增加2，幸福度增加4，压力减少2。';
  else if(directorCareArt)img.alt=img.alt.replace(title+'。',title+'。工作例会结束后，院长叫住了你，关切地问：“最近科室还顺利吗？管理团队的压力大不大？”');
  else if(nurseCareArt)img.alt=img.alt.replace(title+'。',title+'。交班结束后，护士长注意到你最近有些疲惫，关心地问：“最近工作还顺利吗？要不要聊聊？”');
  if(support||caseDiscussion){
   const gain=support?C.nurseGain(state,'coordination'):displayOptions[0].observationXP;
   const value=gain?'+'+gain+' XP':'已满级';
   if(support)img.alt=title+'。'+r.story+r.quotes[0].label+'，自由时间减少2小时，能量减少4，院长亲密度增加6，当班协调'+value+'。'+r.quotes[1].label+'，无消耗。';
   else img.alt=title+'。'+r.story+'参加病例讨论，自由时间减少1小时，护士长亲密度增加4，病情观察'+value+'。今天想早点回家休息，能量增加2，压力减少1。';
   if(gain<5)canvas.append(el('span',value,support?'support-coordination-gain':'case-observation-gain'));
  }
  // Extend A only when time is short; keep the saved quotes and artwork unchanged.
  let timeWarning='';
  if((chefCoworker||rehabLibrary||rehabQuestion||rehabSnack||rehabPlan)&&options[0].hours){
   const free=currentCareerTime().free,debt=options[0].hours-free;
   if(debt>0)wrap.prepend(el('p','仅剩'+free+'小时，选择「'+options[0].label+'」将欠时'+debt+'小时并强制回家。','relationship-life-person'));
  }
  if(!chefCoworker&&((nurseTwoChoices&&!shortfall)||nurseRace||gathering||support||caseDiscussion||nurseCareArt||(!f&&coworkerBoxes&&(['coworker-chat','coworker-bookshelf'].includes(r.kind)||(doctorCoworker&&r.kind==='coworker-job'))))){
   const free=currentCareerTime().free, debt=options[0].hours-free;
   if(debt>0){
    if(nursePlan)canvas.classList.add('nurse-study-plan');
    timeWarning='仅剩'+free+'小时，将欠时'+debt+'小时并强制回家';
    canvas.classList.add((nurseTwoChoices||nurseRace)?'race-overtime':gathering?'charity-overtime':support?'support-overtime':(caseDiscussion||nurseCareArt)?'nurse-care-overtime':'coworker-overtime');
    if(doctorCoworker)canvas.classList.add('doctor-coworker-warning');
    canvas.style.backgroundImage='url("'+art+'")';
   }
  }
  if(outcomeArt&&!r.estateLife){
   // Show the approved scene while keeping the original settlement figures visible.
   const scene=el('img');
   scene.src=cardArtFolder+outcomeArt.file;
   scene.alt='';
   Object.assign(scene.style,{position:'absolute',inset:'0',width:'100%',height:'100%',clipPath:'inset(0 0 '+(100-outcomeArt.bottom)+'% 0)',pointerEvents:'none'});
   canvas.append(scene);
  }
  const library=r.kind==='classmate-library'&&art===def.art;
  const aircon=r.kind==='landlord-aircon'&&art===def.art;
  const coffeeManager=useManagerArt&&['manager-care','manager-tasting','manager-experience'].includes(r.kind);
  if(!redraw&&!f&&(library||aircon||coffeeManager)&&window.CareerLearningRules?.role(state.job)){
   const [a,b]=options,tasting=r.kind==='manager-tasting';
   const first=['自由时间−'+a.hours+'小时',aircon?'压力+'+a.stress:'经理亲密度+'+a.intimacy];
   if(tasting)first.push('能量−'+Math.abs(a.energy));
   if(r.kind==='manager-care')first.push('压力−'+Math.abs(a.stress));
   const second=aircon?['能量−'+Math.abs(b.energy),'压力+'+b.stress,'幸福度−'+Math.abs(b.happiness)]:
    tasting?['幸福度+'+b.happiness]:['能量+'+b.energy,'压力−'+Math.abs(b.stress)];
   const rows=library?[['自由时间−'+a.hours+'小时','能量−'+Math.abs(a.energy),'亲密度+'+a.intimacy]]:[first,second];
   for(const labels of rows){
    const row=el('div',null,'care-effects');
    if(library)row.classList.add('library-effects');
    if(aircon)row.classList.add('aircon-effects');
    if(tasting)row.classList.add('tasting-effects');
    if(r.kind==='manager-experience')row.classList.add('experience-effects');
    row.setAttribute('aria-hidden','true');
    row.style.setProperty('--care-art','url("'+img.src+'")');
    for(const label of labels)row.append(el('strong',label));
    canvas.append(row);
   }
  }else if(!redraw&&!f&&useManagerArt&&r.kind==='manager-pickup'){
   const q=options[0],grid=el('div',null,'pickup-effects');
   grid.setAttribute('aria-hidden','true');
   grid.style.setProperty('--pickup-art','url("'+img.src+'")');
   for(const label of ['自由时间−'+q.hours+'小时','能量−'+Math.abs(q.energy),
     '额外工资+'+priceText(q.cash),'经理亲密度+'+q.intimacy]){
    grid.append(el('strong',label));
   }
   canvas.append(grid);
  }else if(!redraw&&!f&&useManagerArt&&r.kind==='manager-extra-shifts'){
   const q=options[0],grid=el('div',null,'shift-effects');
   grid.setAttribute('aria-hidden','true');
   grid.style.setProperty('--shift-art','url("'+img.src+'")');
   const effects=[['自由时间','−'+q.hours+'小时'],['能量','−'+Math.abs(q.energy)],
    ['压力','+'+q.stress],['工资＋小费','+'+priceText(q.cash)],['经理亲密度','+'+q.intimacy]];
   for(const [label,value] of effects){
    const item=el('strong',null);
    item.append(el('span',label),el('span',value));
    grid.append(item);
   }
   canvas.append(grid);
  }else if(!redraw&&!f&&def.payMode&&(!useManagerArt||options[0].cash!==def.options[0].cash)){
   const live=el('div',null,'relationship-live-pay '+def.payMode),q=options[0];
   if(!useManagerArt)live.append(el('span',def.payMode==='pickup'?'额外工资':'工资＋小费'));
   live.append(el('strong','+'+priceText(q.cash)));
   canvas.append(live);
  }
  if(!['房东','同事','经理','宠友','同学','熟客','教师'].includes(def.role))wrap.append(el('p',(r.role||def.role)+'：'+r.personName,'relationship-life-person'));
  if(!r.estateLife&&!reviewed&&!(schoolRelationshipG&&confirmedSchoolBoxes)&&def.role==='同学'&&!rehabPlan&&!rehabSnack&&!rehabQuestion&&!rehabNotes&&!rehabIntroduction&&!rehabLibrary&&!nurseTwoChoices&&!nurseNotes)wrap.classList.add('relationship-classmate-card');
  if(!r.estateLife&&!rehabIntroduction&&f?.key==='classmate')wrap.classList.add('relationship-new-classmate-card');
  if(!reviewed)wrap.append(canvas);
  if(!f&&def.chefManager&&options[0].chefSkillXP){
   const gain=C.chefEventGain(state,options[0]);
   if(gain<options[0].chefSkillXP){
    const note=gain?'本次实际获得 +'+gain+' XP。':'技能已满级。';
    wrap.append(el('p',options[0].label+'：'+note,'relationship-life-person'));
   }
  }
  if(!f&&def.chefPrivate){
   const xp=Math.max(0,Math.min(500,Math.floor(Number(state.chefCareer?.xp?.cooking)||0)));
   const gain=Math.min(options[0].chefCookingXP,500-xp);
   if(gain<options[0].chefCookingXP)wrap.append(el('p','受满级限制，本次烹饪技法经验 +'+gain,'relationship-life-person'));
  }
  if(!rehabPlan&&!nursePlan&&!f&&options[0]?.studyMonths&&EducationPlans.current(state.study))wrap.append(el('p','接受帮助前，需先付清剩余学费 '+EducationPlans.balance(state.study).toLocaleString('en-US',{style:'currency',currency:'USD'})+'；结清与帮助效果一并保存。','relationship-life-person'));
  const msg=el('p',null,'relationship-life-message');msg.setAttribute('role','status');
  const valid=()=>active===node&&node.isConnected&&state===owner&&slot===chosen&&current()?.id===id&&current()?.status===phase&&state.month===r.month;
  const revisionNotice=q=>{
   const debt=C.revisionDebt(state,q,currentCareerTime().free);
   if(!debt)return '';
   const cost=[debt.hours&&debt.hours+'小时',debt.energy&&debt.energy+'点能量'].filter(Boolean);
   return '预用下月'+cost.join('、')+'，选后自动结算本月';
  };
  const notices=rehabRevise?displayOptions.map(revisionNotice):[];
  if(notices.some(Boolean)){
   canvas.classList.add('revision-advance');
   canvas.style.setProperty('--revision-art','url("'+art+'")');
  }
  displayOptions.forEach((q,i)=>{const b=el('button',null,(redraw||teacherStory)?'relationship-redraw-option':'relationship-life-hit');b.type='button';
   if(r.estateManager||r.estatePeer||r.estateLife)estateButton(canvas,b,q,i,options.length===1);
   else if(def.agentChoice)b.textContent=q.label;
   else if(nurseMentor)nurseMentorOption(b,q,i);
   else if(reviewed){schoolReviewedOption(b,q,schoolReviewChoices[r.kind][i],r.kind);}else if(redraw||teacherStory){if((def.schoolCoworker||def.schoolClassmate||def.schoolDirector||def.schoolSupervisorJob)&&options.length===2)b.dataset.choice=i===0?'A':'B';drawOption(b,mentorScene?{...q,label:q.label.replace('和老师聊聊','和导师聊聊')}:q,def,teacherStory);
   if(nurseExperience&&i===0){
    if(!q.observationXP)b.append(el('span','病情观察已满级','relationship-redraw-note'));
    const free=currentCareerTime().free;
    if(free<q.hours)b.append(el('span','仅剩'+free+'小时，将欠时'+(q.hours-free)+'小时并强制回家','relationship-redraw-note'));
   }
   if(def.managerOffer&&i===0&&r.managerOffer){
    const pay=el('span',null,'relationship-teacher-offer-pay');
    pay.append(el('span','新店长基础年薪'),el('strong',priceText(r.managerOffer.annual)));
    b.append(pay);
   }}else{const label=optionLabel(q,i);b.setAttribute('aria-label',label);
    if(schoolRelationshipG){
     const effects=[['hours','自由时间','小时',-1],['energy','能量','',1],['stress','压力','',1],['happiness','幸福度','',1],['intimacy','亲密度','',1],['cash','现金',' 美元',1],['instruction','教学设计',' XP',1],['administration','学校管理',' XP',1],['communication','沟通协调',' XP',1],['commuteSaving','次月起每月通勤支出','美元',-1]];
     const lesson=q.lessonXP?'次月完成'+(q.lessonHours?'备课（自由时间 −'+q.lessonHours+' 小时）':'听课')+'后，教学设计 +'+q.lessonXP+' XP':'';
     b.setAttribute('aria-label',[label,...effects.filter(([k])=>q[k]).map(([k,name,unit,sign])=>name+(q[k]*sign>0?'+':'')+q[k]*sign+unit),lesson].filter(Boolean).join('，'));
    }
    b.append(el('span',label,'relationship-sr'));const box=visualBoxes[i];
    if(def.rehabReferral){
     if(i===0){
      // Both views use the same quote locked when the encounter was saved.
      const {base,percent,total,monthly,to}=r.referral;
      const usd=value=>value.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:Number.isInteger(value)?0:2});
      const fields=[['base',usd(base)],['allowance','+'+percent+'%'],['total',usd(total)]];
      if(f){
       fields.push(['monthly',usd(monthly)]);
       canvas.classList.add('rehab-director-offer');
      }
      for(const [key,value] of fields){
       const amount=el('span',value,'rehab-referral-pay '+key);
       amount.setAttribute('aria-hidden','true');
       if(value.length>11)amount.style.fontSize=(68/value.length)+'cqw';
       (f?canvas:b).append(amount);
      }
      const salary='外院基础年薪'+usd(base)+'，MHA 学历津贴 +'+percent+'%，税前年薪'+usd(total);
      img.alt=title+'。'+(f?to+'，'+salary+'，税前月薪'+usd(monthly)+'，每周工作44小时。':cardStory);
      b.setAttribute('aria-label',label+'。'+(f?'当月按原岗位结算，下月起享受新岗位待遇。':salary));
     }else b.setAttribute('aria-label',label+'。'+(f?'保留本次推荐机会。':'拒绝后不再获得本次推荐机会。'));
    }
    if(rehabPlan&&i===0){
     // Keep the original art intact. Cover its sample amount inside the live A button.
     b.classList.add('rehab-plan-accept');
     if(planAmount){
      const field=el('span',planAmount,'rehab-plan-balance');
      if(planAmount.length>7)field.classList.add('with-cents');
      b.append(field);
     }else{
      canvas.classList.add('rehab-plan-paid');
      canvas.style.setProperty('--plan-art','url("'+art+'")');
     }
     const cost=planAmount?'需一次性缴清剩余学费 '+planAmount+'。':'';
     b.setAttribute('aria-label',label+'。'+cost+'学习剩余时间减少1个月，自由时间减少3小时，压力减少5，幸福度增加2，同学亲密度增加3。');
     img.alt=title+'。'+cardStory;
    }
    if(!f&&r.kind==='doctor-manager-leave'&&i===1){
     canvas.classList.add('doctor-leave-card');
     b.classList.add('doctor-leave-decline');
     b.replaceChildren(el('b','B'),q.label);
    }
    if(!f&&r.kind==='doctor-manager-lecture'&&i===1){
     const line=el('span',null,'doctor-lecture-decline');
     line.append(el('b','B'),q.label);
     b.append(line);
    }
    ['left','top','width','height'].forEach((k,j)=>b.style[k]=box[j]+'%');
    if(notices.some(Boolean)){
     b.classList.add(i?'revision-quick':'revision-full');
     if(notices[i]){
      b.append(el('span',notices[i],'revision-notice'));
      b.setAttribute('aria-label',label+'。'+notices[i]);
     }
    }
    if(timeWarning){
     const base=doctorCoworker?1536:(nurseTwoChoices||nurseRace||gathering||support)?1484:(caseDiscussion||directorCareArt)?1433:nurseCareArt?1432:r.kind==='coworker-bookshelf'?1265:1335, extra=doctorCoworker?112:100;
     b.style.top=(box[1]*base+(i?100*extra:0))/(base+extra)+'%';
     b.style.height=(box[3]*base+(i?0:100*extra))/(base+extra)+'%';
     if(i===0){
      b.setAttribute('aria-label',label+'。'+timeWarning);
      b.append(el('span',timeWarning,'coworker-time-warning'));
     }
    }
   }
   b.onclick=()=>{
    if(!valid())return;
    b.disabled=true;
    if(rehabRevise&&notices[i]!==revisionNotice(q))return open();
    if(rehabPlan&&i===0&&EducationPlans.balance(state.study)!==tuition)return open();
    if(shortfall&&i===0){
     const needed=EducationPlans.balance(state.study);
     close();
     if(state.cash>=needed)return open();
     return showFundingOptions(needed,()=>{
      if(state===owner&&slot===chosen&&current()?.id===id&&current()?.status===phase)open();
     });
    }
    const free=currentCareerTime().free;const opts={cardTitle:title,free:def.introduction?Math.max(0,free-necessaryPetCareHours()):free,forcedTime:x=>recordForcedEventTime(state,x),graduate:()=>completeEducation(state,state.month,{},true),save};const result=f?C.confirmFollowup(state,id,opts,i):C.confirm(state,id,i,opts);if(!result.ok){
     // The original choice remains pending until the player pays or declines.
     if(nursePlan&&i===0&&result.reason==='funds'){
      const record=current();
      record.tuitionShortfall=true;
      if(save()!==false)return open();
      delete record.tuitionShortfall;
      b.disabled=false;
      msg.textContent='本次未保存，请重试。';
      return;
     }
     msg.textContent=({funds:'现金不足，请先筹措费用。',time:'自由时间不足，无法完成这个选项。',energy:'能量不足，暂不能接受。',job:'当前工作或上司已变化，不能结算这张工作卡。',pet:'当前没有适用的外出宠物。',study:'学习计划已变化，当前卡片暂不能结算。',lease:'当前租约已变化，当前卡片暂不能结算。'})[result.reason]||'本次未保存，结算已恢复，请重试。';b.disabled=false;if(result.reason==='funds'&&!wrap.querySelector('.relationship-funding')){const fund=el('button','筹措本次费用','relationship-funding');fund.onclick=()=>{if(!valid())return;close();showFundingOptions(Math.max(-q.cash,q.studyMonths&&EducationPlans.current(state.study)?EducationPlans.balance(state.study):0),()=>{if(state===owner&&slot===chosen)open();});};wrap.append(fund);}return;}close();if(result.followup){open();return;}render();if(result.receipt?.resultText){
   const resultCard=el('section',null,'relationship-life-overlay');active=resultCard;resultCard.setAttribute('role','dialog');resultCard.setAttribute('aria-modal','true');resultCard.setAttribute('aria-label',title);
   const panel=el('div',null,'relationship-life-wrap relationship-redraw');
   const next=el('button','继续','relationship-redraw-option');next.type='button';next.onclick=()=>{close();finish();};
   const receipt=result.receipt;
   panel.append(el('h2',receipt.resultTitle||title),el('p',receipt.resultText,'relationship-redraw-story'));
   if(def.agentChoice&&!result.expired){
    panel.classList.add('agent-map-card');
    const signed=n=>n>0?'+'+n:String(n);
    panel.append(el('p','亲密度 '+signed(receipt.appliedIntimacy)+'　幸福度 '+signed(receipt.appliedHappiness),'relationship-redraw-note'));
    const after=el('details');
    after.append(el('summary','阅读后记 · '+receipt.afterTitle),el('p',receipt.afterText,'relationship-redraw-story'));
    panel.append(after);
   }
   panel.append(next);resultCard.append(panel);document.body.append(resultCard);document.body.classList.add('relationship-card-open');next.focus();
  }else finish();};(reviewed?wrap.firstElementChild:canvas).append(b);});
  wrap.append(msg);node.append(wrap);
  node.onkeydown=e=>{if(e.key==='Tab'){const buttons=[...wrap.querySelectorAll('button:not(:disabled)')];const first=buttons[0],last=buttons.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}};wrap.querySelector('button')?.focus({preventScroll:true});return true;
 }
 const beforeTime=currentCareerTime;currentCareerTime=function(){const t=beforeTime();return !state?t:{...t,free:Math.max(0,t.free-(state.relationshipLife?.hours?.[state.month]||0))};};
 const beforeClear=clearModals;clearModals=function(){close();return beforeClear.apply(this,arguments);};
 const beforeResume=resumeTownMove;resumeTownMove=function(){if(waiting()&&open())return;return beforeResume.apply(this,arguments);};
 const beforeFinish=finish;finish=function(){if(waiting()&&open())return;return beforeFinish.apply(this,arguments);};
 const beforeReturn=openForcedTimeReturn;openForcedTimeReturn=function(){if(waiting()&&open())return;return beforeReturn.apply(this,arguments);};
 const beforeRoll=rollTown;rollTown=function(){if(waiting()){open();return;}return beforeRoll.apply(this,arguments);};
 const beforeShow=showEvent;showEvent=function(type,...args){if(type==='读档成功'&&waiting()&&open())return;return beforeShow(type,...args);};
 window.RelationshipLifePages={open,close,waiting,canOpen};
})();
