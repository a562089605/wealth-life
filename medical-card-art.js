/* Keep the approved card artwork and use live labels where the save differs. */
globalThis.renderMedicalCardArt = function(card, title, data, actionList) {
 const picker = title === '医疗保障选择';
 const plan = title.startsWith('基础医疗险') ? 'basic' : title.startsWith('全额医疗险') ? 'full' : null;
 const success = title.endsWith('投保成功');
 const preview = title.endsWith('投保预览') || title.endsWith('切换预览');
 if (!picker && !(plan && (success || preview))) return null;

 const values = new Map(data);
 const originals = Array.from($('actions').children);
 const view = document.createElement('section');
 view.className = 'medical-card-art';
 view.setAttribute('aria-label', title + '，' + data.map(([label, value]) => label + ' ' + value).join('，'));
 function panel(file, width, height) {
  const part = document.createElement('div');
  part.className = 'medical-card-panel';
  const image = new Image();
  image.src = './assets/medical-cards/' + file + '.webp';
  image.width = width;
  image.height = height;
  image.alt = '';
  part.append(image);
  view.append(part);
  return part;
 }
 function place(part, node, [x,y,w,h]) {
  node.style.left = x + '%';
  node.style.top = y + '%';
  node.style.width = w + '%';
  node.style.height = h + '%';
  part.append(node);
 }
 function label(part, text, rect, style = '') {
  const node = document.createElement('span');
  node.className = 'medical-live-label ' + style;
  node.textContent = text;
  place(part, node, rect);
 }
 function button(part, original, rect, visible = '') {
  const node = document.createElement('button');
  node.type = 'button';
  node.className = 'medical-art-action ' + (visible ? 'medical-visible-action' : '');
  node.setAttribute('aria-label', original.textContent.trim() || '关闭');
  node.textContent = visible;
  node.disabled = original.disabled;
  node.onclick = () => original.click();
  if (rect) place(part, node, rect);
  else part.append(node);
 }
 const amount = plan === 'basic' ? '$200.00' : '$400.00';
 const face = picker ? panel('picker',1024,1320) :
  success ? panel(plan + '-success',1064,1478) : panel(plan + '-preview',1024,1536);
 const date = '第' + (Math.floor(state.month / 12) + 1) + '年 · 第' + (state.month % 12 + 1) + '月';
 if (date !== '第1年 · 第1月') {
  label(face,date,picker ? [35,16.5,30,4.2] : success ? [31,16.2,37,4.7] : [33,14,34,4.3],'medical-date');
 }
 if (!success) button(face,$('eventClose'),[87,1.8,10,8]);

 if (picker) {
  const [basic,full] = originals;
  const current = values.get('当前保障');
  if (current !== '未投保') label(face,current,[30,53.9,21,7.3],'medical-status');
  if (values.get('月保费') !== '$0.00') label(face,values.get('月保费'),[73,54,18,6.2]);
  button(face,basic,[5,65,44,34]);
  button(face,full,[51,65,44,34]);
  if (values.has('下月安排') || originals.length > 3) {
   const extra = document.createElement('div');
   extra.className = 'medical-card-extra';
   if (values.has('下月安排')) {
    const next = document.createElement('p');
    next.textContent = '下月安排 · ' + values.get('下月安排');
    extra.append(next);
   }
   if (originals.length > 3) button(extra,originals[2],null,actionList[2][0]);
   view.append(extra);
  }
  const foot = panel('picker-back',1024,216);
  button(foot,originals.at(-1),[20,8,60,62]);
 } else if (success) {
  if (values.get('本次已付') !== amount) label(face,values.get('本次已付'),[12,74.6,34,5.5]);
  button(face,originals[0],[17,84.5,67,10]);
 } else {
  const switching = values.has('当前保障');
  if (switching) label(face,'切换预览',[34,44.4,32,5.1],'medical-date');
  const due = values.get('本次应付');
  if (due !== amount) label(face,due,[13,71.4,25,4.8]);
  const effective = values.get('生效时间');
  if (effective !== '确认后立即生效') label(face,effective,[54,71.4,38,4.8]);
  const action = actionList[0][0];
  button(face,originals[0],[7.6,81.5,47.5,8.4],action === '确认支付 ' + amount ? '' : action);
  button(face,originals[1],[56.6,81.5,35,8.4]);
  if (switching) {
   const note = document.createElement('p');
   note.className = 'medical-card-extra';
   note.textContent = '当前保障 · ' + values.get('当前保障');
   view.append(note);
  }
 }
 card.append(view);
 card.classList.add('medical-art-event');
 return () => {
  view.remove();
  card.classList.remove('medical-art-event');
 };
};
