const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),path=require('path'),read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');let modal,rolls=0,settles=0;
const nodes={eventClose:{},eventTitle:{},eventData:{style:{}}};const c={batchEscape:String,state:{month:0,townMode:true,town:{position:5,rolls:1,movement:{to:5,resolved:false}},turn:{month:0,startCash:10000}},currentCareerTime:()=>({baseFree:100,workHoursDelta:96,courseHours:0,free:3}),shiftRecord:()=>null,openShiftFollow(){},townVisible:true,save(){},showEvent:(...args)=>{modal=args;nodes.eventTitle.textContent=args[1]},$:id=>nodes[id],townState:()=>c.state.town,clearModals(){},pending:false,settleMonth(){settles++;c.state.month++;},finish(){},rollTown(){rolls++;},resumeTownMove(){},openGame(){},Math,document:{querySelector:()=>null},townEnabled:()=>true,showTown(){},townHome(){}};
vm.createContext(c);vm.runInContext(read('time-ledger.js'),c);vm.runInContext(read('time-flow.js'),c);
const e=c.recordForcedEventTime(c.state,{id:'shift-schedule-follow',month:0,hours:8,available:3});c.state.forcedTimeReturn={month:0,id:e.id,debt:0};c.rollTown();assert.equal(rolls,0);assert.equal(modal[1],'返回房屋结算'); assert.match(nodes.eventData.innerHTML,/forced-return\/event[.]webp/);assert.match(nodes.eventData.innerHTML,/<dd>5h<\/dd>/);const confirm=modal[4][0][1];confirm();confirm();assert.equal(settles,1);assert.equal(c.state.town.movement.returnReason,'forced-time');assert.equal(c.state.town.movement.payExpected,1);
c.state=JSON.parse(JSON.stringify(c.state));
assert.equal(c.allocateEventTimeDebt(c.state,{month:1,baseHours:100,recovery:false}).remainingHours,95);
// Existing time adjustments must remain in effect once a save has a time ledger.
c.state.month=2;
const recoveryTime=c.currentCareerTime();
assert.equal(recoveryTime.free,3);
assert.equal(recoveryTime.timeDebtApplied,0);
// Actual choice handler accepts risky coordination at 3h, but rejects voluntary 8h overtime.
const src=read('shift-lead.js');let r={cycle:0,eventId:'schedule',status:'pending',mainApplied:false,quotes:[{}, {}, {hours:8},{}]};
const x={state:{},shiftRecord:()=>r,shiftWorking:()=>true,shiftData(){},currentCareerTime:()=>({free:3}),shiftLevel:()=>1,shiftApply(){},generateShiftFollow(){r.followGenerated=true},save(){},openShiftFollow(){},openShiftEvent(){},Math,document:{querySelector:()=>null},townEnabled:()=>true,showTown(){},townHome(){}};vm.createContext(x);vm.runInContext(src.slice(0,src.indexOf('function shiftWorking')),x);vm.runInContext(src.split('\n').find(l=>l.startsWith('function resolveShiftEvent(')),x);assert.equal(x.resolveShiftEvent(0,'schedule',2),false);assert.equal(x.resolveShiftEvent(0,'schedule',1),true);
console.log('PASS: risky coordination allowed at 3h, voluntary 8h blocked, forced return stops rolling, confirm twice advances once, next month debt=5. Browser and recovery engine not covered.');
