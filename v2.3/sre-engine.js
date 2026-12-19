/* Pure offline CBC facts. No diagnosis or default clinical cutoffs. */
(function(root){
"use strict";
function number(v){return (typeof v==="number" || (typeof v==="string" && v.trim()!=="")) && Number.isFinite(Number(v)) && Number(v)>=0 ? Number(v):null;}
function analyze(cbc={},counts={},options={}){
 const facts={}, warnings=[], patterns=[];
 for(const key of ["WBC","RBC","Hb","Hct","MCV","MCH","MCHC","RDW","PLT"]){
  const item=cbc[key]||{},v=number(item.value),lo=number(item.low),hi=number(item.high);
  const valid=lo!==null&&hi!==null&&hi>lo;
  facts[key]={value:v,status:v===null?"missing":!valid?"unknown":v<lo?"low":v>hi?"high":"within"};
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
 for(const [key,grade] of Object.entries(morphology)){
  if(["spherocytes","targetCells","giantPlatelets","hypogranularNeutrophils","elliptocytes","sickleCells"].includes(key)&&grade==="1+")emit("MORPH_GRADE_REVIEW","ICSH-2015","Review grading against the laboratory morphology SOP; ICSH uses moderate/many for this feature.",{key,grade});
 }
 return {reviewFlags,derived,consistency,facts,patterns,warnings,total,complete,differential,nrbcPer100:!invalid&&total>0&&Number.isSafeInteger(nrbc)?100*nrbc/total:null};
}
const api=Object.freeze({analyze});if(typeof module==="object"&&module.exports)module.exports=api;else root.HemoSRE=api;
})(typeof globalThis!=="undefined"?globalThis:this);
