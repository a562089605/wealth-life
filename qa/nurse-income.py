"""Run from project root with Playwright and Chromium. No external requests."""
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox'])
    page = browser.new_page(viewport={'width': 390, 'height': 844}, service_workers='block')
    def local(route):
        url = urlparse(route.request.url)
        path = Path(url.path.lstrip('/') or 'index.html')
        if url.hostname == 'local.test' and route.request.method == 'GET' and path.is_file():
            route.fulfill(path=path)
        else:
            route.abort()
    errors = []
    page.on('pageerror', lambda error: errors.append(error))
    page.route('**/*', local)
    page.goto('https://local.test/', wait_until='domcontentloaded')
    page.evaluate("""()=>{
      $('enterGame').click();$('job').value='nurse';$('start').onclick();finish();
      state.housing='family';openRoom();clearModals();leaveTownRoom();
      state.roomLocation='town';townVisible=true;state.townMode=true;townState();render();
      window.initialNurse=structuredClone(state);
    }""")
    for job, title, amount in [
        ('注册护士 RN', '夜班加班邀请', 160),
        ('资深护士', '周末带教邀请', 200),
        ('当班组长', '夜班临时带班邀请', 240),
    ]:
        for choice in ['B','A']:
            page.evaluate("""([job,title,amount,choice])=>{
              const check=(ok,msg)=>{if(!ok)throw Error(job+choice+' '+msg)};
              clearModals();pending=false;townVisible=true;
              state=structuredClone(initialNurse);state.job=job;HospitalCareers.syncService(state);
              const start=state.cash;state.turn={month:state.month,startCash:start,index:0};
              const town=townState();town.position=3;town.explorationMonth=state.month;
              town.movement={id:++town.rolls,month:state.month,to:3,from:0,die:3,tile:'lifeWork',type:'career',fiveCategoryDraw:true,resolved:false};
              const old=Math.random,rolls=[.1,.7];Math.random=()=>rolls.shift()??old();
              try{resumeTownMove()}finally{Math.random=old}
              const button=document.querySelector('dialog.rn-event [data-choice='+choice+']');
              const rows=()=>state.financeLedger?.filter(r=>r.kind==='careerExtraIncome')||[];
              if(choice==='A'){
                const original=save;save=()=>false;
                try{button.click()}finally{save=original}
                check(state.cash===start&&!rows().length&&state.nurseMapDraw.status==='pending','rollback');
              }
              button.click();button.click();
              state=JSON.parse(localStorage.getItem(key(slot)));
              const accepted=choice==='A',gain=accepted?amount:0;
              check(state.cash===start+gain&&rows().length===Number(accepted),'cash or duplicate');
              const showBills=()=>{clearModals();FinancePages.open();$('actions').firstElementChild.click()};
              function verify(){
                const lines=[...document.querySelectorAll('#eventData .finance-bill-lines div')];
                const entries=lines.filter(e=>e.textContent.includes('职业额外收入'));
                check(entries.length===Number(accepted),'item count '+$('eventTitle').textContent);
                if(accepted)check(entries[0].textContent.includes(title)&&entries[0].textContent.includes('+$'+amount),'item label');
                check(!$('eventData').textContent.includes('未分类现金差额'),'unclassified');
              }
              showBills();verify();
              clearModals();state.turn.index=9;pending=false;settleMonthUnsafe();
              const m=state.lastSettlement;
              const audit=auditRows(m);
              check(audit.find(([label])=>label.startsWith('其他现金变化'))[1]===0,'audit');
              if(accepted)check(audit.some(([label,value])=>label.includes(title)&&value===amount),'monthly amount');
              showBills();$('actions').firstElementChild.click();
              document.querySelector('.finance-bill-history button').click();verify();
            }""", [job,title,amount,choice])
            print(job, choice, 'passed', flush=True)
    for job, income, expense in [
        ('注册护士 RN','赛事医疗兼职','同事约你拼单'),
        ('住院医师 / Resident','社区健康讲座','科室的生日惊喜'),
        ('厨师','帮忙布置画展','同事约你拼单'),
    ]:
        page.evaluate("""([job,income,expense])=>{
          const check=(ok,msg)=>{if(!ok)throw Error(job+' '+msg)};
          clearModals();pending=false;townVisible=true;
          state=structuredClone(initialNurse);state.job=job;state.cash=1000;
          state.turn={month:state.month,startCash:1000,index:0};
          state.people.push({id:'mate',name:'Kim',sourceJob:job,job,origin:'work',status:'同事',relation:85});
          for(const [i,id] of ['coworker-job','coworker-order'].entries()){
            RelationshipLifePages.close();clearModals();
            state.town.movement={id:i+5,month:state.month,type:'life',tile:'lifeWork',from:0,to:3,die:3,resolved:false};
            check(RelationshipLifeCards.saveCard(state,id,'mate',i+5,{save}),id);
            state=JSON.parse(localStorage.getItem(key(slot)));
            RelationshipLifePages.open();
            const b=document.querySelector('.relationship-life-canvas button');
            b.click();b.click();
          }
          state=JSON.parse(localStorage.getItem(key(slot)));
          check(state.cash===1185,'cash '+JSON.stringify(state.financeLedger));
          function verify(){
            const lines=[...document.querySelectorAll('#eventData .finance-bill-lines div')];
            for(const [label,title,value] of [['关系事件收入',income,'+$200'],['关系事件支出',expense,'-$15']]){
              const matches=lines.filter(e=>e.textContent.includes(label)&&e.textContent.includes(title)&&e.textContent.includes(value));
              check(matches.length===1,$('eventData').textContent);
            }
            check(!$('eventData').textContent.includes('未分类现金差额'),'unclassified');
          }
          const show=()=>{clearModals();FinancePages.open();$('actions').firstElementChild.click()};
          show();verify();
          clearModals();state.turn.index=9;pending=false;settleMonthUnsafe();
          const m=state.lastSettlement,audit=auditRows(m);
          check(audit.find(([label])=>label.startsWith('其他现金变化'))[1]===0,'audit');
          for(const [title,value] of [[income,200],[expense,15]])
            check(audit.some(([l,v])=>l.includes(title)&&v===value),'missing '+title);
          show();$('actions').firstElementChild.click();
          document.querySelector('.finance-bill-history button').click();verify();
          const legacy=structuredClone(m);
          legacy.ledger.forEach(r=>delete r.title);
          check(auditRows(legacy).some(([l,v])=>l==='关系事件收入 +'&&v===200),'legacy');
        }""",[job,income,expense])
        print(job,'relationship passed',flush=True)
    assert not errors, errors
    browser.close()
