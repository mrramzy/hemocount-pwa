"use strict";
const assert=require("node:assert/strict"),c=require("./clinical-guides.js");
let n=0;const eq=(a,b)=>{assert.deepEqual(a,b);n++};
for(const [id,r] of Object.entries(c.rules)){
 const adequate=r.kind!=="RBC",g=f=>c.grade(id,f,1000,adequate);
 eq(g(0).grade,null);eq(g(r.min*10).grade,"2+");eq(g(r.upper*10).grade,"2+");eq(g(r.upper*10+1).grade,"3+");eq(g(r.min*10-1).grade,id==="schisto"?"1+":"Present");eq(g(1001).status,"invalid");
}
eq(c.grade("micro",250,1000).grade,"3+");
eq(c.grade("micro",100,999).status,"insufficient");
eq(c.grade("micro",null,1000).status,"invalid");
eq(c.grade("micro",0,0).status,"invalid");
eq(c.grade("micro",2.5,1000).status,"invalid");
eq(c.grade("dohle",10,100).status,"insufficient");
eq(c.grade("pencil",100,1000).status,"unsupported");
const ev={micro:{scheme:"ICSH2015",found:250,examined:1000,adequate:false}};
eq(c.cleanEvidence(ev,{micro:"3+"}),ev);eq(c.cleanEvidence(ev,{micro:"1+"}),{});
eq(c.evidenceText("micro",ev.micro,"3+")," (250/1000 = 25%; ICSH 2015)");
const bacterial={population:"adult",wbc:450,rbc:10,protein:180,glucose:25,blood:100,neut:90,lymph:8,other:2,paired:true};
eq(c.csf(bacterial).flags,["bacterial"]);eq(c.csf(bacterial).ratio,.25);
eq(c.csf({...bacterial,population:"other"}).flags,[]);eq(c.csf({...bacterial,paired:false}).flags,[]);
eq(c.csf({...bacterial,neut:89}).errors,["diff"]);eq(c.csf({...bacterial,blood:0}).errors,["blood"]);
eq(c.csf({...bacterial,wbc:0}).errors,["zeroDiff"]);eq(c.csf({...bacterial,neut:""}).flags,[]);
eq(c.csf({...bacterial,neut:10,lymph:88}).comments.includes("lymphLow"),true);
eq(c.csf({...bacterial,glucose:65,neut:10,lymph:88,protein:55}).comments.includes("viralPossible"),true);
eq(c.csf({gram:"seen"}).flags,["gram"]);eq(c.csf({}).values,{});
eq(c.csf({population:"adult",wbc:5,protein:45,rbc:5}).comments.includes("wbcHigh"),false);
eq(c.csf({population:"adult",wbc:6,protein:46,rbc:6}).comments.includes("wbcHigh"),true);
console.log(n+" clinical guide assertions passed");
