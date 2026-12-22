const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync(__dirname+'/mobile-shell.js','utf8');
const listeners={},btns=['counter','morphology','history'].map((id,i)=>({id,classList:{contains:()=>i===active},click:()=>{active=i;clicks++;}}));
let active=0,clicks=0,focused=false,modal=false,settings=false,time=1000,scrolls=0;
class MockElement{constructor(excluded=false,scrollable=false){this.excluded=excluded;this.scrollable=scrollable;this.parentElement=null;this.scrollWidth=scrollable?200:100;this.clientWidth=100;}closest(s){return s==='main .panel.active,.tabs'?this:this.excluded?this:null;}}
const doc={documentElement:{dataset:{theme:'dark'}},body:{classList:{contains:()=>focused}},querySelector:s=>s.includes('meta')?{}:s.includes('dialog')?modal:s.includes('header')?settings:null,querySelectorAll:()=>btns,addEventListener:(s,f)=>{(listeners[s]??=[]).push(f);}};
vm.runInNewContext(source,{document:doc,navigator:{userAgent:'Android'},localStorage:{getItem:()=>null},Element:MockElement,performance:{now:()=>time},getComputedStyle:e=>({overflowX:e.scrollable?'auto':'visible'}),window:{getSelection:()=>'',scrollTo:()=>scrolls++},innerWidth:320});
let suppressed=false;
function emit(n,props){for(const f of listeners[n]||[])f({isPrimary:true,button:0,pointerId:1,pointerType:'touch',cancelable:true,preventDefault:()=>{suppressed=true;},stopImmediatePropagation:()=>{},...props});}
function gesture(dx,dy,target=new MockElement(),duration=100,cancel=false,kind='touch'){emit('pointerdown',{target,clientX:150,clientY:150,pointerType:kind});emit('pointermove',{target,clientX:150+dx,clientY:150+dy,pointerType:kind});time+=duration;if(cancel)emit('pointercancel',{target});emit('pointerup',{target,clientX:150+dx,clientY:150+dy,pointerType:kind});}
gesture(-100,5);assert.equal(active,1);gesture(100,5,new MockElement(),100,false,'mouse');assert.equal(active,0);
suppressed=false;emit('click',{isTrusted:true,detail:1});assert.ok(suppressed);
gesture(-100,5,new MockElement(true));assert.equal(active,0);
gesture(-100,5,new MockElement(false,true));assert.equal(active,0);
gesture(-20,100);gesture(-50,0);gesture(-100,0,new MockElement(),1400);gesture(-100,0,new MockElement(),100,true);assert.equal(active,0);
focused=true;gesture(-100,0);focused=false;modal=true;gesture(-100,0);modal=false;settings=true;gesture(-100,0);settings=false;assert.equal(active,0);
gesture(100,0);assert.equal(active,0);
const wheel=(dx,dy=0)=>emit('wheel',{target:new MockElement(),deltaX:dx,deltaY:dy,deltaMode:0});
wheel(35);wheel(35);assert.equal(active,1);wheel(100);assert.equal(active,1);time+=300;wheel(-100);assert.equal(active,0);wheel(0,100);assert.equal(active,0);
gesture(-100,0);gesture(-100,0);gesture(-100,0);assert.equal(active,2);assert.equal(clicks,6);assert.equal(scrolls,6);
console.log('PASS touch and mouse pointer swipes, wheel bursts, suppression, blocked controls, scroll/focus/dialog guards');
