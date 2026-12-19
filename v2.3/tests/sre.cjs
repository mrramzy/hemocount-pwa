const assert=require("node:assert/strict");
const {analyze}=require("../sre-engine.js");
let n=0;function test(name,fn){fn();n++;console.log("PASS "+name);}
const c={WBC:{value:10,low:4,high:11},RBC:{value:4},Hb:{value:10,low:12,high:16},Hct:{value:32},MCV:{value:80}};
test("CBC arithmetic",()=>{let r=analyze(c);assert.equal(r.derived.mentzer,20);assert.equal(r.derived.calculatedMCV,80);assert.equal(r.derived.calculatedMCH,25);assert.equal(r.facts.Hb.status,"low");});
test("NRBC excluded",()=>{let r=analyze(c,{neut:60,lymph:40,nrbc:20},{target:100,wbcCorrected:true});assert.equal(r.total,100);assert.equal(r.nrbcPer100,20);assert.equal(r.differential.neut.absolute,6);});
test("uncorrected WBC",()=>assert.equal(analyze(c,{neut:100},{target:100}).differential.neut.absolute,null));
test("incomplete count",()=>assert.equal(analyze(c,{neut:50},{target:100,wbcCorrected:true}).differential.neut.absolute,null));
test("invalid count",()=>assert.equal(analyze(c,{neut:-1,lymph:100},{target:100}).differential.lymph.percent,null));
test("missing reference",()=>assert.equal(analyze(c).facts.RBC.status,"unknown"));
test("schistocyte boundary",()=>{for(const [found,expected] of [[10,false],[11,true]])assert.equal(analyze({}, {},{schistocytes:{examined:1000,found,population:"adult"}}).reviewFlags.some(x=>x.id==="SCH_ABOVE_REFERENCE"),expected);});
test("preterm boundary",()=>{for(const [found,expected] of [[50,false],[51,true]])assert.equal(analyze({}, {},{schistocytes:{examined:1000,found,population:"preterm-neonate"}}).reviewFlags.some(x=>x.id==="SCH_ABOVE_REFERENCE"),expected);});
test("invalid schistocyte count",()=>assert.equal(analyze({}, {},{schistocytes:{examined:-1,found:-1}}).reviewFlags[0].id,"SCH_COUNT_QC"));
test("missing population",()=>assert.equal(analyze({}, {},{schistocytes:{examined:1000,found:20}}).reviewFlags[0].id,"SCH_POPULATION"));
test("analyzer flag",()=>assert.equal(analyze({}, {},{flags:{rbcFragments:true}}).reviewFlags[0].id,"FRC_SCREEN"));
console.log(n+" tests passed");
