/* Quotes and funding for confirmed emergency payments. Call apply inside the payer’s transaction. */
window.EmergencyPayment=(()=>{
 const loanMonths=12;
 function quote(cost){
  if(cost<=0)return null;
  const premiums=Object.values(state.insurance||{}).reduce((sum,policy)=>sum+(policy.active?policy.monthly||0:0),0);
  const basics=roundCash(livingBaseAmount()+(state.housingCost||0)+(state.pets||[]).reduce((sum,pet)=>sum+petMonthlyFee(pet),0)+premiums+(window.HomeInsurance?.monthlyCost()||0)+(state.carRunningCost||0));
  if(state.cash>=basics)return null;
  const available=roundCash(Math.max(0,state.emergencyFund||0)),used=Math.min(cost,available);
  const principal=roundCash(cost-used),apr=currentBankAPR(),installment=paymentFor(principal,apr,loanMonths);
  let balance=principal,total=0;
  for(let month=1;month<=loanMonths&&balance>0;month++){
   const interest=roundCash(balance*apr/12);
   const due=month===loanMonths?roundCash(balance+interest):roundCash(Math.min(installment,balance+interest));
   balance=roundCash(balance-due+interest);total=roundCash(total+due);
  }
  return {cost,cash:state.cash,basics,available,used,principal,apr,installment,total,interest:roundCash(total-principal)};
 }
 function apply(payment,cost,source){
  if(JSON.stringify(payment)!==JSON.stringify(quote(cost)))return false;
  const ledger=state.financeLedger??=[];
  if(payment.used){
   state.emergencyFund=roundCash(payment.available-payment.used);
   ledger.push({kind:'emergencyWithdrawal',source,month:state.month,amount:payment.used});
  }
  if(payment.principal){
   let number=state.nextLoanId||0;
   while(state.loans.some(loan=>loan.id==='bank-'+(number+1)))number++;
   state.nextLoanId=number+1;
   const loan={id:'bank-'+(number+1),type:'银行贷款',originMonth:state.month,principal:payment.principal,balance:payment.principal,apr:payment.apr,monthsLeft:loanMonths,payment:payment.installment,latePolicy:'fee5cap35',lateFeeCap:roundCash(35*(state.cpiIndex||100)/100)};
   state.loans.push(loan);
   ledger.push({kind:'loanDisbursement',source,month:state.month,loanId:loan.id,amount:payment.principal});
  }
  return true;
 }
 return {quote,apply,loanMonths};
})();
