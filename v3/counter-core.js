/* Deterministic manual counting model. No network or clinical decision dependency. */
const CounterCore=(()=>{
const modes=['diff','plt','neub','retic','marrow','fluid','custom'];
const marrow=['Blast (unclassified)','Promyelocyte','Myelocyte','Metamyelocyte','Band','Segmented neutrophil','Eosinophil lineage','Basophil lineage','Erythroblast (all stages)','Lymphocyte','Monocyte','Plasma cell','Other hematopoietic','Myeloblast (classified)','Promonocyte','Mast cell','Lymphoblast (classified)'];
const fluid=['Neutrophil','Lymphocyte','Monocyte / macrophage','Eosinophil','Mesothelial','Other / atypical'];
const specimens=['Unspecified','CSF','Pleural','Ascitic / peritoneal','Synovial','Pericardial','Other'];
const goal=(v,d)=>integer(v)&&v>0?v:d;
const presets={w:[20,4],r:[200,.2],p:[100,1],c:[1,9],cr:[1,9]};
const integer=(n,max=99999)=>Number.isInteger(n)&&n>=0&&n<=max;
const number=(n,min,max,fallback)=>typeof n==='number'&&Number.isFinite(n)&&n>=min&&n<=max?n:fallback;
const list=(v,max)=>Array.isArray(v)?v.slice(0,max):[];
const sum=a=>a.reduce((x,y)=>x+y,0);
function tally(v,labels){const counts=labels.map((_,i)=>integer(v?.counts?.[i])?v.counts[i]:0); const remaining=counts.slice();const hits=list(v?.hits,100000).filter(i=>integer(i,labels.length-1)&&remaining[i]-->0);return {counts,hits,redo:list(v?.redo,100000).filter(i=>integer(i,labels.length-1))};}
// Field denominators include all RBC, including reticulocytes. Estimated fields remain labelled.
function cleanRetic(r){
 const t=tally(r,['Mature RBC','Reticulocyte']);
 const fields=list(r.fields,500).filter(f=>f&&integer(f.total)&&f.total>0&&integer(f.retics,f.total)).map(f=>({total:f.total,retics:f.retics,estimated:f.estimated===true}));
 const method=r.method==='direct'||r.method==='field'?r.method:sum(t.counts)>0?'direct':'field';
 const typical=integer(r.typical)&&r.typical>0?r.typical:200;
 return {...t,method,fields,typical,estimated:r.estimated===true,fieldTotal:integer(r.fieldTotal)&&r.fieldTotal>0?r.fieldTotal:null,current:integer(r.current)?r.current:0,rbc:number(r.rbc,0,30,null),goal:goal(r.goal,1000)};
}
function recordReticField(r){
 const total=r.estimated?r.typical:r.fieldTotal;
 if(r.method!=='field'||r.fields.length>=500||!integer(total)||total<1||!integer(r.current,total))return false;
 r.fields.push({total,retics:r.current,estimated:r.estimated});r.fieldTotal=null;r.current=0;return true;
}
function undoReticField(r){
 if(r.current||r.fieldTotal!==null||!r.fields.length)return false;
 const f=r.fields.pop();r.estimated=f.estimated;if(f.estimated)r.typical=f.total;else r.fieldTotal=f.total;r.current=f.retics;return true;
}
function reticHasData(r){return !!(sum(r.counts)||r.fields.length||r.current||r.fieldTotal!==null);}
function clean(v={}){
 const p=v?.plt||{}, n=v?.neub||{}, r=v?.retic||{};
 const custom=list(v?.custom?.labels,24).filter(x=>typeof x==='string'&&x.trim()).map(x=>x.trim().slice(0,48));
 const labels=custom.length?custom:['Cell A','Cell B','Cell C'];
 const chambers={};for(const [k,[d,a]] of Object.entries(presets)){const x=n[k]||{};const ix=k==='r'?[0,4,12,20,24]:k==='w'?[0,2,6,8]:k==='p'?[4]:[0,1,2,3,4,5,6,7,8];const size=k==='r'?25:9;chambers[k]={dilution:number(x.dilution,1,100000,d),depth:number(x.depth,.001,1,.1),sides:x.sides===1?1:2,limit:number(x.limit,0,100,null),data:[0,1].map(s=>Array.from({length:size},(_,i)=>integer(x.data?.[s]?.[i])?x.data[s][i]:null)),selected:[0,1].map(s=>Array.isArray(x.selected?.[s])?[...new Set(x.selected[s].filter(i=>integer(i,size-1)))]:ix.slice())};}
 return {mode:modes.includes(v?.mode)?v.mode:'diff',plt:{fields:list(p.fields,200).filter(x=>integer(x)),current:integer(p.current)?p.current:0,goal:integer(p.goal,200)&&p.goal>0?p.goal:10,factor:number(p.factor,1,1000000,20000),fn:number(p.fn,1,40,22),objective:number(p.objective,1,200,100),validated:p.validated===true,clumps:p.clumps===true},neub:{type:Object.hasOwn(presets,n.type)?n.type:'w',...chambers},retic:cleanRetic(r),marrow:{...tally(v?.marrow,marrow),goal:goal(v?.marrow?.goal,500)},fluid:{...tally(v?.fluid,fluid),goal:goal(v?.fluid?.goal,100),specimen:specimens.includes(v?.fluid?.specimen)?v.fluid.specimen:specimens[0]},custom:{labels,...tally(v?.custom,labels),goal:goal(v?.custom?.goal,100)}};
}
function plate(p){const total=sum(p.fields),avg=p.fields.length?total/p.fields.length:null;return {total,avg,estimate:avg===null||p.clumps||p.fields.length<p.goal?null:avg*p.factor};}
function neub(k,n){const unit=k==='r'?.04:1;const sides=[0,1].slice(0,n.sides).map(s=>{const ids=n.selected[s];const complete=ids.length>0&&ids.every(i=>integer(n.data[s][i]));const cells=sum(ids.map(i=>n.data[s][i]??0)),area=ids.length*unit;return {complete,cells,area,value:complete?cells*n.dilution/(area*n.depth):null};});const complete=sides.every(s=>s.complete),cells=sum(sides.map(s=>s.cells)),area=sum(sides.map(s=>s.area));const a=sides[0].value,b=sides[1]?.value;const disagreement=n.sides===2&&complete?(a+b===0?0:Math.abs(a-b)/((a+b)/2)*100):null;return {sides,area,cells,disagreement,estimate:complete?cells*n.dilution/(area*n.depth):null,review:disagreement!==null&&n.limit!==null&&disagreement>n.limit};}
function retic(r){const field=r.method==='field',total=field?sum(r.fields.map(f=>f.total)):sum(r.counts),count=field?sum(r.fields.map(f=>f.retics)):r.counts[1];return {total,count,estimated:field&&r.fields.some(f=>f.estimated),pct:total?100*count/total:null,absolute:total&&r.rbc!==null?r.rbc*1000*count/total:null};}
// ICSH Lee et al. 2008: granulocytes and monocytes and their precursors / all erythroblasts.
function marrowRatio(t){const c=t.counts;return c[0]>0||c[12]>0||!c[8]?null:(sum(c.slice(1,8))+c[10]+c[13]+c[14])/c[8];}
function hit(t,i){if(!integer(i,t.counts.length-1)||t.counts[i]>=99999)return;t.counts[i]++;t.hits.push(i);t.redo=[];}
function undo(t){const i=t.hits.pop();if(i!==undefined&&t.counts[i]>0){t.counts[i]--;t.redo.push(i);}}
function redo(t){const i=t.redo.pop();if(i!==undefined&&t.counts[i]<99999){t.counts[i]++;t.hits.push(i);}}
function hasData(m){return !!(m.plt.fields.length||m.plt.current||Object.keys(presets).some(k=>m.neub[k].data.some(s=>s.some(x=>x!==null)))||reticHasData(m.retic)||['marrow','fluid','custom'].some(k=>sum(m[k].counts)));}
const fmt=n=>n===null?'—':n.toLocaleString('en-US',{maximumFractionDigits:2});
function report(m){const lines=[];const p=m.plt,a=plate(p);if(p.fields.length||p.current){lines.push('[PLATELET SMEAR ESTIMATE]',`Fields: ${p.fields.length}/${p.goal}; recorded: ${p.fields.join(', ')}; pending field: ${p.current}`,`Mean: ${fmt(a.avg)}; factor: ${p.factor}/µL (${p.validated?'operator confirms local validation':'illustrative preset — NOT locally validated'})`,p.clumps?'Clumps present — estimate withheld':a.estimate===null?'Incomplete — estimate withheld':`Estimated PLT: ${fmt(a.estimate/1000)} ×10⁹/L`);}
 for(const k of Object.keys(presets)){const n=m.neub[k];if(n.data.some(s=>s.some(x=>x!==null))){const z=neub(k,n);lines.push('[NEUBAUER '+k.toUpperCase()+']',`Area: ${z.area} mm²; depth: ${n.depth} mm; dilution: ${n.dilution}; count: ${z.cells}; chambers: ${n.sides}`,`Result: ${z.review?'withheld — chamber disagreement exceeds local limit':fmt(z.estimate)+' /µL'}`,z.disagreement===null?'':`Chamber difference (relative to mean): ${fmt(z.disagreement)}%; ${n.limit===null?'no local limit configured':'limit '+n.limit+'%'}`);}}
 const t=m.retic,r=retic(t);if(reticHasData(t))lines.push('[RETICULOCYTES]',t.method==='field'?'Field method · '+t.fields.length+' recorded fields; denominators include reticulocytes':'Direct cell tally',`RBC: ${r.total}/${t.goal}; retic: ${r.count}; ${fmt(r.pct)}%; absolute ${fmt(r.absolute)} ×10³/µL`,r.estimated?'APPROXIMATE — estimated denominator used; verify local SOP before release':'',t.method==='field'?`Fields (retic/total RBC): ${t.fields.map(f=>f.retics+'/'+f.total+(f.estimated?' approx.':'')).join(', ')}`:'',t.method==='field'&&(t.current||t.fieldTotal!==null)?'Pending field excluded from result — record before release':'',r.total<t.goal?'Incomplete — verify count target':'Review before release');
 for(const [k,l] of [['marrow',marrow],['fluid',fluid],['custom',m.custom.labels]]){const t=m[k],total=sum(t.counts);if(total){lines.push('['+k.toUpperCase()+' TALLY]',k==='fluid'?'Specimen: '+t.specimen:'',`Total: ${total}/${t.goal}`,total<t.goal?'Incomplete count target — review before release':'',...l.map((name,i)=>name+': '+t.counts[i]+' ('+fmt(t.counts[i]*100/total)+'%)'));if(k==='marrow')lines.push('M:E (ICSH definition): '+fmt(marrowRatio(t))+(marrowRatio(t)===null?' — unavailable: unclassified cells or no erythroblasts':' — review lineage, specimen and SOP'));}}
 return lines.filter(Boolean);}
return {clean,plate,neub,retic,reticHasData,recordReticField,undoReticField,marrowRatio,hit,undo,redo,hasData,report,fmt,sum,integer,modes,marrow,fluid,specimens,presets};})();
if(typeof module!=='undefined')module.exports=CounterCore;
