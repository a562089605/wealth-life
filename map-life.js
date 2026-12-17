// Map life cards. Each stage is saved before its controls can be used.
(function () {
  const option = (label, effects = {}) => ({label, ...effects});
  const card = (title, body, ...options) => ({title, body, options});
  const cards = {
    coffee: card('今日份快乐', '你路过咖啡店买咖啡。店员笑着说，前一位顾客已经替你付了账。',
      option('也请下一位喝一杯', {cash:-7, happiness:6, stress:-2}), option('谢过离开', {happiness:3, stress:-2})),
    books: card('免费书架', '路过社区书架，你发现一本一直想看的书。',
      option('坐下来读一会儿', {hours:1, happiness:4, stress:-3}), option('把书带走，下次再读', {happiness:1}), option('买一本书来交换', {cash:-12, happiness:5})),
    late: card('上班迟到了', '车刚开走。再等一班，你就要迟到了。',
      option('等下一班公交', {hours:1, stress:3}), option('打车赶过去', {cash:-24, stress:1})),
    phone: card('手机摔坏了', '手机掉在地上，屏幕裂了，勉强还能用。',
      option('进店换屏', {cash:-329, stress:-2}), option('换一部新手机', {cash:-1299, happiness:6, stress:-2, next:'photo'}), option('先用着，改天再修')),
    stoodUp: card('被放飞机了', '约好的朋友临时来不了。你已经到了，接下来做什么？',
      option('回家'), option('在附近逛一逛', {hours:1, energy:-1, happiness:2, next:'oldFriend'}),
      option('去路边书店看会儿书', {hours:1, stress:-3, next:'reader'}), option('去吃一顿美味的下午茶', {cash:-28, hours:1, happiness:5, stress:-2})),
    tooth: card('牙突然疼起来了', '牙疼了一早上。现在去医院，还是等手头的事办完？',
      option('直接去医院', {hours:1, energy:-2, stress:2, next:'dentist'}), option('今天还有事，先忍一忍', {happiness:-3, stress:3, energy:-2})),
    community: card('社区活动的邀请', '社区过几天有一场活动，工作人员问你愿不愿来帮忙。',
      option('好啊，那天我来帮忙', {next:'volunteer'}), option('谢谢邀请，这次就不去了')),
    movie: card('广场上的露天电影', '路过广场，露天电影快开场了，后排还有空位。',
      option('看', {hours:2, happiness:6, stress:-3}), option('不看')),
    cake: card('温暖小惊喜', '朋友发消息问你在哪。刚吃到一家好吃的蛋糕，顺手给你带了一份。',
      option('接过蛋糕，谢谢你', {happiness:4, intimacy:2})),
    paving: card('踩到一块松动的地砖', '砖缝里溅出一片水，你的鞋袜都湿了。',
      option('去收拾一下', {hours:1, happiness:-2, stress:2, forced:true})),
    photo: card('新手机的第一张照片', '出门试拍新手机时，你看见社区正在征集照片。',
      option('拍几张留给自己', {hours:1, happiness:4, stress:-2}),
      option('挑一张照片投稿', {hours:1, happiness:2, next:'submission'}), option('收起手机，继续走')),
    selected: card('你的照片入选了', '社区发来通知，你的照片入选了展览。',
      option('领取奖金', {cash:60, next:'email'})),
    email: card('一封来自摄影爱好者的邮件', '对方说很喜欢你的照片，想认识你，以后交流拍摄心得。',
      option('回信认识一下', {contact:'摄影爱好者'}), option('看完邮件，不回信')),
    oldFriend: card('碰见老朋友', '走着走着，你碰见一位老朋友，你们决定一起逛逛。',
      option('一起逛逛', {intimacy:3})),
    rejoinedFriend: card('朋友赶来了', '刚才爽约的朋友发来消息，说事情提前办完了，人就在附近。对方向你道了歉，问要不要一起走走。',
      option('一起逛逛', {intimacy:3})),
    soloWalk: card('自己走走', '你顺着街道慢慢逛了一圈，准备继续今天的行程。', option('继续走')),
    reader: card('你也喜欢这个作者？', '书店里有人拿起了你最喜欢的那本书，你们聊了起来。',
      option('交换联系方式', {contact:'书友'})),
    today: card('今天还有号', '前台查了排班，今天还有一个号。',
      option('现在看诊', {treatment:true, stress:-5, happiness:2})),
    noSlot: card('今天没号了', '今天的号已经满了，前台可以帮你约下次看诊。',
      option('预约看诊', {stress:-1, appointment:true})),
    booking: card('到预约时间了', '到了约好的时间，你再次来到医院。',
      option('按预约看诊', {hours:1, treatment:true, stress:-5, happiness:2, forced:true})),
    volunteer: card('活动这天', '你到社区报到，和志愿者们一起布置场地，认识了一位邻居。',
      option('完成义工活动', {hours:3, energy:-3, happiness:4, contact:'邻居', forced:true}))
  };
  const initialContactRelation = 10;
  const lateFallback = option('先通知店里会迟到', {stress:4});
  const mainCards = ['coffee','books','late','phone','stoodUp','tooth','community','movie','cake','paving'];
  const art = new Set([...mainCards,'photo','selected','email','oldFriend','reader','today','noSlot','booking','volunteer']);
  // Button bounds in the approved 1024 × 1536 artwork.
  const fullCards = {
    books: {file:'books-crayon-card.webp', bounds:[[59,895,900,177],[59,1088,900,181],[59,1287,900,181]]},
  };
  const pick = items => items[Math.floor(Math.random() * items.length)];
  const people = () => (state.people || []).filter(person => person && person.id != null);
  const friends = () => people().filter(person => /朋友|好友|书友/.test(person.status || '') ||
    ['friend','pet-social','map-life'].includes(person.origin));
  const clamp = n => Math.max(0, Math.min(100, n));
  const data = () => state.mapLife ??= {seen:{}, hours:{}, appointment:null};
  const movement = () => state.town?.movement;
  const persist = () => save() !== false;

  function eligible(id) {
    if (id === 'late') return state.job && !state.retired && !state.unemployedMonths;
    if (id === 'stoodUp') return people().length > 0;
    if (id === 'cake') return friends().length > 0;
    if (id === 'tooth') return !state.mapLife?.appointment;
    return true;
  }

  function due(move) {
    const appointment = data().appointment;
    return appointment && (state.month > appointment.month || move.id > appointment.moveId);
  }

  const availableCards = () => mainCards.filter(id => state.mapLife?.seen?.[id] !== state.month && eligible(id));

  const pendingDraws = new WeakMap();
  function pendingDraw(move) {
    const draw = pendingDraws.get(state);
    return move && draw?.moveId === move.id && draw.month === state.month ? draw : null;
  }

  function drawCard(move, appointmentOnly) {
    const id = appointmentOnly ? null : pick(availableCards());
    if (!id && !due(move)) return null;
    const person = id === 'stoodUp' ? pick(people()) : id === 'cake' ? pick(friends()) : null;
    return {moveId:move.id, month:state.month, record:{id, stage:id || 'booking', step:0, personId:person?.id}};
  }

  function createRecord(move, record) {
    const store = data();
    move.mapLife = {...record};
    move.opened = true;
    if (record.id) store.seen[record.id] = state.month;
    if (record.id === 'stoodUp') {
      const person = people().find(person => person.id === record.personId);
      if (person) person.relation = clamp((person.relation || 0) - 1);
    }
  }

  function addContact(kind, move) {
    const id = 'map-life-' + state.month + '-' + move.id + '-' + kind;
    state.people ??= [];
    if (state.people.some(person => person.id === id)) return;
    const name = NPC_NAMES.find(name => !state.people.some(person => person.name === name)) || kind;
    state.people.push({id, name, age:state.age || 22, job:kind, city:state.city,
      status:'朋友', origin:'map-life', relation:initialContactRelation, lastInteractionMonth:state.month,
      ...(kind === '摄影爱好者' ? {interests:['摄影']} : {})});
  }

  function nextStage(q, move, record) {
    switch (q.next) {
      case 'dentist': return Math.random() < .5 ? 'today' : 'noSlot';
      case 'submission': return Math.random() < .4 ? 'selected' : null;
      case 'oldFriend': {
        const friend = pick(friends().filter(person => person.id !== record.personId));
        if (friend) {
          record.personId = friend.id;
          return 'oldFriend';
        }
        return friends().some(person => person.id === record.personId) ? 'rejoinedFriend' : 'soloWalk';
      }
      default: return q.next || (record.stage !== 'booking' && due(move) ? 'booking' : null);
    }
  }

  function cost(q) {
    return q.treatment ? roundCash(-240 * (1 - medicalCoverage(state))) : q.cash || 0;
  }

  function finishCard(move) {
    move.mapLife.stage = null;
    move.resolved = true;
    move.completedMonth = state.month;
    (state.town.history ??= []).push({id:move.id, die:move.die, to:move.to,
      month:state.month, type:'life', lifeCard:move.mapLife.id || 'booking'});
  }

  let noticeTimer;
  function showNotice(message) {
    let notice = $('mapLifeNotice');
    if (!notice) {
      notice = document.createElement('div');
      notice.id = 'mapLifeNotice';
      notice.setAttribute('role', 'status');
      notice.style.cssText = 'position:fixed;bottom:calc(4.5rem + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100% - 2rem);padding:10px 16px;border-radius:12px;background:#30261e;color:#fffaf0;box-shadow:0 4px 16px #0003;z-index:10000;pointer-events:none;text-align:center';
      document.body.append(notice);
    }
    notice.textContent = message;
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => notice.remove(), 3200);
  }

  function accept(move, stage, step, q) {
    const record = move.mapLife;
    const free = currentCareerTime().free;
    const cash = cost(q);
    if (movement() !== move || move.resolved || record.step !== step || record.stage !== stage ||
        cash < 0 && state.cash < -cash || q.hours > free && !q.forced) return;
    const stressBefore = state.stress || 0;
    let notice;
    const ok = PetMapEvents.atomic(state, () => {
      if (cash) {
        state.cash = roundCash(state.cash + cash);
        (state.financeLedger ??= []).push({kind:cash > 0 ? 'lifeReward' : 'lifeIncident',
          amount:Math.abs(cash), month:state.month, eventId:'map-life-'+move.id+'-'+step, source:'mapLife'});
      }
      for (const stat of ['energy','happiness','stress']) {
        if (q[stat]) state[stat] = clamp((state[stat] || 0) + q[stat]);
      }
      const person = people().find(person => person.id === record.personId);
      if (person && q.intimacy) person.relation = clamp((person.relation || 0) + q.intimacy);
      if (q.contact) addContact(q.contact, move);
      if (q.hours) {
        const time = q.forced && q.hours > free
          ? recordForcedEventTime(state, {id:'map-life-'+move.id+'-'+step, month:state.month, hours:q.hours, available:free})
          : null;
        const hours = data().hours;
        hours[state.month] = (hours[state.month] || 0) + (time?.used ?? q.hours);
      }
      if (q.appointment) data().appointment = {moveId:move.id, month:state.month};
      if (stage === 'booking') data().appointment = null;
      const next = nextStage(q, move, record);
      if (stage === 'late' && cash < 0) {
        const stressChange = state.stress - stressBefore;
        notice = '打车花费 ' + priceText(-cash) + ' · 压力 +' + stressChange;
      }
      if (q.next === 'submission' && !next) notice = '这次照片没有入选';
      record.step++;
      if (next) record.stage = next;
      else if (stage !== 'booking' && due(move)) record.stage = 'booking';
      else finishCard(move);
    }, persist);
    if (!ok) {
      showEvent('生活事件', '暂未保存', '请重新打开当前事件。', [], [['重试', () => openCard(movement()), true]]);
      return;
    }
    if (move.resolved) { $('eventClose').hidden = false; clearModals(); finish(); }
    else openCard(move);
    if (notice) showNotice(notice);
  }

  function paintFullCard({file, bounds, size:[imageWidth,imageHeight]=[1024,1536]}, list, options, alt, {date=false, story='', floating=false}={}){
    const data = $('eventData');
    const buttons = list ? [...list.children].slice(0,bounds.length) : [];
    if (buttons.length !== bounds.length) return;
    const picture = document.createElement('img');
    picture.alt = alt;
    picture.width = imageWidth;
    picture.height = imageHeight;
    picture.onload = () => {
      if (!list.isConnected || buttons.some(button => button.parentElement !== list)) return;
      const frame = document.createElement('div');
      frame.className = 'map-life-full-card';
      if (floating) frame.classList.add('map-life-floating-art');
      frame.append(picture);
      if (date) {
        const label = document.createElement('span');
        label.className = 'map-life-books-date';
        label.textContent = $('eventMonth').textContent;
        frame.append(label);
      }
      if (story) {
        const label = document.createElement('p');
        label.className = 'map-life-work-contact-story';
        label.textContent = story;
        frame.append(label);
      }
      bounds.forEach(([left, top, width, height], index) => {
        const button = buttons[index];
        const {q, effects} = options[index];
        button.className = 'map-life-option';
        button.setAttribute('aria-label', q.label);
        if (effects.length) button.setAttribute('aria-description', effects.map(effect => effect.text).join(' · '));
        button.replaceChildren();
        Object.assign(button.style, {
          left:left / imageWidth * 100 + '%', top:top / imageHeight * 100 + '%',
          width:width / imageWidth * 100 + '%', height:height / imageHeight * 100 + '%'
        });
        frame.append(button);
      });
      data.replaceChildren(frame);
      data.style.display = 'block';
    };
    picture.src = 'assets/map-life/' + file;
  }

  function loadFullCard(stage, entry, options) {
    paintFullCard(fullCards[stage], $('eventData').querySelector('.map-life-story-options'),
      options, entry.title + '。' + entry.body, {date:stage === 'books' && state.month !== 0, floating:true});
  }

  window.showWorkContactArt = function(role,text){
    const list=$('actions');
    const options=[...list.children].map((button,index)=>({
      q:{label:button.textContent.trim()},effects:index===0?[{text:'花费 $0.00 · 初始亲密度 35'}]:[]
    }));
    if(options.length!==2)return;
    paintFullCard({
      file:role==='同事'?'new-coworker-card.webp':'new-supervisor-card.webp',
      size:[1039,1514],bounds:[[24,950,990,362],[24,1330,990,150]]
    },list,options,'认识新的'+role,{story:text});
  };

  const dailyArt = 'assets/map-life-daily-20261208/';
  const dailyIcons = {
    coffee:['coffee-pair','wave'], late:['bus','taxi','notify'],
    phone:['repair','new-phone','old-phone'],
    photo:['assets/hobby-review/photography-icon.webp','envelope','old-phone'], stoodUp:['home','walk','book','tea'],
    selected:['assets/confirmed-20261128/effect-cash.webp'],
    email:['envelope','book'],
    oldFriend:['walk'],
    rejoinedFriend:['walk'],
    soloWalk:['walk'],
    reader:['book'],
    today:['medical'],
    noSlot:['wait'],
    booking:['medical'],
    tooth:['medical','wait'], community:['gloves','envelope'], volunteer:['gloves'],
    movie:['screen','skip'], cake:['cake'], paving:['shoes']
  };

  function renderStoryChoices(stage, options) {
    const data = $('eventData');
    const actions = $('actions');
    const buttons = [...actions.querySelectorAll('button')].slice(0, options.length);
    if (buttons.length !== options.length) return;
    const story = document.createElement('div');
    story.className = 'map-life-story';
    const icons = dailyIcons[stage];
    let panel = story;
    if (icons) {
      story.classList.add('map-life-daily');
      if (['tooth','late','phone','photo','selected','email','stoodUp','oldFriend','rejoinedFriend','soloWalk','reader','today','noSlot','booking','community','volunteer','movie','cake','paving','coffee'].includes(stage)) story.classList.add('map-life-books-style');
      if (stage === 'cake' || stage === 'paving') story.classList.add('map-life-books-single');
      panel = document.createElement('div');
      panel.className = 'map-life-daily-paper';
      const header = document.createElement('header');
      const category = document.createElement('span');
      const date = document.createElement('span');
      category.textContent = '❧ 生活事件';
      date.textContent = $('eventMonth').textContent;
      header.append(category, date);
      const title = document.createElement('h2');
      title.textContent = cards[stage].title;
      const body = document.createElement('p');
      body.className = 'map-life-daily-copy';
      body.textContent = cards[stage].body;
      const picture = document.createElement('img');
      picture.className = 'map-life-daily-scene';
      const scene = stage === 'rejoinedFriend' ? 'oldFriend' : stage;
      picture.src = (['photo','selected','email','oldFriend','soloWalk','reader','volunteer'].includes(scene) ? 'assets/map-life/' : dailyArt) + scene + '.webp';
      picture.alt = '';
      panel.append(header, title, body, picture);
      story.append(panel);
    } else if (art.has(stage)) {
      const picture = document.createElement('img');
      picture.className = 'map-life-story-art';
      picture.src = 'assets/map-life/' + stage + '.webp';
      picture.alt = '';
      story.append(picture);
    }
    const list = document.createElement('div');
    list.className = 'map-life-story-options';
    buttons.forEach((button, index) => {
      const {q, effects} = options[index];
      const name = document.createElement('strong');
      name.textContent = q.label;
      button.className = 'map-life-story-option';
      let copy = button;
      if (icons) {
        const icon = document.createElement('img');
        icon.className = 'map-life-daily-action-art';
        const artwork = icons[index];
        icon.src = artwork.startsWith('assets/') ? artwork : dailyArt + 'icons/' + artwork + '.png';
        icon.alt = '';
        copy = document.createElement('span');
        copy.className = 'map-life-daily-action-copy';
        button.replaceChildren(icon, copy);
      } else {
        button.replaceChildren();
      }
      copy.append(name);
      if (effects.length) {
        const detail = document.createElement('span');
        detail.className = 'map-life-confirmed-effects';
        for(const {icon,text} of effects){
          const effect=document.createElement('span');
          const image=document.createElement('img');
          image.src='assets/confirmed-20261128/effect-'+icon+'.webp';
          image.alt='';
          effect.append(image,text);
          detail.append(effect);
        }
        copy.append(detail);
      }
      list.append(button);
    });
    panel.append(list);
    data.replaceChildren(story);
    data.style.display = 'block';
  }

  function openCard(move) {
    const {stage, step} = move.mapLife;
    const entry = cards[stage];
    const free = currentCareerTime().free;
    const unavailable = (q, amount) => amount < 0 && state.cash < -amount || q.hours > free && !q.forced;
    const choices = stage === 'late' && entry.options.every(q => unavailable(q, cost(q)))
      ? [...entry.options, lateFallback]
      : entry.options;
    const options = choices.map(q => {
      const effects = [];
      if (q.treatment) effects.push({icon:'treatment',text:'治疗费 $240'});
      else if (q.cash) effects.push({icon:'cash',text:(q.cash > 0 ? '+' : '−') + priceText(Math.abs(q.cash))});
      if (q.hours) effects.push({icon:'hours',text:'自由时间 −' + q.hours + ' 小时'});
      for (const [key, label] of [['energy','能量'],['happiness','幸福度'],['stress','压力'],['intimacy','亲密度']]) {
        if (q[key]) effects.push({icon:key,text:label + ' ' + (q[key] > 0 ? '+' : '−') + Math.abs(q[key])});
      }
      if ((stage === 'reader' || stage === 'volunteer') && q.contact) effects.push({icon:'intimacy',text:'初始亲密度 ' + initialContactRelation});
      return {q, effects, amount:cost(q)};
    });
    const actions = options.map(({q, amount}, index) =>
      [q.label, () => accept(move, stage, step, q), q === lateFallback || index === 0, unavailable(q, amount)]);
    if (stage !== 'late' && options.some(({amount}) => amount < 0 && state.cash < -amount && typeof showFundingOptions === 'function')) {
      const need = Math.min(...options.filter(({amount}) => amount < 0 && state.cash < -amount).map(({amount}) => -amount));
      actions.push(['查看资金处理', () => showFundingOptions(need, () => { if (movement() === move && !move.resolved) openCard(move); }), false]);
    }
    showEvent('生活事件', entry.title, entry.body, [], actions);
    if ($('eventTitle').textContent !== entry.title) return;
    renderStoryChoices(stage, options);
    if (fullCards[stage]?.bounds.length === options.length) loadFullCard(stage, entry, options);
    $('eventClose').hidden = true;
  }

  const timeBefore = currentCareerTime;
  currentCareerTime = function () {
    const time = timeBefore();
    return {...time, free:Math.max(0, time.free - (state?.mapLife?.hours[state.month] || 0))};
  };

  window.mapLifeAppointmentDue = move => !!move && !move.resolved && !!state.mapLife?.appointment && due(move);
  window.hasMapLifeCard = () => availableCards().length > 0;
  window.hasPendingMapLifeDraw = move => !!pendingDraw(move);
  window.openMapLife = function (move, appointmentOnly = false) {
    if (!move.mapLife) {
      const owner = state;
      const draw = pendingDraw(move) || drawCard(move, appointmentOnly);
      if (!draw) return resolveTownMove();
      pendingDraws.set(owner, draw);
      const ok = PetMapEvents.atomic(owner, () => createRecord(move, draw.record), persist);
      if (!ok) return showEvent('生活事件', '暂未保存', '请重试。', [], [['重试', () => {
        const current = movement();
        if (state === owner && current && !current.resolved && pendingDraw(current) === draw) {
          window.openMapLife(current, appointmentOnly);
        }
      }, true]]);
      pendingDraws.delete(owner);
    }
    openCard(move);
    return true;
  };
})();
