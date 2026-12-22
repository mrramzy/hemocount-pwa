/* Mobile PWA shell: restore theme before first paint and retain rapid taps. */
const HemoMobileShell=(()=>{
 const root=document.documentElement,themeMeta=document.querySelector('meta[name="theme-color"]');
 function syncTheme(){themeMeta.content=root.dataset.theme==='light'?'#f8fafc':'#0f172a';}
 try{const saved=localStorage.getItem('hemo_theme');if(saved==='light'||saved==='dark')root.dataset.theme=saved;}catch{}
 syncTheme();
 // Older iOS WebKit versions may still recognize double-tap-to-zoom despite
 // touch-action: manipulation. Cancel only a second nearby, stationary,
 // single-finger tap, then dispatch its click so the count is not lost.
 const iOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 if(iOS){
   let start=null,last=null;
   const within=(a,b,d)=>Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)<=d;
   const clear=()=>{start=null;last=null;};
   const editable=el=>el instanceof Element&&el.closest('input,textarea,select,[contenteditable]:not([contenteditable="false"])');
   document.addEventListener('touchstart',e=>{
     if(e.touches.length!==1||editable(e.target)){clear();return;}
     const p=e.touches[0];start={clientX:p.clientX,clientY:p.clientY,time:performance.now(),id:p.identifier};
   },{passive:true,capture:true});
   document.addEventListener('touchmove',e=>{
     if(!start||e.touches.length!==1||!within(e.touches[0],start,12))clear();
   },{passive:true,capture:true});
   document.addEventListener('touchcancel',clear,{passive:true,capture:true});
   document.addEventListener('touchend',e=>{
     const t=e.changedTouches[0],now=performance.now(),s=start;start=null;
     if(!s||!t||e.touches.length||e.changedTouches.length!==1||t.identifier!==s.id||now-s.time>350||!within(s,t,12)||editable(e.target)){last=null;return;}
     const previous=last;last={clientX:t.clientX,clientY:t.clientY,time:now};
     if(!previous||now-previous.time>320||!within(previous,t,28)||!e.cancelable)return;
     e.preventDefault();
     // Use the actual control (e.g. the minus button inside a cell), not the
     // enclosing count card. No click on a blank surface. Native inputs are exempt.
     const control=e.target instanceof Element&&e.target.closest('button,summary,a[href],label,.cell-card,.grouped-card,[role="button"]');
     if(control instanceof HTMLElement&&!control.matches(':disabled'))control.click();
   },{passive:false,capture:true});
 }
 return {syncTheme};
})();

// Separate native touch, mouse and trackpad navigation. iOS/WebKit can cancel a
// pointer sequence when it claims scrolling; use cancelable touchmove for touch.
// Only a clearly horizontal, single-contact gesture owns navigation.
(()=>{
 const excluded='a,input,select,textarea,label,dialog,[contenteditable],[role="slider"],[role="listbox"],.counter-expand,.counter-alert-list,canvas';
 let pointer=null,touch=null,suppressUntil=0,lastWheel=0,wheelTotal=0,wheelLocked=false,dragPanel=null;
 const activePanel=()=>document.querySelector('main .panel.active');
 const tabButtons=()=>[...document.querySelectorAll('.tabs button[data-tab]')];
 const blocked=()=>document.body.classList.contains('counter-focus')||document.querySelector('dialog[open]')||document.querySelector('header.settings-open');
 const allowed=el=>{
   if(blocked()||!(el instanceof Element)||!el.closest('main .panel.active,.tabs,main')||el.closest(excluded))return false;
   for(let n=el;n&&n!==document.body;n=n.parentElement){
     const style=getComputedStyle(n);
     if(/auto|scroll/.test(style.overflowX)&&n.scrollWidth>n.clientWidth+2)return false;
   }
   return true;
 };
 const direction=(dx)=>dx<0?1:-1;
 function canNavigate(dir){const buttons=tabButtons(),i=buttons.findIndex(b=>b.classList.contains('active'));return i>=0&&!!buttons[i+dir];}
 function stopPreview(){if(dragPanel){dragPanel.classList.remove('swipe-tracking');dragPanel.style.removeProperty('--hemo-swipe-offset');dragPanel=null;}}
 function preview(dx){
   const panel=activePanel();if(!panel)return;
   if(dragPanel!==panel){stopPreview();dragPanel=panel;}
   // A restrained rubber-band preview avoids moving controls far from the finger.
   const limit=canNavigate(direction(dx))?24:8;
   panel.style.setProperty('--hemo-swipe-offset',Math.max(-limit,Math.min(limit,dx*.24))+'px');
   panel.classList.add('swipe-tracking');
 }
 function navigate(dir){
   const buttons=tabButtons(),i=buttons.findIndex(b=>b.classList.contains('active')),next=buttons[i+dir];
   if(i<0||!next)return false;
   stopPreview();next.click();window.scrollTo({top:0,behavior:'auto'});
   const panel=activePanel();if(panel){panel.classList.remove('swipe-enter');panel.style.setProperty('--hemo-swipe-enter',dir>0?'18px':'-18px');void panel.offsetWidth;panel.classList.add('swipe-enter');}
   return true;
 }
 // Use a small direction lock; a normal vertical scroll and pinch remain native.
 function classify(s,dx,dy){
   if(s.axis)return s.axis;
   const x=Math.abs(dx),y=Math.abs(dy);
   if(x>=10&&x>=1.15*y)s.axis='x';
   else if(y>=12&&y>=1.2*x)s.axis='y';
   else if(Math.max(x,y)>=28)s.axis=x>y*1.08?'x':'y';
   return s.axis;
 }
 function qualifies(s,dx,dy,now){
   const x=Math.abs(dx),y=Math.abs(dy),elapsed=Math.max(1,now-s.time);
   // 36–48 CSS px depending on viewport, or a deliberate short, quick flick.
   const distance=Math.max(36,Math.min(48,innerWidth*.10));
   return s.axis==='x'&&x>=y*1.08&&(x>=distance||(x>=25&&elapsed<=260&&x/elapsed>=.13));
 }
 function cancelTouch(){touch=null;stopPreview();}
 document.addEventListener('touchstart',e=>{
   cancelTouch();suppressUntil=0;
   if(e.touches.length!==1||!allowed(e.target))return;
   const p=e.touches[0];touch={id:p.identifier,x:p.clientX,y:p.clientY,time:performance.now(),axis:null};
 },{capture:true,passive:true});
 document.addEventListener('touchmove',e=>{
   const s=touch;if(!s)return;
   if(e.touches.length!==1||blocked()){cancelTouch();return;}
   const p=e.touches[0];if(p.identifier!==s.id){cancelTouch();return;}
   const dx=p.clientX-s.x,dy=p.clientY-s.y;
   if(classify(s,dx,dy)!=='x')return;
   // If native scroll already owns the motion, do not steal it mid-scroll.
   if(!e.cancelable){cancelTouch();return;}
   e.preventDefault();preview(dx);
 },{capture:true,passive:false});
 document.addEventListener('touchend',e=>{
   const s=touch,p=e.changedTouches[0];cancelTouch();
   if(!s||!p||p.identifier!==s.id||e.touches.length||e.changedTouches.length!==1||blocked())return;
   const dx=p.clientX-s.x,dy=p.clientY-s.y,now=performance.now();
   if(classify(s,dx,dy)!=='x')return;
   // No count is allowed after even a partially completed horizontal drag.
   if(Math.abs(dx)>=10){suppressUntil=now+550;if(e.cancelable)e.preventDefault();}
   if(qualifies(s,dx,dy,now))navigate(direction(dx));
 },{capture:true,passive:false});
 document.addEventListener('touchcancel',cancelTouch,{capture:true,passive:true});
 // Touch has its own event path: never process the same gesture twice.
 document.addEventListener('pointerdown',e=>{
   if(e.pointerType==='touch')return;
   pointer=null;suppressUntil=0;
   if(!e.isPrimary||e.button!==0||!allowed(e.target))return;
   pointer={id:e.pointerId,x:e.clientX,y:e.clientY,time:performance.now(),axis:null,selection:String(window.getSelection())};
 },true);
 document.addEventListener('pointermove',e=>{
   if(e.pointerType==='touch'||!pointer||e.pointerId!==pointer.id)return;
   const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;
   if(classify(pointer,dx,dy)==='x'&&e.cancelable)e.preventDefault();
 },{capture:true,passive:false});
 document.addEventListener('pointercancel',e=>{if(e.pointerType!=='touch')pointer=null;},true);
 document.addEventListener('pointerup',e=>{
   if(e.pointerType==='touch')return;
   const s=pointer;pointer=null;if(!s||e.pointerId!==s.id||blocked())return;
   const dx=e.clientX-s.x,dy=e.clientY-s.y,now=performance.now();
   if(Math.hypot(dx,dy)>14)suppressUntil=now+550;
   classify(s,dx,dy);if(!qualifies(s,dx,dy,now))return;
   if(String(window.getSelection()).trim()&&String(window.getSelection())!==s.selection)return;
   if(e.cancelable)e.preventDefault();navigate(direction(dx));
 },true);
 document.addEventListener('click',e=>{
   if(e.isTrusted&&e.detail!==0&&performance.now()<suppressUntil){e.preventDefault();e.stopImmediatePropagation();suppressUntil=0;}
 },true);
 document.addEventListener('wheel',e=>{
   if(e.ctrlKey||e.metaKey||!allowed(e.target)||Math.abs(e.deltaX)<1.5*Math.abs(e.deltaY)||!e.deltaX)return;
   const now=performance.now();if(now-lastWheel>220){wheelTotal=0;wheelLocked=false;}lastWheel=now;
   if(e.cancelable)e.preventDefault();if(wheelLocked)return;
   wheelTotal+=e.deltaX*(e.deltaMode===1?16:e.deltaMode===2?innerWidth:1);
   if(Math.abs(wheelTotal)>=45){wheelLocked=true;navigate(wheelTotal>0?1:-1);}
 },{passive:false,capture:true});
 document.addEventListener('animationend',e=>{if(e.animationName==='hemo-swipe-enter'&&e.target instanceof Element)e.target.classList.remove('swipe-enter');},true);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelTouch();pointer=null;suppressUntil=0;}},true);
})();
