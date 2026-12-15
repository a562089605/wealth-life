// One medical policy per player. Existing active legacy contracts keep their terms.
const MEDICAL_PLANS={basic:{name:'基础医疗险',monthly:200,coverage:.8},full:{name:'全额医疗险',monthly:400,coverage:1}};
INSURANCE.health=['基础医疗险',200];
function medicalCoverage(s=state){const p=s.insurance?.health;if(!p?.active)return 0;return p.coverage??1;}
function applyPendingMedicalPolicy(s){const x=s.pendingMedicalPolicy;if(!x||x.effectiveMonth>s.month)return false;
 s.insurance??={};s.insurance.health=x.plan?{...MEDICAL_PLANS[x.plan],plan:x.plan,active:true,effectiveMonth:x.effectiveMonth}: {...s.insurance.health,active:false};delete s.pendingMedicalPolicy;return true;}
function medicalPremiumDue(plan){
 return Math.max(0,roundCash(premiumsTotal()+MEDICAL_PLANS[plan].monthly-(paymentReceipt().premiums||0)));
}
function confirmMedicalPlan(plan,reopen=openMedicalInsurance,onSaved=reopen){
 if(plan!==null&&!MEDICAL_PLANS[plan])return false;
 syncFinance();
 const old=state.insurance.health;
 const previous=structuredClone(state);
 let paid;
 if(old?.active&&plan!==old.plan){
  state.pendingMedicalPolicy={plan,effectiveMonth:state.month+1};
 }else if(old?.active||plan===null){
  delete state.pendingMedicalPolicy;
 }else{
  const selected=MEDICAL_PLANS[plan];
  const due=medicalPremiumDue(plan);
  if(!payMonthly('premiums',due)){
   showEvent('医疗保险','保费不足','付款完成后才生效，不自动借款。',[['本次应付',priceText(due)]],[
    ['申请借款',()=>openBankLoan(Math.max(1,Math.ceil(due-state.cash)),{after:reopen}),true],
    ['返回',reopen,false]
   ]);
   return false;
  }
  state.insurance.health={...selected,plan,active:true,effectiveMonth:state.month};
  paid=due;
 }
 try{
  syncFinance();
  if(save()===false)throw Error('save failed');
 }catch(error){
  state=previous;
  showEvent('医疗保险','保险变更未保存','现金、保费和保单已恢复，可以返回重试。',[],[['返回医疗保障选择',reopen,true]]);
  return false;
 }
 onSaved(paid);
 return true;
}
function showMedicalEnrollmentSuccess(plan,paid,reopen){
 const selected=MEDICAL_PLANS[plan];
 showEvent('医疗保险',selected.name+'投保成功','保障已生效',[
  ['本次已付',priceText(paid)],
  ['赔付比例',Math.round(selected.coverage*100)+'%']
 ],[['返回医疗保障选择',reopen,true]]);
 window.modalReturn=reopen;
}
function previewMedicalPlan(plan,reopen){
 const current=state.insurance.health;
 const selected=MEDICAL_PLANS[plan];
 const keeping=current?.active&&plan===current.plan;
 const due=current?.active ? 0 : medicalPremiumDue(plan);
 const effective=keeping?'保留当前保障':current?.active?'下月生效':'确认后立即生效';
 const action=keeping?'确认保留当前保障':current?.active?'确认下月切换':due>0?'确认支付 '+priceText(due):'确认方案';
 showEvent('医疗保险',selected.name+(current?.active&&!keeping?'切换预览':'投保预览'),'',[
  ...(current?.active&&!keeping?[['当前保障',current.name||'旧版医疗险']]:[]),
  ['赔付比例',Math.round(selected.coverage*100)+'%'],
  ['方案月保费',priceText(selected.monthly)],
  ['本次应付',priceText(due)],
  ['生效时间',effective]
 ],[[action,()=>confirmMedicalPlan(plan,reopen,paid=>{
  if(paid===undefined)reopen();
  else showMedicalEnrollmentSuccess(plan,paid,reopen);
 }),true],['返回医疗保障选择',reopen,false]]);
 window.modalReturn=reopen;
}
function showMedicalStopScheduled(){
 const returnToRoom=()=>openRoom();
 showEvent('医疗保险','已安排下月停保','本月保障继续有效，已支付的保费保留。',[],
  [['返回房屋',returnToRoom,true]]);
 window.modalReturn=returnToRoom;
}
function previewMedicalStop(reopen){
 showEvent('医疗保险','确认下月停保','本月保障和已付保费保留，下月起停止保障。',[
  ['本次应付',priceText(0)]
 ],[['确认下月停保',()=>confirmMedicalPlan(null,reopen,showMedicalStopScheduled),true],['返回医疗保障选择',reopen,false]]);
 window.modalReturn=reopen;
}
function openMedicalInsurance(back=finish){const reopen=()=>openMedicalInsurance(back);syncFinance();const p=state.insurance.health,x=state.pendingMedicalPolicy;
 showEvent('医疗保险','医疗保障选择','',[
 ['当前保障',p?.active?(p.name||'旧版医疗险')+' · 赔付'+Math.round(medicalCoverage()*100)+'%':'未投保'],['月保费',priceText(p?.active?p.monthly:0)],...(x?[['下月安排',x.plan?MEDICAL_PLANS[x.plan].name:'停止保障']]:[])],
 [...Object.entries(MEDICAL_PLANS).map(([plan,option])=>[
  option.name+' · '+priceText(option.monthly)+'/月 · 赔付'+Math.round(option.coverage*100)+'%'+(p?.active&&p.plan===plan?' · 当前方案':''),
  ()=>previewMedicalPlan(plan,reopen),!p?.active||p.plan!==plan,p?.active&&p.plan===plan&&!x
 ]),...(p?.active?[x?.plan===null?['已安排下月停保',null,false,true]:['下月停保',()=>previewMedicalStop(reopen),false]]:[]),[back===finish?'返回':'返回保险与保障',back,false]]);
 if(!globalThis.renderMedicalCardArt && globalThis.showRedrawnEventArt?.('医疗保障选择','medical')){
  Object.keys(MEDICAL_PLANS).forEach((plan,index)=>{
   const button=$('actions').children[index];
   const illustration=document.createElement('img');illustration.alt='';
   illustration.src='assets/confirmed-redraws/medical-'+plan+'.webp';
   button.prepend(illustration);
  });
 }
 window.modalReturn=back;
}
const medicalSyncBefore=syncFinance;syncFinance=function(){if(state)applyPendingMedicalPolicy(state);return medicalSyncBefore();};
const medicalOpenInsuranceBefore=openInsurance;openInsurance=function(type){if(type==='health')return openMedicalInsurance();return medicalOpenInsuranceBefore(type);};
const medicalBuyInsuranceBefore=buyInsurance;buyInsurance=function(type){if(type==='health')return openMedicalInsurance();return medicalBuyInsuranceBefore(type);};
document.addEventListener('click',e=>{if(e.target.closest('[data-medical-insurance]'))openMedicalInsurance();});
