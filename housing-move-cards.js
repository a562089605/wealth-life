(() => {
 const art = name => 'assets/housing-move/' + name + '.webp';
 const ownerArt = {
  '入门自住房':'purchase','已预约入住':'owner-booked','我的自住房':'purchase',
  '出售或换购自住房':'swap','确认出售方案':'swap','已预约出售自住房':'owner-booked',
  '办理自住房交接':'owner-handover'
 };

 function decorate(title,name,layout=''){
  if($('eventTitle').textContent!==title)return;
  const data=$('eventData');
  data.querySelector('.confirmed-finance-illustration')?.remove();
  const img=document.createElement('img');
  img.className='housing-move-illustration'+(layout?' '+layout:'');
  img.alt='';
  img.src=art(name);
  data.prepend(img);
  data.style.display='block';
 }

 function ownerEvent(type,title,description,rows,actions){
  const result=showEvent(type,title,description,rows,actions);
  if(Object.hasOwn(ownerArt,title))decorate(title,ownerArt[title],title==='出售或换购自住房'?'':'compact');
  return result;
 }

 window.HousingMoveCards={art,decorate,ownerEvent};
})();
