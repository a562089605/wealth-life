// V28.10: approved seven-pet adoption cards on the existing save transactions.
(function(){
 const A=PetAdoptionEntry,asset=id=>id.startsWith('vet-reminder-')?'assets/pets/'+id+'-20261107.webp':id==='adoption-dog'?'assets/pets/adoption-card-20261105.webp':['detail-actions','monthly-fee'].includes(id)||(id.startsWith('annual-')||id.startsWith('insurance-'))?'assets/pets/'+id+'-20261106.webp':'assets/pets/'+id+'-20261104.webp';
 const copy=s=>JSON.parse(JSON.stringify(s)),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let active=null,returnFocus=null,view=null,paying=false;
 function close(){if(active){active.remove();active=null;}document.body.classList.remove('pet-pages-open');view=null;returnFocus?.isConnected&&returnFocus.focus({preventScroll:true});}
 function panel(kind){A.close();close();clearModals();returnFocus=document.activeElement;const owner=state,month=state.month,chosenSlot=slot;
  const node=document.createElement('section');node.className='pet-pages-overlay';node.setAttribute('role','dialog');node.setAttribute('aria-modal','true');node.setAttribute('aria-label',kind);document.body.append(node);document.body.classList.add('pet-pages-open');active=node;
  const ctx={node,owner,month,chosenSlot,valid:()=>active===node&&node.isConnected&&state===owner&&state.month===month&&slot===chosenSlot};view=ctx;return ctx;
 }
 function textNode(tag,txt,cls=''){const e=document.createElement(tag);e.className=cls;e.textContent=txt;return e;}
 const profileArt=id=>'assets/pets/profile-20261214/'+id+'.webp';
 function canvas(ctx,id,ratio='941/1672',src=asset(id)){const e=document.createElement('div');e.className='pet-illustrated';e.style.aspectRatio=ratio;e.innerHTML='<img class="pet-page-art" src="'+src+'" alt="" aria-hidden="true">';ctx.node.append(e);return e;}
 function box(parent,txt,x,y,w,h,cls=''){const e=textNode('div',txt,'pet-live '+cls);e.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%';parent.append(e);return e;}
 function hit(ctx,parent,label,x,y,w,h,run,cls=''){const b=textNode('button',label,'pet-hit '+cls);b.type='button';b.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%';b.onclick=()=>{if(ctx.valid()&&!b.disabled)run(b);};parent.append(b);return b;}
 function message(parent){const e=textNode('p','','pet-message');e.setAttribute('role','status');parent.append(e);return e;}
 function focusFirst(ctx){ctx.node.querySelector('button:not(:disabled),input')?.focus({preventScroll:true});}
 function spec(p){return petCareSpecies(p);}
 function cfg(p){return A.pets[spec(p)];}
 function healthValue(p){return typeof PetHealth!=='undefined'?PetHealth.value(p):80;}
 function needsVet(p){return typeof PetHealth!=='undefined'&&(!!PetHealth.activeVet(p)||healthValue(p)===0);}
 function healthLabel(p){return needsVet(p)?'待就医':healthValue(p)<=30?'生病风险档位 75%':healthValue(p)<50?'生病风险档位 50%':'状态平稳';}
 function petName(p){return p.name||cfg(p)?.name||p.type||'待核对宠物';}
 function petInsurancePolicy(p){return PetInsurance.held(state,p);}
 function petInsuranceStatus(p){const policy=petInsurancePolicy(p);return !policy?'未投保':Number.isInteger(policy.stopMonth)?'下月停保':Number.isInteger(policy.startMonth)&&policy.startMonth>state.month?'待生效':'已投保';}
 function calendar(month){return Number.isInteger(month)?'第'+(Math.floor(month/12)+1)+'年 · 第'+(month%12+1)+'月':'日期未记录';}
 function preview(){const s=copy(state);ensurePetCare(s);return s;}
 function due(p,kind){const s=preview(),i=state.pets.indexOf(p);return petCareTasks(s).filter(t=>t.pet===s.pets[i]&&(!kind||t.kind===kind));}
 function validPet(ctx,p,index){const now=state.pets?.[index],identity=x=>JSON.stringify([x.type,x.species,x.adoptMonth,x.careId,x.id,x.name]);return ctx.valid()&&!!now&&(now===p||identity(now)===identity(p));}
 function portrait(src){const frame=document.createElement('span');frame.className='pet-crop';frame.innerHTML='<img src="'+src+'" alt="">';return frame;}
 function room(){close();openRoom();}
 function selection(id='dog'){close();A.openSelection(id);}
 function plain(ctx,title){const p=document.createElement('div');p.className='pet-paper';p.append(textNode('h2',title));ctx.node.append(p);return p;}
 function action(ctx,parent,label,fn,disabled=false){const b=textNode('button',label,'pet-solid-button');b.type='button';b.disabled=disabled;b.onclick=()=>{if(ctx.valid()&&!b.disabled)fn(b);};parent.append(b);return b;}
 function backup(){const k=key(slot),raw=localStorage.getItem(k),b=k+'_before_pet_pages_20261104';if(raw&&!localStorage.getItem(b))localStorage.setItem(b,raw);}
 function transaction(change){const owner=state,before=copy(state);try{backup();if(change()===false)throw Error('invalid pet operation');if(save()===false)throw Error('save failed');return true;}catch(e){for(const k of Object.keys(owner))delete owner[k];Object.assign(owner,before);return false;}}
 function openOverview(){if(!state)return;const ctx=panel('我的宠物'),paper=document.createElement('div');paper.className='pet-overview';
  const header=document.createElement('div');header.className='pet-overview-heading';header.innerHTML='<img src="'+asset('overview')+'" alt="我的宠物，每一位伙伴都有自己的小天地">';const back=textNode('button','','pet-overview-back');back.type='button';back.setAttribute('aria-label','返回房屋（顶部）');back.onclick=()=>{if(ctx.valid())room();};header.append(back);paper.append(header);
  const pets=state.pets||[],grid=document.createElement('div');grid.className='pet-tile-grid'+(pets.length>1?' pet-many':'')+(pets.length>4?' pet-many-more':'');
  for(const [index,p]of pets.entries()){const b=document.createElement('button');b.type='button';b.className='pet-tile';b.setAttribute('aria-label','查看'+petName(p));const id=spec(p);if(A.pets[id])b.append(portrait(asset('success-'+id)));b.append(textNode('strong',petName(p)),textNode('small','健康 '+healthValue(p)+'/100'+(needsVet(p)?' · 待就医':due(p,'Clean').length?' · 护理到期':''),'pet-tile-health'),textNode('small','点击查看 ›'));b.onclick=()=>{if(validPet(ctx,p,index))openDetail(index);};grid.append(b);}
  const add=document.createElement('button');add.type='button';add.className='pet-add-tile';add.setAttribute('aria-label','领养新伙伴');add.innerHTML='<span aria-hidden="true">＋</span><strong>领养新伙伴</strong>';add.onclick=()=>{if(ctx.valid())selection();};grid.append(add);paper.append(grid);if(state.petMemorials?.length)action(ctx,paper,'离世记录（'+state.petMemorials.length+'）',openMemorials);action(ctx,paper,'返回房屋',room);ctx.node.append(paper);focusFirst(ctx);
 }
 function openMemorials(){const ctx=panel('宠物离世记录'),paper=plain(ctx,'宠物离世记录');for(const p of state.petMemorials||[])paper.append(textNode('h3',petName(p)),textNode('p',calendar(p.diedMonth)+'末 · 已离世'),textNode('p','因健康归零后三个月内未接受治疗而离世。'));InsuranceApproved.petBack(paper,action(ctx,paper,'返回我的宠物',openOverview));focusFirst(ctx);}
 function showDeathNotice(after){if(!state||typeof PetHealth==='undefined'||!state.petMemorials?.length||state.gameOver?.final||state.financialCrisis?.finalConfirmed)return false;const rows=PetHealth.pendingNotices(state);if(!rows.length)return false;close();A.close();const owner=state,month=state.month,chosenSlot=slot,ids=rows.map(p=>p.deathCaseId);
  const acknowledge=()=>{
   if(state!==owner||state.month!==month||slot!==chosenSlot)return;
   if(!PetHealth.acknowledgeDeaths(state,ids,save)){
    $('eventDesc').textContent='记录暂未保存，请重试。';
    $('actions').firstElementChild.disabled=false;
    window.modalReturn=acknowledge;
    window.modalReturnDirect=true;
    return;
   }
   clearModals();after?.();
  };
  showEvent('宠物健康','宠物离世',rows.map(p=>petName(p)+'因三个月内未接受治疗，已离世。').join('\n'),rows.map(p=>[esc(petName(p)),calendar(p.diedMonth)+'末']),[['知道了',acknowledge,true]]);
  if($('eventTitle').textContent==='宠物离世'){
   window.modalReturn=acknowledge;
   window.modalReturnDirect=true;
  }
  return true;
 }
 window.showPetDeathNotice=showDeathNotice;
 function openVetReminder(rows,actions,selected=rows[0]?.index){
  const waiting=rows.map(x=>({index:x.index,p:state.pets?.[x.index],q:PetHealth.quoteVet(state,x.index)})).filter(x=>x.p&&x.q);
  if(!waiting.length||waiting.some(x=>!cfg(x.p)))return false;
  const {index,p,q}=waiting.find(x=>x.index===selected)||waiting[0],id=spec(p),ctx=panel('宠物需要就医'),e=canvas(ctx,'vet-reminder-'+id,'792.36/1486.03');
  ctx.node.classList.add('pet-vet-reminder-overlay');e.classList.add('pet-vet-card');e.setAttribute('data-species',id);
  // Display only the approved paper card; the existing actual home remains behind it.
  const coords=(x,y,w,h)=>[(x-3.5)/.93,(y-9.6)/.805,w/.93,h/.805];
  const live=(txt,x,y,w,h,cls)=>box(e,txt,...coords(x,y,w,h),'pet-vet-live '+cls);
  const control=(label,x,y,w,h,run,cls='')=>hit(ctx,e,label,...coords(x,y,w,h),()=>{if(!validPet(ctx,p,index)||!PetHealth.quoteVet(state,index))return;close();run();},cls);
  const offset=id==='spider'?1.2:0,name=petName(p),nameBox=live(name+' · 待就医',27.6,37.5+offset,46,3.8,'pet-vet-name');
  if(Array.from(name).length>8){nameBox.classList.add('pet-vet-long-name');const [x,y,w,h]=coords(23.5,37.5+offset,53,4.1);nameBox.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%';}
  live('健康度 '+healthValue(p)+'/100',34,42.2+offset,32,2.3,'pet-vet-health');
  live('它看起来很不舒服，\n带它去看看医生吧。',9.2,46.3+(id==='spider'?1.1:0),54,6.1,'pet-vet-copy');
  const deadline='第'+(Math.floor(q.deadlineMonth/12)+1)+'年'+(q.deadlineMonth%12+1)+'月末';
  live(deadline,65,53.2+(id==='spider'?.6:0),26.5,4.4,'pet-vet-deadline');
  const description=textNode('p',name+'，健康度'+healthValue(p)+'/100，待就医。治疗截止：'+deadline+'。请在截止月份结束前完成治疗；三个月内未治疗，宠物将离世。现金不足可申请银行贷款。','pet-vet-description');e.append(description);
  control('返回房屋（关闭提醒）',82,10.6,13,4.8,actions.back);
  control('前往治疗',9,62.5,82,5.8,()=>actions.treat(index));
  const shortage=state.cash<waiting.reduce((n,x)=>n+x.q.due,0),bank=control('前往银行贷款',9,69.1,82,5.8,actions.bank,shortage?'pet-vet-bank-ready':'');bank.disabled=!shortage;
  if(shortage)live('前往银行贷款',38,70.5,39,3.2,'pet-vet-bank-label');
  control('稍后治疗，继续出门',9,75.5,82,5.8,actions.later);
  control('返回房屋',9,81.8,82,5.8,actions.back);
  if(waiting.length>1){const paper=plain(ctx,'待就医伙伴');paper.classList.add('pet-vet-other-pets');for(const x of waiting)action(ctx,paper,petName(x.p)+' · '+calendar(x.q.deadlineMonth)+'末',()=>openVetReminder(rows,actions,x.index));}
  focusFirst(ctx);return true;
 }
 function openDetail(index){const p=state.pets?.[index];if(!p)return openOverview();const c=cfg(p);if(!c){const ctx=panel('宠物资料'),paper=plain(ctx,'宠物资料待核对');paper.append(textNode('p',petName(p)+'：保留旧记录，不重新领养或收费。'));action(ctx,paper,'查看原照护',()=>{close();legacyOpenCare();});action(ctx,paper,'返回我的宠物',openOverview);return;}
  const ctx=panel(c.name+'的资料'),e=canvas(ctx,'detail-actions',undefined,profileArt(spec(p)));ctx.node.classList.add('pet-detail-overlay');
  box(e,petName(p)+' · '+c.name,27,34.7,46,3.6,'pet-name');
  hit(ctx,e,'每月费用',4,44.5,92,9.5,()=>{if(validPet(ctx,p,index))openBasicFees(index);});
  hit(ctx,e,'日常照顾',4,54.7,92,9.3,()=>{if(validPet(ctx,p,index))openClean(index);});
  hit(ctx,e,'年度体检',4,64.9,92,9.3,()=>{if(validPet(ctx,p,index))openAnnual(index);});
  hit(ctx,e,'保险',4,74.8,92,9.3,()=>{if(validPet(ctx,p,index))openPetInsurance(index);});
  hit(ctx,e,'返回我的宠物',6,86.8,88,6.4,openOverview);
  hit(ctx,e,'返回房屋',26,94.3,49,4.4,room);
  hit(ctx,e,'返回我的宠物',2,1,13,7,openOverview);healthCard(ctx,p,index,e);focusFirst(ctx);
 }
 function healthCard(ctx,p,index,parent){const b=action(ctx,parent,'',()=>{if(validPet(ctx,p,index))openHealth(index);});b.className='pet-health-card'+(needsVet(p)?' pet-health-critical':healthValue(p)<50?' pet-health-warning':'');b.setAttribute('aria-label','查看'+petName(p)+'的健康状况');
  const line=textNode('span','','pet-health-card-line');line.append(textNode('span','健康度'),textNode('strong',healthValue(p)+' / 100','pet-health-value pet-health-status'),textNode('small',needsVet(p)?'待就医':healthValue(p)<50?healthLabel(p).replace('生病风险档位 ','生病'):due(p,'Clean').length?'护理到期':due(p,'Annual').length?'体检到期':'状态平稳'));const painted=textNode('span','','pet-health-painted');painted.append(line);
  const meter=textNode('span','','pet-health-meter'),fill=textNode('span','','pet-health-fill');meter.setAttribute('role','progressbar');meter.setAttribute('aria-label','健康度');meter.setAttribute('aria-valuemin','0');meter.setAttribute('aria-valuemax','100');meter.setAttribute('aria-valuenow',String(healthValue(p)));fill.style.width=healthValue(p)+'%';meter.append(fill);painted.append(meter);b.append(painted);
 }
 function openHealth(index){const p=state.pets?.[index];if(!p||typeof PetHealth==='undefined')return openOverview();const ctx=panel('宠物健康状况'),paper=plain(ctx,petName(p)+' · 健康状况'),q=PetHealth.quoteVet(state,index);
  if(q){
   paper.classList.add('pet-treatment');
   paper.querySelector('h2').textContent='宠物治疗';
   const art=spec(p)==='dog'?textNode('img','','pet-treatment-hero'):portrait(asset('success-'+spec(p)));
   if(spec(p)==='dog'){art.src='assets/pets/treatment-clinic.webp';art.alt='兽医为柯基检查';art.width=974;art.height=322;}
   paper.append(art,textNode('p',petName(p)+' · '+(cfg(p)?.name||p.type),'pet-treatment-name'));
  }
  if(q)paper.append(textNode('p','健康度 '+healthValue(p)+' / 100 · '+healthLabel(p),'pet-treatment-state'));
  else paper.append(textNode('p','健康度 '+healthValue(p)+' / 100','pet-health-heading'),textNode('p',healthLabel(p),'pet-health-current'));
  const tiers=document.createElement('dl');tiers.className='pet-health-tiers';for(const [range,meaning]of [['50–100','常规生病风险'],['31–49','生病事件占比50%'],['1–30','生病事件占比75%'],['0','需要就医，治疗后恢复80']])tiers.append(textNode('dt',range),textNode('dd',meaning));paper.append(tiers);
  paper.append(textNode('p','生病占比按该宠物可抽事件计算，仍受每月次数上限限制。清洁护理每次恢复20，上限100。'));
  if(q){
   const notes=textNode('div','','pet-treatment-notes');
   const risk=textNode('div','','pet-treatment-risk');
   risk.append(tiers,tiers.nextElementSibling);
   notes.append(risk);
   const settlement=textNode('section','','pet-treatment-settlement');
   settlement.append(textNode('h3','疏忽照护治疗'));
   paper.append(settlement);
   const bill=document.createElement('dl');bill.className='pet-health-tiers pet-treatment-bill';for(const [label,v]of [['治疗总费',priceText(q.total)],['保险报销'+Math.round(q.coverage*100)+'%',priceText(q.insurancePaid)],['实际自付',priceText(q.due)],['本人自由时间',q.hours+' 小时'],['治疗截止',calendar(q.deadlineMonth)+'末'],['治疗后健康','80 / 100']])bill.append(textNode('dt',label),textNode('dd',v));settlement.append(bill);notes.append(textNode('p','三个月内未完成治疗，宠物将离世。待就医期间暂停新的普通宠物地图事件，完成治疗后恢复。疏忽照护治疗保险最多赔付50%。需先完成治疗，再安排清洁护理。'));
   const status=message(settlement);const confirm=action(ctx,paper,'确认治疗 · '+priceText(q.due),b=>{if(paying||!validPet(ctx,p,index))return;paying=true;b.disabled=true;const result=PetHealth.confirmVet(state,index,q.token,()=>{backup();return save();},{free:currentCareerTime().free});paying=false;
    if(!result.ok){paper.classList.remove('pet-policy-original');b.disabled=false;status.textContent=result.reason==='cash'?'现金不足，尚未治疗。':result.reason==='time'?'自由时间不足，尚未治疗。':'暂未完成，请重试。';return;}render();openDetail(index);
   },state.cash<q.due||currentCareerTime().free<q.hours);
   confirm.classList.add('pet-treatment-confirm');
   paper.append(notes);
   if(currentCareerTime().free<q.hours)status.textContent='需要'+q.hours+'小时自由时间，当前剩余'+currentCareerTime().free+'小时。';
   if(state.cash<q.due){status.textContent='现金不足，可向银行申请贷款。';action(ctx,paper,'前往银行贷款',()=>{close();openBankLoan(Math.max(1,Math.ceil(q.due-state.cash)),{after:()=>{if(state===ctx.owner&&slot===ctx.chosenSlot&&state.month===ctx.month)openHealth(index);}});});action(ctx,paper,'查看筹款方式',()=>{close();showFundingOptions(q.due,()=>{if(state===ctx.owner&&slot===ctx.chosenSlot&&state.month===ctx.month)openHealth(index);});});}
  }
  const nav=q?textNode('div','','pet-treatment-nav'):paper;
  if(q)paper.append(nav);
  action(ctx,nav,'前往日常照顾',()=>openClean(index));action(ctx,nav,'返回宠物资料',()=>openDetail(index));focusFirst(ctx);
 }
 function basicFeeOptions(){return {prices:Object.fromEntries([...Object.entries(PETS).map(([type,c])=>[type,c.monthly]),...Object.entries(A.pets).flatMap(([id,c])=>[[id,PETS[c.type]?.monthly],[c.name,PETS[c.type]?.monthly]])]),nonPetLiving:roundCash(livingBaseAmount(state)+(state.carRunningCost||0))};}
 function openBasicFees(index){const p=state.pets?.[index],c=p&&cfg(p);if(!c)return openOverview();const ctx=panel('每月费用'),q=PetBasicFees.quote(state,index,basicFeeOptions());
  if(!q){const paper=plain(ctx,petName(p)+' · 每月费用');paper.append(textNode('p','原宠物费用记录待核对，暂不收费。'));action(ctx,paper,'返回宠物资料',()=>openDetail(index));return;}
  const e=canvas(ctx,'monthly-fee',undefined,profileArt('monthly-fee'));
  e.classList.add('pet-monthly-inlaid');
  box(e,petName(p),34,30.2,32,4.8,'pet-monthly-name');
  box(e,priceText(q.fee),52,47.7,31,6.2,'pet-monthly-amount');
  const notes={dog:'包含狗粮/零食/玩具/驱虫药等。',cat:'包含猫粮/罐头/玩具/猫砂等。',tortoise:'包含食物/钙粉/垫材/照明与保温耗用等。',chameleon:'包含活体饲料/钙粉/喷淋与照明耗用等。',gecko:'包含活体饲料/钙粉/垫材/保温耗用等。',spider:'包含活体饲料/垫材及基础耗材等。',crocodile:'包含食物/水质维护/日常耗材等。'};
  box(e,notes[spec(p)],44,54.7,48,7.3,'pet-monthly-note');
  box(e,q.due?'本月待付':'本月已付',11,67.5,35,6.1,'pet-monthly-due-label');
  box(e,priceText(q.due),58,67.3,28,6.4,'pet-monthly-amount');
  const status=message(ctx.node);
  const label=q.due?'确认付款 '+priceText(q.due):'本月已支付';
  const pay=hit(ctx,e,label,4,80.4,92,9.5,button=>{if(paying||!validPet(ctx,p,index))return;paying=true;button.disabled=true;
   const result=PetBasicFees.confirm(state,index,q.token,basicFeeOptions(),()=>{backup();const k=key(slot),raw=localStorage.getItem(k),bk=k+'_before_pet_basic_fee_20261106';if(raw&&!localStorage.getItem(bk))localStorage.setItem(bk,raw);return save();});paying=false;
   if(!result.ok){button.disabled=false;status.textContent='暂未完成，请返回核对或重试。';return;}render();openBasicFees(index);
  },'pet-monthly-pay pet-inlaid-pay');
  pay.disabled=!q.due||state.cash<q.due;
  pay.style.cssText+=';--pet-pay-length:'+label.length;
  if(q.due>state.cash)status.textContent='现金不足，尚未扣款。';hit(ctx,e,'返回宠物资料',22,91.5,56,6,()=>openDetail(index));hit(ctx,e,'返回宠物资料',2,1,13,7,()=>openDetail(index));focusFirst(ctx);
 }
 function openInsuranceSelection(){const pets=state.pets||[];if(pets.length===1)return openPetInsurance(0);const ctx=panel('选择宠物保险'),paper=InsuranceApproved.pet(ctx.node,'pet','选择宠物保险');paper.append(textNode('p','自愿选择投保的伙伴，每只宠物单独计费，已投保的保费相加。普通生病、受伤医疗费全额赔付；疏忽照护治疗最多赔付50%，物损自付。'));
  if(!pets.length)paper.append(textNode('p','领养伙伴后可选择投保。'));
  for(const [index,p]of pets.entries()){const q=PetInsurance.quote(state,index);if(q)action(ctx,paper,petName(p)+' · '+petInsuranceStatus(p)+' · '+priceText(q.monthly)+'/月',()=>{if(validPet(ctx,p,index))openPetInsurance(index);});}
  action(ctx,paper,'返回我的宠物',openOverview);focusFirst(ctx);
 }
 function policyPaper(ctx,index,mode,title){
  const pet=state.pets[index],species=PetInsurance.species(pet);
  const paper=plain(ctx,title);
  paper.classList.add('pet-policy-paper','pet-policy-redraw','pet-policy-'+mode);
  const hero=textNode('div','','pet-policy-hero');
  const art=textNode('img','','pet-policy-art');
  const suffix=species==='dog'||mode==='offer'?'':'-'+mode;
  art.src='assets/pets/insurance-20261214/'+species+suffix+'.webp';
  art.alt='';
  if(species==='dog'&&mode==='stop'){
   const calendarArt=textNode('img','','pet-policy-calendar-art');
   calendarArt.src='assets/pets/insurance-20261214/calendar.webp';
   calendarArt.alt='';
   hero.classList.add('pet-policy-dog-stop');
   hero.append(calendarArt);
  }
  hero.append(art);
  const back=action(ctx,paper,'←',()=>mode==='stop'?openPetInsurance(index):openDetail(index));
  back.classList.add('pet-policy-arrow');
  back.setAttribute('aria-label',mode==='stop'?'返回宠物保险':'返回资料');
  paper.append(textNode('p',calendar(state.month),'pet-policy-date'),hero,
   textNode('p',petName(pet)+' · '+A.pets[species].name,'pet-policy-name'));
  return paper;
 }
 const approvedPolicyNames={dog:'豆豆',cat:'团团',tortoise:'慢慢',chameleon:'彩彩',gecko:'点点',spider:'毛毛',crocodile:'小鳄'};
 const approvedPolicyFrames={
  dogOffer:[941,1672,10,37,82,7.5,90.5,7],
  dogHeld:[941,1672,10,37,84.6,6.7,92.2,6],
  dogStop:[941,1672,11.3,43,80.2,7.4,89,7.2],
  offerFirst:[538,965,9.3,38.1,80,7.5,88.5,7.3],
  offerSecond:[548,948,9.4,39,79,8.5,88.3,7.5],
  held:[586,887,10,40.8,79,7.6,87.2,7.6],
  stop:[586,887,11.9,50,72.3,11,84,11]
 };
 function showApprovedPolicyFrame(ctx,paper,q,mode,eligible,onMount,useCorgiLayout=false){
  if(!eligible)return;
  const first=['cat','tortoise','chameleon'].includes(q.species);
  const frame=q.species==='dog'||useCorgiLayout?{offer:'dogOffer',held:'dogHeld',stop:'dogStop'}[mode]:mode==='offer'?(first?'offerFirst':'offerSecond'):mode;
  const [width,height,date,name,primary,primaryHeight,back,backHeight]=approvedPolicyFrames[frame];
  paper.dataset.policySpecies=q.species;
  const image=new Image(width,height);
  image.className='pet-policy-approved-frame';image.alt='';
  image.onload=async()=>{
   if(useCorgiLayout){
    try{await paper.querySelector('.pet-policy-art').decode();}
    catch{return;}
   }
   if(!ctx.valid()||paper.querySelector('.pet-message:not(:empty)'))return;
   for(const [key,value] of Object.entries({date,name,primary,'primary-height':primaryHeight,back,'back-height':backHeight})){
    paper.style.setProperty('--policy-'+key,value+'%');
   }
   paper.prepend(image);
   paper.classList.add('pet-policy-original');
   onMount?.();
  };
  image.src='assets/pets/insurance-original-layout/'+(useCorgiLayout?'dog':q.species)+'-'+mode+'.webp';
 }
 function showPaidPolicyArtwork(ctx,paper,species,date,name){
  const image=new Image(982,1602);
  image.className='pet-policy-approved-frame';
  image.alt='';
  image.onload=()=>{
   if(!ctx.valid()||paper.querySelector('.pet-message:not(:empty)'))return;
   paper.prepend(image);
   paper.classList.add('pet-policy-original','pet-policy-paid-art');
   paper.classList.remove('pet-policy-custom-date','pet-policy-custom-name');
   if(date!=='第2年 · 第5月')paper.classList.add('pet-policy-art-live-date');
   if(name!==({dog:'bobo',cat:'Nana · 银渐层'}[species]??A.pets[species].name)){
    paper.classList.add('pet-policy-art-live-name');
   }
  };
  image.src='assets/pets/insurance-held-approved/'+species+'.webp';
 }
 function openPetInsurance(index){
  const p=state.pets?.[index],q=PetInsurance.quote(state,index);
  if(!p||!q)return openOverview();
  const ctx=panel('宠物保险'),held=q.held,paper=policyPaper(ctx,index,held?'held':'offer','宠物保险');
  const details=textNode('div','','pet-policy-details');
  const summary=textNode('dl','','pet-policy-summary');
  details.append(summary);paper.append(details);
  const detail=(label,value,style='')=>{
   const row=textNode('div','',style);row.append(textNode('dt',label),textNode('dd',value));summary.append(row);
  };
  detail('本月保障',petInsuranceStatus(p));
  detail('月保费',priceText(q.monthly));
  detail(held?'医疗赔付':'本次支付',held?(q.coverage===null?'待核对':Math.round(q.coverage*100)+'%'):priceText(q.due),'pet-policy-total');
  const coverage=textNode('ul','','pet-policy-coverage');
  const ordinary=held&&q.coverage!==1?'普通医疗按原比例':'普通医疗全赔';
  for(const line of [ordinary,'疏忽治疗最多赔50%','物损自付'])coverage.append(textNode('li',line));
  details.append(coverage);
  const status=message(details);
  if(q.policyKey==='pet')status.textContent='旧版共用保单，按原合同续保。';
  else if(held&&(held.pricingVersion!==3||q.monthly!==q.baseMonthly))status.textContent='本月原保费保留；下月起按 '+priceText(q.baseMonthly)+'/月单宠标准续保。';
  if(held?.stopMonth!==undefined)status.textContent='本月保障保留，'+calendar(held.stopMonth)+'起停止续保和保障。';
  if(!held&&state.cash<q.due)status.textContent='现金不足，尚未投保。';
  if(held&&Number.isInteger(held.startMonth)&&held.startMonth>state.month)status.textContent='生效时间：'+calendar(held.startMonth);
  let premiumButton;
  if(held&&window.HomeInsurance){
   const bill=HomeInsurance.premiumBill();
   const reopen=()=>{if(state===ctx.owner&&slot===ctx.chosenSlot&&state.month===ctx.month)openPetInsurance(index);};
   if(bill.total>0)premiumButton=action(ctx,details,'缴纳保费',()=>{close();HomeInsurance.openPremiumPayment(reopen);});
   else details.append(textNode('p','✓ 本月保费已缴','pet-policy-paid'));
  }
  const label=held?(held.stopMonth!==undefined?'已安排下月停保':'下月停保'):'确认投保';
  const button=action(ctx,paper,label,b=>{
   if(paying||!validPet(ctx,p,index))return;
   if(held){
    if(PetInsurance.quote(state,index)?.token!==q.token){paper.classList.remove('pet-policy-original');status.textContent='保单已变化，请返回重新查看。';return;}
    return openStopInsurance(index,q);
   }
   paying=true;b.disabled=true;
   const result=PetInsurance.confirm(state,index,q.token,insuranceSave);paying=false;
   if(!result.ok){paper.classList.remove('pet-policy-original');b.disabled=false;status.textContent=result.reason==='cash'?'现金不足，尚未投保。':'暂未完成，请返回核对或重试。';return;}
   render();openPetInsurance(index);
  },held?held.stopMonth!==undefined:state.cash<q.due);
  button.classList.add('pet-policy-action');
  action(ctx,paper,'返回宠物资料',()=>openDetail(index)).classList.add('pet-policy-back');
  if(petName(p)!==approvedPolicyNames[q.species])paper.classList.add('pet-policy-custom-name');
  if(state.month!==0)paper.classList.add('pet-policy-custom-date');
  const matchFee=q.monthly===q.baseMonthly;
  const useCorgiLayout=!!premiumButton&&q.species!=='dog';
  const canUseFrame=held
   ?matchFee&&q.coverage===1&&petInsuranceStatus(p)==='已投保'&&(premiumButton||details.querySelector('.pet-policy-paid'))&&!status.textContent
   :matchFee&&q.due===q.monthly&&state.cash>=q.due;
  if(held&&canUseFrame&&!premiumButton){
   // Approved full card depicts a paid, active policy at the standard premium.
   // Other states keep the live controls, including payment and legacy details.
   const name=petName(p);
   const speciesName=A.pets[q.species].name;
   const printedName=q.species==='dog'&&name==='bobo'?'bobo':name===speciesName?speciesName:name+' · '+speciesName;
   paper.querySelector('.pet-policy-name').textContent=printedName;
   showPaidPolicyArtwork(ctx,paper,q.species,calendar(state.month),printedName);
   focusFirst(ctx);
   return;
  }
  showApprovedPolicyFrame(ctx,paper,q,held?'held':'offer',canUseFrame,()=>{
   if(!premiumButton)return;
   paper.classList.add('pet-policy-premium-due');
   premiumButton.classList.add('pet-policy-pay-premium');
   paper.insertBefore(premiumButton,button);
   if(useCorgiLayout){
    paper.classList.add('pet-policy-corgi-layout','pet-policy-custom-name');
    const fee=textNode('span',priceText(q.monthly),'pet-policy-layout-fee');
    fee.setAttribute('aria-hidden','true');
    paper.append(fee);
   }
  },useCorgiLayout);
  focusFirst(ctx);
 }
 function insuranceSave(){backup();const k=key(slot),raw=localStorage.getItem(k),bk=k+'_before_pet_insurance_20261106';if(raw&&!localStorage.getItem(bk))localStorage.setItem(bk,raw);return save();}
 function openStopInsurance(index,q){const p=state.pets[index],ctx=panel('下月停保'),paper=policyPaper(ctx,index,'stop','确认下月停保');
  paper.append(textNode('p',q.policyKey==='pet'?'这是旧版共用保单，停保会同时影响该保单保障的所有宠物。':'仅停止这位伙伴的保险。'));
  paper.append(textNode('p','本月保障保留，保费不退。'),textNode('p',calendar(state.month+1)+'起停止续保和保障。','pet-policy-stop-date'));
  const status=message(paper);action(ctx,paper,'确认下月停保',b=>{if(paying||!validPet(ctx,p,index))return;paying=true;b.disabled=true;const result=PetInsurance.stop(state,index,q.token,insuranceSave);paying=false;
   if(!result.ok){paper.classList.remove('pet-policy-original');b.disabled=false;status.textContent='暂未完成，请返回核对或重试。';return;}render();openPetInsurance(index);
  }).classList.add('pet-policy-action');
  action(ctx,paper,'保留保险',()=>openPetInsurance(index)).classList.add('pet-policy-back');
  if(petName(p)!==approvedPolicyNames[q.species])paper.classList.add('pet-policy-custom-name');
  if(state.month!==0)paper.classList.add('pet-policy-custom-date');
  showApprovedPolicyFrame(ctx,paper,q,'stop',q.policyKey!=='pet');
  focusFirst(ctx);
 }
 const adoptionNotes={
  dog:'狗粮、零食、玩具、驱虫药',cat:'猫粮、罐头、玩具、猫砂',crocodile:'食物、水质维护、日常耗材',
  gecko:'活体饲料、钙粉、垫材、保温耗用',spider:'活体饲料、垫材及基础耗材',
  tortoise:'食物、钙粉、垫材、照明与保温耗用',chameleon:'活体饲料、钙粉、喷淋与照明耗用'
 };
 function openAdoption(id){
  const q=A.quote(state,id);if(!q)return selection();
  const ctx=panel('取名与费用'),e=textNode('div','','pet-illustrated pet-adoption-redraw');
  ctx.node.append(e);
  e.dataset.species=id;
  if(state.month===1)e.classList.add('pet-adoption-printed-date');
  if(state.cash===131.91)e.classList.add('pet-adoption-printed-cash');
  if(!q.owned&&state.cash<q.total)e.classList.add('pet-adoption-short');
  if(q.owned)e.classList.add('pet-adoption-owned');
  const face=textNode('img','','pet-adoption-face');
  face.src='assets/pets/adoption-approved/crocodile.png';
  face.alt='';
  e.append(face);
  const header=textNode('div','','pet-adoption-header');
  const back=action(ctx,header,'←',()=>selection(id));
  back.classList.add('pet-adoption-back');
  back.setAttribute('aria-label','返回选择');
  const cash=textNode('div','','pet-adoption-balance');
  cash.append(textNode('span','可用现金'),textNode('strong',money(state.cash)));
  header.append(cash);
  const title=textNode('h1','领养新伙伴','pet-adoption-title');
  const date=textNode('p',calendar(state.month),'pet-adoption-date');
  const portrait=textNode('figure','','pet-adoption-portrait');
  const art=textNode('img','','pet-page-art');
  if(id!=='crocodile')art.src='assets/pets/adoption-a/'+id+'.webp';
  art.alt='';
  const frame=textNode('div','','pet-adoption-portrait-frame');
  if(id!=='crocodile')frame.append(art);
  portrait.append(frame,textNode('figcaption',q.name));
  e.append(header,title,date,portrait);
  const form=textNode('div','','pet-adoption-form');
  const label=textNode('label','给它取个名字');label.htmlFor='petNameInput';
  const input=textNode('input','');input.id='petNameInput';input.required=true;input.maxLength=24;
  input.autocomplete='off';input.placeholder='请输入宠物名字';
  const bill=textNode('dl','','pet-adoption-bill');
  bill.setAttribute('aria-label','费用结算');
  const rows=[
   ['领养'+(q.setup?'及初始设备':'费用'),q.initialFee,'','pet-adoption-note'],
   ['每月基础费用',q.monthly,'包含'+adoptionNotes[id]+'等。','pet-adoption-note pet-adoption-monthly'],
   ['本次支付',q.total,'含首月基础费用','pet-adoption-total'],
   ['支付后现金',state.cash-q.total,'','pet-adoption-remaining']
  ];
  for(const [title,amount,note,style] of rows){
   const row=textNode('div','','pet-adoption-row '+style);
   const label=textNode('dt',title);
   const value=textNode('dd','');
   value.append(textNode('strong',priceText(amount)));
   if(note)value.append(textNode('small',note));
   row.append(label,value);
   bill.append(row);
  }
  const fees=textNode('section','','pet-adoption-fees');
  fees.append(textNode('h2','本次领养费用'),bill);
  form.append(label,input,fees);e.append(form);
  const status=message(form);
  status.classList.add('pet-adoption-status');
  const confirm=action(ctx,form,'确认领养'+q.name,b=>{const name=input.value.trim().slice(0,24);if(!name){status.textContent='请先给它取个名字。';input.setAttribute('aria-invalid','true');input.focus();return;}input.removeAttribute('aria-invalid');status.textContent='';const fresh=A.quote(state,id);if(!fresh||fresh.owned||state.cash<fresh.total||fresh.total!==q.total)return;b.disabled=true;
   const result=A.confirm(state,id,()=>{ensurePetCare(state);backup();const k=key(slot),raw=localStorage.getItem(k),bk=k+'_before_pet_entry_20261104';if(raw&&!localStorage.getItem(bk))localStorage.setItem(bk,raw);return save();},name);
   if(!result.ok){b.disabled=false;status.textContent='暂未保存，领养和费用均未结算，请重试。';return;}
   openSuccess(state.pets.length-1,result.quote);
  },q.owned||state.cash<q.total);
  confirm.classList.add('pet-adoption-confirm');
  confirm.replaceChildren(textNode('span','确认领养'+q.name));
  input.addEventListener('input',()=>{if(input.value.trim()&&input.hasAttribute('aria-invalid')){status.textContent='';input.removeAttribute('aria-invalid');}});
  if(q.owned)status.textContent='已拥有该种宠物，同种不可重复领养。';else if(state.cash<q.total)status.textContent='现金不足，尚未扣款。';
  action(ctx,form,'暂不领养，返回选择',()=>selection(id)).classList.add('pet-adoption-cancel');focusFirst(ctx);
 }
 function openSuccess(index,q){
  const p=state.pets[index],id=spec(p),ctx=panel('领养成功'),e=canvas(ctx,'success-'+id);
  box(e,petName(p)+' · '+q.name,26,38.7,49,3.3,'pet-name');
  const receipt=textNode('dl','','pet-success-receipt');
  receipt.setAttribute('aria-label','费用结算');
  for(const [kind,label,amount] of [
   ['paid','本次已支付',q.total],
   ['cash','当前现金',state.cash],
   ['monthly','每月基础养护',q.monthly]
  ]){
   const row=textNode('div','','pet-success-row pet-success-'+kind);
   row.append(textNode('dt',label),textNode('dd',priceText(amount)));
   receipt.append(row);
  }
  e.append(receipt);
  hit(ctx,e,'查看我的宠物',5,87.2,90,6.5,openOverview);
  hit(ctx,e,'返回房屋',32,94.7,35,4.5,room);
  focusFirst(ctx);
 }
 function openClean(index){
  const p=state.pets?.[index],c=p&&cfg(p);
  if(!c)return openDetail(index);
  const id=spec(p),rules=PET_CARE_RULES[id],recovery=isRecoveryMonth(state);
  const ctx=panel(c.name+'清洁护理');
  const paper=canvas(ctx,'','1024/1536','assets/pets/cleaning-b-approved/'+id+'.png');
  paper.classList.add('pet-cleaning-card','pet-cleaning-original');
  const count=state.petCareCoupons||0,ready=due(p,'Clean').length>0,vet=needsVet(p);
  const next=preview().pets[index].care?.nextClean;
  const field=(parent,tag,value,cls,printed)=>{
   const node=textNode(tag,value,cls);
   if(printed)node.classList.add('pet-cleaning-printed');
   parent.append(node);
   return node;
  };
  field(paper,'h2','清洁护理','pet-cleaning-title',true);
  field(paper,'p',calendar(state.month),'pet-coupon-date',state.month===2);
  const name=petName(p)+' · '+c.name;
  const printedName=id==='dog'?'bobo · 柯基':id==='cat'?'Nana · 银渐层':c.name;
  field(paper,'strong',name,'pet-cleaning-name',name===printedName);
  field(paper,'p',ready?'护理已到期':'下次清洁：'+calendar(next),'pet-cleaning-next',!ready&&next===4);
  action(ctx,paper,'返回宠物资料',()=>openDetail(index)).classList.add('pet-cleaning-back');

  let selected=recovery?'pro':'self';
  const buttons=[],factor=(state.cpiIndex||100)/100;
  for(const method of ['self','pro','coupon']){
   const coupon=method==='coupon',self=method==='self',rule=self?'self':'pro';
   const amount=coupon?0:roundCash(rules[method]*factor),hours=recovery?0:rules[rule+'Hours'];
   const printedAmount=coupon?0:id==='dog'?self?10.04:60.25:rules[method];
   const label=coupon?'使用护理券':id==='dog'||id==='cat'?self?'自己洗澡':'外出洗澡':self?'自行清洁':'专业清洁';
   const b=textNode('button',null,'pet-coupon-option');
   b.type='button';
   b.dataset.method=method;
   b.disabled=self&&recovery||coupon&&count<1;
   field(b,'strong',label,'pet-cleaning-option-label',true);
   field(b,'span',rules[rule+'Months']+'个月后再护理','pet-cleaning-interval',true);
   if(coupon)field(b,'span','剩余 '+count+' 次','pet-cleaning-count',count===0);
   field(b,'b',priceText(amount)+' · '+hours+'小时','pet-cleaning-price',amount===printedAmount&&hours===rules[rule+'Hours']);
   const mark=field(b,'span','○','pet-coupon-radio',false);
   mark.setAttribute('aria-hidden','true');
   b.onclick=()=>{if(validPet(ctx,p,index)){selected=method;update();}};
   buttons.push({method,b,mark});
   paper.append(b);
  }
  field(paper,'p',vet?'需要先就医，治疗后再安排护理':ready?'完成护理：健康+20（上限100）':'尚未到期，仅可预览，不提前使用护理券','pet-coupon-helper',!ready&&!vet);
  const confirm=action(ctx,paper,'确认选择',()=>{if(validPet(ctx,p,index))openCareConfirm(index,'Clean',selected);},!ready||vet);
  confirm.classList.add('pet-cleaning-confirm');
  const navigation=textNode('div',null,'pet-coupon-navigation');
  action(ctx,navigation,'返回宠物资料',()=>openDetail(index));
  action(ctx,navigation,'返回我的宠物',openOverview);
  paper.append(navigation);
  function update(){
   for(const {method,b,mark}of buttons){
    const chosen=method===selected;
    b.setAttribute('aria-pressed',String(chosen));
    mark.textContent=chosen?'✓':'○';
    mark.classList.toggle('pet-cleaning-printed',chosen===(method==='self'));
   }
   confirm.textContent=selected==='coupon'?'确认使用护理券':'确认选择';
   confirm.classList.toggle('pet-cleaning-printed',confirm.disabled&&selected!=='coupon');
  }
  update();focusFirst(ctx);
 }

 function openAnnual(index){const p=state.pets?.[index],id=p&&spec(p),rule=PET_CARE_RULES[id];if(!p||!rule)return openDetail(index);
  const ctx=panel('年度体检'),s=preview(),cp=s.pets[index],e=canvas(ctx,'annual-'+id,'981/1602');
  const cost=roundCash(rule.annual*(state.cpiIndex||100)/100),hours=isRecoveryMonth(state)?0:rule.annualHours,ready=due(p,'Annual').length>0;
  e.setAttribute('role','group');e.setAttribute('aria-label',petName(p)+'，年度体检，每年一次，下次体检：'+calendar(cp.care?.nextAnnual)+'，体检费用 '+priceText(cost)+'，自由时间 '+hours+' 小时');
  box(e,petName(p),34,36.5,32,4.8,'pet-annual-name');
  if(cp.care?.nextAnnual!==12)box(e,'下次体检：'+calendar(cp.care?.nextAnnual),20,55.2,61,4.4,'pet-annual-date');
  if(cost!==rule.annual){
   const amount=priceText(cost);
   const fee=box(e,amount,24,67.8,23,4.9,'pet-annual-value pet-annual-fee');
   fee.style.setProperty('--pet-fee-length',amount.length);
  }
  if(hours!==rule.annualHours)box(e,hours+'小时',69,67.8,23,4.9,'pet-annual-value');
  if(ready)box(e,'核对体检费用',25,81.1,50,4.8,'pet-annual-action-label');
  hit(ctx,e,ready?'核对体检费用':'尚未到期',8,79.5,84,7.8,()=>{if(validPet(ctx,p,index))openCareConfirm(index,'Annual','annual');},ready?'pet-annual-ready':'').disabled=!ready;
  hit(ctx,e,'返回宠物资料',7,89.2,86,8.2,()=>openDetail(index));hit(ctx,e,'返回宠物资料',2,1,13,7,()=>openDetail(index));focusFirst(ctx);
 }
 function openCareConfirm(index,kind,method){const p=state.pets?.[index];if(!p)return openOverview();const target=copy(p),s=preview(),task=petCareTasks(s).find(t=>t.pet===s.pets[index]&&t.kind===kind);if(!task)return openDetail(index);
  const selections={[task.key]:method},q=petCareQuote(s,selections),ctx=panel('核对照护费用'),paper=plain(ctx,'核对 '+petName(p)+' 的照护费用');
  paper.classList.add('pet-care-confirm');
  if(kind==='Clean'&&spec(p)==='dog')paper.classList.add('pet-care-confirm-corgi');
  if(q.blocked){paper.append(textNode('p',q.blocked));action(ctx,paper,'返回宠物资料',()=>openDetail(index));return;}
  const service=kind==='Annual'?'年度体检':method==='self'?'自行清洁':method==='coupon'?'使用护理券':'专业清洁';
  const summary=textNode('div','','pet-care-confirm-service');
  summary.append(textNode('strong',service),textNode('span',priceText(q.cost)+' · '+q.hours+' 小时'));
  const metrics=textNode('dl','','pet-care-confirm-metrics');
  const values=[['支付后现金',priceText(state.cash-q.cost)]];
  if(kind==='Clean')values.push(['护理后健康',healthValue(p)+' → '+Math.min(100,healthValue(p)+20)+'/100']);
  for(const [label,value] of values){
   const tile=document.createElement('div');
   tile.append(textNode('dt',label),textNode('dd',value));
   metrics.append(tile);
  }
  paper.append(summary,metrics);
  const couponNote=method==='coupon'?textNode('p','使用护理券 1 次，剩余 '+Math.max(0,(state.petCareCoupons||0)-1)+' 次'):null;
  if(couponNote)paper.append(couponNote);
  const status=message(paper);
  const confirm=action(ctx,paper,method==='coupon'?'确认使用护理券':'确认支付',b=>{if(paying||!validPet(ctx,target,index))return;const fresh=preview(),t=petCareTasks(fresh).find(t=>t.pet===fresh.pets[index]&&t.key===task.key);if(!t)return;const nq=petCareQuote(fresh,selections);if(nq.blocked||nq.cost!==q.cost||nq.hours!==q.hours){status.textContent='条件已变化，请返回重新核对。';return;}
   paying=true;b.disabled=true;const before=copy(state);let ok=false;try{backup();ok=payPetCare(selections);}catch(e){for(const k of Object.keys(state))delete state[k];Object.assign(state,before);}finally{paying=false;}
   if(!ok){b.disabled=false;status.textContent='暂未完成：未结算费用、时间或照护日期，请检查余额和时间后重试。';return;}openDetail(index);
  },state.cash<q.cost||currentCareerTime().free<q.hours);
  if(state.cash<q.cost){status.textContent='现金不足，尚未扣款。';action(ctx,paper,'前往银行',()=>{close();openBankLoan(Math.max(1,Math.ceil(q.cost-state.cash)),{after:()=>{if(state===ctx.owner&&slot===ctx.chosenSlot&&state.month===ctx.month&&state.pets[index]===p)openCareConfirm(index,kind,method);}});});}
  if(currentCareerTime().free<q.hours)status.textContent='自由时间不足，尚未扣款或扣时。';
  const back=action(ctx,paper,'返回调整',()=>kind==='Clean'?openClean(index):openAnnual(index));
  back.classList.add('pet-care-confirm-back');
  if(couponNote&&kind==='Clean'){
   const species=spec(p),artName=species==='dog'?'corgi':species;
   const image=document.createElement('img');
   image.src='assets/pets/'+artName+'-coupon-confirm-approved.webp';
   image.alt='';
   image.decode().then(()=>{
    if(!ctx.valid())return;
    const face=textNode('div',null,'pet-corgi-coupon-face');
    const heading=paper.querySelector('h2');
    const fields=[
     [heading,'核对 '+PET_CARE_RULES[species].name+' 的照护费用'],
     [summary.lastElementChild,'$0.00 · 1 小时'],
     [metrics.querySelector('dd'),'$15,000.00'],
     [metrics.lastElementChild.querySelector('dd'),'75 → 95/100'],
     [couponNote,'使用护理券 1 次，剩余 1 次']
    ];
    for(const [field,printed] of fields){
     field.classList.add(field.textContent===printed?'pet-coupon-printed':'pet-coupon-live');
    }
    const focused=document.activeElement;
    paper.prepend(face);
    face.append(image,heading,summary,metrics,couponNote,confirm,back);
    paper.classList.add('pet-corgi-coupon-painted');
    if(face.contains(focused))focused.focus({preventScroll:true});
   },()=>{});
  }
  focusFirst(ctx);
 }
 const legacyOpenCare=openPetCare;openPetCare=function(){if(paying)return;return openDueCare();};
 function openDueCare(){if(!state)return;const ctx=panel('到期宠物照护'),paper=plain(ctx,'到期宠物照护'),s=preview(),tasks=petCareTasks(s);if(!tasks.length)paper.append(textNode('p','目前没有到期照护。'));
  for(const t of tasks){const index=s.pets.indexOf(t.pet);if(t.unsupported){paper.append(textNode('p',petName(state.pets[index])+'：旧物种待核对，原记录保留。'));continue;}action(ctx,paper,petName(state.pets[index])+' · '+(t.kind==='Annual'?'年度体检':'清洁护理'),()=>t.kind==='Annual'?openAnnual(index):openClean(index));}
  action(ctx,paper,'返回我的宠物',openOverview);focusFirst(ctx);
 }
 window.PetPages={openOverview,openDetail,openHealth,openVetReminder,openBasicFees,openPetInsurance,openInsuranceSelection,openAdoption,openClean,openAnnual,openDueCare,close};
 // The same living receipt covers both the combined bill and individual pet payments.
 function unpaidBasicFees(){return (state?.pets||[]).flatMap((p,index)=>{const q=PetBasicFees.quote(state,index,basicFeeOptions());return q?.due>.005?[{kind:'petBasicFee',name:petName(p)+' · 每月费用',due:q.due,action:()=>openBasicFees(index)}]:[];});}
 const basicFeeBillsBefore=necessaryBills;necessaryBills=function(){const rows=basicFeeBillsBefore(),pets=unpaidBasicFees();if(!pets.length)return rows;
  const total=roundCash(pets.reduce((n,r)=>n+r.due,0));let remaining=total;
  const adjusted=rows.flatMap(r=>{if(!['living','livingBill'].includes(r.kind)||remaining<=0)return [r];const removed=Math.min(r.due,remaining);remaining=roundCash(remaining-removed);const due=roundCash(r.due-removed);return due>.005?[{...r,due}]:[];});
  return [...adjusted,...pets];
 };
 const basicFeeTownBefore=showTown;showTown=function(){
  // Preserve already-drawn cards, medical/incident handling, and forced returns.
  if(!state||townPending()||state.requiredIncident||healthTreatmentKind(state.health)||unfinishedTreatment()||timeReturnPending())return basicFeeTownBefore.apply(this,arguments);
  if(unpaidBasicFees().length){close();A.close();townVisible=false;return openNecessaryBills();}return basicFeeTownBefore.apply(this,arguments);
 };
 const petInsuranceOpenBefore=openInsurance;openInsurance=function(type){if(type==='pet')return openInsuranceSelection();return petInsuranceOpenBefore.apply(this,arguments);};
 const petInsuranceBuyBefore=buyInsurance;buyInsurance=function(type){if(type==='pet')return openInsuranceSelection();return petInsuranceBuyBefore.apply(this,arguments);};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-pet-insurance]');if(b&&!b.disabled)openInsuranceSelection();});
 document.getElementById('petBtn').onclick=()=>{if(!state)return;if((state.pets||[]).length||state.petMemorials?.length)openOverview();else selection();};
 // Navigation cannot leave an actionable pet overlay attached to another slot/page.
 for(const name of ['home','openGame','openRoom']){const before=window[name];window[name]=function(...args){close();A.close();const result=before.apply(this,args);if(name==='openGame'&&state)showDeathNotice(()=>before.apply(this,args));return result;};}
 document.addEventListener('keydown',e=>{if(!active)return;if(e.key==='Escape'){e.preventDefault();openOverview();return;}if(e.key!=='Tab')return;const list=[...active.querySelectorAll('button,input')].filter(b=>!b.disabled&&b.getClientRects().length),first=list[0],last=list.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last?.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first?.focus();}});
})();
