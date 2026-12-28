(function () {
 'use strict';

 const artRoot = 'assets/school-career/map/';
 const confirmedArtRoot = 'assets/school-career/map-c/';
 const roleByCard = Object.fromEntries(Object.entries(schoolMapCards)
  .flatMap(([role, deck]) => deck.map(card => [card.id, role])));
 const confirmedFollowups = new Set(['principal-press-visit', 'principal-campus-budget']);
 const summerProjects={'翻新并扩大操场':'track','改造饭堂并安装空调':'canteen'};
 const confirmedAnnouncements = new Set(['typhoon-a-closed', 'typhoon-a-open',
  'typhoon-b-closed', 'typhoon-b-open', 'typhoon-c-closed', 'typhoon-c-open']);
 const effectArt = {
  hours: 'assets/shift-map-20261208/time.webp',
  energy: 'assets/shift-map-20261208/energy.webp',
  stress: 'assets/shift-map-20261208/stress.webp',
  happiness: 'assets/shift-map-20261208/happy.webp',
  communication: 'assets/school-career/skills-thumb-communication.webp',
  instruction: 'assets/school-career/skills-thumb-instruction.webp',
  administration: 'assets/school-career/skills-thumb-administration.webp'
 };
 const vicePrincipalArt = 'assets/school-career/vice-principal/';
 const playerStats = ['energy', 'stress', 'happiness'];
 const skills = [['communication', '沟通协调'], ['instruction', '教学设计'], ['administration', '学校管理']];
 const stats = [
  ['hours', '自由时间', ' 小时'], ['energy', '能量', ''], ['stress', '压力', ''],
  ['happiness', '幸福度', ''], ...skills.map(([key, label]) => [key, label, ' XP'])
 ];

 function savedCard(move) {
  if (!move.schoolCard) return null;
  return Object.values(schoolMapCards).flat().find(card => card.id === move.schoolCard)
   ?? retiredSchoolMapCards.find(card => card.id === move.schoolCard);
 }

 function draw(move, deck) {
  const seen = state.schoolCareer?.mapCardsSeen || [];
  const unseen = deck.filter(card => !seen.includes(card.id));
  const pool = unseen.length ? unseen : deck;
  const card = pool[Math.floor(Math.random() * pool.length)];
  return PetMapEvents.atomic(state, () => {
   const school = state.schoolCareer ??= {};
   const previous = unseen.length ? seen : seen.filter(id => !deck.some(card => card.id === id));
   school.mapCardsSeen = [...previous, card.id];
   move.schoolCard = card.id;
  }, save) ? card : null;
 }

 function addMapTime(school, hours) {
  if (!hours) return;
  if (school.mapTime?.month !== state.month) school.mapTime = {month:state.month, hours:0};
  school.mapTime.hours += hours;
 }

 function changeStat(stat, change) {
  if (!change) return 0;
  const before = state[stat];
  state[stat] = Math.max(0, Math.min(100, before + change));
  return state[stat] - before;
 }

 function optionBudget(option, forced) {
  const free=currentCareerTime().free;
  const reserve=forced?0:necessaryPetCareHours();
  const available=Math.max(0,free-reserve);
  const hours=option.effects.hours||0;
  const energy=Math.max(0,-(option.effects.energy||0));
  return {available,hours,timeDebt:Math.max(0,hours-available),
   energyDebt:forced?0:Math.max(0,energy-state.energy)};
 }

 function borrowText(budget) {
  const resources=[];
  if(budget.timeDebt)resources.push(budget.timeDebt+' 小时');
  if(budget.energyDebt)resources.push(budget.energyDebt+' 点能量');
  return resources.length?'预用下月 '+resources.join('、'):'';
 }

 function confirmBorrowing(move,card,option,stage,budget) {
  const owner=state,chosenSlot=slot,month=state.month;
  showEvent('职业事件','确认预用下月额度',option.label,[],[
   ['确认'+borrowText(budget),()=>{
    if(state!==owner||slot!==chosenSlot||state.month!==month||state.town?.movement!==move||move.resolved)return;
    clearModals();accept(move,card,option,stage,budget);
   },true],
   ['返回选项',()=>open(move),false]
  ]);
  if ($('eventTitle').textContent !== '确认预用下月额度') return;
  window.modalReturn=()=>open(move);
  const panel=compactElement('article','school-borrow-card');
  panel.setAttribute('aria-label','确认预用下月额度');
  const summary=compactElement('div','school-borrow-summary');
  const choice=compactElement('strong','school-borrow-label',option.label);
  const line=compactElement('p','school-borrow-amount');
  const icon=compactElement('i',budget.energyDebt?'school-borrow-energy':'school-borrow-time');
  icon.setAttribute('aria-hidden','true');
  line.append(icon,compactElement('span','','预用下月'),compactElement('strong','',borrowText(budget).slice('预用下月 '.length)));
  summary.append(choice,line);
  const [confirm,back]=$('actions').querySelectorAll('button');
  confirm.classList.add('school-borrow-confirm');
  back.classList.add('school-borrow-back');
  const close=compactElement('button','school-borrow-close','关闭');
  close.type='button';
  close.onclick=()=>open(move);
  panel.append(summary,confirm,back,close);
  const data=$('eventData');
  data.replaceChildren(panel);
  data.style.display='block';
 }

 function accept(move, card, option, stage, confirmed) {
  const summerProject=option.summerProject??(card.id==='principal-campus-budget'&&stage?summerProjects[option.label]:null);
  if(summerProject&&state.schoolCareer?.campusProject)return;
  const effects=option.effects,forced=(stage?.options??card.options).length===1;
  if(state.town?.movement!==move||move.resolved||move.schoolAnnouncement||move.schoolFollowup!==stage||stage?.result)return;
  const budget=optionBudget(option,forced),{available,hours,timeDebt,energyDebt}=budget;
  if(!forced&&borrowText(budget)&&(!confirmed||borrowText(confirmed)!==borrowText(budget)))
   return confirmBorrowing(move,card,option,stage,budget);
  const ok = PetMapEvents.atomic(state, () => {
   const school = state.schoolCareer ??= {};
   if (hours) {
    if(timeDebt){
     const id='school-map-'+move.id+(stage?'-followup':'');
     const time=recordForcedEventTime(state,{id,month:state.month,hours,available});
     if(forced)state.forcedTimeReturn={month:state.month,id,debt:time.debt,reasons:['职业事件耗尽自由时间']};
    }
    addMapTime(school,Math.min(available,hours));
   }
   if(energyDebt){
    const dueMonth=state.month+1,debt=school.energyDebt??={};
    debt[dueMonth]=(debt[dueMonth]||0)+energyDebt;
   }
   for (const stat of playerStats) changeStat(stat, effects[stat]);
   const earned = {};
   for (const [skill] of skills) {
    if (!effects[skill]) continue;
    const before = SchoolCareer.xp(state, skill);
    const after = Math.min(SchoolCareer.thresholds.at(-1), before + effects[skill]);
    (school.skills ??= {})[skill] = after;
    if (after > before) earned[skill] = after - before;
   }
   if (option.next) {
    move.schoolFollowup = {...option.next, choice:option.label};
   } else if (summerProject) {
    const calendar=coffeeCalendar(state.month);
    const dueMonth=(calendar.year-1)*12+7+(calendar.month>=8?12:0);
    school.campusProject={kind:summerProject,story:option.result,dueMonth};
    move.schoolFollowup={...stage,title:'暑假工程已排期',result:'施工安排已确认。工程将在暑假进行，第 '+coffeeCalendar(dueMonth).year+' 年 8 月开学时查看完工回执。',earned};
   } else if (option.result) {
    move.schoolFollowup = {...stage, result:option.result, selected:option.label, earned};
   } else if (option.announcement) {
    const isClosed = Math.random() < 0.5;
    const result = isClosed ? option.announcement.closed : option.announcement.open;
    const followup = result.effects;
    const applied = {};
    if (followup.hours) {
     addMapTime(school, followup.hours);
     applied.hours = -followup.hours;
    }
    for (const stat of playerStats) {
     const change = changeStat(stat, followup[stat]);
     if (change) applied[stat] = change;
    }
    move.schoolAnnouncement = {closed:isClosed, story:result.story,
     effects:applied, art:result.art, choice:option.label};
   } else {
    complete(move, card, stage?.choice ?? option.label);
   }
  }, save);
  if (!ok) return retry('本次选择尚未生效，请重试。');
  if (move.schoolAnnouncement) return renderAnnouncement(move, card);
  if (!move.resolved && move.schoolFollowup) return renderFollowup(move, card);
  clearModals();
  finish();
 }

 function complete(move, card, choice) {
  move.resolved = true;
  move.completedMonth = state.month;
  (state.town.history ??= []).push({id:move.id, die:move.die, to:move.to,
   month:state.month, type:'career', offerId:card.id, outcome:choice,
   ...(move.schoolAnnouncement ? {schoolClosed:move.schoolAnnouncement.closed} : {}),
   ...(move.schoolFollowup?.selected ? {schoolProject:move.schoolFollowup.selected} : {})});
 }

 function retry(message) {
  showEvent('职业事件', '暂未保存', message, [],
   [['重试', () => open(state.town.movement), true]]);
  $('eventClose').hidden = true;
 }

 function renderAnnouncement(move, card) {
  const result = move.schoolAnnouncement;
  const owner = state, chosenSlot = slot, month = state.month;
  const effects = result.effects ?? {stress:result.stress};
  const rows = stats.filter(([key]) => effects[key]).map(([key, label, unit]) =>
   [label, (effects[key] > 0 ? '+' : '−') + Math.abs(effects[key]) + unit]);
  showEvent('县市政府公告', result.closed ? '明天停班停课' : '明天照常上课', result.story, rows,
   [['继续', () => {
    if (state !== owner || slot !== chosenSlot || state.month !== month ||
        state.town?.movement !== move || move.resolved) return;
    if (!PetMapEvents.atomic(state, () => complete(move, card, result.choice), save)) {
     return retry('公告已保留，请重试。');
    }
    clearModals();
    finish();
   }, true]]);
  if (confirmedAnnouncements.has(result.art)) {
   presentConfirmedResult(result.art, result.story, effects, '县市政府公告 · 小学副校长');
  } else if (result.art) {
   const box = $('eventData');
   box.prepend(cardArt(vicePrincipalArt + result.art + '.webp'));
   box.firstElementChild.style.gridColumn = '1 / -1';
   box.closest('.event').classList.add('coffee-painted-event', 'career-event-live', 'school-map-event');
  }
  $('eventClose').hidden = true;
 }

 function cardArt(src) {
  const art = document.createElement('div');
  const image = document.createElement('img');
  art.className = 'career-hero career-event-hero';
  image.src = src;
  image.alt = '';
  art.append(image);
  return art;
 }

 function compactElement(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
 }

 const reviewedWeekendLayout = new Set([
  'proposal-rejected',
  'principal-accessible-stage',
  'principal-press-visit-followup',
  'principal-teacher-vacancy',
  'principal-campus-budget',
  'principal-campus-budget-track-scheduled',
  'principal-campus-budget-canteen-scheduled'
 ]);
 const reviewedParagraphLayout = new Set([
  'pencil-case',
  'handmade-card',
  'teacher-word-relay',
  'teacher-grading-correction',
  'transfer-breakfast',
  'campus-open-day',
  'bean-sprouts',
  'hallway-display',
  'proposal-rejected',
  'principal-accessible-stage',
  'principal-press-visit-followup',
  'principal-teacher-vacancy',
  'principal-campus-budget',
  'principal-campus-budget-track-scheduled',
  'principal-campus-budget-canteen-scheduled'
 ]);

 const reviewedEffectIcons = {
  'open-lesson-help': {instruction: 'instruction', communication: 'communication'},
  'teacher-word-relay': {instruction: 'instruction'},
  'teacher-grading-correction': {communication: 'communication'},
  'transfer-breakfast': {instruction: 'instruction', communication: 'communication'},
  'parent-ranking': {communication: 'communication'},
  'campus-open-day': {communication: 'communication', administration: 'administration'},
  'makeup-test': {administration: 'administration'},
  'exchange-bus': {administration: 'administration'},
  'grading-standard': {instruction: 'instruction'},
  'lunch-venue': {administration: 'administration'},
  'computer-lab': {administration: 'administration'},
  'principal-accessible-stage': {happiness: 'broadcast-happy'},
  'principal-press-visit': {administration: 'administration'},
  'principal-press-visit-followup': {communication: 'communication', administration: 'administration'},
  'principal-campus-budget': {communication: 'communication'},
  'principal-campus-budget-followup': {administration: 'administration'},
  'principal-campus-budget-track-scheduled': {administration: 'administration'},
  'principal-campus-budget-canteen-scheduled': {administration: 'administration'},
  'principal-homework-trial': {instruction: 'instruction', administration: 'administration'}
 };
 const reviewedChoiceBreaks = {
  'teacher-grading-correction': {'承认批错，补回分数': '承认批错，'},
  'transfer-breakfast': {'一起重排分组流程': '一起重排'},
  'campus-open-day': {'把队伍移到一侧': '把队伍'},
  'makeup-test': {'设置统一领取点': '设置统一'},
  'exchange-bus': {'一个小组一起换车': '一个小组'},
  'lunch-venue': {'开放活动室分批用餐': '开放活动室'},
  'computer-lab': {'合并两张预约表': '合并两张'},
  'principal-press-visit': {'每天开放，重排值勤': '每天开放，'},
  'principal-campus-budget-followup': {'改造饭堂并安装空调': '改造饭堂并'},
  'principal-homework-trial': {'把实验材料送进教室': '把实验材料'}
 };

 function compactCard(data, category, title, story, id, art) {
  const card = compactElement('article', 'school-compact-card');
  card.setAttribute('aria-label', title);
  card.dataset.card = id;
  if (id === 'weekend-grading' || reviewedWeekendLayout.has(id)) card.dataset.weekend = '';
  const header = compactElement('header', 'school-header');
  header.append(compactElement('span', '', category), compactElement('h2', '', title));
  card.append(header);
  if (art) {
   const image = compactElement('img', 'school-hero');
   image.alt = '';
   image.src = art;
   card.append(image);
  }
  const copy = compactElement('p', 'school-story', story);
  if (reviewedParagraphLayout.has(id)) {
   copy.replaceChildren(...story.split(/\n{2,}/).map(paragraph =>
    compactElement('span', 'school-story-paragraph', paragraph)));
  }
  card.append(copy);
  data.replaceChildren(card);
  data.style.display = 'block';
  return card;
 }

 function compactChoice(label, id) {
  const heading = compactElement('span', 'school-choice');
  if (/教材|实验|图书|书车|教案|板报/.test(label + id.replace('lunchtime-library', '图书'))) heading.dataset.book = '';
  const icon = compactElement('i');
  icon.setAttribute('aria-hidden', 'true');
  const text = compactElement('span', '', label);
  const firstLine = reviewedChoiceBreaks[id]?.[label];
  if (firstLine) text.replaceChildren(firstLine, document.createElement('br'), label.slice(firstLine.length));
  heading.append(icon, text);
  return heading;
 }

 function compactEffects(rows, id) {
  rows.className = 'school-effects';
  const sprites = {
   hours: [[823.53, 1400], [13.01, 69.23]],
   energy: [[1000, 1500], [62.30, 68.88]],
   stress: [[800, 1166.67], [10.61, 78.91]]
  };
  for (const row of rows.children) {
   const [source, name, amount] = row.children;
   const sprite = sprites[row.dataset.effect];
   const icon = sprite ? compactElement('i', 'school-effect-icon') : source;
   if (sprite) {
    const [size, position] = sprite;
    icon.style.setProperty('--icon-size', size.map(value => value + '%').join(' '));
    icon.style.setProperty('--icon-position', position.map(value => value + '%').join(' '));
   } else {
    icon.className = 'school-effect-icon';
    const reviewedIcon = reviewedEffectIcons[id]?.[row.dataset.effect];
    if (reviewedIcon) {
     icon.src = confirmedArtRoot + reviewedIcon + '.webp';
     icon.dataset.reviewedIcon = '';
    }
   }
   const value = compactElement('span', 'school-value');
   value.append(name, amount);
   row.className = 'school-effect';
   row.replaceChildren(icon, value);
  }
 }

 function compactResult(id, category, story, effects, art) {
  const data = $('eventData');
  const button = $('actions').querySelector('button');
  const title = $('eventTitle').textContent;
  const card = compactCard(data, category, title, story, id, art);
  const rows = compactElement('div');
  for (const [key, label, unit] of stats) {
   if (effects[key]) appendEffect(rows, key, label, effects[key], unit);
  }
  compactEffects(rows, id);
  const choice = compactChoice(id === 'school-holiday' ? '继续' : button.textContent, id);
  button.className = 'school-option';
  button.replaceChildren();
  if (rows.childElementCount) button.append(rows);
  button.append(choice);
  card.append(button);
 }

 function appendEffect(container, key, label, value, unit) {
  const row = document.createElement('div');
  const icon = document.createElement('img');
  const name = document.createElement('span');
  const amount = document.createElement('strong');
  icon.src = effectArt[key];
  icon.alt = '';
  name.textContent = label;
  amount.textContent = (value > 0 ? '+' : '−') + Math.abs(value) + unit;
  row.dataset.effect = key;
  row.append(icon, name, amount);
  container.append(row);
 }

 function presentConfirmedResult(key, story, effects = {}, category = $('eventType').textContent) {
  compactResult(key, category, story, effects, confirmedArtRoot + key + '.webp');
 }

 function renderFollowup(move, card) {
  const stage = move.schoolFollowup;
  if (!stage.result) return renderCard(move, card, stage);
  const owner = state, chosenSlot = slot, month = state.month;
  const rows = skills.filter(([key]) => stage.earned?.[key])
   .map(([key, label]) => [label, '+' + stage.earned[key] + ' XP']);
  const project = card.id === 'principal-campus-budget'
   ? {'翻新并扩大操场': ['track', '操场翻新完毕'],
      '改造饭堂并安装空调': ['canteen', '饭堂改造完毕']}[stage.selected]
   : null;
  const title = project?.[1] ?? stage.title;
  showEvent(project ? '职业后续 · 小学校长' : '职业后续', title, stage.result,
   project ? [] : rows, [['继续', () => {
   if (state !== owner || slot !== chosenSlot || state.month !== month ||
       state.town?.movement !== move || move.resolved) return;
   if (!PetMapEvents.atomic(state, () => complete(move, card, stage.choice), save)) {
    return retry('处理结果已保留，请重试。');
   }
   clearModals();
   finish();
  }, true]]);
  if ($('eventTitle').textContent !== title) return;
  if (project) {
   const key = card.id + '-' + project[0];
   const fallback = () => presentConfirmedResult(key, stage.result);
   const original = card.options.flatMap(option => option.next?.options ?? []).find(option => option.summerProject === project[0]);
   if (original?.result !== stage.result || !principalGResult(key,title,stage.result,{},fallback)) fallback();
  }
  else if (card.id === 'principal-campus-budget' && title === '暑假工程已排期') {
   const kind = state.schoolCareer?.campusProject?.kind;
   const key = kind ? card.id + '-' + kind + '-scheduled' : card.id;
   const art = kind ? confirmedArtRoot + key + '.webp' : undefined;
   const fallback = () => compactResult(key, '职业后续 · 小学校长', stage.result, stage.earned ?? {}, art);
   const year = /^施工安排已确认。工程将在暑假进行，第 (\d+) 年 8 月开学时查看完工回执。$/.exec(stage.result)?.[1];
   if (!['track','canteen'].includes(kind) || !year || stage.earned?.administration !== 2 ||
       !principalGResult(key,title,stage.result,stage.earned,fallback,year)) fallback();
  }
  else $('eventData').closest('.event').classList.add('school-map-event', 'coffee-painted-event');
  $('eventClose').hidden = true;
 }

 const principalGArt = 'assets/school-career/principal/g/';
 const schoolGBoxes = {
  'typhoon-notice': [[3,43.2,94,18],[3,62.2,94,15],[3,78.2,94,20]],
  'lunch-venue': [[3,48,94,20.5],[3,70,94,28]],
  'computer-lab': [[3,48,94,18],[3,68,94,30]],
  'lunchtime-library': [[3,81,94,14]],
  'proposal-rejected': [[3,73,94,24]],
  'principal-accessible-stage': [[3,81,94,14]],
  'principal-press-visit': [[3,50,94,21],[3,73,94,25]],
  'principal-teacher-vacancy': [[3,81,94,14]],
  'principal-campus-budget': [[3,80,94,16]],
  'principal-homework-trial': [[3,47,94,21],[3,69,94,26]],
  'principal-press-visit-followup': [[3,79,94,16]],
  'principal-campus-budget-followup': [[3,55,94,20],[3,76,94,22]]
 };
 const unavailableSchoolG = new Set();

 function canShowSchoolG(key, page, reference, role) {
  const boxes = schoolGBoxes[key];
  return ['小学副校长','小学校长'].includes(role) && !unavailableSchoolG.has(key) &&
   boxes?.length === page.options.length && page.title === reference?.title &&
   page.story === reference.story && page.options.length === reference.options.length &&
   page.options.every((option,index) => {
    const original = reference.options[index];
    return option.label === original.label && option.description === original.description &&
     stats.every(([stat]) => (option.effects[stat] || 0) === (original.effects[stat] || 0)) &&
     !borrowText(optionBudget(option, page.options.length === 1)) &&
     skills.every(([skill]) => !option.effects[skill] ||
      SchoolCareer.xp(state, skill) + option.effects[skill] <= SchoolCareer.thresholds.at(-1));
   });
 }

 function schoolGFrame(box, key, title, story, onError) {
  const principal = key.startsWith('principal-');
  const frame = compactElement('article', principal ? 'school-principal-g' : 'school-vice-principal-g');
  frame.style.position = 'relative';
  frame.setAttribute('aria-label', title);
  const img = compactElement('img');
  img.alt = title + '。' + story;
  img.style.cssText = 'display:block;width:100%;height:auto';
  img.addEventListener('error', () => {
   unavailableSchoolG.add(key);
   if (frame.isConnected) onError();
  }, {once:true});
  img.src = (principal ? principalGArt : vicePrincipalArt + 'g/') + key + '.webp';
  frame.append(img);
  box.replaceChildren(frame);
  box.style.display = 'block';
  return frame;
 }

 function schoolGChoice(button, option, bounds) {
  const effects = stats.filter(([key]) => option.effects[key]).map(([key, label, unit]) => {
   const value = option.effects[key] * (key === 'hours' ? -1 : 1);
   return label + (value > 0 ? '+' : '−') + Math.abs(value) + unit;
  });
  button.className = 'relationship-life-hit';
  button.setAttribute('aria-label', [option.label, option.description, ...effects].filter(Boolean).join('，'));
  ['left','top','width','height'].forEach((name,index) => {button.style[name] = bounds[index] + '%';});
 }

 function principalGResult(key, title, story, effects, fallback, year) {
  const button = $('actions').querySelector('button');
  if (!button || unavailableSchoolG.has(key)) return false;
  const box = $('eventData');
  const frame = schoolGFrame(box, key, title, story, () => {
   $('actions').append(button);
   box.style.display = '';
   fallback();
  });
  if (year && year !== '1') {
   const date = compactElement('span','school-project-year',year);
   date.setAttribute('aria-hidden','true');
   date.style.cssText = 'position:absolute;left:34.4%;top:65.5%;width:4.4%;height:5%;display:grid;place-items:center;background:radial-gradient(ellipse,#fff4e0 59%,transparent 80%);color:#132419;line-height:1;font-family:WealthHand,KaiTi,serif';
   date.style.fontSize = (year.length === 1 ? 6.1 : 7 / year.length) + 'cqw';
   frame.style.containerType = 'inline-size';
   frame.append(date);
  }
  schoolGChoice(button,{label:button.textContent,effects},year ? [3,79.5,94,16] : [8,84.5,84,12]);
  frame.append(button);
  box.closest('.event').classList.add('school-map-event');
  return true;
 }

 function renderCard(move, card, stage) {
  const page = stage ?? card;
  const role = roleByCard[card.id];
  const confirmed = role && (!stage || confirmedFollowups.has(card.id));
  const category = stage ? '职业后续' : '职业事件卡';
  showEvent(confirmed ? category + ' · ' + role : stage ? '职业后续' : '职业事件',
   page.title, page.story, [], []);
  if ($('eventTitle').textContent !== page.title) return;
  $('actions').replaceChildren();
  const box = $('eventData');
  const src = stage ? stage.image : card.image ?? (card.art ? vicePrincipalArt + card.art + '.webp'
   : card.id === 'group-discussion' ? 'assets/confirmed-20261128/group-discussion.webp' : artRoot + card.id + '.webp');
  box.replaceChildren();
  let optionTarget = box;
  const artworkKey = card.id + (stage ? '-followup' : '');
  const reference = stage ? card.options.find(option => option.label === stage.choice)?.next : card;
  const illustrated = canShowSchoolG(artworkKey, page, reference, role);
  if (illustrated) {
   optionTarget = schoolGFrame(box, artworkKey, page.title, page.story, () => {
    if (state.town?.movement === move && !move.resolved) open(move);
   });
  } else if (confirmed) {
   const key = card.id + (stage ? '-followup' : '');
   const art = confirmedArtRoot + key + '.webp';
   optionTarget = compactCard(box, category + ' · ' + role, page.title, page.story, key, art);
  } else if (src) {
   const art = cardArt(src);
   if (card.id.startsWith('teacher-')) art.classList.add('teacher-skill-card-art');
   box.append(art);
  }
  box.style.display = 'block';
  const owner = state, chosenSlot = slot, month = state.month;
  for (const [index, option] of page.options.entries()) {
   const button = document.createElement('button');
   button.type = 'button';
   if (illustrated) {
    schoolGChoice(button, option, schoolGBoxes[artworkKey][index]);
   } else {
    button.className = confirmed ? 'school-option' : 'career-event-option';
    if (!confirmed) button.textContent = option.label;
    if (option.description) {
     const description = document.createElement('small');
     description.textContent = option.description;
     button.append(description);
    }
    const rows = document.createElement('div');
    rows.className = 'career-event-effects';
    for (const [key, label, unit] of stats) {
     let value = option.effects[key] || 0;
     if (key === 'hours') value = -value;
     if (unit === ' XP') value = Math.min(value, Math.max(0,
      SchoolCareer.thresholds.at(-1) - SchoolCareer.xp(state, key)));
     if (!value) continue;
     if (confirmed) {
      appendEffect(rows, key, label, value, unit);
      continue;
     }
     const row = document.createElement('div');
     const name = document.createElement('span');
     const amount = document.createElement('strong');
     name.textContent = label;
     amount.textContent = (value > 0 ? '+' : '−') + Math.abs(value) + unit;
     row.append(name, amount);
     rows.append(row);
    }
    if (confirmed) compactEffects(rows, optionTarget.dataset.card);
    if (!confirmed || rows.childElementCount) button.append(rows);
    const budget=optionBudget(option,page.options.length===1);
    const borrowing=borrowText(budget);
    if(borrowing){
     const hint=document.createElement('small');hint.textContent=borrowing;button.append(hint);
    }
    if (confirmed) button.append(compactChoice(option.label, optionTarget.dataset.card));
   }
   button.onclick = () => {
    if (state !== owner || slot !== chosenSlot || state.month !== month || !button.isConnected || button.disabled) return;
    button.disabled = true;
    accept(move, card, option, stage);
   };
   optionTarget.append(button);
  }
  box.closest('.event').classList.add('school-map-event');
  if (!confirmed) box.closest('.event').classList.add('coffee-painted-event', 'career-event-live');
  $('eventClose').hidden = true;
 }

 function showHoliday(move){
  const owner=state,month=state.month,chosenSlot=slot;
  showEvent('小学教师','本月无职业事件发生','暑假期间，请尽情享受你的假期吧。',[],[['继续走格',()=>{
   if(state!==owner||state.month!==month||slot!==chosenSlot||state.town?.movement!==move||move.resolved)return;
   if(!PetMapEvents.atomic(state,()=>complete(move,{id:'school-holiday'},'继续走格'),save))
    return retry('假期提示尚未保存，请重试。');
   finish();
  },true]]);
  compactResult('school-holiday', '暑假提示 · 小学教师', $('eventDesc').textContent, {},
   confirmedArtRoot + 'school-holiday.webp');
  $('eventClose').hidden=true;
 }

 function open(move) {
  const deck = schoolMapCards[state.job];
  if (!deck || !SchoolCareer.working(state) || !move || move.resolved) return false;
  const saved = savedCard(move);
  // Follow-ups already contain their own artwork, choices and applied results.
  // Keep them tied to the original card ID even if that card is no longer in the deck.
  const original = saved ?? {id:move.schoolCard || 'legacy-school-card'};
  if (move.schoolAnnouncement) renderAnnouncement(move, original);
  else if (move.schoolFollowup) renderFollowup(move, original);
  else if (!saved&&SchoolCareer.isSummerBreak(state)){
   showHoliday(move);
  } else {
   const card = saved ?? draw(move, state.schoolCareer?.campusProject?deck.filter(card=>card.id!=='principal-campus-budget'):deck);
   if (card) renderCard(move, card);
   else retry('职业卡尚未保存，请重试。');
  }
  return true;
 }

 const timeBefore = currentCareerTime;
 currentCareerTime = function () {
  const time = timeBefore();
  const used = state?.schoolCareer?.mapTime;
  return used && used.month === state.month
   ? {...time, free:Math.max(0, time.free - used.hours)} : time;
 };

 function settleCampusProject(s,settlement){
  const project=s.schoolCareer?.campusProject;
  if(!project||s.month<project.dueMonth)return;
  settlement.schoolCampusProject=project;
  s.schoolCareer.latestCampusProject=project;
  delete s.schoolCareer.campusProject;
 }

 function showCampusProject(project,back){
  const title=project.kind==='track'?'操场翻新完毕':'饭堂改造完毕';
  showEvent('校庆募捐 · 工程回执',title,project.story,[],[['继续',()=>{
   clearModals();
   back();
  },true]]);
  const key = 'principal-campus-budget-'+project.kind;
  const fallback = () => presentConfirmedResult(key,project.story);
  const original = schoolMapCards['小学校长'].find(card => card.id === 'principal-campus-budget')
   ?.options.flatMap(option => option.next?.options ?? []).find(option => option.summerProject === project.kind);
  if (original?.result !== project.story || !principalGResult(key,title,project.story,{},fallback)) fallback();
 }

 window.SchoolMapCards = {open,settleCampusProject,showCampusProject,compactCard,compactChoice};
})();
