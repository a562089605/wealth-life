// Approved monthly bill: rent and living costs share one confirmation, retain separate receipts.
function livingBillQuote(){
 const paid=paymentReceipt(),selected=!!state.housing&&state.housing!=='unselected';
 const housing=roundCash(Math.max(0,(state.housingCost||0)-(paid.housing||0))),living=roundCash(Math.max(0,livingTotal()-(paid.living||0)));
 const q={month:state.month,selected,housing,living,total:roundCash(housing+living),blocked:housingHandoverDue()||!!window.OwnerHousing?.saleDue()};
 q.token=[q.month,state.housing,state.housingCost,livingTotal(),paid.housing||0,paid.living||0,state.pendingHousingMove?.requestedMonth??'',q.blocked].join('|');return q;
}
function confirmCurrentRent(month,token,funding=null){
 const ok=housingTransaction(()=>{
  syncFinance();const q=livingBillQuote();
  if(q.month!==month||q.token!==token||!q.selected||q.blocked||q.housing<=0)return false;
  if(funding&&!EmergencyPayment.apply(funding,q.housing,'housing'))return false;
  return payMonthly('housing',q.housing,!!funding);
 });
 if(ok)render();
 return ok;
}
function confirmLivingBill(month,token,funding=null){
 const ok=housingTransaction(()=>{
  syncFinance();const q=livingBillQuote();
  if(q.month!==month||q.token!==token||!q.selected||q.blocked||q.total<=0||!funding&&state.cash<q.total)return false;
  if(funding&&!EmergencyPayment.apply(funding,q.total,'livingBill'))return false;
  if(!payMonthly('housing',q.housing,!!funding)||!payMonthly('living',q.living,!!funding))return false;
  setMonthSelection('lifeArrangement',true);return true;
 });
 if(!ok)return false;render();return true;
}

(function(){
 const oldBills=necessaryBills;
 necessaryBills=function(){const rows=oldBills();if(!state.housing||state.housing==='unselected')return rows;
  const q=livingBillQuote(),result=rows.filter(r=>r.kind!=='housing'&&r.kind!=='living');
  const due=q.blocked?q.living:q.total;
  if(due>.005)result.push({kind:'livingBill',name:'本月生活账单',due,action:()=>window.openLifeOverview()});return result;
 };
 // Existing necessary-bill and town entry points lead to the same paid-once bill.
 openTownLiving=function(){return window.openLifeOverview();};
})();
