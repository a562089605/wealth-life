(function () {
 const dialog = document.getElementById('gameplayIntro');
 const art = dialog.querySelector('img');
 const back = dialog.querySelector('[data-intro-back]');
 const next = dialog.querySelector('[data-intro-next]');
 const pages = [
  {
   title: '游戏目标',
   image: 'assets/gameplay-intro/goal.webp',
   description: '开局选一个人生梦想，比如买房或环游世界。投资积累资产，让资产收入覆盖必要生活支出，再存够所选梦想需要的资金。'
  },
  {
   title: '每月怎么玩',
   image: 'assets/gameplay-intro/month.webp',
   description: '每个月，在家安排学习、休息和理财，也可以出门到小镇掷骰子，遇到投资机会或生活事件。点「结算本月」查看收支，进入下个月。'
  },
  {
   title: '股票',
   image: 'assets/gameplay-intro/stock.webp',
   description: '买入股票，就持有一家公司的小部分股权。股价会涨也会跌，有些公司还会发股息。游戏里可以按当前报价买卖。'
  },
  {
   title: '基金',
   image: 'assets/gameplay-intro/fund.webp',
   description: '基金把大家的钱集中起来投资。股票基金可以买多只股票，债券基金可以买多只债券，混合基金可以两种都买。游戏里的基金按净值买卖。'
  },
  {
   title: 'ETF',
   image: 'assets/gameplay-intro/etf.webp',
   description: 'ETF 是一种可以像股票一样买卖的基金。股票型 ETF 是一篮子股票，也有投资债券的 ETF。游戏里按市场报价买卖，分红可收为现金或继续买入。'
  },
  {
   title: '政府债券',
   image: 'assets/gameplay-intro/bond.webp',
   description: '买入时锁定票面利率，每月领取票息，到期收回面值。提前卖出按市场价成交，可能高于或低于买入价。'
  },
  {
   title: '黄金',
   image: 'assets/gameplay-intro/gold.webp',
   description: '有些人买黄金，是为了给未来留一份储备，希望在物价上涨或市场动荡时保住一部分购买力。金价会涨也会跌，持有期间没有利息或分红。游戏里可以按当前金价买卖，也可以每月定投。'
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
  next.setAttribute('aria-label', pages[page + 1] ? '下一页：' + pages[page + 1].title : '选择职业');
 }

 function goBack() {
  if (page === 0) dialog.close();
  else showPage(page - 1);
 }

 function enterCareerSelection() {
  dialog.close();
  const career = document.getElementById('newGame');
  career.classList.remove('hidden');
  career.querySelector('#careerSelection button')?.focus({preventScroll: true});
 }

 dialog.querySelector('[data-intro-skip]').addEventListener('click', enterCareerSelection);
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
  enterCareerSelection();
 });

 window.openGameplayIntro = function () {
  showPage(0);
  dialog.showModal();
 };
})();
