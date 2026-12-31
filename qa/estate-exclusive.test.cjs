const assert=require('node:assert/strict');
require('../estate-listings.js');
const {pitch,canPitch,term,active,refresh}=EstateListings;
const job='资深房产经纪人',skills={client:3,market:2};
for(const rent of [true,false]){
 const r={id:1,stage:2,rent,ownerRoll:49};
 assert.throws(()=>pitch(r,'持牌房产经纪人',skills));
 assert.equal(pitch({...r,ownerRoll:50},job,skills),false);
 assert.equal(canPitch({...r,exclusive:false},job),false);
 assert.equal(term(r),rent?3:6);
 r.exclusive=pitch(r,job,skills);
 assert.equal(canPitch(r,job),false);
 assert.equal(term(r),rent?5:9);
 r.stage=3;r.until=2+term(r);
 const s={month:r.until-1,agentCareer:{listings:[r]}};
 refresh(s);assert.ok(active(r));
 s.month++;refresh(s);assert.ok(!active(r));
}
