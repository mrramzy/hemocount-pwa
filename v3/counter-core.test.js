const assert=require("node:assert/strict"),C=require("./counter-core.js");
const m=C.clean();
assert.equal(m.plt.goal,10);assert.equal(m.plt.factor,20000);assert.equal(m.plt.validated,false);
m.plt.fields=[12,12,12,12,12,12,12,12,12,12];assert.equal(C.plate(m.plt).estimate,240000);
m.plt.clumps=true;assert.equal(C.plate(m.plt).estimate,null);m.plt.clumps=false;m.plt.fields.pop();assert.equal(C.plate(m.plt).estimate,null);
m.plt.fields=Array(10).fill(0);assert.equal(C.plate(m.plt).estimate,0);
for(const [type,n,expected] of [["w",10,2000],["r",100,5000000],["p",200,200000],["c",2,20]]){
 const a=m.neub[type];assert.equal(C.neub(type,a).estimate,null);
 for(let s=0;s<2;s++)for(const i of a.selected[s])a.data[s][i]=n;
 assert.ok(Math.abs(C.neub(type,a).estimate-expected)<.0001,type);
 assert.equal(C.neub(type,a).disagreement,0);
 a.data[1][a.selected[1][0]]=n*10;a.limit=1;assert.equal(C.neub(type,a).review,true);
}
m.retic.method="direct";for(let i=0;i<98;i++)C.hit(m.retic,0);for(let i=0;i<2;i++)C.hit(m.retic,1);m.retic.rbc=5;
assert.equal(C.retic(m.retic).pct,2);assert.equal(C.retic(m.retic).absolute,100);
C.undo(m.retic);assert.equal(m.retic.counts[1],1);C.redo(m.retic);assert.equal(m.retic.counts[1],2);
m.marrow.counts[1]=10;m.marrow.counts[10]=4;m.marrow.counts[13]=2;m.marrow.counts[14]=4;m.marrow.counts[8]=10;assert.equal(C.marrowRatio(m.marrow),2);m.marrow.counts[0]=1;assert.equal(C.marrowRatio(m.marrow),null);m.marrow.counts[0]=0;
const back=C.clean(JSON.parse(JSON.stringify(m)));assert.deepEqual(back,m);
assert.equal(C.clean({plt:{factor:-1,fields:[-1,0,2,3.5]}}).plt.factor,20000);
assert.deepEqual(C.clean({plt:{fields:[-1,0,2,3.5]}}).plt.fields,[0,2]);
assert.ok(C.report(m).join("\n").includes("Estimated PLT: 0"));assert.ok(C.hasData(m));
assert.equal(C.hasData(C.clean()),false);
console.log("PASS: platelet estimates incl. zero/incomplete/clumps, WBC/RBC/PLT/CSF area/dilution, chamber agreement gate, retic % and absolute, undo/redo, round-trip and invalid input normalization.");

const field=C.clean().retic;assert.equal(field.method,"field");
for(const [total,retics] of [[200,6],[199,7],[205,6],[196,7],[202,6]]){field.fieldTotal=total;field.current=retics;assert.ok(C.recordReticField(field));}
assert.equal(C.retic(field).total,1002);assert.equal(C.retic(field).count,32);assert.ok(Math.abs(C.retic(field).pct-3200/1002)<1e-10);
assert.ok(C.undoReticField(field));assert.equal(field.fieldTotal,202);assert.equal(field.current,6);assert.ok(C.recordReticField(field));
field.fieldTotal=2;field.current=3;assert.equal(C.recordReticField(field),false);field.current=0;field.fieldTotal=null;field.estimated=true;field.typical=200;field.current=7;assert.ok(C.recordReticField(field));assert.equal(C.retic(field).estimated,true);assert.match(C.report(C.clean({retic:field})).join("\n"),/APPROXIMATE/);
assert.equal(C.clean({retic:{counts:[98,2]}}).retic.method,"direct");assert.equal(C.retic(C.clean({retic:{counts:[98,2]}}).retic).pct,2);
assert.deepEqual(C.clean({retic:field}).retic,field);assert.ok(C.hasData(C.clean({retic:{fieldTotal:200}})));
console.log("PASS field retics: actual denominator, estimate flag, undo, invalid field rejection, migration and persistence");
