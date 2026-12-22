const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync(__dirname+'/mobile-shell.js','utf8');
const listeners={},btns=['counter','morphology','history'].map((id,i)=>({id,classList:{contains:()=>i===active},click:()=>{active=i;clicks++;}}));
let active=0,clicks=0,focused=false,modal=false,settings=false,time=1000,scrolls=0;
class MockElement{constructor(excluded=false,scrollable=false){this.excluded=excluded;this.scrollable=scrollable;this.parentElement=null;this.scrollWidth=scrollable?200:100;this.clientWidth=100;}closest(s){return s==='main .panel.active,.tabs,main'?this:this.excluded?this:null;}}
const doc={documentElement:{dataset:{theme:'dark'}},body:{classList:{contains:()=>focused}},querySelector:s=>s.includes('meta')?{}:s.includes('dialog')?modal:s.includes('header')?settings:null,querySelectorAll:()=>btns,addEventListener:(s,f)=>{(listeners[s]??=[]).push(f);}};
vm.runInNewContext(source,{document:doc,navigator:{userAgent:'Android'},localStorage:{getItem:()=>null},Element:MockElement,performance:{now:()=>time},getComputedStyle:e=>({overflowX:e.scrollable?'auto':'visible'}),window:{getSelection:()=>'',scrollTo:()=>scrolls++},innerWidth:320});
let suppressed=false;
function emit(n,props){for(const f of listeners[n]||[])f({isPrimary:true,button:0,pointerId:1,pointerType:'mouse',cancelable:true,preventDefault:()=>{suppressed=true;},stopImmediatePropagation:()=>{},...props});}
const point=(x,y,id=1)=>({identifier:id,clientX:150+x,clientY:150+y});
function gesture(dx,dy,target=new MockElement(),duration=160,kind='touch',cancel=false){
 if(kind==='mouse'){emit('pointerdown',{target,clientX:150,clientY:150});emit('pointermove',{target,clientX:150+dx,clientY:150+dy});time+=duration;if(cancel)emit('pointercancel',{target});emit('pointerup',{target,clientX:150+dx,clientY:150+dy});return;}
 emit('touchstart',{target,touches:[point(0,0)]});for(let i=1;i<=5;i++){time+=duration/5;emit('touchmove',{target,touches:[point(dx*i/5,dy*i/5)]});}if(cancel)emit('touchcancel',{target});emit('touchend',{target,touches:[],changedTouches:[point(dx,dy)]});
}
gesture(-42,10);assert.equal(active,1,'moderate short diagonal drag');gesture(100,5,new MockElement(),100,'mouse');assert.equal(active,0);
suppressed=false;emit('click',{isTrusted:true,detail:1});assert.ok(suppressed);
gesture(-100,5,new MockElement(true));assert.equal(active,0);
gesture(-100,5,new MockElement(false,true));assert.equal(active,0);
gesture(-20,100);gesture(-17,0);gesture(-100,0,new MockElement(),100,'touch',true);assert.equal(active,0);
focused=true;gesture(-100,0);focused=false;modal=true;gesture(-100,0);modal=false;settings=true;gesture(-100,0);settings=false;assert.equal(active,0);
gesture(-27,5,new MockElement(),130);assert.equal(active,1,'quick flick');gesture(44,10,new MockElement(),1500);assert.equal(active,0,'slow deliberate drag');
gesture(-27,0,new MockElement(),600);assert.equal(active,0,'short slow drag cancels');
const target=new MockElement();emit('touchstart',{target,touches:[point(0,0)]});emit('touchmove',{target,touches:[point(-15,0),point(20,0,2)]});emit('touchend',{target,touches:[],changedTouches:[point(-100,0)]});assert.equal(active,0,'pinch never switches tab');
emit('touchstart',{target,touches:[point(0,0)]});emit('touchmove',{target,touches:[point(-20,0)],cancelable:false});emit('touchend',{target,touches:[],changedTouches:[point(-100,0)]});assert.equal(active,0,'native scroll ownership not stolen');
gesture(100,0);assert.equal(active,0);
const wheel=(dx,dy=0)=>emit('wheel',{target:new MockElement(),deltaX:dx,deltaY:dy,deltaMode:0});
wheel(25);wheel(25);assert.equal(active,1);wheel(100);assert.equal(active,1);time+=300;wheel(-100);assert.equal(active,0);wheel(0,100);assert.equal(active,0);
gesture(-100,0);gesture(-100,0);gesture(-100,0);assert.equal(active,2);assert.equal(clicks,8);assert.equal(scrolls,8);
console.log('PASS native-touch path: short flicks, slow and diagonal swipes, mouse/wheel, vertical/pinch/native-scroll guards, no wrap or accidental click');
