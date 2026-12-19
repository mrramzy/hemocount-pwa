"use strict";
const assert=require("node:assert/strict");
const {analyze}=require("../sre-engine.js"), {describe,references}=require("../sre-patterns.js");
const lab=(value,low,high)=>({value,low,high});
const sample={Hb:lab(9.8,12,16),RBC:lab(5.5,3.8,5.2),MCV:lab(65,80,100),MCH:lab(17.8,27,33),RDW:lab(19,11.5,14.5),MCHC:{value:27.4},Hct:{value:35.75},WBC:{value:7},PLT:{value:420}};
const options={microcyticContextConfirmed:true,morphology:{target:"1+",micro:"2+"}};
const run=(changes={},extra={})=>analyze({...sample,...changes},{},{...options,...extra});
const ids=r=>r.comments.map(c=>c.id);
let n=0;
function check(name,fn){fn();n++;console.log("PASS "+name);}
check("synthetic SRE 001: describe overlap with conflicting directions",()=>{
 const r=run(),c=r.comments[0];assert.deepEqual(ids(r),["overlap"]);assert.equal(c.discordant,true);
 assert.deepEqual(c.evidence.filter(e=>e.kind==="index").map(e=>e.key),["Mentzer","RDWI (Jayabose)"]);
 assert.equal(c.evidence.find(e=>e.kind==="smear"&&e.key==="target").value,"1+");
 assert.match(describe(c,"fa").text,/فقر آهن همراه/);assert.match(describe(c).text,/do not establish coexistence/);
 assert.ok(!c.keys.includes("hypo"));assert.ok(!c.keys.includes("ironKnown"));
});
check("withhold trait interpretation without screening context",()=>assert.deepEqual(ids(run({},{microcyticContextConfirmed:false})),["micro"]));
check("threshold equality and missing values cannot trigger overlap",()=>{
 for(const k of ["Hb","MCV","RBC","RDW","MCH"]){
  const f=sample[k];
  for(const replacement of [undefined,{value:f.value},lab(f.low,f.low,f.high),lab(f.high,f.low,f.high)])
   assert.ok(!ids(run({[k]:replacement})).includes("overlap"),k);
 }
});
check("discordance alone cannot infer iron deficiency",()=>{
 const r=run({RDW:{value:19}});assert.deepEqual(ids(r),["trait"]);assert.ok(r.comments[0].discordant);
 assert.deepEqual(r.comments[0].missing,["RDW"]);
});
check("iron status changes the suggested investigation",()=>{
 const d=run({},{ironStatus:"deficient"}).comments[0],a=run({},{ironStatus:"adequate"}).comments[0];
 assert.equal(d.id,"knownOverlap");assert.ok(d.keys.includes("repeat"));assert.ok(!d.keys.includes("ironCheck"));
 assert.equal(a.id,"trait");assert.ok(a.keys.includes("adequate"));assert.ok(!a.keys.includes("ironCheck"));
 assert.equal(run({},{ironStatus:"unexpected"}).comments[0].id,"overlap");
});
check("high RDW and low MCH without high RBC yield iron review only",()=>assert.deepEqual(ids(run({RBC:lab(4,3.8,5.2)})),["iron"]));
check("no CBC or reference assumptions from morphology",()=>{
 const result=analyze({},{},options);
 assert.deepEqual(ids(result),["smear"]);assert.deepEqual(result.comments[0].missing,["Hb","MCV"]);
 assert.deepEqual(ids(analyze()),[]);assert.deepEqual(ids(analyze({RDW:sample.RDW})),[]);
});
check("no invented target cells or hypochromia",()=>{
 const c=run({},{morphology:{}}).comments[0];assert.ok(!c.keys.includes("target")&&!c.keys.includes("hypo"));
});
check("invalid values suppress red cell narrative",()=>{
 for(const value of [0,-1,Infinity,"abc"])assert.deepEqual(ids(run({RBC:{value}})),[]);
});
check("clumping and conflicting sizes suppress etiologic interpretation",()=>{
 for(const [morphology,id] of [[{agglut:"2+"},"artifact"],[{macro:"2+"},"conflict"],[{micro:"2+",macro:"2+"},"conflict"]]){
  const r=run({},{morphology});assert.deepEqual(ids(r),[id]);assert.ok(r.indices.every(i=>i.direction==="uninterpreted"));
 }
});
check("distinguish platelet flags from observed clumps",()=>{
 const cbc={PLT:lab(80,150,400)};
 const flag=analyze(cbc,{},{flags:{plateletClumps:true}}).comments[0];
 assert.deepEqual(flag.keys,["plateletFlag"]);assert.ok(flag.priority);
 const r=run(cbc,{morphology:{plt_clump:"Present"}});assert.deepEqual(ids(r),["platelet","overlap"]);assert.deepEqual(r.comments[0].keys,["plateletText"]);
});
check("check macrocytic context independently",()=>{
 const r=run({MCV:lab(110,80,100)},{morphology:{hyperseg:"Present"}});assert.deepEqual(ids(r),["macro"]);
});
check("manual count plus morphology, withhold WBC inference if unreliable",()=>{
 const c={WBC:lab(19,4,10)},opts={morphology:{toxic_gran:"Present"},wbcCorrected:true};
 const r=analyze(c,{neut:94,myelo:6},opts);assert.deepEqual(ids(r),["granulocytes"]);assert.ok(r.comments[0].keys.includes("wbcHigh"));
 assert.ok(!analyze(c,{myelo:1},{...opts,flags:{wbcUnreliable:true}}).comments[0].keys.includes("wbcHigh"));
 assert.deepEqual(ids(analyze(c,{myelo:1,blast:1},opts)),[]);
 assert.deepEqual(ids(analyze(c,{myelo:1.5},opts)),[]);
});
check("all combinations resolve bilingual text, evidence and sources",()=>{
 for(const Hb of [undefined,sample.Hb])for(const MCV of [undefined,sample.MCV,lab(108,80,100)])for(const RBC of [undefined,sample.RBC,lab(4,3,5)])for(const ironStatus of ["adequate","deficient","unknown"])for(const morphology of [{},{micro:"2+"},{hyperseg:"Present"},{agglut:"2+"},{macro:"2+"}])for(const c of run({Hb,MCV,RBC},{ironStatus,morphology}).comments){
  assert.ok(c.sources.every(k=>references[k]));assert.ok(c.evidence.length>0);
  for(const lang of ["fa","en"]){const x=describe(c,lang);assert.ok(x.title&&x.text);assert.ok(!x.text.includes("undefined"));}
 }
});
console.log(n+" pattern tests passed");
