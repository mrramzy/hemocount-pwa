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
test("ISLH neut boundary",()=>{for(const [v,expected] of [[1,false],[0.9,true],[20,false],[20.1,true]])assert.equal(analyze({}, {},{analyzer:{absolute:{neut:v},firstTime:{neut:true}}}).reviewFlags.some(x=>x.id==="ISLH_17"),expected);});
test("ISLH first-time unknown",()=>assert.equal(analyze({}, {},{analyzer:{absolute:{neut:0.5}}}).reviewFlags.some(x=>x.id==="ISLH_17"),false));
test("ISLH platelet clumps",()=>assert.ok(analyze({}, {},{flags:{plateletClumps:true}}).reviewFlags.some(x=>x.id==="ISLH_30")));
test("ISLH incomplete analyzer diff",()=>assert.ok(analyze({}, {},{analyzer:{differentialIncomplete:true}}).reviewFlags.some(x=>x.id==="ISLH_16")));
const micro={Hb:{value:10,low:12,high:16},RBC:{value:5},MCV:{value:65,low:80,high:100},MCH:{value:20},MCHC:{value:32},RDW:{value:14}};
test("ten index formulas",()=>{const x=Object.fromEntries(analyze(micro).indices.map(i=>[i.id,i.value]));assert.equal(Object.keys(x).length,10);for(const [k,v] of Object.entries({mentzer:13,kerman1:260,kerman2:81.25,rdwi:182,greenKing:59.15,englandFraser:6.6,shineLal:845,srivastava:4,sirdah:30,ehsani:15}))assert.ok(Math.abs(x[k]-v)<1e-9,k);});
test("context confirmation required",()=>{assert.ok(analyze(micro).indices.every(i=>i.direction==="uninterpreted"));const x=analyze(micro,{}, {microcyticContextConfirmed:true}).indices;assert.equal(x.find(i=>i.id==="mentzer").direction,"boundary");assert.equal(x.find(i=>i.id==="kerman1").direction,"btt");assert.equal(x.find(i=>i.id==="sirdah").direction,"ida");});
test("normal MCV suppresses direction",()=>assert.ok(analyze({...micro,MCV:{value:88,low:80,high:100}}, {}, {microcyticContextConfirmed:true}).indices.every(i=>i.direction==="uninterpreted")));
test("unknown reference suppresses direction",()=>assert.ok(analyze({...micro,Hb:{value:10}}, {}, {microcyticContextConfirmed:true}).indices.every(i=>i.direction==="uninterpreted")));
test("zero and absent denominators",()=>{const x=analyze({...micro,RBC:{value:0},MCHC:{value:0}}).indices;assert.equal(x.find(i=>i.id==="kerman1").value,null);assert.equal(x.find(i=>i.id==="kerman2").value,null);assert.equal(analyze({}).indices.every(i=>i.value===null),true);});
test("ICSH actual morphology identifiers",()=>{const r=analyze({}, {},{morphology:{target:"1+",micro:"4+",schisto:"1+"}});assert.deepEqual(r.reviewFlags.map(f=>f.evidence.key),["target","micro"]);});
console.log(n+" tests passed");

