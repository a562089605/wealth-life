(function () {
 const dialog = document.getElementById('gameplayIntro');
 const art = dialog.querySelector('img');
 const back = dialog.querySelector('[data-intro-back]');
 const next = dialog.querySelector('[data-intro-next]');
 const pages = [
  {
   title: '基金',
   image: 'assets/gameplay-intro/fund.webp',
   description: '基金把大家的钱集中起来投资。股票基金可以买多只股票，债券基金可以买多只债券，混合基金可以两种都买。游戏里的基金按净值买卖。'
  },
  {
   title: 'ETF',
   image: 'assets/gameplay-intro/etf.webp',
   description: 'ETF 是一种可以像股票一样买卖的基金。股票型 ETF 是一篮子股票，也有投资债券的 ETF。游戏里按市场报价买卖，分红可收为现金或继续买入。'
  }
 ];
 let page = 0;

 function showPage(index) {
  page = index;
  const {title, image, description} = pages[page];
  dialog.setAttribute('aria-label', '玩法介绍 · ' + title);
  art.alt = title + '。' + description;
  art.src = image;
  back.setAttribute('aria-label', page === 0 ? '返回存档列表' : '上一页');
  next.setAttribute('aria-label', page === 0 ? '下一页：ETF' : '下一页：选择职业');
 }

 function goBack() {
  if (page === 0) dialog.close();
  else showPage(page - 1);
 }

 back.addEventListener('click', goBack);
 dialog.addEventListener('cancel', event => {
  event.preventDefault();
  goBack();
 });
 next.addEventListener('click', () => {
  if (page < pages.length - 1) {
   showPage(page + 1);
   return;
  }
  dialog.close();
  const career = document.getElementById('newGame');
  career.classList.remove('hidden');
  career.querySelector('#careerSelection button')?.focus({preventScroll: true});
 });

 window.openGameplayIntro = function () {
  showPage(0);
  dialog.showModal();
 };
})();
