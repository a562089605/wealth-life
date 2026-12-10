(function(){
 const illustrations={
  dreamHome:['买下自己的第一套房',0],dreamBookshop:['咖啡书店',1],dreamFilm:['拍自己的电影',2],
  dreamRest:['躺平',3],dreamSchool:['捐一座学校',4],dreamTravel:['环球旅行',5],
  dreamPark:['建造游乐园',6],dreamCruise:['环球邮轮',7],dreamScholarship:['助学基金',8],
  dreamRetire:['提前退休',9]
 };
 const descriptions={
  dreamHome:'我想买一套带阳台的小房子。搬进去的第一天，把窗边留给一张小桌，阳台种上两盆薄荷。下班回来，拧开门锁，终于可以按自己的喜好，慢慢把这里布置成家。',
  dreamBookshop:'我想在小镇开一家咖啡书店。靠窗摆两张小桌，书架上留一格放邻居推荐的书。周六下午，客人可以带一本读完的书来交换，再喝一杯我煮的咖啡。',
  dreamFilm:'我想拍一部自己写的电影。从第一版剧本到最后一次剪辑，我想跟着剧组把它做完。首映那天，我想坐在影院最后一排，看观众的反应。就像看着一个孩子一点点长大，终于有一天，它也走进了别人的生活。',
  dreamRest:'我想攒够钱，给自己放一个能安心休息的长假。工作日也可以睡到自然醒，去菜市场买点菜，下午把搁了半年的小说读完。哪天想重新工作，再慢慢挑。',
  dreamSchool:'我想出资建一所小学，让住在附近的孩子能就近上学。教室要有大窗户，图书室放孩子够得着的书架，雨天也有一块能跑跳的地方。',
  dreamTravel:'我想背着行李出发，慢慢走过几个大洲。在里斯本搭一次老电车，在京都逛清晨的市场，在秘鲁跟着当地向导走一段山路。每到一站，就给自己寄一张明信片。',
  dreamPark:'我想建一座一家人能玩上一整天的游乐园。园里有孩子第一次敢坐的过山车、傍晚亮灯的摩天轮，也有让陪玩的家长坐下歇脚的树荫。',
  dreamCruise:'我想留出几个月，坐一趟环游世界的邮轮。靠港就下船逛逛，海上的日子在甲板读书。等船驶回出发的港口，我想把一路看过的日出写进同一本航海日记。',
  dreamScholarship:'我想设立一笔助学基金，每年帮几位因费用犹豫的学生付学费和书本费。我希望他们收到录取信时，能先想自己想学什么，再决定去哪所学校。',
  dreamRetire:'我想在法定退休年龄前攒够长期生活费，把时间交还给自己。每周去社区图书馆做半天志愿者，天气好就骑车出门，也能随时留出几天陪家人。'
 };
 const dollars=value=>money(value).replace(/\.00$/,'');
 const make=(tag,text,className)=>{
  const el=document.createElement(tag);
  if(text)el.textContent=text;
  if(className)el.className=className;
  return el;
 };
 let starting=false;

 function choose(){
  const panel=make('section','','dream-opening');
  panel.id='dreamOpening';
  panel.setAttribute('aria-labelledby','dreamOpeningTitle');
  const career=$('job');
  const back=make('button','← 返回职业选择','dream-back');
  back.type='button';
  back.onclick=()=>{
   career.dispatchEvent(new Event('change',{bubbles:true}));
   $('wlJob').querySelector('[data-career-selection=browse]')?.focus();
  };
  const title=make('h2','选择你的梦想');
  title.id='dreamOpeningTitle';
  const heading=make('p','已选职业：'+(window.HospitalCareers.byId(career.value)?.label??JOBS[career.value][0].split(' ')[0]),'dream-career');
  const list=make('fieldset','','dream-options');
  list.append(make('legend','梦想及所需资金','dream-sr'));
  for(const [id,goal] of Object.entries(DreamGoals.goals)){
   const [label,index]=illustrations[id];
   const item=make('label','','dream-option');
   const radio=make('input');
   radio.type='radio';
   radio.name='openingDream';
   radio.value=id;
   const name=make('strong',label);
   const amount=make('span',dollars(goal.target));
   const icon=make('span','','dream-illustration');
   icon.style.backgroundPositionX=(index*100/9)+'%';
   icon.setAttribute('aria-hidden','true');
   item.append(radio,name,amount,icon);
   list.append(item);
  }
  const description=make('p','','dream-description');
  description.hidden=true;
  description.setAttribute('aria-live','polite');
  const confirm=make('button','确认梦想，开始新人生','dream-primary');
  confirm.type='button';
  confirm.disabled=true;
  list.onchange=()=>{
   const selected=list.querySelector(':checked');
   confirm.disabled=!selected;
   const text=descriptions[selected?.value];
   description.hidden=!text;
   if(text){
    const card=selected.closest('.dream-option');
    const cards=Array.from(list.querySelectorAll('.dream-option'));
    const index=cards.indexOf(card);
    const rowEnd=cards[index-index%2+1]||card;
    rowEnd.after(description);
   }
   description.textContent=text||'';
  };
  confirm.onclick=()=>{
   const selected=list.querySelector(':checked');
   if(!selected||starting)return;
   $('lifeGoal').value=selected.value;
   $('lifeGoal').onchange();
   starting=true;
   confirm.disabled=true;
   try{$('start').click();}
   finally{
    starting=false;
    if($("home").classList.contains("hidden"))career.dispatchEvent(new Event("change",{bubbles:true}));
    else confirm.disabled=false;
   }
  };
  panel.append(back,title,heading,list,description,confirm);
  $('wlJob').replaceChildren(panel);
  back.focus();
 }

 function initialize(s){
  if(starting&&DreamGoals.selected(s))s.dreamWelcome='pending';
 }

 function welcome(){
  if(state?.dreamWelcome!=='pending'||document.getElementById('dreamWelcome'))return;
  const goal=DreamGoals.selected(state);
  if(!goal)return;
  const owner=state;
  const dialog=make('dialog','','dream-welcome');
  dialog.id='dreamWelcome';
  dialog.setAttribute('aria-labelledby','dreamWelcomeTitle');
  const title=make('h2','欢迎回家');
  title.id='dreamWelcomeTitle';
  const label=make('p','你的梦想','dream-career');
  const dream=make('p',goal.name+' · '+dollars(goal.target),'dream-welcome-goal');
  const stage=make('h3','第一阶段 · 积累资产');
  const instruction=make('p','让每月被动收入超过每月必要支出。进入快车道后，到达梦想格并支付费用。');
  const encouragement=make('p','从今天的小决定开始，慢慢走向你想要的生活。','dream-encouragement');
  const status=make('p');
  status.setAttribute('role','status');
  status.hidden=true;
  const close=make('button','开始本月安排','dream-primary');
  close.type='button';
  close.onclick=()=>{
   if(state!==owner){dialog.close();return;}
   state.dreamWelcome='seen';
   try{
    if(save()===false)throw Error('Could not save dream welcome');
    dialog.close();
   }catch{
    state.dreamWelcome='pending';
    status.textContent='暂未保存，请再试一次。';
    status.hidden=false;
   }
  };
  dialog.addEventListener('cancel',event=>event.preventDefault());
  dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  dialog.append(title,label,dream,stage,instruction,encouragement,status,close);
  document.body.append(dialog);
  dialog.showModal();
 }

 window.DreamOpening={choose,initialize,welcome};
})();
