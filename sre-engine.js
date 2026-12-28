/* Pure offline CBC facts. No diagnosis or default clinical cutoffs. */
(function(root){
"use strict";
const clinical=typeof module==="object"&&module.exports?require("./sre-patterns.js"):root.HemoPatterns;
function number(v){return (typeof v==="number" || (typeof v==="string" && v.trim()!=="")) && Number.isFinite(Number(v)) && Number(v)>=0 ? Number(v):null;}
// Published research cutoffs, not diagnostic or auto-verification thresholds.
const INDEX_SOURCE="https://www.mdpi.com/2075-4418/14/21/2353";
const INDEX_DEFS=[
 ["mentzer","Mentzer","MCV / RBC",13,["MCV","RBC"],(m,r)=>m/r],
 ["kerman1","Kerman I","MCV × MCH / RBC",300,["MCV","MCH","RBC"],(m,h,r)=>m*h/r],
 ["kerman2","Kerman II","MCV × MCH × 10 / (RBC × MCHC)",85,["MCV","MCH","RBC","MCHC"],(m,h,r,c)=>m*h*10/(r*c)],
 ["rdwi","RDWI (Jayabose)","MCV × RDW-CV / RBC",220,["MCV","RDW","RBC"],(m,d,r)=>m*d/r],
 ["greenKing","Green & King","MCV² × RDW-CV / (100 × Hb)",65,["MCV","RDW","Hb"],(m,d,h)=>m*m*d/(100*h)],
 ["englandFraser","England & Fraser","MCV − RBC − 5 × Hb − 3.4",0,["MCV","RBC","Hb"],(m,r,h)=>m-r-5*h-3.4],
 ["shineLal","Shine & Lal","MCV² × MCH / 100",1530,["MCV","MCH"],(m,h)=>m*m*h/100],
 ["srivastava","Srivastava","MCH / RBC",3.8,["MCH","RBC"],(h,r)=>h/r],
 ["sirdah","Sirdah","MCV − RBC − 3 × Hb",27,["MCV","RBC","Hb"],(m,r,h)=>m-r-3*h],
 ["ehsani","Ehsani","MCV − 10 × RBC",15,["MCV","RBC"],(m,r)=>m-10*r]
];
function discrimination(facts,eligible){
 return INDEX_DEFS.map(([id,name,formula,cutoff,requires,fn])=>{
  const missing=requires.filter(k=>!(facts[k]?.value>0));
  const calculated=missing.length?null:fn(...requires.map(k=>facts[k].value));
  const value=Number.isFinite(calculated)?calculated:null;
  const direction=value===null||!eligible?"uninterpreted":Math.abs(value-cutoff)<1e-9?"boundary":value<cutoff?"btt":"ida";
  return {id,name,formula,cutoff,requires,missing,value,direction,source:INDEX_SOURCE};
 });
}
// Michigan Medicine MLabs, Sysmex XN-9000 adult column, updated January 2021.
const REFERENCE_SOURCE=Object.freeze({id:"umich-xn9000-2021",label:"Michigan Medicine · Sysmex XN-9000 (2021)",url:"https://mlabs.umich.edu/tests/complete-blood-count-cbc"});
const COMMON=Object.freeze({WBC:[4,10],MCV:[79,99],MCH:[27,32],MCHC:[32,35],RDW:[11.5,15],PLT:[150,400]});
const SEX=Object.freeze({female:{RBC:[3.9,5],Hb:[12,16],Hct:[36,48]},male:{RBC:[4.4,5.7],Hb:[13.5,17],Hct:[40,50]}});
const adultPreview=mode=>["adult","female","male"].includes(mode);
function referenceIntervals(mode,key,custom={}){
 const pair=v=>Array.isArray(v)&&v.length===2&&v.every(a=>typeof a==="number"&&Number.isFinite(a))&&v[0]>=0&&v[1]>v[0]?{low:v[0],high:v[1]}:null;
 if(mode==="custom"){const v=custom[key];const r=pair([v?.low,v?.high]);return r?[r]:[];}
 if(!adultPreview(mode))return [];
 if(COMMON[key])return [pair(COMMON[key])];
 if(mode==="adult")return [pair(SEX.female[key]),pair(SEX.male[key])].filter(Boolean);
 const r=pair(SEX[mode][key]);return r?[r]:[];
}
function analyze(cbc={},counts={},options={}){
 const facts={}, warnings=[], patterns=[];
 for(const key of ["WBC","RBC","Hb","Hct","MCV","MCH","MCHC","RDW","PLT"]){
  const item=cbc[key]||{},v=number(item.value),lo=number(item.low),hi=number(item.high);
  // Unknown sex: classify only when both published adult intervals agree.
  // Explicit interval arrays take precedence, including an empty array.
  const candidates=Array.isArray(item.intervals)?item.intervals:[{low:lo,high:hi}];
  const intervals=candidates.filter(a=>a&&typeof a.low==="number"&&typeof a.high==="number"&&Number.isFinite(a.low)&&Number.isFinite(a.high)&&a.low>=0&&a.high>a.low).map(a=>({low:a.low,high:a.high}));
  const valid=intervals.length>0&&intervals.length===candidates.length;
  const states=valid?intervals.map(a=>v<a.low?"low":v>a.high?"high":"within"):[];
  facts[key]={value:v,referenceValid:valid,status:v===null?"missing":valid&&states.every(a=>a===states[0])?states[0]:"unknown",intervals:valid?intervals:[]};
  if(item.value!=null&&item.value!==""&&v===null)warnings.push(key+": invalid value");
 }
 const status=k=>facts[k].status;
 if(status("Hb")==="low")patterns.push({id:"hb-low",mcv:status("MCV"),rdw:status("RDW"),message:"Low Hb relative to supplied interval; review red cell indices and morphology."});
 const low=["Hb","WBC","PLT"].filter(k=>status(k)==="low");
 if(low.length>=2)patterns.push({id:"multiple-low",parameters:low,message:"Multiple CBC parameters below supplied intervals; verify results and review smear."});
 const differential=Object.create(null);let total=0,invalid=false;
 for(const [k,v] of Object.entries(counts)){if(k==="nrbc")continue;const n=number(v);if(n===null||!Number.isSafeInteger(n)){invalid=true;continue;}total+=n;differential[k]={count:n};}
 if(invalid)warnings.push("Invalid differential count; derived values withheld.");
 const nrbc=number(counts.nrbc??0);
 if(!Number.isSafeInteger(nrbc))warnings.push("Invalid NRBC count.");
 const target=number(options.target);
 const complete=!invalid&&total>0&&Number.isSafeInteger(target)&&target>0&&Number.isSafeInteger(total)&&total>=target;
 if(!complete)warnings.push("Differential incomplete or target unavailable.");
 const wbc=facts.WBC.value;
 for(const d of Object.values(differential)){d.percent=!invalid&&total>0?100*d.count/total:null;d.absolute=complete&&options.wbcCorrected===true&&wbc!==null?wbc*d.count/total:null;}
 if(nrbc!==null&&nrbc>0)warnings.push("NRBC recorded; verify analyzer correction status.");
 if(number(counts.blast)>0||number(counts.abn_lym)>0)warnings.push("Recorded abnormal cells require expert review according to local SOP.");
 const derived={};
 const ratio=(a,b,f=1)=>a!==null&&b!==null&&b>0?f*a/b:null;
 const val=k=>facts[k].value;
 derived.mentzer=ratio(val("MCV"),val("RBC"));
 const validRedCells=["RBC","Hb","Hct","MCV","MCH","MCHC","RDW"].every(k=>{
  const input=cbc[k]?.value;
  return input==null||input===""||val(k)>0;
 });
 const indices=discrimination(facts,validRedCells&&options.microcyticContextConfirmed===true&&status("Hb")==="low"&&status("MCV")==="low");
 const comments=clinical.evaluate(facts,indices,options,invalid?{}:differential).filter(c=>validRedCells||["platelet","granulocytes"].includes(c.id));
 if(comments.some(c=>["artifact","conflict"].includes(c.id)))for(const i of indices)i.direction="uninterpreted";
 derived.calculatedMCV=ratio(val("Hct"),val("RBC"),10);
 derived.calculatedMCH=ratio(val("Hb"),val("RBC"),10);
 derived.calculatedMCHC=ratio(val("Hb"),val("Hct"),100);
 derived.calculatedHct=val("RBC")!==null&&val("MCV")!==null?val("RBC")*val("MCV")/10:null;
 const consistency=[];
 for(const [key,expected] of [["MCV",derived.calculatedMCV],["MCH",derived.calculatedMCH],["MCHC",derived.calculatedMCHC],["Hct",derived.calculatedHct]]){
  const observed=val(key);if(observed!==null&&expected!==null)consistency.push({parameter:key,observed,expected,difference:observed-expected});
 }
 const flags=options.flags||{};
 for(const [key,message] of [["plateletClumps","Verify platelet clumping and count reliability."],["rbcFragments","Review recorded RBC fragment flag on smear."],["leftShift","Review immature granulocytes and differential."],["abnormalLymphocytes","Review abnormal lymphocyte flag with expert verification."]])if(flags[key]===true)warnings.push(message);
 const reviewFlags=[];
 const emit=(id,source,message,evidence)=>reviewFlags.push({id,source,message,evidence,requiresReview:true});
 if(flags.rbcFragments===true)emit("FRC_SCREEN","ICSH-2021","Analyzer fragment flag is a screening finding; verify by microscopy.",{origin:"analyzer"});
 const sch=options.schistocytes||{}, examined=number(sch.examined), found=number(sch.found);
 if(sch.examined!=null||sch.found!=null){
  if(!Number.isSafeInteger(examined)||!Number.isSafeInteger(found)||examined<1000||found>examined)emit("SCH_COUNT_QC","ICSH-2021","Verify quantitative count: at least 1000 RBCs and valid numerator.",{examined,found});
  else {
   const percent=100*found/examined;
   const limit=sch.population==="adult"||sch.population==="term-neonate"?1:sch.population==="preterm-neonate"?5:null;
   if(limit===null)emit("SCH_POPULATION","ICSH-2021","Specify population before applying reference limit.",{percent});
   else if(percent>limit)emit("SCH_ABOVE_REFERENCE","ICSH-2021",sch.population==="preterm-neonate"?"Above preterm reference limit; expert review.":"Above reference limit; assess possible TMA in clinical and morphology context.",{percent,limit,population:sch.population});
  }
 }
 // Candidate ISLH rules: analyzer inputs only; not manual differential results.
 const analyzer=options.analyzer||{}, abs=analyzer.absolute||{};
 const first=analyzer.firstTime||{};
 for(const [key,id,condition] of [["neut",17,v=>v<1||v>20],["eos",20,v=>v>2],["baso",21,v=>v>0.5],["nrbc",22,v=>v>0]]){
  const v=number(abs[key]);if(v!==null&&first[key]===true&&condition(v))emit("ISLH_"+id,"ISLH-2005","Candidate smear review criterion; validate locally.",{parameter:key,value:v,unit:"10^9/L",firstTime:true});
 }
 for(const [key,id] of [["plateletClumps",30],["rbcFragments",27],["wbcUnreliable",26],["leftShift",34],["nrbcFlag",40]]){
  if(flags[key]===true)emit("ISLH_"+id,"ISLH-2005",({30:"Check specimen for clotting and assess smear for platelet aggregates.",27:"Review smear for red cell fragments.",26:"Check specimen integrity and repeat analyzer measurement; investigate persistent flags.",34:"Apply laboratory left-shift SOP.",40:"Review smear and enumerate NRBC if confirmed; assess WBC correction."})[id],{origin:"analyzer",flag:key});
 }
 if(analyzer.differentialIncomplete===true)emit("ISLH_16","ISLH-2005","Perform manual differential and smear review.",{origin:"analyzer"});
 const morphology=options.morphology||{};
 // Translate actual HemoCount morphology IDs while preserving legacy API aliases.
 const icshGraded=["sphero","target","ellipto","sickle","aniso","micro","macro","hypo","polychrom","acantho","bite","blister","burr","contracted","oval","stomato","tear","oval_macro","hj","baso_stip","pappen","dohle","toxic_vac","toxic_gran","agranular","giant_plt",
 "spherocytes","targetCells","giantPlatelets","hypogranularNeutrophils","elliptocytes","sickleCells"];
 for(const [key,grade] of Object.entries(morphology)){
  if(icshGraded.includes(key)&&["1+","4+"].includes(grade))emit("MORPH_GRADE_REVIEW","ICSH-2015","Review grading against the laboratory morphology SOP; ICSH 2015 specifies moderate/many for this feature.",{key,grade});
 }
 return {comments,reviewFlags,indices,derived,consistency,facts,patterns,warnings,total,complete,differential,nrbcPer100:!invalid&&total>0&&Number.isSafeInteger(nrbc)?100*nrbc/total:null};
}
const api=Object.freeze({analyze,referenceIntervals,adultPreview,REFERENCE_SOURCE});if(typeof module==="object"&&module.exports)module.exports=api;else root.HemoSRE=api;
})(typeof globalThis!=="undefined"?globalThis:this);
