const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync(__dirname+'/mobile-shell.js','utf8');
const listeners={},btns=['counter','morphology','history'].map((id,i)=>({id,classList:{contains:()=>i===active},click:()=>{active=i;clicks++;}}));
let active=0,clicks=0,focused=false,modal=false,settings=false,time=0,scrolls=0;
class MockElement{constructor(excluded=false,scrollable=false){this.excluded=excluded;this.scrollable=scrollable;this.parentElement=null;this.scrollWidth=scrollable?200:100;this.clientWidth=100;}closest(s){return s==='main .panel.active'?this:this.excluded?this:null;}}
const doc={documentElement:{dataset:{theme:'dark'}},body:{classList:{contains:()=>focused}},querySelector:s=>s.includes('meta')?{}:s.includes('dialog')?modal:s.includes('header')?settings:null,querySelectorAll:()=>btns,addEventListener:(s,f)=>{(listeners[s]??=[]).push(f);}};
vm.runInNewContext(source,{document:doc,navigator:{userAgent:'Android'},localStorage:{getItem:()=>null},Element:MockElement,performance:{now:()=>time},getComputedStyle:e=>({overflowX:e.scrollable?'auto':'visible'}),window:{getSelection:()=>'',scrollTo:()=>scrolls++}});
function gesture(dx,dy,target=new MockElement(),duration=100,cancel=false){const t=(x,y)=>({identifier:1,clientX:x,clientY:y});const emit=(n,ts,cs)=>{for(const f of listeners[n]||[])f({target,touches:ts,changedTouches:cs,cancelable:true,preventDefault:()=>{}});};emit('touchstart',[t(150,150)],[t(150,150)]);emit('touchmove',[t(150+dx,150+dy)],[t(150+dx,150+dy)]);time+=duration;if(cancel)emit('touchcancel',[],[]);emit('touchend',[],[t(150+dx,150+dy)]);}
gesture(-100,5);assert.equal(active,1);gesture(100,5);assert.equal(active,0);
gesture(-100,5,new MockElement(true));assert.equal(active,0);
gesture(-100,5,new MockElement(false,true));assert.equal(active,0);
gesture(-20,100);gesture(-50,0);gesture(-100,0,new MockElement(),900);gesture(-100,0,new MockElement(),100,true);assert.equal(active,0);
focused=true;gesture(-100,0);focused=false;modal=true;gesture(-100,0);modal=false;settings=true;gesture(-100,0);settings=false;assert.equal(active,0);
gesture(100,0);assert.equal(active,0);gesture(-100,0);gesture(-100,0);gesture(-100,0);assert.equal(active,2);assert.equal(clicks,4);assert.equal(scrolls,4);
console.log('PASS swipe direction, boundaries, controls, scrollable children, vertical and slow/cancelled gestures, focus and dialogs');
