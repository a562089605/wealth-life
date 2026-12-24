/* Illustrated layouts. Rules, values, and button callbacks belong to the game pages. */
window.EducationPainted = (() => {
 const assets = 'assets/education-painted/';
 const sceneDescription = '手绘学习书桌与窗景';

 function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
 }

 function useRoom(overlay, room) {
  if (room) overlay.style.setProperty('--education-room', 'url(' + JSON.stringify(room) + ')');
 }

 function useArt(paper, name) {
  const image = paper.querySelector('.education-scene img');
  image.src = assets + name + '.webp';
  image.alt = sceneDescription;
 }

 function chefAllowance(paper) {
  const panel = element('section', null, 'chef-education-allowance');
  panel.setAttribute('aria-label', '主厨路线学历津贴');
  panel.append(element('h2', '毕业后每月津贴'));
  const amounts = element('dl', null, 'chef-allowance-steps');
  for (const [degree, amount] of [['硕士／博士', '+$'+CHEF_EDUCATION_ALLOWANCES.master], ['本科', '+$'+CHEF_EDUCATION_ALLOWANCES.bachelor], ['副学士', '+$'+CHEF_EDUCATION_ALLOWANCES.associate]]) {
   const row = element('div');
   row.append(element('dt', degree), element('dd', amount));
   amounts.append(row);
  }
  panel.append(amounts,
   element('p', '税前 · 厨师及以上'),
   element('p', '高中 $0。毕业次月起，按在岗的厨师及以上岗位与最高学历计薪。'));
  paper.append(panel);
 }

 function routes(section, room, chef = false) {
  const paper = section.querySelector('.career-paper');
  const content = paper.querySelector('.career-content');
  const header = content.querySelector('header');
  const title = element('div', null, 'edu-painted-title');
  title.append(content.querySelector('h1'), header.querySelector('span'));
  const art = element('img', null, 'edu-painted-surface');
  art.src = assets + (chef ? 'routes-chef-allowance.webp' : 'routes.webp');
  art.alt = '';
  art.width = chef ? 608 : 1024;
  art.height = chef ? 963 : 1484;
  const choices = [...content.querySelectorAll('.career-education-option')];
  for (const choice of choices) choice.querySelector('.career-thumb')?.remove();
  content.replaceChildren(art, title, content.querySelector('.career-education-level'), ...choices, content.querySelector('.career-back'));
  paper.querySelector('.career-scene').remove();
  paper.classList.add('edu-painted-paper');
  const overlay = paper.closest('.career-overlay');
  overlay.classList.add('edu-painted-overlay');
  useRoom(overlay, room);
  if (chef) {
   paper.classList.add('chef-education-routes');
   chefAllowance(content);
   const costs = element('div', null, 'chef-route-costs');
   costs.setAttribute('aria-hidden', 'true');
   for (const line of choices[0].querySelectorAll('small span:not(:first-child)')) {
    costs.append(line.cloneNode(true));
   }
   content.append(costs);
   content.append(element('p', '税前 · 厨师及以上 · 毕业次月起', 'chef-allowance-art-note'));
   const date = title.querySelector('span');
   if (date.textContent === '第1年 · 1月') date.classList.add('chef-education-art-date');
  }
 }

 function enrollment(paper, room, isBachelor, chef = false) {
  paper.classList.add('aa-painted');
  useRoom(paper.parentElement, room);
  useArt(paper, chef ? 'enrollment-chef' : 'enrollment');
  const heading = paper.querySelector('.education-enrollment-heading');
  heading.querySelector('div').hidden = true;
  heading.querySelector('h1').textContent = isBachelor ? '本科' : '副学士';
  const content = paper.querySelector('.education-content');
  const fees = content.querySelector('.education-enrollment-fees');
  fees.hidden = true;
  content.querySelector('h3').classList.add('aa-screen-reader');
  if (isBachelor) content.append(element('p', '毕业后可继续攻读硕士。', 'education-enrollment-note'));
  paper.append(content.querySelector('.education-enrollment-footer'));
 }

 function progress(paper, room, pending) {
  paper.classList.add('study-painted');
  useRoom(paper.parentElement, room);
  useArt(paper, 'progress');
  const content = paper.querySelector('.education-content');
  const course = content.querySelector('.education-panel');
  course.classList.add('study-course');
  if (pending) course.lastElementChild.classList.add('study-pending');
  const tuition = content.querySelector('.education-study-tuition');
  for (const notice of tuition.querySelectorAll(':scope > .education-notice')) {
   if (/^(课程总费用|（含书籍费)/.test(notice.textContent)) notice.hidden = true;
  }
  for (const line of tuition.querySelectorAll('.education-fee-totals p')) {
   const amountStart = line.textContent.indexOf('$');
   line.replaceChildren(line.textContent.slice(0, amountStart), element('strong', line.textContent.slice(amountStart)));
  }
  paper.append(content.querySelector('.education-actions'));
 }

 function arrangement(paper, room, pending) {
  paper.classList.add('arrange-painted');
  useRoom(paper.parentElement, room);
  useArt(paper, 'arrangement');
  paper.querySelector('.education-scene button').hidden = true;
  paper.prepend(element('h1', '更改学习安排'));
  const content = paper.querySelector('.education-content');
  const course = content.querySelector('.education-panel');
  course.classList.add('arrange-summary');
  const elapsed = course.querySelector('.education-notice');
  [elapsed.textContent] = elapsed.textContent.split(' · ');
  if (pending) course.lastElementChild.classList.add('arrange-pending');
  content.querySelector('h3').classList.add('arrange-sr');
  for (const option of content.querySelectorAll('.education-option')) {
   const heading = option.querySelector('strong');
   if (heading.textContent.endsWith(' · 当前安排')) {
    heading.textContent = heading.textContent.split(' · ')[0];
    heading.append(element('em', '当前安排'));
   }
  }
  const actions = content.querySelector('.education-actions');
  const back = actions.lastElementChild;
  back.classList.add('arrange-back');
  paper.append(back);
 }

 return {routes, enrollment, progress, arrangement, chefAllowance};
})();
