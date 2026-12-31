const assert=require('node:assert/strict');
require('../estate-bargain.js');
const {advance,options,canMediate}=EstateBargain;
for(const step of [5,500]){
 const ctx={job:'资深房产经纪人',month:4,rolls:[0,0,0,0],date:'4月'};
 const b={stage:'revised',round:3,limit:280*step,offer:278*step,price:282*step,
  floor:279*step,history:[],terms:'已协商条件',step};
 const mediate=(deal,job=ctx.job)=>advance(deal,'mediate',{}, {...ctx,job});
 for(const job of ['持牌房产经纪人','经纪团队负责人','房产经纪人助理'])
  assert.throws(()=>mediate(b,job));
 for(const change of [{round:2},{stage:'agreed'},{price:b.limit},{mediated:true}])
  assert.equal(canMediate({...b,...change},ctx.job),false);
 assert.equal(mediate({...b,floor:b.limit+step}),null);
 assert.equal(mediate({...b,floor:b.offer-step}).price,b.offer);
 const result=JSON.parse(JSON.stringify(mediate(b)));
 assert.equal(result.price,b.floor);
 assert.equal(result.terms,b.terms);
 assert.equal(result.stage,'revised');
 assert.equal(result.history.length,1);
 assert.throws(()=>mediate(result));
 const o=options(result,{agree:65},step);
 assert.equal(advance(result,'accept',o,ctx).stage,'agreed');
 assert.equal(advance(result,'accept',o,{...ctx,rolls:[0,0,0,99]}),null);
}
