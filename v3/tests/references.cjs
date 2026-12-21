const assert=require('node:assert/strict');
const engine=require('../sre-engine.js');
const {referenceIntervals:ri,analyze,adultPreview}=engine;
const facts=(mode,key,value,custom)=>analyze({[key]:{value,intervals:ri(mode,key,custom)}}).facts[key];
for(const [key,bounds] of Object.entries({WBC:[4,10],MCV:[79,99],MCH:[27,32],MCHC:[32,35],RDW:[11.5,15],PLT:[150,400]})){
 for(const mode of ['adult','female','male']){
  assert.deepEqual(ri(mode,key),[{low:bounds[0],high:bounds[1]}]);
  assert.equal(facts(mode,key,bounds[0]).status,'within');
  assert.equal(facts(mode,key,bounds[1]).status,'within');
  assert.equal(facts(mode,key,bounds[0]-.01).status,'low');
  assert.equal(facts(mode,key,bounds[1]+.01).status,'high');
 }
}
for(const [k,f,m] of [['RBC',[3.9,5],[4.4,5.7]],['Hb',[12,16],[13.5,17]],['Hct',[36,48],[40,50]]]){
 assert.deepEqual(ri('female',k),[{low:f[0],high:f[1]}]);
 assert.deepEqual(ri('male',k),[{low:m[0],high:m[1]}]);
 assert.equal(facts('adult',k,f[0]-.01).status,'low');
 assert.equal(facts('adult',k,m[1]+.01).status,'high');
 assert.equal(facts('adult',k,(f[0]+m[0])/2).status,'unknown');
 assert.equal(facts('adult',k,(f[1]+m[1])/2).status,'unknown');
 assert.equal(facts('adult',k,(m[0]+f[1])/2).status,'within');
}
for(const mode of ['special','custom','bogus']){
 assert.equal(adultPreview(mode),false);
 assert.equal(facts(mode,'Hb',6.1).status,'unknown');
}
assert.equal(facts('custom','Hb',12.8,{Hb:{low:12,high:16}}).status,'within');
assert.equal(facts('custom','MCV',65,{Hb:{low:12,high:16}}).status,'unknown');
assert.equal(facts('custom','Hb',6.1,{Hb:{low:14,high:11}}).status,'unknown');
assert.equal(facts('adult','Hb','').status,'missing');
assert.equal(analyze({Hb:{value:12,low:11,high:16,intervals:[]}}).facts.Hb.status,'unknown');
assert.equal(analyze({Hb:{value:12,intervals:[{low:11,high:16},{low:14,high:11}]}}).facts.Hb.status,'unknown');
const cbc=Object.fromEntries(Object.entries({Hb:9.8,RBC:5.85,MCV:65,MCH:17.8,RDW:19}).map(([key,value])=>[key,{value,intervals:ri('adult',key)}]));
const preview=analyze(cbc,{}, {adultScreeningPreview:true});
assert.ok(preview.comments.some(c=>c.id==='overlap'));
assert.ok(preview.indices.every(i=>i.direction==='uninterpreted'));
assert.ok(analyze(cbc,{},{}).comments.some(c=>c.id==='micro'));
assert.ok(analyze(cbc,{}, {microcyticContextConfirmed:true}).indices.some(i=>i.direction!=='uninterpreted'));
console.log('PASS published CBC intervals, inclusive boundaries, sex consensus, custom/special, missing and malformed ranges, provisional interpretation, index gate');
