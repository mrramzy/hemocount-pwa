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
 const differential={};let total=0,invalid=false;
 for(const [k,v] of Object.entries(counts)){if(k==="nrbc")continue;const n=number(v);if(n===null||!Number.isSafeInteger(n)){invalid=true;continue;}total+=n;differential[k]={count:n};}
 if(invalid)warnings.push("Invalid differential count; derived values withheld.");
 const nrbc=number(counts.nrbc??0);
 const target=number(options.target);
 const complete=!invalid&&total>0&&target!==null&&target>0&&total>=target;
 if(!complete)warnings.push("Differential incomplete or target unavailable.");
 const wbc=facts.WBC.value;
 for(const d of Object.values(differential)){d.percent=!invalid&&total>0?100*d.count/total:null;d.absolute=complete&&options.wbcCorrected===true&&wbc!==null?wbc*d.count/total:null;}
 if(nrbc!==null&&nrbc>0)warnings.push("NRBC recorded; verify analyzer correction status.");
 if(number(counts.blast)>0||number(counts.abn_lym)>0)warnings.push("Recorded abnormal cells require expert review according to local SOP.");
 return {facts,patterns,warnings,total,complete,differential,nrbcPer100:!invalid&&total>0&&Number.isSafeInteger(nrbc)?100*nrbc/total:null};
}
const api=Object.freeze({analyze});if(typeof module==="object"&&module.exports)module.exports=api;else root.HemoSRE=api;
})(typeof globalThis!=="undefined"?globalThis:this);
