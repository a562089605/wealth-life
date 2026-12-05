window.confirmedFinanceArt = (() => {
 const ownerScenes = {
  '入门自住房': 'owner-home-purchase',
  '我的自住房': 'owner-home-overview',
  '确认出售方案': 'owner-home-sale-preview',
  '已预约入住': 'owner-home-move-in-scheduled',
  '出售或换购自住房': 'owner-home-sell-or-replace',
  '已预约出售自住房': 'owner-home-sale-scheduled',
  '办理自住房交接': 'owner-home-handover'
 };
 const eventScenes = {
  '年度结算': 'finance-annual-settlement',
  '年度安排': 'finance-annual-plan',
  '年度设置': 'finance-annual-setup',
  '年度暂停': 'finance-annual-pause',
  '本年进度': 'finance-annual-progress',
  '住房交接': 'housing-handover',
  '资金处理': 'funding-options',
  '破产确认': 'bankruptcy-confirmation',
  '宠物托付': 'bankruptcy-pet-placement',
  '重组预览': 'finance-loan-restructure-preview'
 };
 const assetScenes = {
  '选择可变现资产': 'finance-annual-liquid-assets',
  '房屋投资可变现资产': 'funding-assets'
 };
 function url(scene) {
  return 'assets/confirmed-20261205/' + scene + '.webp';
 }
 function select(type, title, description, rows) {
  if (type === '自住房') return Object.hasOwn(ownerScenes, title) ? ownerScenes[title] : null;
  if (type === '资产变现') return Object.hasOwn(assetScenes, title) ? assetScenes[title] : null;
  if (type === '人生结束' && title === '本局结束') return 'bankruptcy-game-over';
  if (type === '资金补救' && title === '先解决资金缺口') {
   return state.costCutMonth === state.month ? 'finance-annual-liquidity-budget-cut' : 'finance-annual-liquidity';
  }
  if (type === 'SALE' && title === '资产已出售') {
   return description.includes('投资房贷款') ? 'finance-rental-sold' : 'finance-asset-sold';
  }
  if (type === '出售预览') {
   if (title === '出售未保存') return 'finance-asset-sale-unsaved';
   if (title === '提前支取定期存款') return 'finance-cd-early-withdrawal';
   if (title === '卖出黄金') return 'finance-gold-sale-preview';
   if (rows.some(([label]) => label === '清偿房贷')) {
    return rows.some(([label]) => label === '需补足现金') ?
     'finance-rental-sale-shortfall' : 'finance-rental-sale-preview';
   }
  }
  return Object.hasOwn(eventScenes, type) ? eventScenes[type] : null;
 }
 function apply(scene) {
  if (!scene) return;
  const data = $('eventData');
  const art = document.createElement('img');
  art.className = 'confirmed-finance-illustration';
  art.src = url(scene);
  art.alt = '';
  data.prepend(art);
 }
 return {url, select, apply};
})();
