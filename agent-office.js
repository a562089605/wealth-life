// Assistant and licensed agent share the same branch and contacts.
window.createAgentOffice=function({src,profile,valid,exit,market,resign}){
 const host=document.createElement('div'),root=host.attachShadow({mode:'open'});
 root.innerHTML=`<style>
 dialog{box-sizing:border-box;border:0;padding:0;max-width:100vw;max-height:100dvh;color:#22422b;background:#fff6de;font:16px/1.6 system-ui,sans-serif;overscroll-behavior:contain}
 dialog::backdrop{background:#38281380}
 #scene{width:min(100vw,50dvh,510px);min-width:min(100vw,300px);container-type:inline-size}
 #scene::backdrop{background:#ede1c9}
 article{position:relative}
 img{display:block;width:100%;aspect-ratio:1/2}
 button{cursor:pointer;font:inherit;color:inherit;border:1.4px solid #a77135;background:#fff6dcf5;border-radius:32px;font-weight:750;box-shadow:0 2px 4px #6e391f55}
 article button{position:absolute;transform:translate(-50%,-50%);font-size:3.8cqw;padding:1.7cqw 3.8cqw;white-space:nowrap}
 button:focus-visible{outline:3px solid #204e44;outline-offset:2px}
 article button:not([data-action=door]):after{content:"";position:absolute;bottom:-1.5cqw;left:46%;width:2.5cqw;height:2.5cqw;background:inherit;transform:rotate(45deg);border:solid #a77135;border-width:0 1px 1px 0}
 article button:before{content:"";position:absolute;left:-3%;right:-3%;top:-8%;bottom:var(--depth)}
 [data-action=work],#back{background:#ffd26a}
 aside{position:absolute;bottom:2%;left:7%;width:86%;background:#fff4dbee;border:1px solid #a77135;border-radius:4cqw;color:#244c31;text-align:center;font:650 3.5cqw system-ui;padding:2.5cqw 0}
 #sheet{width:min(100vw,428px);max-height:98dvh;padding:0;border:2px solid #b28349;border-radius:22px;background:#fff4da;scrollbar-width:none}
 #sheet::backdrop{background:#18291fcc}
 #heading{box-sizing:border-box;margin:0;padding:9% 5% 7%;background:url(assets/career/real-estate/header.webp) center/cover;line-height:1.3;font:800 28px/1.4 system-ui;color:#204b35}
 #heading.long-title{font-size:clamp(18px,5.5vw,23px);background-image:linear-gradient(90deg,#fff3d5 43%,transparent 65%),url(assets/career/real-estate/header.webp)}
 #heading small{display:block;font:600 13px/2 system-ui;color:#97622e}
 #sheet section{padding:0 4%}
 #sheet h3{display:flex;align-items:center;gap:10px;margin:10px 0 8px;font-size:16px}
 #sheet h3:after{content:'';height:1px;background:#dfc394;flex:1}
 #sheet details{border:1px solid #dfbf87;border-radius:15px;background:#fffdf3;margin:8px 0;box-shadow:0 2px #e9d2a6;overflow:hidden}
 #sheet summary{cursor:pointer;display:flex;gap:11px;padding:12px;align-items:center;list-style:none}
 #sheet summary::-webkit-details-marker{display:none}
 #sheet summary:after{content:'›';font:22px Georgia;color:#986431}
 #sheet details[open] summary:after{transform:rotate(90deg)}
 #sheet svg{flex:none;width:26px;height:26px;padding:8px;border:1px solid #dfbb73;border-radius:13px;background:#ffedb8;color:#865223}
 #sheet details:first-of-type svg{background:#dcebd8;color:#27563d;border-color:#a7c19c}
 #sheet .info{flex:1}
 #sheet strong,#sheet small{display:flex;justify-content:space-between;align-items:center}
 #sheet em{font:600 12px system-ui;color:#9c5b22}
 #sheet small{font-size:12px;color:#856035}
 #sheet .bar{display:block;height:7px;border-radius:5px;background:#f0e4ca;margin:6px 0 3px;overflow:hidden}
 #sheet .bar i{display:block;height:100%;background:#59925b;border-radius:inherit}
 #sheet details p{margin:0 12px;padding:8px 0;border-top:1px dashed #dbbd86;font-size:13px;color:#6a4e31}
 #sheet .locked{background:#f8ecd4;box-shadow:none;color:#65563f;margin:6px 0}
 #sheet .locked summary{padding:8px 12px;gap:8px;font-size:14px}
 #sheet .locked svg{width:16px;height:16px;padding:0;border:0;background:none;color:#947545}
 #sheet .locked small{margin-left:auto}
 #sheet footer{padding:12px 5%;position:sticky;bottom:0;background:#fff4da}
 #sheet button{width:100%;padding:9px;background:#255940;color:#fff7dc;border:2px solid #d2a156}
 #sheet .practice{display:grid;grid-template-columns:1fr 1fr;gap:10px}
 #sheet .activity{background:#fffdf4;border:1px solid #d5ad6d;box-shadow:0 2px #dabc84;padding:0;border-radius:15px;color:#244737;text-align:left;overflow:hidden;font-size:14px}
 #sheet .picture{display:block;aspect-ratio:1.5;background:url(assets/career/real-estate/client-practice.webp) 0 0/202% 202%;border-radius:12px}
 #sheet .activity .picture{border-radius:0}
 #sheet .activity b{display:block;margin:7px 8px 2px}
 #sheet .activity small{margin:3px 8px 7px;font-weight:500}
 #sheet .activity em{color:#236243;font-weight:bold}
 #sheet .meter{background:#fffdf4;padding:10px 12px;border-radius:14px;border:1px solid #d6b985;margin:9px 0}
 #sheet .meter span{font-size:13px;color:#306543}
 #sheet .resources{display:flex;justify-content:space-around;color:#70512d;font-size:13px;font-weight:600;margin:8px 0}
 #sheet .notice{font-size:13px;margin:10px 0;text-align:center}
 #sheet .gain{font-size:16px;color:#246443;text-align:center;font-weight:bold}
 #sheet button:disabled{opacity:.65;cursor:default}
 #sheet .cap-warning{margin:12px 0;padding:10px 12px;background:#ffedc7;color:#794110;border:1px solid #dcaa57;border-radius:12px;font-size:14px;line-height:1.6}
 #sheet #confirm{background:#ffcf68;color:#5f3917}
 #sheet .entry{border:0;border-radius:0;font-size:14px}
 #sheet.desk{width:min(96vw,431px,56dvh);min-width:min(96vw,310px);container-type:inline-size;outline:1px solid #dbb773;outline-offset:-7px;background:#143f34;color:#fff0c9;border-color:#234c3c;border-radius:18px}
 .desk #heading{padding:5cqw 5cqw 3cqw;background:none;text-align:center;font:900 6.9cqw/1.4 "Noto Serif CJK SC",serif;letter-spacing:.12em;color:#ffe6ab}
 .desk #heading span:before,.desk #heading span:after{content:' ── ';font:400 3.7cqw system-ui;color:#caa76a}
 .desk #heading small{display:block;color:#f7e5bf;font:500 3.55cqw/1.9 system-ui;letter-spacing:0}
 #sheet.desk section{padding:0 5cqw}
 .desk .summary{background:#fff4d9;color:#364933;border-radius:8px;display:flex;padding:2.5cqw 0;text-align:center;font-size:3.55cqw}
 .desk .summary span{flex:1}
 .desk .summary span+span{border-left:1px solid #dbbd87}
 .desk .summary b{display:block;font-size:4.4cqw;color:#173e31}
 .desk .tiles{display:grid;grid-template-columns:1fr 1fr;gap:2.6cqw;margin-top:3.5cqw}
 #sheet.desk .tile{padding:0;border:1px solid #e9c484;border-radius:10px;overflow:hidden;background:#fff5db;color:#1e4335;font:750 4.35cqw/2.2 system-ui}
 .desk .sceneArt{display:block;background:url(assets/career/real-estate/broker-work.webp) 0 0/202% 303%;aspect-ratio:1.5}
 .desk .tile:active{transform:translateY(2px)}
 .desk .shortcuts{display:flex;justify-content:space-between}
 #sheet.desk .shortcuts button{border:0;box-shadow:none;background:none;color:#ffebbf;font:500 max(12px,3.55cqw) system-ui;padding:3cqw 0;min-height:42px}
 #sheet.desk footer{background:#143f34;padding:0 5cqw 5cqw;position:static}
 #sheet.desk #back{background:linear-gradient(#fbe4a4,#e1bb6d);color:#143f34;border:1px solid #deb473;border-radius:8px;font-size:max(14px,4cqw)}
 #sheet.desk .detail{background:#fff5db;border-radius:9px;overflow:hidden;color:#254133;margin-bottom:4cqw}
 #sheet.desk .detail h3,#sheet.desk .detail p{margin:3.6cqw 4cqw}
 #sheet.desk .detail p{font-size:max(14px,4cqw)}
 .desk .detail p:last-child{color:#8d4a22}
 @media(max-height:670px){.desk #heading{padding:3.4cqw 4cqw 1.6cqw}#sheet.desk footer{padding-bottom:3.8cqw}.desk .tile .sceneArt{aspect-ratio:1.85;background-size:202% 374%}}
 .desk .listingArt{display:block;background:url(assets/career/real-estate/listings.webp) 0 0/202% 202%;aspect-ratio:1.5}
 #sheet.desk .listingTabs{display:flex;margin:4cqw 0;border-bottom:1px solid #937e52}
 #sheet.desk .listingTabs button{border:0;border-radius:0;box-shadow:none;color:#ede1c9;background:none;font-size:4cqw}
 #sheet.desk .listingTabs [aria-pressed=true]{color:#ffdc90;border-bottom:3px solid #ffdc90}
 #sheet.desk .listingRow{display:flex;align-items:center;text-align:left;padding:0;overflow:hidden;background:#fff6de;color:#254335;border:1px solid #d3aa60;border-radius:10px;margin:3cqw 0;font-size:4.3cqw}
 .listingRow .listingArt{width:36%;flex:none;align-self:stretch;aspect-ratio:auto;background-size:254% 202%}
 .listingRow>span+span{padding:2.6cqw 2cqw;display:grid;gap:1cqw}
 .listingRow span span{font:500 max(12px,3.4cqw)/1.6 system-ui;color:#74553a}
 .listingRow em{font:700 3.65cqw system-ui;color:#23654c}
 .listingRow em:after{content:' ›'}
 .desk .listingFile{margin-top:4cqw}
 #sheet.desk .listingFile p{margin:2.5cqw 4cqw}
 #sheet.desk .fieldNote{text-align:center;color:#fff0cb;font-size:3.75cqw}
 #sheet.desk .listingAction{border-radius:8px;background:#265d49;color:#fff1cb;margin:0 0 3cqw;font-size:4.2cqw}
 .desk .clientPic{background-image:url(assets/career/real-estate/customers.webp)}
 #sheet.desk .guest{font-size:4.4cqw}
 .guest .clientPic{background-size:202% 202%;width:39%;align-self:center;aspect-ratio:1.42;border-radius:8px;margin-left:2cqw}
 .guest>span+span{padding:2.1cqw 2cqw}
 .guest span span{font-size:max(12px,3.5cqw)}
 .desk .clientFile b{display:block;color:#895121;margin:0 4cqw;font-size:max(13px,3.7cqw)}
 #sheet.desk .clientFile p:last-child{color:#534533}
 #sheet.desk .compactClient{display:grid;grid-template-columns:36% 1fr;align-items:center;padding:3cqw;gap:1.5cqw 3cqw}
 .desk .compactClient .clientPic{grid-row:1/3;border-radius:7px}
 #sheet.desk .compactClient h3,#sheet.desk .compactClient b,#sheet.desk .compactClient p{margin:0}
 #sheet.desk .compactClient p{grid-column:1/-1}
 .desk .reply{padding:3cqw 4cqw;border-radius:10px;background:#e7efd9;color:#1f4834;margin:3cqw 0;font-size:max(14px,4cqw)}
 .desk .reply p{margin:1cqw 0}
 #sheet.desk .listingTabs button{white-space:nowrap;padding-inline:2px}
 </style><dialog id="scene" aria-label="房产中介门店"><article><img alt="房产经纪人助理在门店录入房源"><aside></aside></article></dialog>
 <dialog id="sheet" aria-labelledby="heading"><h2 id="heading"></h2><section></section><footer><button id="back">返回门店</button></footer></dialog>`;
 const find=s=>root.querySelector(s),scene=find('#scene'),sheet=find('#sheet'),body=find('section');
 const node=(tag,text)=>{const el=document.createElement(tag);el.textContent=text;return el};

 const children=[];
 host._careerCleanup=()=>children.forEach(el=>el.remove());
 const cycle=state.month,dir='assets/career/real-estate/';
 const broker=state.job==='持牌房产经纪人';
 const queued=()=>state.pendingJobChange?.estateTransfer&&state.pendingJobChange.from===state.job;
 const saved=state.agentCareer||{};
 const shift=saved.month===cycle?{hours:saved.hours||0,confirmed:saved.confirmed}:{hours:0};
 const blocked=()=>isMonthOnLeave(state)||isRecoveryMonth(state);
 const extra=()=>blocked()?0:shift.hours;
 const available=()=>Math.max(0,currentCareerTime().free+extra()-(typeof necessaryPetCareHours==="function"?necessaryPetCareHours():0));
 const dollars=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:0,maximumFractionDigits:2});
 const monthlyBonus=Math.round(state.annualSalary/52/40*1.5*4*100)/100;
 function commit(change){
  if(!valid())return false;
  const result=CareerLearningRules.atomic(state,()=>{
   state.agentCareer??={};change(state.agentCareer);
  },save);
  if(!result.ok){alert(result.reason);exit();return false}
  render();return true;
 }
 const {estateProgress,estateMaxXP}=window.RelationshipLifeCards;
 const ranks=['入门','熟悉','熟练','精通','专家'];
 const skills=[
  ['客户沟通','clientXP','了解客户的预算和看房需求，协调带看时间。','听上司分享带看心得、协助接待客户都能获得经验。'],
  ['专业素养','dealXP','核实房屋信息，识别合同风险，遵守执业规范。','在《争取来的培训名额》中参加公司培训，可获得 8 点经验。'],
  ['市场洞察','marketXP','根据周边成交价和租售需求，判断房源价值，争取业主委托。','持牌经纪人'],
  ['商务谈判','negotiationXP','协商租金、报价和交付条件。','持牌经纪人'],
  ['团队管理','teamXP','协调带看、指导新人、主持复盘。资深经纪人可练到 2 级，晋升团队负责人后可练到 5 级。','资深经纪人'],
  ['门店经营','storeXP','核对开支，分析推广效果，制订门店经营计划。','公司负责人']
 ];
 const clientActivities=[
  ['模拟客户接待',2,2,0,2,4,'同事扮演一位租客。试着问清预算、通勤路线和入住时间，再复述一遍，看看有没有遗漏。','同事提到要坐早班车，你追问了出门时间，才发现她最在意的是首班车能不能赶上。'],
  ['练习电话沟通',3,3,0,3,4,'和同事演练预约看房的电话，试着用简短的几句话确认时间和碰面地点。','你在挂电话前复述了预约信息，发现对方说的是小区南门，及时改正了记录。'],
  ['跟随前辈学习',4,5,0,5,4,'跟随持牌经纪人带客户看房，留意前辈如何回答问题，结束后一起复盘。','客户担心临街太吵。前辈请他分别在开窗和关窗时听一听，再问他平常的作息。'],
  ['沟通技巧培训',8,8,150,12,1,'参加一天的沟通培训，和学员分组练习如何倾听、追问和回应客户的顾虑。','你学会了先问清客户觉得哪里不合适，再根据对方的顾虑提出建议。']
 ];
 const professionalActivities=[
  ['学习房产基础知识',2,2,0,2,4,'翻开房产入门教材，对照几张户型图，练习辨认朝向、承重墙和门窗位置。','你发现两套户型看起来一样，指北针却朝着不同方向。以后介绍采光前，你会先确认朝向。'],
  ['研读交易案例',3,2,0,3,4,'读一份延期交房的案例，按时间顺序整理双方的约定和往来记录。','你发现双方口头改了交房日期，补充协议里却没写。你把这处疏漏记在了复盘笔记里。'],
  ['练习核对合同资料',4,4,0,5,4,'对照房源登记表和租赁合同样本，逐项核对房号、租期和随房交付的物品。','登记表上有一台洗衣机，合同附件里却没写。你把这处差异标了出来，交给前辈核实。'],
  ['参加房产专业培训',8,7,200,12,1,'参加一天的房产专业培训，跟着讲师对照户型图和现场照片，练习核实房源信息。','户型图上的阳台被改成了书房。你学会了先查验改建资料，再确认房源介绍里能怎么写。']
 ];
 const marketActivities=[
  ['追踪挂牌房源',2,2,0,2,4,'跟踪同一小区近一个月的两居室挂牌记录，标出新上架、调价和撤下的房源。','有套房刚撤下就换了照片重新挂牌。你核对了楼层和户型，把两条记录合并，避免重复计算。'],
  ['对比成交记录',3,3,0,3,4,'同一栋楼有两套面积相近的公寓，成交价却差了一截。翻看成交资料，找出可能的原因。','较贵的那套还带了一个车位。你把车位单独列出，再比较两套公寓的价格。'],
  ['实地走访社区',4,6,0,5,4,'从小区两侧的楼栋分别走到公交站，记录实际步行时间，顺路听一听临街的噪声。','地图上离车站最近的楼栋，旁边的侧门却常年关闭。你绕到正门实测，发现要多走十分钟。'],
  ['参加房价分析培训',8,7,200,12,1,'参加一天的房价分析培训，练习从附近的成交记录中，挑出适合给一套老公寓定价的参考房源。','你排除了两套刚翻新的公寓，选出三套楼龄和装修相近的房源，给出了更有依据的报价区间。']
 ];
 const negotiationActivities=[
  ['梳理双方诉求',2,2,0,2,4,'翻看一份租房案例，把房东和租客各自最在意的条件写在便签上，找找哪些地方还有商量的余地。','房东担心房子空太久，租客希望少付些租金。你把提前起租和适当减租放在一起，列成了一个备选方案。'],
  ['模拟报价与还价',3,4,0,3,4,'同事扮演买家，提出房价再降一万美元。试着问清还价的理由，再练习怎么向卖家转达。','买家担心屋顶漏水，想留出维修费。你建议先拿到维修报价，再讨论由谁修、费用怎么分。'],
  ['协商交房日期',4,4,0,5,4,'模拟一次交房协商。卖家想把交房日从月中推到月底，买家的租约却快到期了。翻开日历，找一个双方都能接受的日期。','卖家最早能在 20 日搬完，买家 25 日前要入住。你提议 21 日验房交钥匙，给买家留出几天搬家。双方都同意了。'],
  ['参加谈判实战培训',8,9,200,12,1,'参加一天的谈判培训，和其他学员轮流扮演房东与租客，练习在租金谈不拢时提出其他方案。','两次练习后，你发现租客更在意租期内会不会涨价。你提出签两年固定租金的合同，房东也愿意考虑。']
 ];
 const teamActivities=[
  ['排班',2,2,0,2,4,'周六上午有三组客户约了看房。对照同事的日程和房源位置，试着排出一张留足路程时间的带看表。','你把同一小区的两场带看排给同一位同事，中间留出半小时。另一位同事也能准时赶到城西了。'],
  ['指导新人',3,3,0,3,4,'新人第一次独立带看，担心漏掉客户关心的细节。和他一起过一遍户型图，再请他试讲一次。','客户想在家办公，新人却只讲了客厅朝向。你提醒他先问清书桌尺寸，再带客户看看次卧能不能放下。'],
  ['主持团队复盘',4,5,0,5,4,'这周有几组客户看完房就没了下文。请同事带上跟进记录，一起找出哪些约定没有落实。','两位同事都以为对方会把户型图发给客户。大家商量好，以后每次交接都写清由谁跟进、何时回复。'],
  ['参加管理培训',8,8,200,12,1,'参加一天的管理培训。讲师给出一个案例，两名经纪人都接待过同一位客户，该由谁继续跟进？','你先请两人核对接待记录，再向客户确认联系偏好。小组决定由一人负责联络，另一人协助准备房源资料。']
 ];
 const storeActivities=[
  ['核对门店开支',2,2,0,2,4,'门店本月的办公费比上月多了一笔。找出两个月的账单，逐项核对发票和付款记录。','你发现打印机的年度维护费在本月一次付清。把它单独列出后，日常办公费其实和上月差不多。'],
  ['分析推广效果',3,3,0,3,4,'两个房源平台各花了 300 美元做推广。甲平台带来 30 次咨询、3 次带看，乙平台带来 20 次咨询、6 次带看。算算哪边每次带看花得更少。','甲平台每次带看花了 100 美元，乙平台只花了 50 美元。你记下这笔账，准备再看看两边最终能成交几单。'],
  ['制订经营计划',4,4,0,5,4,'门店附近新开了一座办公园区，最近来问租房的人多了。和同事对照周边房源和客户预算，安排下月的工作重点。','你发现大多数客户想步行上班，预算却只够租一居室。你把园区附近的一居室列为下月优先走访的房源，约好两周后核对带看情况。'],
  ['参加经营培训',8,7,200,12,1,'参加一天的经营培训。讲师拿出一家门店的两份月报，让你找出成交量增加、利润却下降的原因。','你对照月报发现，新增的佣金收入还不够支付多花的广告费。你在下月预算表里加上了每笔成交的推广成本。']
 ];
 const practiceTypes={
  storeXP:{licensed:true,activities:storeActivities,counter:'storeCounts',art:'store',purpose:'控制成本，规划门店业务',note:'练习使用模拟案例，不改变门店账目和管理奖金。'},
  teamXP:{licensed:true,activities:teamActivities,counter:'teamCounts',art:'team',purpose:'协调分工，指导团队成员',note:'练习使用模拟案例，不改变实际排班和团队分成。'},
  clientXP:{activities:clientActivities,counter:'counts',art:'client',purpose:'了解客户需求，协调看房预约',note:'助理正常出勤月末经验 +5，关系卡也可获得经验。'},
  dealXP:{activities:professionalActivities,counter:'dealCounts',art:'deal',purpose:'核实房源资料，识别交易风险',note:'助理正常出勤 +5 · 预备课程 +30 · 首次通过考试 +20'},
  marketXP:{licensed:true,activities:marketActivities,counter:'marketCounts',art:'market',purpose:'比较成交价格，判断房源价值',note:'练习参考近期成交价、房屋状况和周边配套。'},
  negotiationXP:{licensed:true,activities:negotiationActivities,counter:'negotiationCounts',art:'negotiation',purpose:'协调价格、租期和交房日期',note:'练习使用模拟案例，不影响实际订单和佣金。'}
 };
 const licensedRole=()=>['持牌房产经纪人','资深房产经纪人','经纪团队负责人','房地产经纪公司负责人'].includes(state.job)&&!state.retired&&!state.unemployedMonths;
 const canPractice=key=>licensedRole()&&
  (key!=='storeXP'||state.job==='房地产经纪公司负责人')&&
  (key!=='teamXP'||state.job!=='持牌房产经纪人');
 const seniorLimit=key=>key==='teamXP'&&state.job==='资深房产经纪人';
 const limitReached=(key,xp)=>seniorLimit(key)&&xp>=estateProgress(0).remaining;
 function startPractice(key,name){
  const {activities,counter,art:scene,purpose,note:hint}=practiceTypes[key];
  const preview=()=>practiceTypes[key].licensed&&!canPractice(key);
  const unlock=key==='storeXP'?'晋升为公司负责人':key==='teamXP'?'晋升为资深房产经纪人':'转岗为持牌房产经纪人';
  const practiceLog=()=>state.agentCareer?.practice?.month===cycle?state.agentCareer.practice:{month:cycle,hours:0,counts:[0,0,0,0]};
  const skillXP=()=>state.agentCareer?.skills?.[key]||0;
  const freeHours=()=>Math.max(0,currentCareerTime().free-(typeof necessaryPetCareHours==='function'?necessaryPetCareHours():0));
  function quote(i){
   const [,hours,energy,cash,xp,limit]=activities[i];
   const left=limit-(practiceLog()[counter]?.[i]||0),gain=Math.max(0,Math.min(xp,(seniorLimit(key)?estateProgress(0).remaining:estateMaxXP)-skillXP()));
   const reason=preview()?unlock+'后解锁':limitReached(key,skillXP())?'晋升团队负责人后可继续练习':blocked()?'本月暂停练习':gain<=0?'技能已满级':left<=0?'本月次数已用完':
     freeHours()<hours?'自由时间不足':state.energy<energy?'能量不足':cash&&state.cash<cash?'现金不足':'';
   return {hours,energy,cash,gain,left,reason};
  }
  function paint(i){
   const art=node('span','');art.className='picture';
   art.style.backgroundImage='url('+dir+scene+'-practice.webp)';
   art.style.backgroundPosition=(i%2?100:0)+'% '+(i>1?100:0)+'%';return art;
  }
  function practicePage(title,back,action){
   find('#heading').classList.toggle('long-title',title.length>5);
   find('#heading').textContent=title;
   body.replaceChildren();sheet.scrollTop=0;
   find('#back').textContent=back;find('#back').onclick=action;
   const resources=node('div','');resources.className='resources';
   for(const text of ['自由时间 '+freeHours()+' 小时','能量 '+state.energy,'现金 '+dollars(state.cash)])resources.append(node('span',text));
   body.append(resources);
  }
  function showPractice(){
   practicePage(name,'返回职业技能',openSkills);
   const {xp,tier,percent,remaining}=estateProgress(skillXP()),meter=node('div','');
   meter.className='meter';
   meter.innerHTML=preview()?'<strong>活动预览<span>尚未解锁</span></strong><small>'+unlock+'后可练习</small>':'<strong>Lv.'+(tier+1)+' · '+ranks[tier]+'<span>累计经验 '+xp+'</span></strong><span class="bar"><i style="width:'+percent+'%"></i></span><small>'+purpose+'<span>'+(limitReached(key,xp)?'已达本职级上限':remaining?'升级还需 '+remaining:'已满级')+'</span></small>';
   const grid=node('div','');grid.className='practice';
   body.append(meter,node('h3','提升方式'),grid);
   activities.forEach(([label],i)=>{
    const {hours,energy,cash,gain,left}=quote(i);
    const card=node('button','');card.className='activity';
    const row=node('small','');
    row.append(node('em',gain?'经验 +'+gain:limitReached(key,skillXP())?'已达上限':'已满级'),node('span',preview()?'每月 '+activities[i][5]+' 次':'本月剩 '+left+' 次'));
    card.append(paint(i),node('b',label),node('small',hours+' 小时 · 能量 −'+energy+(cash?' · $'+cash:' · 免费')),row);
    card.onclick=()=>showActivity(i);grid.append(card);
   });
   const note=node('p',preview()?'点击卡片查看练习内容，预览不消耗资源。':seniorLimit(key)?'当前可练至 2 级，晋升团队负责人后可继续提升。':hint);note.className='notice';body.append(note);
  }
  function showActivity(i,receipt){
   const [label,,,,baseXP,,prompt,result]=activities[i];
   const {hours,energy,cash,gain,reason}=receipt||quote(i);
   practicePage(receipt?'练习完成':label,'返回'+name,showPractice);
   body.append(paint(i),node('h3',receipt?label:'练习内容'),node('p',receipt?result:prompt));
   const line=node('div','时间 −'+hours+' 小时　能量 −'+energy+(cash?'　现金 −$'+cash:''));
   line.className='resources';
   const award=node('p',gain?name+'经验 +'+gain:reason);award.className='gain';body.append(line,award);
   if(receipt){
    const level=estateProgress(skillXP()).tier;
    const up=level>estateProgress(skillXP()-gain).tier;
    const note=node('p',(up?'升级！':'')+'Lv.'+(level+1)+' · '+ranks[level]+'　累计经验 '+skillXP());
    note.className='notice';body.append(note);return;
   }
   const accept=node('button',reason||(cash?'确认支付 '+dollars(cash)+' 并参加':'确认练习'));
   if(cash&&!reason&&gain<baseXP){
    const cap=seniorLimit(key)?'本职级上限':'满级';
    award.className='cap-warning';award.id='capWarning';
    award.replaceChildren(node('strong',name+'距'+cap+'只差 '+gain+' 点经验'),
     '本次培训只能获得 '+gain+' 点经验（通常为 '+baseXP+' 点），仍需支付全额学费 '+dollars(cash)+'。');
    accept.setAttribute('aria-describedby',award.id);
    accept.textContent='仍要支付 '+dollars(cash)+' 参加培训';
   }
   accept.disabled=!!reason;accept.id='confirm';body.append(accept);
   accept.onclick=()=>{
    if(!valid()||!accept.isConnected||accept.disabled)return;
    const fresh=quote(i);
    if(fresh.reason||fresh.gain!==gain)return showActivity(i);
    accept.disabled=true;
    const saved=CareerLearningRules.atomic(state,()=>{
     const career=state.agentCareer??={},log=practiceLog();
     log.hours+=hours;(log[counter]??=[0,0,0,0])[i]++;career.practice=log;
     (career.skills??={})[key]=skillXP()+gain;
     state.energy-=energy;state.cash=roundCash(state.cash-cash);
    },save);
    if(!saved.ok){accept.disabled=false;accept.textContent=saved.reason;return}
    showActivity(i,fresh);
   };
  }
  showPractice();
 }
 function openSkills(){
  find('#back').textContent='返回门店';
  find('#back').onclick=()=>sheet.close();
  find('#heading').classList.remove('long-title');
  find('#heading').textContent='职业技能';find('#heading').append(node('small',state.job));
  body.replaceChildren();
  let section='';
  for(const [name,baseKey,desc,tip] of skills){
   const licensed=practiceTypes[baseKey]?.licensed;
   const key=licensed&&!canPractice(baseKey)?null:baseKey;
   const group=key?'当前技能':'晋升解锁';
   if(section!==group){body.append(node('h3',group));section=group}
   const row=node('details',''),title=node('summary','');
   const path=!key?'M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3 M12 14v3':
    key==='storeXP'?'M3 10v11h18V10 M2 10l2-7h16l2 7 M2 10q2 5 5 0q2 5 5 0q2 5 5 0q3 5 5 0 M10 21v-6h4v6':
    key==='clientXP'?'M4 4h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10l-6 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M7 9h10 M7 13h6':
    'M8 4H4v18h16V4h-4 M8 2h8v5H8z M8 14l3 3 5-6';
   title.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+path+'"/></svg>';
   if(key){
    const {xp,tier,percent,remaining}=estateProgress(state.agentCareer?.skills?.[key]);
    const info=node('span','');info.className='info';
    info.innerHTML='<strong>'+name+'<em>Lv.'+(tier+1)+' · '+ranks[tier]+'</em></strong>'+
     '<span class="bar"><i style="width:'+percent+'%"></i></span>'+
     '<small>累计经验 '+xp+'<span>'+(limitReached(key,xp)?'已达本职级上限':remaining?'升级还需 '+remaining:'已满级')+'</span></small>';
    title.append(info);
   }else{
    row.className='locked';
    title.append(node('b',name),node('small',tip+'解锁'));
   }
   row.append(title,node('p',desc+(baseKey&&!licensed?tip:'')));body.append(row);
   if(baseKey){
    const entry=node('button',(key?'提升':'预览')+name+' ›');entry.className='entry';
    entry.onclick=()=>startPractice(baseKey,name);row.append(entry);
   }
  }
  if(!sheet.open)sheet.showModal();sheet.scrollTop=0;
 }
 function workDesk(){
  // Referral cards store a count. Materialize one record only when the agent calls.
  const properties=[
   ['河畔公寓','一室一厅','周六下午','步行到地铁站约十分钟，客厅朝河，卧室临街。',1450],
   ['枫林小筑','两室一厅','工作日傍晚','联排住宅，带独立车位。业主希望两个月内交割。',285000],
   ['晴川公寓','两室一厅','周日上午','楼下有咖啡厅，无电梯。业主同意租客养猫。',1980],
   ['白橡庭院','三室两厅','周六上午','独栋住宅，后院有围栏，屋顶去年刚翻修。',425000]
  ];
  const records=()=>state.agentCareer?.listings||[];
  const referrals=()=>state.agentCareer?.potentialListings||0;
  const leads=()=>referrals()+records().filter(r=>r.stage<3).length;
  const used=()=>state.agentCareer?.fieldwork?.month===cycle?state.agentCareer.fieldwork.hours:0;
  const availableWork=()=>blocked()?0:Math.max(0,currentCareerTime().monthlyWork-used());
  const steps=[['联系业主',1,1],['实地核验',3,4],['签订委托',2,2]];
  function nextRecord(source){
   const id=records().length+1;
   const repeat=records().filter(r=>r.source===source).length%2;
   const index=source==='房东介绍'?0:source==='社区走访'?2:1+2*repeat;
   const [name,layout,slot,note,price]=properties[index];
   const rent=index%2===0;
   return {id,index,source,name,layout,slot,note,rent,price:price+records().filter(r=>r.index===index).length*(rent?25:1000),stage:0};
  }
  function listingPic(r){
   const el=node('span','');el.className='listingArt';
   el.style.backgroundPosition=(r.index%2?100:0)+'% '+(r.index>1?100:0)+'%';return el;
  }
  function listingTitle(r){return r.name+' · '+r.layout}
  function priceText(r){return dollars(r.price)+(r.rent?' / 月':'')}
  function listingHeader(name,go,label){
   heading(name);back.textContent=label;back.onclick=go;
   const info=node('div','');info.className='summary';
   for(const [text,value] of [['剩余工时',availableWork()+' 小时'],['能量',state.energy],['已获委托',records().filter(r=>r.stage===3).length+' 套']]){
    const item=node('span',text);item.append(node('b',value));info.append(item);
   }
   body.append(info);
  }
  function listingButton(text,fn){
   const button=node('button',text);button.className='listingAction';button.onclick=fn;body.append(button);return button;
  }
  function listingRow(r,status,action,sub){
   const button=node('button','');button.className='listingRow';
   const line=node('span','');line.append(node('b',listingTitle(r)),node('span',sub),node('em',status));
   button.append(listingPic(r),line);button.onclick=action;body.append(button);
  }
  function listings(signed=false){
   listingHeader('房源管理',home,'返回工作安排');
   const tabs=node('div','');tabs.className='listingTabs';
   for(const [i,text] of ['待跟进 '+leads(),'已委托 '+records().filter(r=>r.stage===3).length].entries()){
    const b=node('button',text);b.setAttribute('aria-pressed',String(Boolean(i)===signed));b.onclick=()=>listings(Boolean(i));tabs.append(b);
   }
   body.append(tabs);
   const rows=records().filter(r=>(r.stage===3)===signed);
   if(!signed&&referrals()){
    const r=nextRecord('房东介绍');
    listingRow(r,'联系业主',()=>listingDetail(r),'房东介绍 · 出租'+(referrals()>1?'（共 '+referrals()+' 条）':''));
   }
   for(const r of rows.slice().reverse()){
    listingRow(r,signed?'查看委托':steps[r.stage][0],()=>listingDetail(r),(r.rent?'出租':'出售')+' · '+(r.stage?priceText(r):r.source)+' · #'+r.id);
   }
   if(!rows.length&&(signed||!referrals())){
    const empty=node('div','');empty.className='detail listingEmpty';
    empty.append(listingPic({index:signed?3:0}),node('h3',signed?'还没有签下委托':'还没有待跟进的房源'),node('p',signed?'完成业主联系和实地核验后，就可以和业主签订委托。':'可以走访社区寻找出租房，也可以跟进门店收到的出售咨询。'));
    body.append(empty);
   }
   if(!signed)listingButton('＋ 开发房源',develop);
  }
  function develop(){
   listingHeader('开发房源',()=>listings(),'返回房源管理');
   const note=node('p','选择一条线索，查看开发所需的工时和能量。');note.className='fieldNote';body.append(note);
   for(const source of ['社区走访','门店咨询']){
    const r=nextRecord(source);
    listingRow(r,source,()=>listingDetail(r,true),r.rent?'出租 · 公寓':'出售 · 住宅');
   }
  }
  function listingDetail(r,discover=false,completed=false,returnToClient){
   const signed=r.stage===3,stage=r.stage;
   listingHeader(discover?'开发房源':signed?'委托档案':'房源跟进',discover?develop:()=>listings(signed),discover?'返回开发房源':'返回房源管理');
   if(returnToClient){back.textContent='返回客户档案';back.onclick=returnToClient}
   const card=node('div','');card.className='detail listingFile';
   card.append(listingPic(r),node('h3',listingTitle(r)),node('p',r.source+' · '+(r.rent?'出租':'出售')+' · 房源 #'+r.id));
   if(stage)card.append(node('p',(r.rent?'月租 ':'报价 ')+dollars(r.price)+'　可带看 · '+r.slot));
   if(stage>=2)card.append(node('p',r.note));
   const prompt=discover?(r.rent?'拜访社区物业，了解近期有意出租的业主，请物业代为转达联系请求。':'整理业主主动留下的出售咨询，确认联系方式和房屋位置。'):
    ['致电业主，确认'+(r.rent?'租金':'售价')+'和方便看房的时间。','上门核实户型和房屋状况，核对业主身份和产权资料。','与业主确认挂牌价格、带看安排和服务条款，签订'+(r.rent?'出租':'出售')+'委托书。','委托已签订，可以向客户推荐。签订委托不产生佣金。'][stage];
   card.append(node('p',prompt));body.append(card);
   if(signed){
    if(!returnToClient)listingButton('前往客户管理',()=>detail(1));
    return;
   }
   const [label,hours,energy]=discover?(r.rent?['走访社区',4,5]:['整理咨询',2,2]):steps[stage];
   const reason=()=>blocked()?'本月暂停工作':availableWork()<hours?'本月剩余工时不足':state.energy<energy?'能量不足':'';
   const cost=node('p',hours+' 小时工作时间　·　能量 −'+energy+'　·　免费');cost.className='fieldNote';body.append(cost);
   const button=listingButton(reason()||label,()=>{
    if(!valid()||!button.isConnected||button.disabled||reason())return;
    const existing=records().find(x=>x.id===r.id);
    if(existing?existing.stage!==stage:r.id!==records().length+1||(!discover&&!referrals()))return listings();
    button.disabled=true;
    const result=CareerLearningRules.atomic(state,()=>{
     const career=state.agentCareer??={};
     career.fieldwork={month:cycle,hours:used()+hours};
     state.energy-=energy;
     const updated={...r,stage:discover?0:stage+1};
     if(updated.stage===3)updated.signedMonth=cycle;
     if(existing)Object.assign(existing,updated);
     else{
      (career.listings??=[]).push(updated);
      if(!discover)career.potentialListings--;
     }
    },save);
    if(!result.ok){button.disabled=false;cost.textContent=result.reason;return}
    const updated=records().find(x=>x.id===r.id);
    listingDetail(updated,false,true);
   });
   button.disabled=!!reason();button.id='listingConfirm';
   // A second tap on the same spot must not start the next task.
   if(completed&&!button.disabled){
    button.disabled=true;
    setTimeout(()=>{if(button.isConnected)button.disabled=!!reason()},450);
   }
  }
  const propertyFeatures=['地铁','车位','养猫','围栏'];
  // Stable IDs keep the same customer and feedback across months and role changes.
  const guests=[
   {id:'lin',index:0,name:'林悦',rent:true,budget:1600,rooms:1,need:'地铁',intro:'我刚换了工作，想在地铁站附近租套房，一个人住。',brief:'早班得赶首班车，走到地铁站最好别超过十分钟。周六下午方便看房。',yes:'走到地铁站只要十分钟，挺合适的。周六下午能去听听临街的噪声吗？',no:'我还是想先看看能步行到地铁站的房子。'},
   {id:'zhou',index:1,name:'周远',rent:false,budget:310000,rooms:2,need:'车位',intro:'我和爱人准备买套两居室，有一间可以当书房。',brief:'我每天开车上班，得有固定车位。工作日傍晚能过去。',yes:'有独立车位就方便了。下班后我想和爱人一起去看。',no:'我们需要固定车位，麻烦先帮我确认一下。'},
   {id:'su',index:2,name:'苏晴',rent:true,budget:2200,rooms:2,need:'养猫',intro:'我和妹妹想合租两居室，还要带上家里的猫。',brief:'需要业主明确同意养猫。没有电梯也可以，周日上午有空。',yes:'业主同意养猫就好！我和妹妹周日上午都能去。',no:'得先确认房东同意养猫，我才放心去看。'},
   {id:'xu',index:3,name:'许磊',rent:false,budget:460000,rooms:2,need:'围栏',intro:'我们一家想买套有院子的房子，至少要有两间卧室。',brief:'家里有小狗，希望后院有围栏。周六上午比较方便。',yes:'院子有围栏正合适，周六上午我们想去看看。',no:'这套房的后院有围栏吗？没有的话我们就再等等。'}
  ];
  const clients=()=>state.agentCareer?.clients||{};
  const client=g=>clients()[g.id];
  const willing=g=>client(g)?.interest!=null;
  const roomNames=['','一室','两室','三室'];
  const profileLine=g=>(g.rent?'求租':'求购')+' · '+roomNames[g.rooms]+'起 · '+dollars(g.budget)+(g.rent?'/月':'');
  const matches=(g,r)=>r.stage===3&&r.rent===g.rent&&r.price<=g.budget&&roomNames.indexOf(r.layout.slice(0,2))>=g.rooms;
  const candidates=g=>records().filter(r=>matches(g,r)&&!client(g)?.history.some(item=>item.house===r.id));
  function clientPic(g){
   const portrait=listingPic(g);portrait.classList.add('clientPic');return portrait;
  }
  function clientRow(g,status,open){
   const row=node('button','');row.className='listingRow guest';row.dataset.guest=g.id;
   const info=node('span','');
   info.append(node('b',g.name+' · '+(g.rent?'租客':'买家')),node('span',client(g)?.briefed?profileLine(g):g.intro),node('em',status));
   row.append(clientPic(g),info);row.onclick=open;body.append(row);
  }
  const groups=[g=>!client(g),g=>client(g)&&!willing(g),willing];
  function customers(tab=0){
   listingHeader('客户管理',home,'返回工作安排');
   const tabs=node('div','');tabs.className='listingTabs';
   ['待接待','跟进中','想看房'].forEach((label,i)=>{
    const b=node('button',label+' '+guests.filter(groups[i]).length);b.setAttribute('aria-pressed',String(tab===i));b.onclick=()=>customers(i);tabs.append(b);
   });
   body.append(tabs);
   const list=guests.filter(groups[tab]);
   if(!list.length){
    const empty=node('div','');empty.className='detail listingEmpty';
    empty.append(art(1),node('h3',['本批客户已接待完毕','没有正在跟进的客户','暂无看房意向'][tab]),node('p',['可在其他分组查看需求和推荐记录。','接待客户后，在这里了解需求、推荐房源。','客户对推荐的房源感兴趣后，会出现在这里。'][tab]));
    body.append(empty);
   }
   for(const g of list){
    const status=['接待客户',client(g)?.briefed?'可推荐 '+candidates(g).length+' 套':'了解需求','查看意向'][tab];
    clientRow(g,status,()=>customerFile(g));
   }
  }
  function customerAction(label,hours,energy,check,change,done){
   const cost=node('p',hours+' 小时工作时间　·　能量 −'+energy+'　·　免费');cost.className='fieldNote';body.append(cost);
   const reason=()=>blocked()?'本月暂停工作':availableWork()<hours?'本月剩余工时不足':state.energy<energy?'能量不足':'';
   const button=listingButton(reason()||label,()=>{
    if(!button.isConnected||button.disabled||!valid()||!broker)return;
    const why=reason();
    if(why||!check()){button.disabled=true;button.textContent=why||'记录已更新，请返回重试';return}
    button.disabled=true;
    const result=CareerLearningRules.atomic(state,()=>{
     const career=state.agentCareer??={};
     career.fieldwork={month:cycle,hours:used()+hours};
     state.energy-=energy;
     change(career.clients??={});
    },save);
    if(!result.ok){cost.textContent=result.reason;button.disabled=false;return}
    done();
   });
   button.id='clientConfirm';button.disabled=!!reason();
  }
  function customerFile(g){
   const c=client(g),tab=groups.findIndex(test=>test(g));
   listingHeader(c?'客户档案':'接待客户',()=>customers(tab),'返回客户管理');
   const panel=node('div','');panel.className='detail listingFile clientFile';
   panel.append(clientPic(g),node('h3',g.name+' · '+(g.rent?'租客':'买家')));
   if(c?.history.length)panel.classList.add('compactClient');
   if(c?.briefed)panel.append(node('b',profileLine(g)));
   panel.append(node('p','“'+(c?.briefed?g.brief:g.intro)+'”'));
   body.append(panel);
   if(!c){
    panel.append(node('p','接待来访客户，登记联系方式和租购意向。'));
    return customerAction('接待并建档',1,1,()=>!client(g),db=>{db[g.id]={id:g.id,month:cycle,briefed:false,history:[]}},()=>customers(1));
   }
   if(!c.briefed){
    panel.append(node('p','确认预算、户型和看房时间，问清客户最在意的条件。'));
    return customerAction('了解需求',1,1,()=>client(g)&&!client(g).briefed,db=>{db[g.id].briefed=true},()=>customerFile(g));
   }
   for(const h of [...c.history].reverse()){
    const reply=node('div','');reply.className='reply';
    reply.append(node('b',h.name+' #'+h.house+' · '+(h.yes?'想看房':'暂不考虑')),node('p','“'+h.reply+'”'));body.append(reply);
   }
   if(willing(g)){
    const r=records().find(r=>r.id===c.interest);
    if(r)listingRow(r,'查看委托',()=>listingDetail(r,false,false,()=>customerFile(g)),priceText(r)+' · '+r.slot);
    const message=node('p','已记录看房意向，尚未预约。');message.className='fieldNote';body.append(message);
    return;
   }
   const options=candidates(g);
   const message=node('p',options.length?'符合预算和户型的已委托房源 · '+options.length+' 套':'暂无符合预算和户型的新委托。');message.className='fieldNote';body.append(message);
   for(const r of options)listingRow(r,'查看并推荐',()=>recommend(g,r),priceText(r)+' · #'+r.id);
   if(!options.length)listingButton('前往房源管理',()=>listings());
  }
  function recommend(g,r){
   listingHeader('推荐房源',()=>customerFile(g),'返回客户档案');
   const card=node('div','');card.className='detail listingFile clientFile';
   card.append(listingPic(r),node('h3',listingTitle(r)),node('b',priceText(r)+' · '+r.slot),node('p',r.note),node('p',g.name+'：“'+g.brief+'”'));body.append(card);
   customerAction('向'+g.name+'推荐',1,1,()=>client(g)?.briefed&&!willing(g)&&candidates(g).includes(r),db=>{
    const yes=propertyFeatures[r.index]===g.need;
    db[g.id].history.push({house:r.id,name:r.name,month:cycle,yes,reply:yes?g.yes:g.no});
    if(yes)db[g.id].interest=r.id;
   },()=>customerFile(g));
  }
  const sections=[
   ['房源管理'],
   ['客户管理'],
   ['预约带看','暂无预约','与客户和业主确认看房时间，安排路线，带看后记录客户的反馈。','预约功能暂未开放。'],
   ['商务洽谈','暂无洽谈','客户看中房子后，向业主转达报价，协商租金、押金和起租日期。','报价功能暂未开放。'],
   ['签约交割','暂无待签合同','双方达成一致后，核对合同条款，安排签字和钥匙交接。','签约功能暂未开放。'],
   ['业绩统计','本月成交 0 单 · 佣金 $0','持牌经纪人无底薪。每笔交易交割后，个人可分得所在交易方实收佣金的 50%。','独立接单暂未开放。']
  ];
  const back=find('#back'),title=find('#heading');
  function art(i){
   const pic=node('span','');pic.className='sceneArt';
   pic.style.backgroundPosition=(i%2?100:0)+'% '+[0,50,100][Math.floor(i/2)]+'%';
   return pic;
  }
  function heading(text){
   title.className='';title.replaceChildren(node('span',text),node('small',state.job+'　·　'+profile().date));
   body.replaceChildren();sheet.scrollTop=0;
  }
  function detail(i){
   if(i===0)return listings();
   if(i===1)return customers(guests.some(groups[0])?0:guests.some(groups[1])?1:2);
   if(i===2&&guests.some(willing)){
    listingHeader('预约带看',home,'返回工作安排');
    const msg=node('p','以下客户有看房意向，暂未开放预约。');msg.className='fieldNote';body.append(msg);
    for(const g of guests.filter(willing))clientRow(g,'查看意向',()=>customerFile(g));
    return;
   }
   const [name,status,desc,note]=sections[i];
   heading(name);
   const panel=node('div','');panel.className='detail';
   panel.append(art(i),node('h3',status),node('p',desc),node('p',note));body.append(panel);
   back.textContent='返回工作安排';back.onclick=()=>{home();findAllTiles()[i].focus()};
  }
  const findAllTiles=()=>body.querySelectorAll('.tile');
  function home(){
   heading('工作安排');
   const stats=node('div',''),grid=node('div',''),links=node('div','');
   stats.className='summary';grid.className='tiles';links.className='shortcuts';
   for(const [label,value] of [['本月工时',currentCareerTime().monthlyWork+' 小时'],['潜在房源',leads()+' 套'],['本月佣金','$0']]){
    const item=node('span',label);item.append(node('b',value));stats.append(item);
   }
   sections.forEach(([name],i)=>{
    const button=node('button',name);button.className='tile';button.prepend(art(i));button.onclick=()=>detail(i);grid.append(button);
   });
   for(const [name,action] of [['职业技能',openSkills],['其他工作机会',market],['离职安排',resign]]){
    const button=node('button',name+' ›');button.onclick=()=>{if(valid()){sheet.classList.remove('desk');sheet.close();action()}};links.append(button);
   }
   body.append(stats,grid,links);
   back.textContent='返回门店';back.onclick=()=>sheet.close();
  }
  sheet.classList.add('desk');home();sheet.showModal();sheet.scrollTop=0;
 }
 function openCommissions(){
  const title=find('#heading');
  title.classList.remove('long-title');title.textContent='佣金明细';
  title.append(node('small',state.job));
  const art=node('img','');art.src=dir+'pay.webp';art.alt='';
  art.style.cssText='aspect-ratio:auto;border-radius:14px';
  const button=node('button','查看收入试算与晋升路线');button.style.marginBottom='8px';button.onclick=()=>{sheet.close();openPath()};
  body.replaceChildren(art,node('h3','本月佣金　$0'),node('p','无固定底薪。每笔交易交割后，你可分得所在交易方实收佣金的 50%。'),node('p','独立接单暂未开放，当前没有成交佣金。'),button);
  find('#back').textContent='返回门店';find('#back').onclick=()=>sheet.close();sheet.showModal();sheet.scrollTop=0;
 }
 function show(key){
  if(!valid())return;
  if(key==='door')return exit();
  sheet.classList.remove('desk');
  if(key==='skills')return openSkills();
  if(broker&&key==='work')return workDesk();
  if(broker&&key==='pay')return openCommissions();
  if(key==='work')return openSchedule();
  if(key==='pay')return openPay();
  if(key==='exam')return openLicense();
  if(key==='path')return openPath();
 }
 for(const [key,label,x,y,depth] of [
  ['door','‹ 返回房屋',16,26,17],['path','晋升路线',78,10,23],
  ['skills','职业技能',74,32,12],['work','工作安排',32,39,18],['exam','考取执照',19,69,27],['pay','薪资明细',77,72,22]
 ]){
  const b=node('button',label);b.dataset.action=key;
  b.style.cssText='left:'+x+'%;top:'+y+'%;--depth:-'+depth+'cqw';
  b.onclick=()=>show(key);find('article').append(b);
 }
 find('img').src=src;
 function refreshOffice(){
  find('aside').textContent=state.job+'　·　'+(queued()?'下月转岗':profile().date);
  find('[data-action=exam]').textContent=queued()?'转岗安排':broker?'执照与岗位':state.agentCareer?.stage===3?'岗位选择':'考取执照';
 }
 if(broker){find('[data-action=pay]').textContent='佣金明细';find('img').alt='持牌房产经纪人在门店工作'}
 refreshOffice();
function createAssistantSchedule(art,onChange){
 const host=document.createElement('div'),root=host.attachShadow({mode:'open'});
 children.push(host);document.body.append(host);
 root.innerHTML=`<style>
 *{box-sizing:border-box}
 dialog{width:min(100vw,460px);max-width:100vw;max-height:100dvh;padding:0;border:0;background:#fff7e3;color:#24422e;overscroll-behavior:contain;container-type:inline-size;font:16px/1.45 system-ui,sans-serif;font-variant-numeric:tabular-nums}
 dialog::backdrop{background:#4c321c96}
 header,.line,label,.pair{display:flex;align-items:center;justify-content:space-between}
 header{padding:3cqw 4cqw;font-size:3.5cqw;font-weight:650;background:#fff5d9}
 header b{font-size:5.5cqw;letter-spacing:.35cqw}
 button{font:inherit;color:inherit;cursor:pointer;border:1px solid #b89a5b;background:#fffbec;border-radius:9cqw;padding:1.4cqw 3cqw}
 img{display:block;width:100%;height:auto}
 main{padding:3.7cqw 5cqw 4cqw;background:linear-gradient(#fffaeb,#fff2d4)}
 h1,h2,p{margin:0}
 h1{font-size:5.5cqw;letter-spacing:.12cqw}
 .tag{font-size:3.3cqw;background:#e6ebca;border:1px solid #c9d29d;padding:.8cqw 2.5cqw;border-radius:6cqw;font-weight:650}
 .duty{color:#745332;font-size:3.6cqw;margin:1.1cqw 0 3.5cqw}
 h2{font-size:4.4cqw;padding-left:2cqw;border-left:1.2cqw solid #839b55;line-height:1.1}
 .pair span,small{font-size:3.25cqw;color:#755539}
 label{cursor:pointer;border:1px solid #d4b379;border-radius:3.5cqw;gap:2.5cqw;margin-top:2.5cqw;padding:3cqw;background:#fffbed;box-shadow:0 .55cqw #82501a12}
 label:has(:checked){border-color:#6b8947;background:#eef1d6;box-shadow:inset 0 0 0 .18cqw #789556}
 input{accent-color:#4f723f;margin:0;width:5cqw;height:5cqw;flex:none}
 label span{flex:1;font-size:4.2cqw;font-weight:bold}
 small{display:block;font-weight:450;margin-top:.65cqw}
 label b{color:#874719;font-size:3.85cqw}
 .paper{margin:3.8cqw 0 2.6cqw;padding:3cqw 4cqw;background:#fffdf4;border-radius:3cqw;border:1px solid #e2c99a;box-shadow:0 1cqw 2cqw #7e571516}
 .line{font-size:3.8cqw}
 .line strong{font-size:5.55cqw;letter-spacing:.08cqw;color:#964722}
 .line:last-child{border-top:1px dashed #d2b585;margin-top:2.3cqw;padding-top:2.25cqw;font-weight:bold;font-size:4cqw}
 .line b{font-size:4.25cqw}
 #notice{font-size:3.45cqw;text-align:center;color:#6f532e;margin:1.7cqw 0 2.7cqw}
 #save{width:100%;padding:3cqw 1cqw;font-size:4.6cqw;font-weight:bold;background:linear-gradient(#ffe088,#ffc451);border-color:#b8812e;box-shadow:0 .7cqw #99681b45}
 #save:disabled{background:#e2ebc8;border-color:#97ae6e;box-shadow:none;cursor:default}
 footer{text-align:center;color:#79603c;font-size:3.12cqw;margin-top:2.6cqw}
 </style>
 <dialog aria-label="房产经纪人助理工作安排">
 <header><button id="return">‹ 返回门店</button><b>工作安排</b><span>${profile().date}</span></header>
 <img alt="助理在门店核对预约簿">
 <main>
 <div class="pair"><h1>房产经纪人助理</h1><div class="tag">尚未持牌</div></div>
 <p class="duty">核对看房预约、更新房源，整理交易资料。</p>
 <div class="pair"><h2>本月排班</h2><span>每周 40 小时 · 无成交佣金</span></div>
 <label><input type="radio" name="shift" value="0" checked><span>正常上班<small>按排班完成门店日常工作</small></span><b>月薪 ${dollars(state.salary)}</b></label>
 <label><input type="radio" name="shift" value="4"><span>加班整理交易资料<small>额外工作 4 小时，按 1.5 倍计薪</small></span><b id="extra"></b></label>
 <section class="paper" aria-live="polite">
 <div class="line">本月工作<b id="hours"></b></div>
 <div class="line">剩余自由时间<b id="free"></b></div>
 <div class="line">预计税前收入<strong id="salary"></strong></div>
 </section>
 <p id="notice" role="status"></p>
 <button id="save">确认本月安排</button>
 <footer>按最后一次确认的安排结算</footer>
 </main></dialog>`;
 const q=s=>root.querySelector(s),dlg=q('dialog'),save=q('#save');
 q('img').src=art;
 const monthly=state.salary,bonus=monthlyBonus;
 const usd=n=>'$'+n.toLocaleString('en-US',{maximumFractionDigits:2});
 q('#extra').textContent='+'+usd(bonus);
 let confirmed=shift.confirmed?shift.hours:null;
 const links=document.createElement('footer');
 links.innerHTML='<button id="market">其他工作机会</button> <button id="quit">离职安排</button>';
 q('main').append(links);
 q('#market').onclick=()=>{if(valid())market()};
 q('#quit').onclick=()=>{if(valid())resign()};
 const choice=()=>Number(q('input:checked').value);
 function render(){
  const hours=choice(),same=confirmed===hours;
  q('#hours').textContent=(currentCareerTime().monthlyWork-extra()+(blocked()?0:hours))+' 小时';
  q('#free').textContent=Math.max(0,available()-hours)+' 小时';
  q('#salary').textContent=usd(calcMetrics().grossSalary-(extra()?bonus:0)+(hours&&!blocked()?bonus:0));
  q('.tag').textContent=state.agentCareer?.stage===3?'已持牌':'尚未持牌';
  const skills=state.agentCareer?.skills;
  if(skills){
   const xp=(label,value=0)=>label+' '+(1+estateProgress(value).tier)+'级 · '+value+' 经验';
   q('.duty').textContent=xp('客户沟通',skills.clientXP)+'　'+xp('专业素养',skills.dealXP);
  }
  const reason=blocked()?'本月暂停工作，不能排班':hours>available()?'自由时间不足 4 小时':'';
  save.disabled=same||!!reason;
  save.textContent=reason||(same?(hours?'已确认加班 4 小时':'已确认正常上班'):confirmed===null?'确认本月安排':'确认更改排班');
  q('#notice').textContent=same?'本月可重新选择排班，工资在月末结算。':confirmed!==null?'确认后替换原安排，不重复扣时。':hours?'加班将占用 4 小时自由时间，工资在月末结算。':'正常上班不占用自由时间，工资在月末结算。';
 }
 dlg.onchange=render;
 save.onclick=()=>{if(!blocked()&&choice()<=available()&&onChange(choice())){confirmed=choice();render()}};
 q('#return').onclick=()=>dlg.close();
 return (fromPay)=>{q('#return').textContent=fromPay?'‹ 返回薪资':'‹ 返回门店';dlg.onclose=fromPay||null;q('input[value="'+(confirmed??0)+'"]').checked=true;render();dlg.showModal();dlg.scrollTop=0};
}

function createAssistantPay(art,readShift,editShift){
 const host=document.createElement('div'),root=host.attachShadow({mode:'open'});
 children.push(host);document.body.append(host);
 root.innerHTML=`<style>
 *{box-sizing:border-box}
 dialog{width:min(100vw,460px);max-width:100vw;max-height:100dvh;overscroll-behavior:contain;padding:0;border:0;background:#fff5da;color:#23412c;font:16px/1.45 system-ui,sans-serif;container-type:inline-size;font-variant-numeric:tabular-nums}
 dialog::backdrop{background:#40270fa8}
 header,.row,h1,dl,dl div{display:flex;align-items:center;justify-content:space-between}
 header{padding:3cqw 4cqw;font-size:3.5cqw;font-weight:650}
 header b{font-size:5.5cqw;letter-spacing:.35cqw}
 button{font:inherit;color:inherit;border:1px solid #ba9856;background:#fffbec;padding:1.4cqw 3cqw;border-radius:8cqw;cursor:pointer}
 img{width:100%;display:block}
 main{padding:4cqw 5cqw;background:linear-gradient(#fffaeb,#fff1d1)}
 h1{margin:0;font-size:5.3cqw}
 h1 span{font-size:3.25cqw;background:#fce7bb;color:#83501c;border:1px solid #e7bc77;border-radius:4cqw;padding:.8cqw 2.6cqw}
 dl{margin:3cqw 0 4.3cqw;background:#e8efd7;border:1px solid #c6cf9f;border-radius:3cqw;padding:2.7cqw 0}
 dl div{flex-direction:column;flex:1}
 dl div+div{border-left:1px dashed #a9b393}
 dt{font-size:3.35cqw;color:#516244}
 dd{margin:.7cqw 0 0;font-size:4.55cqw;font-weight:750}
 section{background:#fffdf5;border:1px solid #ddbd81;border-radius:3cqw;padding:3.4cqw 4.2cqw;box-shadow:0 .9cqw 2cqw #83531b14;position:relative}
 section:before{content:'';position:absolute;top:-1.25cqw;left:38%;width:24%;height:2.5cqw;transform:rotate(-2deg);background:#e9b45885}
 h2{font-size:4.4cqw;margin:0 0 2cqw;border-bottom:1px solid #ead7af;padding-bottom:2.3cqw}
 .row{font-size:3.95cqw;padding:1.45cqw 0}
 .row b{font-size:4.25cqw}
 .sum{margin-top:2.4cqw;padding:3cqw 0 0;border-top:1px dashed #c6a875;font-weight:700}
 output{font-size:6.1cqw;color:#99471b}
 details{font-size:3.5cqw;margin:2cqw 0;color:#674627}
 summary{cursor:pointer;font-weight:650;padding:1.4cqw 0}
 p{margin:1cqw 0 2cqw}
 #adjust{width:100%;padding:3cqw;background:linear-gradient(#ffe08d,#ffc24c);color:#213c25;font-size:4.45cqw;font-weight:750;border-color:#bc8231;box-shadow:0 .6cqw #9e692947}
 footer{text-align:center;font-size:3.25cqw;color:#75563b;margin-top:2.8cqw}
 </style>
 <dialog id="payslip" aria-label="薪资明细">
 <header><button id="officeBack">‹ 返回门店</button><b>薪资明细</b><span>${profile().date}</span></header>
 <img alt="房产经纪人助理在门店查看工资单">
 <main>
 <h1>房产经纪人助理<span>待结算</span></h1>
 <dl><div><dt>税前年薪</dt><dd>${dollars(state.annualSalary)}</dd></div><div><dt>本月工时</dt><dd id="workTime"></dd></div><div><dt>其中加班</dt><dd id="overTime"></dd></div></dl>
 <section>
 <h2>本月收入明细</h2>
 <div class="row">本月基本工资<b id="basePay"></b></div>
 <div class="row">加班费<b id="bonus"></b></div>
 <div class="row">成交佣金<b>助理不参与分成</b></div>
 <div class="row sum">预计税前收入<output id="gross"></output></div>
 </section>
 <details><summary>加班费怎么算？</summary>
 <p>每月可加班一次，每次 4 小时，按 1.5 倍时薪计费。</p>
 <p>${dollars(state.annualSalary)} ÷ 52 周 ÷ 40 小时 × 1.5 × 4 小时 ＝ ${dollars(monthlyBonus)}</p></details>
 <button id="adjust">调整本月排班 ›</button>
 <footer>月末统一结算 · 以实际入账为准</footer>
 </main></dialog>`;
 const q=s=>root.querySelector(s),dialog=q('dialog');
 const money=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD'});
 function updatePay(){
  const {hours,bonus}=readShift();
  q('#workTime').textContent=(currentCareerTime().monthlyWork-extra()+hours)+' 小时';
  q('#overTime').textContent=hours+' 小时';
  q('#bonus').textContent=money(bonus);
  q('#basePay').textContent=money(calcMetrics().grossSalary-bonus);
  q('#gross').textContent=money(calcMetrics().grossSalary);
 }
 q('img').src=art;
 q('#officeBack').onclick=()=>dialog.close();
 q('#adjust').onclick=()=>editShift(updatePay);
 return ()=>{updatePay();q('details').open=false;dialog.showModal();dialog.scrollTop=0};
}

function createLicense(art){
 const host=document.createElement('div'),root=host.attachShadow({mode:'open'});
 children.push(host);document.body.append(host);
 root.innerHTML=`<style>
 *{box-sizing:border-box}
 dialog{width:min(100vw,460px);max-width:100vw;max-height:100dvh;overscroll-behavior:contain;padding:0;border:0;background:#fff5da;color:#23412c;font:16px/1.45 system-ui,sans-serif;container-type:inline-size;font-variant-numeric:tabular-nums}
 dialog::backdrop{background:#40270fa8}
 header,.row,h1,dl,dl div,li{display:flex;align-items:center;justify-content:space-between}
 header{padding:3cqw 4cqw;font-size:3.5cqw;font-weight:650}
 header b{font-size:5.5cqw;letter-spacing:.35cqw}
 button{font:inherit;color:inherit;border:1px solid #ba9856;background:#fffbec;padding:1.4cqw 3cqw;border-radius:8cqw;cursor:pointer}
 img{width:100%;display:block}
 main{padding:4cqw 5cqw;background:linear-gradient(#fffaeb,#fff1d1);font-size:3.8cqw}
 h1{margin:0;font-size:5.25cqw}
 h1 span{font-size:3.25cqw;background:#e9efce;color:#395c33;border:1px solid #c3ce95;border-radius:4cqw;padding:.8cqw 2.6cqw}
 dl{margin:3cqw 0 4cqw;background:#fffdf3;border:1px solid #dac59a;border-radius:3cqw;padding:2.6cqw 0}
 dl div{flex-direction:column;flex:1}
 dl div+div{border-left:1px dashed #cbb189}
 dt,small{font-size:3.35cqw;color:#775734}
 dd{margin:.5cqw 0 0;font-size:4.5cqw;font-weight:750}
 h2{font-size:4.35cqw;border-left:1.1cqw solid #8ba157;padding-left:2cqw;line-height:1.1;margin:0}
 p{margin:1.5cqw 0;color:#70502f;font-size:3.45cqw}
 ol{list-style:none;padding:0;margin:2.8cqw 0}
 li,.card{border:1px solid #dbbf87;border-radius:3.4cqw;padding:2.7cqw 3cqw;background:#fffdf3;margin:2cqw 0;gap:2.8cqw}
 li.active,.chosen{background:#ecf2d6;border-color:#7b9854}
 i{display:grid;place-items:center;width:6.8cqw;height:6.8cqw;background:#f7e9c9;border-radius:50%;font-style:normal;font-weight:700}
 i.period{width:12cqw;border-radius:4cqw;font-style:normal;font-size:3.55cqw}
 .active i,.done i{background:#4c713f;color:white}
 li div{flex:1}
 strong{font-size:4.1cqw} small{display:block;margin-top:.55cqw}
 li b{color:#944921;font-size:4.05cqw}
 main button{display:block;width:100%;margin-top:2.5cqw;font-size:4cqw;font-weight:700;padding:2.6cqw}
 .primary{background:linear-gradient(#ffe08d,#ffc24c);border-color:#b8812e;box-shadow:0 .6cqw #9e692947;font-size:4.35cqw}
 .secondary{text-align:left;border-radius:3cqw;line-height:1.7}
 .secondary small{font-weight:400}
 footer{text-align:center;font-size:3.15cqw;color:#75563b;margin-top:3cqw}
 .hint{text-align:center;margin:3cqw 0 2cqw}
 .fail{color:#a03f19}
 button:disabled{opacity:.6;cursor:default}
 
 nav{display:grid;grid-template-columns:repeat(10,1fr);gap:.8cqw;margin:1cqw 0 4cqw}
 nav button{height:9cqw;font-size:3.65cqw;padding:0;margin:0;border-radius:2cqw}
 .current{color:white;background:#376144;border-color:#376144}
 .answered{background:#dce9be;border-color:#91a668}
 .option{display:flex;align-items:center;text-align:left;border-radius:3.7cqw;gap:2.7cqw;padding:3cqw;font-weight:550;min-height:14cqw}
 .option i{flex:none}
 .option.chosen i{color:white;background:#507443}
 .moves{display:grid;grid-template-columns:1fr 1.7fr;gap:3cqw;margin:2cqw 0}
 .stem{font-size:4.25cqw;font-weight:600;margin-top:2.8cqw;line-height:1.65}
 .score{font-size:8cqw;color:#965025}
 h3{margin:1cqw 0}
 details{border-bottom:1px dashed #c5a976;padding:2cqw 0;font-size:3.65cqw}
 summary{cursor:pointer;font-weight:bold;font-size:4cqw}

 #lic.transfer{width:min(94vw,415px);max-height:96dvh;scrollbar-width:none;padding:13px;border:2px solid #254c3b;border-radius:15px;outline:1px solid #d7b56b;outline-offset:-7px;background:#143f34;color:#fbe8b8;box-shadow:0 12px 38px #29190266;line-height:1.6}
 .transfer header{justify-content:center;padding:1.6cqw 0 4cqw}
 .transfer header b{font-size:4cqw;font-weight:500;letter-spacing:4px}
 .transfer header b:before,.transfer header b:after{content:' ── ';color:#c3a061}
 .transfer header span,.transfer #backOffice{display:none}
 .transfer img{border:1px solid #dcb977;border-radius:5px;aspect-ratio:2.02;object-fit:cover}
 .transfer main{background:none;padding:0;font-size:4.4cqw}
 .transfer .paper{background:#fff5db;color:#273e31;padding:4.6cqw 4.7cqw 3.8cqw;border-radius:6px;margin-top:2cqw}
 .transfer h1{justify-content:center;font:900 6.9cqw/1.4 "Noto Serif CJK SC",serif;margin-bottom:3.7cqw}
 .transfer .step{display:grid;grid-template-columns:auto 1fr;align-items:center;padding:2.6cqw 0;border-top:1px dashed #c5ac79}
 .step strong{justify-self:end;font-size:4.5cqw}
 .transfer small{grid-column:1/-1;font-size:clamp(12px,3.88cqw,15px);color:#715334;margin:0;font-weight:400}
 .transfer .warning{color:#8f421f;border-top:1px solid #d5b97f;padding-top:2.6cqw;font-size:clamp(13px,4.16cqw,16px);margin:0}
 .transfer .hint{color:#fbe8b8;font-size:clamp(12px,3.9cqw,15px);margin:8cqw 0 4cqw}
 .transfer .actions{display:grid;grid-template-columns:1fr 1.6fr;gap:3.6cqw;margin:0 2.4cqw 3.4cqw}
 .transfer main button{border-radius:7px;background:none;color:inherit;border:1px solid #b8a078;font-size:4.7cqw;margin:0;min-height:44px;padding:2.9cqw 0}
 .transfer main .primary{background:linear-gradient(#fbe4a4,#e1bb6d);color:#16382c;box-shadow:none}
 .transfer main .optionRow{display:flex;justify-content:space-between;align-items:center;text-align:left;padding:2.8cqw 3cqw;margin:2.5cqw 0;font-size:4.5cqw}
 .optionRow:after{content:'›';font-size:6cqw;color:#8e6f3d}
 .transfer main .optionRow.chosen{background:#e9efd8;border-color:#819558}
 .optionRow.chosen:after{content:'✓';font-size:4cqw;color:#366343}
 .transfer .paper+.primary{margin:5cqw 0 3cqw}
 @media(max-height:650px){.transfer img{max-height:24dvh}.transfer .hint{margin:3cqw 0}}
 </style><dialog id="lic" aria-label="考取执照"><header><button id="backOffice">‹ 返回门店</button><b>考取执照</b><span>${profile().date}</span></header><img alt="助理在门店学习房产经纪教材"><main aria-live="polite"></main></dialog>`;
 const q=s=>root.querySelector(s),dlg=q('dialog'),body=q('main');
 q('img').alt='在门店查阅房产经纪教材';q('img').src=art;q('#backOffice').onclick=()=>dlg.close();
 let {stage=0,attempts=0,testing=false,decision='',spent=0}=saved,pending=false;
 let reviewing=false;
 const destination=broker?'房产经纪人助理':'持牌房产经纪人';
 const assistantSalary=()=>dollars(broker?(state.agentCareer?.assistantPay?.salary??3000):state.salary);
 function transferView(){
  const conflict=queued()?'':estateTransferBlock(state);
  const assistant='税前月薪 '+assistantSalary()+'，可另计加班费。';
  const commission='无底薪，分得所在交易方实收佣金的 50%。';
  const warning='<p class="warning">独立接单尚未开放。持牌岗位当前月收入为 <b>$0</b>，生活开支照常扣除。</p>';
  if(queued()||reviewing){
   return '<div class="paper"><h1>'+(queued()?'转岗安排':'岗位变更确认书')+'</h1>'+
    '<div class="step">本月<strong>'+state.job+'</strong><small>'+(broker?'本月仍按佣金制结算。':'税前月薪 '+assistantSalary()+'，加班费另计。')+'</small></div>'+
    '<div class="step">下月<strong>'+destination+'</strong><small>'+(broker?assistant:commission)+'</small></div>'+
    (broker?'<p class="warning">转回助理后，你仍保留执照、技能经验和联系人。</p>':warning)+
    '</div><p class="hint">'+(queued()?'已确认下月转岗':'转岗免费')+' · 月末结算前可撤回</p>'+
    '<div class="actions">'+(queued()?'<button id="withdraw">撤回申请</button><button class="primary" id="finish">完成</button>':
     '<button id="cancelTransfer">暂不转岗</button><button class="primary" id="confirmTransfer" '+(conflict?'disabled':'')+'>'+(conflict||'确认转岗')+'</button>')+'</div>';
  }
  return '<div class="paper"><h1>职业选择</h1><p class="sub">已取得执照 · 当前为'+state.job+'</p>'+
   '<button class="optionRow '+(decision==='stay'||broker?'chosen':'')+'" id="stay"><span>留任'+state.job+'<small>'+(broker?commission:assistant)+'</small></span></button>'+
   '<button class="optionRow" id="switch" '+(conflict?'disabled':'')+'><span>转为'+destination+'<small>'+(broker?assistant:commission)+'</small></span></button>'+
   (conflict?'<p class="warning">'+conflict+'</p>':warning)+
   (decision==='switch'?'<p class="hint">此前仅登记了意向，需重新确认才会转岗。</p>':'')+
   '</div><button class="primary" id="finish">完成选择</button>';
 }
 const eligible=state.age>=18&&!!EDU[state.education];
 const money=n=>'$'+n.toLocaleString('en-US');
 const titles=['预备课程','执照考试','申请执照'],costs=[500,100,250];
 const actions=['报名并学习 90 小时','报名参加考试','提交申请并完成背景审查'];
 // Original game scenarios. The first choice in each source row is correct.
 const groups={
 '房源核实':[
 ['业主说室内有 1,500 平方英尺，登记资料却写着 1,350。买家询问面积时，你怎么回答？','说明差异，核对测量口径后再答复','按业主提供的最新数字介绍','取两个面积的平均值','室内面积与含车库的总面积可能不同，先确认两份资料各自包含哪些空间。'],
 ['业主把车库改成了卧室，但提供不了改建许可。发布房源时该怎么办？','核实用途和许可，再决定卧室数量','摆上床后就计入卧室','按业主现在的使用方式计入卧室','实际用途不能证明获准用途。核查改建记录能避免误报房间数。'],
 ['房源照片拍于翻新前，现在厨房已完全改造。哪种做法最能准确呈现房屋现状？','经许可补拍近期实景','沿用旧照片，等买家看房再解释','用同户型样板间照片代替实景','房源实景应反映当前交付状态。其他房屋的图片容易误导买方。'],
 ['卖家说屋顶去年换过，发票却只列了局部修补。如何写房源介绍？','按发票描述修补范围，再核实其他工程','标注整屋屋顶去年换新','把维修年份写成屋顶建造年份','局部修补和整体更换对剩余寿命的影响不同，描述要有依据。']],
 '客户服务':[
 ['客户只要步行十分钟能到车站的房子。你该怎样筛选？','核对实际步行路线和通行条件','以直线距离估算并承诺十分钟可达','用开车时间代替步行时间','河道、围墙和人行入口都会改变步行时间，实际路线更有参考价值。'],
 ['预约看房时，租客临时说今天不便接待。门店要求先取得入户确认。你怎么做？','重新协调并确认时间','用备用钥匙带客户进去','让客户自行联系邻居开门','持有钥匙不等于获准入户，应尊重住户并遵守预约安排。'],
 ['新客户要求看另一位买家的贷款预批信，想了解竞争情况。你该怎么做？','保护对方隐私，只讨论获准公开的信息','遮住姓名后展示整份文件','口头透露对方的贷款额度','贷款额度和财务资料属于敏感信息，隐去姓名也不代表取得了分享权限。'],
 ['买家希望了解社区是否适合自己，最合适的做法是什么？','按预算、通勤和设施提供客观资料','按买家族裔替他划定社区','根据邻居的家庭构成劝他放弃','按客户提出的客观需求平等提供服务，让客户自行判断。']],
 '合同与报价':[
 ['买方在电话里接受新价格，但签署版合同仍是旧价格。你会怎么做？','请双方按合同要求书面确认变更','直接修改已签文件的金额','只在自己的日历上记录新价格','保留签署原件，按约定程序记录双方同意的变更。'],
 ['卖方收到两份报价，一份价格高但附有贷款条件。你应如何协助卖方？','对照价格、条件和交割时间交由卖方决定','直接替卖方选最高报价','只展示能最快交割的一份','成交有不确定性，价格之外的条件和期限也会影响卖方选择。'],
 ['合同要求周五下午五点前书面提出验房异议。周四发现漏水，应优先做什么？','提醒买方按约定期限和方式提交异议','等维修报价齐全后再考虑期限','只在门店系统里做记录','内部记录不能代替合同通知，及时提醒可避免错过期限。'],
 ['还没有执照的助理接到买家电话，对方希望马上谈降价。应如何处理？','记下诉求，转给持牌经纪人协商','代表卖方提出一个折扣','口头承诺店长会批准降价','助理负责预约和资料整理，涉及报价谈判应交给持牌经纪人。']],
 '交易安全':[
 ['交割前收到邮件，要求把房款汇入新账户。第一步做什么？','用事先核实的电话联系交割方确认','拨打邮件里新增的联系电话','回复同一封邮件询问是否属实','发件人和邮件中的号码都可能被冒用，应通过独立可信渠道复核。'],
 ['看房结束后发现钥匙不见了，你会怎么处理？','立即通知负责人和业主并按流程处理','等到第二天再找一遍','用备用钥匙补上，不记录遗失','丢失钥匙会产生入户风险，应及时告知并安排安全措施。'],
 ['客户准备把购房定金交给你，合同指定由第三方托管。应如何安排？','按合同核实托管方和支付指引','先存入个人账户再转交','由另一位买家的经纪人暂时代收','按合同指定的渠道支付和留存凭证，可以避免客户资金与个人资金混用。'],
 ['交割前核对清单，发现合同中包含的冰箱已经搬走。应怎么做？','记录差异并在交割前通知相关方','口头答应买方一定能获赔','先签署全部物品到位的确认书','验收应以合同和现场情况为准，发现差异后应及时核实解决。']],
 '佣金与计算':[
 ['本次交易中，门店所在一方获得 $6,000 佣金。按游戏初级持牌经纪人 50% 的分成，你能拿多少？','$3,000','$6,000','$1,500','按所在交易方的佣金分成，$6,000 × 50% ＝ $3,000。'],
 ['成交价 $300,000，合同约定卖方承担成交价 2% 的一项服务费。该项费用是多少？','$6,000','$3,000','$60,000','本题按合同给定比例计算，$300,000 × 0.02 ＝ $6,000。'],
 ['买家购买 $250,000 的房屋，计划首付 20%。不计其他费用，需要贷款多少？','$200,000','$50,000','$225,000','首付 $50,000，剩余房款为 $200,000。'],
 ['合同约定首付 $40,000，已付的 $5,000 定金可抵首付。交割时还需补多少首付？','$35,000','$40,000','$45,000','可抵扣的定金已经支付，剩余首付款为两者之差。']]
 };
 let {paper=[],pos=0,result=false,review=false}=structuredClone(saved);
 function persist(cost=0,study=false){
  return commit(data=>{
   state.cash=roundCash(state.cash-cost);spent+=cost;
   if(study)data.studyMonth=cycle;
   // Award each milestone in the same save as the course or passing grade.
   const firstPass=result&&paper.filter(correct).length>=8&&!data.examXPGranted;
   if(study||firstPass){
    const skills=data.skills??={};
    skills.dealXP=Math.min(estateMaxXP,(skills.dealXP||0)+(study?30:20));
    if(firstPass)data.examXPGranted=true;
   }
   if(stage===3&&!state.licenses.includes('房地产经纪人'))state.licenses.push('房地产经纪人');
   Object.assign(data,structuredClone({stage,attempts,testing,decision,spent,paper,pos,result,review}));
  });
 }
 function shuffle(arr){
  const a=arr.slice();
  for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  return a;
 }
 function startPaper(){
  const old=new Set(paper.map(q=>q.row[0]));
  paper=shuffle(Object.entries(groups).flatMap(([topic,rows])=>shuffle(rows.filter(r=>!old.has(r[0]))).slice(0,2).map(row=>({topic,row,options:shuffle(row.slice(1,4)),pick:null}))));
  pos=0;result=false;review=false;testing=true;
 }
 function correct(q){return q.pick===q.row[1]}
 function examView(){
  const score=paper.filter(correct).length,pass=score>=8;
  if(result){
   return '<h1>考试成绩<span>第 '+attempts+' 次</span></h1><div class="card hint"><strong class="score">'+score*10+' 分</strong><h3>'+(pass?'考试通过，可以申请执照':'暂未通过，课程进度已保留')+'</h3>答对 '+score+' / 10 题 · 80 分及格</div>'+
   '<h2>答题解析</h2>'+paper.map((q,i)=>'<details><summary class="'+(correct(q)?'':'fail')+'">'+(correct(q)?'✓':'×')+' 第 '+(i+1)+' 题 · '+q.topic+'</summary><p>'+q.row[0]+'</p>你的答案：'+q.pick+'<p>正确答案：'+q.row[1]+'</p>'+q.row[4]+'</details>').join('')+
   '<button id="continueExam" class="primary">'+(pass?'下一步 · 申请执照':'返回报名页 · 补考 $100')+'</button>';
  }
  const q=paper[pos],count=paper.filter(x=>x.pick!==null).length;
  let ui='<h1>执照考试<span>第 '+attempts+' 次</span></h1><div class="row"><p>已答 '+count+' / 10 题</p><p>单选题 · 80 分及格</p></div><nav>'+paper.map((x,i)=>'<button data-jump="'+i+'" aria-label="第 '+(i+1)+' 题" class="'+(!review&&pos===i?'current':x.pick?'answered':'')+'">'+(i+1)+'</button>').join('')+'</nav>';
  if(review)return ui+'<div class="card"><strong>确认交卷？</strong><p>已答完全部 10 题。点击题号可检查和修改答案，交卷后不能更改。</p></div><button id="submitExam" class="primary">确认交卷</button>';
  return ui+'<div class="card"><h2>第 '+(pos+1)+' 题 · '+q.topic+'</h2><div class="stem">'+q.row[0]+'</div></div>'+q.options.map((a,i)=>'<button class="option '+(q.pick===a?'chosen':'')+'" data-opt="'+i+'" aria-pressed="'+(q.pick===a)+'"><i>'+('ABC'[i])+'</i>'+a+'</button>').join('')+
  '<div class="moves"><button id="prev" '+(pos===0?'disabled':'')+'>上一题</button><button class="primary" id="next" '+(!q.pick?'disabled':'')+'>'+(pos<9?'下一题 ›':count===10?'检查并交卷':'继续未答题')+'</button></div>';
 }
 function examClick(b){
  if(result){if(b.id==='continueExam'){testing=false;result=false;if(paper.filter(correct).length>=8)stage=2}return}
  if(b.dataset.jump!==undefined){pos=Number(b.dataset.jump);review=false}
  if(b.dataset.opt!==undefined)paper[pos].pick=paper[pos].options[Number(b.dataset.opt)];
  if(b.id==='prev'&&pos>0)pos--;
  if(b.id==='next'&&paper[pos].pick){
   if(pos<9)pos++;
   else if(paper.every(q=>q.pick))review=true;
   else pos=paper.findIndex(q=>!q.pick);
  }
  if(b.id==='submitExam'&&review&&paper.every(q=>q.pick))result=true;
 }

 function draw(){
  refreshOffice();
  q('header b').textContent=stage===3?'职业档案':'考取执照';
  dlg.setAttribute('aria-label',q('header b').textContent);
  if(stage===3){
   dlg.classList.add('transfer');
   q('img').src=dir+'transfer.webp';
   q('img').alt='深绿色执照夹、房门钥匙和住宅图纸';
   body.innerHTML=transferView();dlg.scrollTop=0;return;
  }
  if(testing){
   const y=dlg.scrollTop;
   body.innerHTML=examView()+'<footer>游戏模拟考试 · 返回门店可续答 · 刷新后重置</footer>';
   dlg.scrollTop=result?0:y;
   return;
  }
  const free=available()-extra();
  let html='<h1>房产经纪人执照<span>'+(stage===0?'符合条件':stage===1?'课程已完成':'考试已通过')+'</span></h1>';
  html+='<p>须年满 18 岁并具有高中或以上学历。</p>';
  html+='<dl><div><dt>可用现金</dt><dd id="cash">'+money(state.cash)+'</dd></div><div><dt>自由时间</dt><dd id="time">'+free+' 小时</dd></div><div><dt>考证已付</dt><dd id="spent">'+money(spent)+'</dd></div></dl>';
  {
   const retry=stage===1&&attempts>0;
   html+='<div class="row"><h2>考证流程</h2><small>首次通过共 $850</small></div><ol>';
   const notes=['使用 90 小时自由时间','10 题答对 8 题 · 可补考','含申请费及背景审查费'];
   titles.forEach((name,i)=>{html+='<li class="'+(i===stage?'active':i<stage?'done':'')+'"><i>'+(i<stage?'✓':i+1)+'</i><div><strong>'+name+'</strong><small>'+(i<stage?'已完成':notes[i])+'</small></div><b>'+money(costs[i])+(i===1?' / 次':'')+'</b></li>'});
   html+='</ol>';
   const blocked=!eligible?'未满足报考条件':state.cash<costs[stage]?'现金不足':stage===0&&free<90?'自由时间不足':'';
   html+='<p class="hint '+(retry?'fail':'')+'">'+(blocked||(retry?'课程已完成，补考只需重新支付考试费。':stage===0?'完成课程后，本月还剩 '+(free-90)+' 小时自由时间。':stage===1?'共 10 道单选题，答对 8 题通过。可随时返回门店。':'申请通过后可留任或转岗。'))+'</p>';
   if(pending)html+='<div class="card">本次支付 '+money(costs[stage])+'，支付后剩余 '+money(state.cash-costs[stage])+'。'+(stage===0?'同时使用 90 小时自由时间。':'')+'</div><button class="primary" id="confirmCost">确认支付 '+money(costs[stage])+'</button><button id="cancelCost">取消</button>';
   else html+='<button class="primary" id="advance" '+(blocked?'disabled':'')+'>'+(retry?'报名补考':actions[stage])+' · '+money(costs[stage])+'</button>';
  }
  body.innerHTML=html+'<footer>学习和考试进度自动保存</footer>';
  dlg.scrollTop=0;
  if(pending)q('#confirmCost').scrollIntoView({block:'nearest'});
 }
 body.onclick=e=>{
  const b=e.target.closest('button');if(!b||!body.contains(b)||b.disabled)return;
  if(!valid())return;
  if(testing){examClick(b);if(persist())draw();return}
  switch(b.id){
   case 'advance':pending=true;break;
   case 'cancelCost':pending=false;break;
   case 'confirmCost':
    if(!valid()||!eligible||!pending||stage>2||state.cash<costs[stage]||(!stage&&available()-extra()<90))return;
    pending=false;const before=stage;
    if(stage===0){stage=1}
    else if(stage===1){attempts++;startPaper();dlg.scrollTop=0}
    else stage=3;
    if(!persist(costs[before],before===0))return;break;

   case 'switch':reviewing=true;break;
   case 'cancelTransfer':reviewing=false;break;
   case 'confirmTransfer':
    if(!reviewing||stage!==3||estateTransferBlock(state))return;
    if(!commit(data=>{
     state.pendingJobChange={estateTransfer:true,from:state.job,offer:{name:destination},effectiveMonth:cycle+1};
     data.decision=decision='scheduled';
    }))return;
    reviewing=false;break;
   case 'withdraw':
    if(!queued()||!commit(data=>{delete state.pendingJobChange;data.decision=decision=broker?'licensed':'stay'}))return;
    break;
   case 'stay':if(!commit(data=>{data.decision=decision=broker?'licensed':'stay'}))return;break;
   case 'finish':dlg.close();return;
  }
  draw()
 };
 readLicense=()=>({stage,testing,decision});
 return callback=>{reviewing=false;pending=false;dlg.onclose=callback||null;q('#backOffice').textContent=callback?'‹ 返回路线':'‹ 返回门店';dlg.showModal();draw()};
}

function createPath(art,status,license){
 const host=document.createElement('div'),root=host.attachShadow({mode:'open'});
 children.push(host);document.body.append(host);
 root.innerHTML=`<style>
 *{box-sizing:border-box}
 dialog{padding:0;border:0;width:min(100vw,460px);max-width:100vw;max-height:100dvh;overscroll-behavior:contain;container-type:inline-size;background:#fff6df;color:#23412c;font:16px/1.45 system-ui,sans-serif;font-variant-numeric:tabular-nums}
 dialog::backdrop{background:#40270fa8}
 header,.line,.actions,summary{display:flex;align-items:center;justify-content:space-between}
 header{padding:3cqw 4cqw;font-size:3.5cqw;font-weight:650;border-bottom:1px dashed #d6b786}
 header b{font-size:5.5cqw;letter-spacing:.35cqw}
 button{font:inherit;color:inherit;border:1px solid #ba9856;background:#fffbec;padding:1.4cqw 3cqw;border-radius:8cqw;cursor:pointer}
 main{padding:3.8cqw 4.6cqw;background:linear-gradient(#fffaf0,#fff1d1);font-size:3.8cqw}
 h2{font-size:4.3cqw;margin:0;padding-left:2.1cqw;border-left:1.1cqw solid #74914d;line-height:1.1}
 small{font-size:3.3cqw;color:#79552c}
 .start{display:flex;align-items:center;gap:3cqw;background:#eaf0d5;border:1px solid #acbc82;padding:2cqw 3cqw;border-radius:4cqw}
 .face{display:block;flex:none;width:15cqw;height:19cqw;background-size:530% auto;background-repeat:no-repeat;background-position-y:18%;border-radius:20%;mix-blend-mode:multiply}
 .start .face{width:19cqw;height:28cqw}
 .start span{font-weight:650;font-size:3.35cqw;color:#456634}
 h1{margin:.65cqw 0;font-size:5.15cqw}
 p{margin:0;line-height:1.6;font-size:3.65cqw}
 .fork{padding:3cqw 1cqw 4cqw;display:grid;grid-template-columns:1fr 1fr;gap:2.4cqw;text-align:center}
 .fork div{position:relative;border:1px solid #d9b77d;background:#fffdf3;border-radius:3cqw;padding:1.8cqw 0}
 .fork div:before{content:"";height:3cqw;border-left:1.5px dashed #b78c48;position:absolute;left:50%;bottom:100%}
 .fork b{display:block;font-size:3.9cqw}
 .fork div:last-child{background:#ffedbf;border-color:#d9a044}
 .track{position:relative;padding-top:.5cqw}
 .track:before{content:"";position:absolute;top:10%;bottom:10%;left:3cqw;border-left:2px dashed #c6a461}
 details{position:relative;margin:2.2cqw 0 0 8.7cqw;background:#fffdf5;border:1px solid #dbc192;border-radius:3.5cqw;box-shadow:0 .5cqw 1cqw #85562410}
 summary{gap:2.3cqw;list-style:none;cursor:pointer;padding:0 2.6cqw 0 1.6cqw}
 summary::-webkit-details-marker{display:none}
 summary:before{content:attr(data-num);display:grid;place-items:center;position:absolute;left:-9cqw;color:#fff9df;background:#547450;width:6.2cqw;height:6.2cqw;border-radius:50%;font-weight:700;font-size:3.35cqw}
 summary:after{content:'›';font-size:6cqw;color:#96723b}
 details[open] summary:after{transform:rotate(90deg)}
 summary div{flex:1}
 summary b{font-size:4.1cqw}
 summary small{display:block;margin-top:.6cqw}
 details p{padding:2cqw 3cqw;border-top:1px dashed #dbbe88}
 .note{font-size:3.3cqw;text-align:center;margin:2.8cqw 0;color:#75502c}
 .actions{gap:2cqw}
 .actions button{flex:1;font-weight:bold;font-size:3.6cqw;padding:2.7cqw 0}
 .gold{background:linear-gradient(#ffe08d,#ffc24c);border-color:#b8812e;box-shadow:0 .6cqw #9e692947}
 footer{text-align:center;margin-top:2.8cqw;color:#775734;font-size:3.1cqw}
 #calc{width:min(90vw,390px);padding:20px;border-radius:20px;border:2px solid #c29855}
 #calc h3{margin:0 0 14px}#calc p,#calc label{font-size:14px}
 input{display:block;padding:11px;border:1px solid #c9aa71;background:#fffdf6;border-radius:10px;color:inherit;font:inherit;width:100%;margin:7px 0 12px}
 #calc .line{font-size:15px;padding:10px 0;border-bottom:1px dashed #ceab74}
 #calc p{color:#705330;margin:12px 0}#calc button{font-size:16px;width:100%;padding:10px;font-weight:bold}
 </style>
 <dialog id="route" aria-label="晋升路线"><header><button id="toOffice">‹ 返回门店</button><b>晋升路线</b><span>${profile().date}</span></header>
 <main><div class="start"><i class="face"></i><div><span id="badge"></span><h1>房产经纪人助理</h1><p>税前月薪 ${dollars(state.salary)} · 可加班</p><small>协助预约和整理房源，无成交佣金</small></div></div>
 <div class="fork"><div><b>拿证后留任</b><small>保留固定月薪</small></div><div><b>拿证后转岗</b><small>按成交佣金分成</small></div></div>
 <div class="line"><h2>转岗后的晋升路线</h2><small>点击岗位查看详情</small></div>
 <div class="track"></div>
 <p class="note">个人分成按所在交易方获得的佣金计算。</p>
 <div class="actions"><button id="requirements">晋升条件</button><button id="estimate">收入试算</button><button class="gold" id="getLicense"></button></div>
 <footer id="progress"></footer></main></dialog>
 <dialog id="calc"></dialog>`;
 const q=s=>root.querySelector(s),dlg=q('#route'),calc=q('#calc');
 const jobs=[
 ['持牌房产经纪人','无底薪 · 个人分成 50%','完成预备课程、通过考试并取得执照后，可主动转岗。负责带看、协商报价和跟进交割。没有成交时没有佣金。'],
 ['资深房产经纪人','无底薪 · 个人分成 70%','独立处理复杂交易，维护客户关系。累计执业满 12 个月、个人成交 8 单，客户沟通与专业素养均达 3 级，市场洞察与商务谈判均达 2 级。'],
 ['经纪团队负责人','无底薪 · 个人分成 80% ＋ 团队 5%','带领团队、分配客户并指导新人。团队分成为直属成员当月佣金的 5%，由公司支付，不计本人订单。'],
 ['房地产经纪公司负责人','月薪 $5,000 ＋ 管理奖金','负责门店运营、人员管理和业务规划。固定月薪 $5,000，另加正营业利润的 10%，不再领取个人及团队分成。']];
 q('.track').innerHTML=jobs.map(([title,pay,desc],i)=>'<details><summary data-num="'+(i+1)+'"><i class="face"></i><div><b>'+title+'</b><small>'+pay+'</small></div></summary><p>'+desc+'</p></details>').join('');
 root.querySelectorAll('.face').forEach((el,i)=>{el.style.backgroundImage='url('+art+')';el.style.backgroundPositionX=[2.6,26.7,50,74.7,99][i]+'%'});
 q('#toOffice').onclick=()=>dlg.close();
 function sync(){
  const {stage,testing,decision}=status();
  q('#badge').textContent='当前岗位　·　'+['尚未持牌',testing?'考试中':'已完成课程','待申请执照','已持牌'][stage];
  q('#getLicense').textContent=['前往考证 ›',testing?'继续考试 ›':'报名考试 ›','申请执照 ›','查看职业选择 ›'][stage];
  if(broker){
   q('.line h2').textContent='职业晋升路线';q('.start h1').textContent=state.job;q('.start p').textContent='无底薪 · 个人分成 50%';
   q('.start small').textContent='独立接单暂未开放';q('.fork').style.display='none';
   q('.start .face').style.backgroundPositionX='26.7%';
  }
  q('#progress').textContent=queued()?'已确认 · 下月转为'+state.pendingJobChange.offer.name:broker?'已转岗 · 可练习市场洞察和商务谈判':stage<3?'考证进度 '+stage+' / 3　·　拿证后可自行决定是否转岗':decision==='switch'?'此前已登记意向 · 需重新确认转岗':decision==='stay'?'已选择留任助理 · 以后仍可转岗':'已取得执照 · 尚未选择转岗';
 }
 q('#getLicense').onclick=()=>license(sync);
 const targets=[
 [['累计执业（月）',12],['个人累计成交（单）',8],['客户沟通',3],['专业素养',3],['市场洞察',2],['商务谈判',2]],
 [['累计执业（月）',24],['资深岗任职（月）',6],['个人累计成交（单）',24],['客户沟通',4],['专业素养',4],['市场洞察',3],['商务谈判',3],['团队管理',2]],
 [['累计执业（月）',48],['带队任职（月）',12],['近 12 个月成员成交（单）',36],['专业素养',5],['市场洞察',4],['团队管理',4]]
 ];
 const examples=[[12,7,3,3,2,1],[24,8,23,4,4,2,3,2],[48,12,34,5,3,4]];
 const townImage='assets/career/real-estate/header.webp';
 const css=document.createElement('style');
 css.textContent=`
 #calc{padding:0;border:none;width:min(100vw,460px);max-height:100dvh;border-radius:0;background:#fff5dd;color:#243f33;font-family:"Noto Sans CJK SC",sans-serif}
 #calc button{font-size:3.65cqw;font-weight:650;width:auto;padding:2cqw 3cqw;box-shadow:none}
 #calc .banner{background:url("${townImage}") center/cover;height:38cqw;position:relative;padding:9cqw 0 0 6cqw}
 #calc h3{font:900 7.9cqw/1.4 "Noto Serif CJK SC",serif;margin:0;letter-spacing:.5cqw;color:#214a36}
 #calc .banner span{font-weight:650;font-size:3.5cqw;color:#80532e;display:block;margin-top:1.4cqw}
 #calc .banner:after{content:'';position:absolute;bottom:0;left:0;right:0;height:4cqw;background:linear-gradient(transparent,#fff5dd)}
 #calc .pad{padding:0 4.6cqw 4cqw}
 #calc nav{display:grid;grid-template-columns:repeat(3,1fr);gap:1.1cqw;background:#ecdbb6;border-radius:3.5cqw 3.5cqw 0 0;padding:1.2cqw 1.2cqw 0}
 #calc nav button{border:0;background:none;border-radius:2.8cqw 2.8cqw 0 0;padding:2.9cqw 0;color:#775332}
 #calc nav button[aria-pressed=true]{background:#24563e;color:#fff8df}
 #calc .target{display:flex;align-items:center;background:linear-gradient(120deg,#24563e,#36684d);border-radius:0 0 4cqw 4cqw;color:#fff8e0;gap:3.4cqw;padding:2.6cqw 3.7cqw;box-shadow:0 .8cqw 1.5cqw #532d1018}
 #calc .avatar{display:block;flex:none;width:17cqw;height:17cqw;border-radius:50%;background-size:530% auto;background-position-y:19%;border:.6cqw solid #f3cf81;box-shadow:0 2px 3px #37220022;background-color:#fff5e2}
 #calc .target strong{display:block;font-size:4.8cqw;letter-spacing:.05cqw}
 #calc .target small{display:block;font-size:3.35cqw;color:#f9e8b5;margin-top:.6cqw}
 #calc .panel{margin:3.3cqw 0;background:#fffdf3;border:1px solid #e2c998;border-radius:3.8cqw;box-shadow:0 .7cqw 1.3cqw #67350e10;padding:2.7cqw 3.8cqw}
 #calc .flex{display:flex;align-items:center;justify-content:space-between;gap:2cqw}
 #calc .cap{font-size:4cqw;font-weight:750}
 #calc .link{font-size:3.4cqw;background:none;border:none;padding:1.2cqw 0;color:#875024}
 #calc .metric{display:grid;grid-template-columns:34% 1fr 20% 6%;gap:2cqw;align-items:center;padding:2.05cqw 0;font-size:3.55cqw}
 #calc .metric b{text-align:right;font-size:3.65cqw}
 #calc .metric i{display:block;background:#ece9d6;height:1.9cqw;border-radius:6cqw;overflow:hidden}
 #calc .metric u{display:block;background:linear-gradient(90deg,#9bb667,#548446);height:100%;border-radius:inherit}
 #calc .metric span:last-child{background:#e0ebcc;color:#41663b;border-radius:50%;font-weight:bold;text-align:center}
 #calc .short u{background:linear-gradient(90deg,#ffcf6b,#e58433)}
 #calc .short b,#calc .short span:last-child{color:#aa4a1b}
 #calc .short span:last-child{background:#ffedd0}
 #calc .seam{border-top:1px dashed #d7bd90;margin:1.6cqw 0 2cqw}
 #calc output{display:block;background:#ffedc1;border-radius:2.2cqw;padding:2.2cqw;text-align:center;color:#874116;font-size:3.8cqw;font-weight:700;margin-top:2cqw}
 #calc output.full{background:#e4efcd;color:#275632}
 #calc .bar{display:flex;gap:2cqw}
 #calc .bar button{flex:1;padding:2.85cqw 0;border-color:#b88b48;font-size:3.9cqw}
 #calc p{font-size:3.35cqw;color:#775638;line-height:1.65;margin:2.4cqw 0}
 #calc details{margin:2.6cqw 0;background:transparent;border:0;box-shadow:none}
 #calc summary{padding:0;font-size:3.7cqw}
 #calc summary:before{display:none}
 #calc .person{display:grid;grid-template-columns:14cqw 1fr;align-items:center;gap:2.6cqw;padding:3.1cqw 0}
 #calc .person+.person{border-top:1px dashed #d8bf92}
 #calc .person .avatar{width:14cqw;height:14cqw;border:.4cqw solid #dec497}
 #calc .person strong{font-size:3.8cqw}
 #calc .person b{color:#99461c;font-size:4.2cqw;overflow-wrap:anywhere}
 #calc .person .flex{flex-wrap:wrap;gap:.4cqw 1cqw}
 #calc .person small{font-size:3.12cqw;display:block;color:#785936;margin-top:.9cqw}
 #calc .fig{display:grid;grid-template-columns:repeat(3,1fr);background:#e5eccf;padding:3cqw 0;border-radius:3cqw;text-align:center;font-size:3.2cqw;color:#4d643c}
 #calc .fig div+div{border-left:1px dashed #a5b386}
 #calc .fig b{display:block;font-size:4.05cqw;color:#244931;margin-top:1cqw;overflow-wrap:anywhere}
 #calc .tag{color:#835522;text-align:center;font-size:3.3cqw;margin:2.5cqw 0}
 #calc label{display:flex;align-items:center;justify-content:space-between;gap:2cqw;font-size:3.7cqw;padding:2cqw 0}
 #calc input{width:34cqw;margin:0;text-align:right;padding:2.5cqw;font-size:4cqw}
 #calc .minor{font-size:3.3cqw;color:#80532e}
 #calc .sub{font-size:3.6cqw;display:flex;justify-content:space-between;margin:1.8cqw 0;color:#536a40}
 `;
 root.append(css);
 const cash=[6000,24000,30000],money=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD'}),positions=[2.6,26.7,50,74.7,99];
 const face=i=>'<i class="avatar" style="background-position-x:'+positions[i]+'%"></i>';
 const labels=['资深经纪人','团队负责人','公司负责人'];
 const shortNames={'个人累计成交（单）':'个人成交','近 12 个月成员成交（单）':'成员成交¹'};
 const metrics=targets.map(group=>group.map(([name])=>shortNames[name]||name.split('（')[0]));
 let last=1;
 function view(title,subtitle,content){
  calc.setAttribute('aria-label',title);
  calc.innerHTML='<div class="banner"><h3>'+title+'</h3><span>'+subtitle+'</span></div><div class="pad">'+content+'</div>';
  calc.querySelectorAll('.avatar').forEach(el=>el.style.backgroundImage='url('+art+')');
  if(!calc.open)calc.showModal();calc.scrollTop=0;
  if(q('#doneCalc'))q('#doneCalc').onclick=()=>calc.close();
 }
 function assess(k){
  last=k;
  const gaps=[],rows=targets[k].map(([name,min],i)=>{
   const skill=!name.includes('（'),unit=skill?'级':name.endsWith('（月）')?'个月':'单',v=examples[k][i],gap=min-v;
   if(gap>0)gaps.push(metrics[k][i].replace('¹','')+'还差 '+gap+' '+unit);
   return (skill&&targets[k][i-1][0].includes('（')?'<div class="seam"></div>':'')+'<div class="metric '+(gap>0?'short':'')+'"><span>'+metrics[k][i]+'</span><i><u style="width:'+Math.min(100,v/min*100)+'%"></u></i><b>'+v+' / '+min+'</b><span>'+(gap>0?'!':'✓')+'</span></div>';
  }).join('');
  view('晋升条件','职业档案 · 示例进度','<nav>'+labels.map((n,i)=>'<button aria-pressed="'+(i===k)+'">'+n+'</button>').join('')+'</nav>'+
   '<div class="target">'+face(k+2)+'<div><strong>'+jobs[k+1][0]+'</strong><small>'+jobs[k+1][1]+'</small></div></div>'+
   '<div class="panel"><div class="flex"><b class="cap">晋升进度 · '+(targets[k].length-gaps.length)+' / '+targets[k].length+'</b><button class="link" id="edit">调整数据 ›</button></div>'+
   '<div class="sub"><span>任职与技能</span><span>当前 / 目标</span></div>'+rows+
   '<output class="'+(gaps.length?'':'full')+'">'+(gaps.join('，')||'全部达标 · 月末可申请晋升')+'</output></div>'+
   '<details><summary>技能如何提升？</summary><p>各项技能从 1 级起，累计经验达到 50、150、300、500 点时，依次升至 2、3、4、5 级。可在「职业技能」里选择练习。</p><p>转岗为持牌房产经纪人后，可练习市场洞察和商务谈判。资深房产经纪人可将团队管理练到 2 级，晋升团队负责人后可继续提升。</p></details>'+
   '<p>任职按月计算，成交按已交割单数计算。'+(k===2?'¹ 仅计近 12 个月带队期间直属成员的成交。':'')+'需持有效执照并任'+jobs[k][0]+'。月末达标可留任或晋升，下月生效。</p>'+
   '<div class="bar"><button id="doneCalc">返回路线</button><button class="gold" id="payTest">收入试算 ›</button></div>');
  calc.querySelectorAll('nav button').forEach((b,i)=>b.onclick=()=>assess(i));
  q('#edit').onclick=()=>edit(k);q('#payTest').onclick=income;
 }
 function edit(k){
  const isPay=k===-1,model=isPay?cash:examples[k];
  const fields=isPay?['本人所在交易方实收佣金','直属成员佣金（不含本人）','公司营业利润（可为负）']:targets[k].map(([name])=>name+(name.includes('（')?'':'（级）'));
  view('调整数据',isPay?'收入试算 · 美元':labels[k]+' · 条件试算','<form><div class="panel">'+fields.map((x,i)=>{
   const skill=x.includes('级'),seniorCap=k===1&&x==='团队管理（级）';
   return '<label>'+x+'<input required type="number" min="'+(isPay&&i===2?-999999999:skill?1:0)+'" max="'+(isPay?999999999:seniorCap?2:skill?5:9999)+'" step="'+(isPay?0.01:1)+'" value="'+model[i]+'"></label>'
  }).join('')+'<button type="button" class="link" id="preset">'+(isPay?'恢复示例金额':'试填达标数据')+'</button></div><p role="alert">仅用于试算，不改变角色存档。</p><div class="bar"><button type="button" id="cancelEdit">取消</button><button type="submit" class="gold">查看结果</button></div></form>');
  const inputs=[...calc.querySelectorAll('input')],back=()=>isPay?income():assess(k);
  q('#cancelEdit').onclick=back;
  q('#preset').onclick=()=>inputs.forEach((el,i)=>el.value=isPay?[6000,24000,30000][i]:targets[k][i][1]);
  q('#calc form').onsubmit=e=>{e.preventDefault();const nums=inputs.map(el=>el.valueAsNumber);
   if(k>0&&nums[1]>nums[0]){q('#calc p').textContent='本岗位任职月数不能超过累计执业月数。';return}
   nums.forEach((v,i)=>model[i]=v);back()};
 }
 function income(){
  const [self,team,profit]=cash,pct=(n,r)=>Math.round(Math.round(n*100)*r/100)/100;
  const a=pct(self,80),b=pct(team,5),c=pct(Math.max(0,profit),10);
  const amounts=[pct(self,50),pct(self,70),a+b,5000+c];
  const sub=['个人分成 50%','个人分成 70%','个人 80% · '+money(a)+'<br>团队 5% · '+money(b),'月薪 $5,000.00<br>正营业利润奖金 10% · '+money(c)];
  view('收入试算','本月税前 · 岗位对比','<div class="flex"><b class="cap">试算基数</b><button class="link" id="edit">调整金额 ›</button></div><div class="fig">'+['个人佣金','成员佣金','公司利润'].map((n,i)=>'<div>'+n+'<b>'+cash[i].toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:0,maximumFractionDigits:2})+'</b></div>').join('')+'</div>'+
  '<div class="panel">'+amounts.map((n,i)=>'<div class="person">'+face(i+1)+'<div><div class="flex"><strong>'+jobs[i][0]+'</strong><b>'+money(n)+'</b></div><small>'+sub[i]+'</small></div></div>').join('')+'</div>'+
  '<p>个人按所在交易方实收佣金分成。团队分成由公司支付，不计本人订单。公司利润已扣工资、分成与经营成本，亏损时只发管理月薪。</p>'+
  '<div class="bar"><button id="doneCalc">返回路线</button><button class="gold" id="conditions">晋升条件 ›</button></div>');
  q('#edit').onclick=()=>edit(-1);q('#conditions').onclick=()=>assess(last);
 }
 q('#estimate').onclick=income;
 q('#requirements').onclick=()=>assess(last);
 root.querySelectorAll('.track details').forEach((el,i)=>{
  if(!i)return;
  const b=document.createElement('button');b.textContent='查看晋升条件 ›';b.onclick=()=>assess(i-1);el.append(b);
 });
 return ()=>{sync();dlg.showModal();dlg.scrollTop=0};
}


 let readLicense;
 const openSchedule=createAssistantSchedule(dir+'schedule.webp',hours=>{
  if(!commit(data=>Object.assign(data,{month:cycle,hours,confirmed:true})))return false;
  shift.hours=hours;return true;
 });
 const openPay=createAssistantPay(dir+'pay.webp',()=>({hours:extra(),bonus:extra()?monthlyBonus:0}),openSchedule);
 const openLicense=createLicense(dir+'license.webp');
 const openPath=createPath(dir+'path.webp',readLicense,openLicense);
 scene.oncancel=e=>{e.preventDefault();show('door')};
 document.body.append(host);scene.showModal();
 return host;
};
