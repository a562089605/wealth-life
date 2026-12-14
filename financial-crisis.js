const housingFundingCases=new WeakSet();
let fundingReturnAction=null,fundingReturnCaseId=null;
function fundingShortage(needed){return roundCash(Math.max(0,needed-state.cash))}
function bankruptcyEligible(){const c=state.financialCrisis;return !!c&&c.month===state.month&&!['resolved','ended'].includes(c.status)&&fundingShortage(c.needed)>0&&calcMetrics().nw<500;}
function ensureFundingCase(needed){needed=roundCash(Math.max(0,needed));let c=state.financialCrisis;if(!c||c.month!==state.month||c.needed!==needed||['resolved','ended'].includes(c.status)){c=state.financialCrisis={id:'funding-'+state.month+'-'+(state.nextFundingCase=(state.nextFundingCase||0)+1),month:state.month,needed,status:'active',finalConfirmed:false};}return c;}
function returnToFundingBill(){const c=state.financialCrisis;if(!c)return;if(fundingShortage(c.needed)>0)return showFundingOptions(c.needed,fundingReturnAction);c.status='resolved';save();clearModals();if(fundingReturnAction)return fundingReturnAction();if(state.requiredIncident)return openRequiredIncident();if(unfinishedTreatment())return openHealthTreatment();openNecessaryBills();}
function homeLiquidAssets(){return (state.assets||[]).map((a,i)=>({a,i})).filter(({a})=>a.source!=='map'&&a.tradeVenue!=='map'&&(a.instrument||a.source==='home'||a.tradeVenue==='home'||a.kind==='cd'));}
function openFundingAssets(){
 const funding=state.financialCrisis;
 if(!funding)return;
 const back=()=>showFundingOptions(funding.needed,fundingReturnAction);
 showEvent('资产变现','房屋投资可变现资产','定存可提前支取，确认前会显示罚息与实际到账。地图资产仍需对应的收购机会。',[],
  homeLiquidAssets().map(({a,i})=>[(a.kind==='cd'?'提前支取 ':'查看出售 ')+a.name,
   ()=>sellAsset(i,openFundingAssets),false]).concat([['返回资金处理',back,true]]));
 window.modalReturn=back;
}
showFundingOptions=function(needed,after,options={}){if(state.gameOver?.final)return showGameOver();const c=ensureFundingCase(needed),m=calcMetrics(),short=fundingShortage(c.needed);if(options.housing)housingFundingCases.add(c);if(fundingReturnCaseId!==c.id){fundingReturnAction=after||null;fundingReturnCaseId=c.id;}else if(after)fundingReturnAction=after;save();
 showEvent('资金处理','处理当前资金缺口','借款增加现金和同额债务，不提高净资产。暂不处理可留在房屋，不会自动推进月份或判破产。',[
 ['当前现金',priceText(state.cash)],['待付所需现金',priceText(c.needed)],['资金缺口',priceText(short)],['净资产',priceText(m.nw)]],[
 ['申请借款',()=>openBankLoan(Math.max(1,Math.ceil(short)),{after:()=>showFundingOptions(c.needed,fundingReturnAction)}),true,short<=0],
 ['使用应急金',()=>transferEmergencyForFunding(c.needed,()=>showFundingOptions(c.needed,fundingReturnAction)),false,!(state.emergencyFund>0)||short<=0],
 ['查看可变现投资',openFundingAssets,false],['返回付款',returnToFundingBill,true,short>0],
 ...(m.nw<500&&short>0?[['放弃补救，查看破产确认',previewBankruptcy,false]]:[]),['暂不处理，返回房屋',townHome,false]]);if(housingFundingCases.has(c))HousingMoveCards.decorate('处理当前资金缺口','funding','compact');$('eventClose').hidden=true;};
function previewBankruptcy(){if(!bankruptcyEligible())return showFundingOptions(state.financialCrisis?.needed||0,fundingReturnAction);state.financialCrisis.status='final-confirmation';save();showEvent('破产确认','是否结束本次人生？','净资产低于$500.00且当前付款缺口尚未解决。只有你再次确认，才进入最终破产；仍可返回继续补救。',[
 ['净资产',priceText(calcMetrics().nw)],['资金缺口',priceText(fundingShortage(state.financialCrisis.needed))]],[['确认破产',confirmBankruptcy,true],['继续补救',()=>{state.financialCrisis.status='active';save();showFundingOptions(state.financialCrisis.needed,fundingReturnAction);},false]]);$('eventClose').hidden=true;}
function ownedPetsForPlacement(){return state.pets?.length?state.pets:state.pet?[{type:state.pet,legacy:true}]:[];}
function confirmBankruptcy(){const c=state.financialCrisis;if(c?.status!=='final-confirmation'||!bankruptcyEligible())return false;c.finalConfirmed=true;const pets=ownedPetsForPlacement();c.status=pets.length?'pet-placement':'ending';save();if(pets.length)openBankruptcyPetPlacement();else finalizeBankruptcy();return true;}
function openBankruptcyPetPlacement(){const c=state.financialCrisis;if(!c?.finalConfirmed||c.status!=='pet-placement')return false;showEvent('宠物托付','为所有宠物安排新照护者','你已确认结束本次人生。先把所有宠物托付给热心人士；托付没有现金收入，不作为平时弃养或变现入口。',ownedPetsForPlacement().map((p,i)=>['伙伴'+(i+1),p.name||p.type||p.species]),[['托付宠物，结束本次人生',finalizeBankruptcy,true]]);$('eventClose').hidden=true;return true;}
function finalizeBankruptcy(){const c=state.financialCrisis;if(state.gameOver?.final||!c?.finalConfirmed||!['pet-placement','ending'].includes(c.status))return false;if(!bankruptcyEligible()){c.finalConfirmed=false;c.status='active';save();showFundingOptions(c.needed,fundingReturnAction);return false;}
 const pets=ownedPetsForPlacement();if(pets.length){(state.petPlacementHistory??=[]).push({caseId:c.id,month:state.month,pets:structuredClone(pets),income:0});state.pets=[];state.pet=null;}
 c.status='ended';state.gameOver={final:true,reason:'玩家最终确认财务破产',month:state.month,caseId:c.id};if(state.annualRun)state.annualRun.paused=true;save();showGameOver();return true;}
const fundingOpenBefore=openGame;openGame=function(){const result=fundingOpenBefore();if(state.gameOver?.final)return showGameOver();if(state.financialCrisis?.status==='pet-placement')return openBankruptcyPetPlacement();if(state.financialCrisis?.status==='final-confirmation')return previewBankruptcy();return result;};
const fundingRollBefore=rollTown;rollTown=function(){if(state.gameOver?.final)return showGameOver();return fundingRollBefore();};
const fundingSettleBefore=settleMonth;settleMonth=function(){if(state.gameOver?.final)return showGameOver();return fundingSettleBefore();};
