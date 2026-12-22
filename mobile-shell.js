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

// Pointer and trackpad navigation. Native touch-action preserves vertical scroll
// and pinch zoom, while a deliberate horizontal drag (including on a cell card)
// suppresses the following trusted click instead of accidentally counting a cell.
(()=>{
 const excluded='a,input,select,textarea,label,dialog,[contenteditable],[role="slider"],[role="listbox"],.counter-expand,.counter-alert-list,canvas';
 let start=null,suppressUntil=0,lastWheel=0,wheelTotal=0,wheelLocked=false;
 const clear=()=>{start=null;};
 const allowed=el=>{
   if(document.body.classList.contains('counter-focus')||document.querySelector('dialog[open]')||document.querySelector('header.settings-open'))return false;
   if(!(el instanceof Element)||!el.closest('main .panel.active,.tabs')||el.closest(excluded))return false;
   for(let n=el;n&&n!==document.body;n=n.parentElement){
     const style=getComputedStyle(n);
     if(/auto|scroll/.test(style.overflowX)&&n.scrollWidth>n.clientWidth+2)return false;
   }
   return true;
 };
 function navigate(direction){
   const buttons=[...document.querySelectorAll('.tabs button[data-tab]')],i=buttons.findIndex(b=>b.classList.contains('active')),next=buttons[i+direction];
   if(i<0||!next)return false;
   next.click();window.scrollTo({top:0,behavior:'auto'});return true;
 }
 document.addEventListener('pointerdown',e=>{
   if(!e.isPrimary){clear();return;}
   clear();suppressUntil=0;
   if(e.button!==0||!allowed(e.target))return;
   start={id:e.pointerId,x:e.clientX,y:e.clientY,time:performance.now(),kind:e.pointerType,selection:String(window.getSelection()),horizontal:false,moved:false};
 },true);
 document.addEventListener('pointermove',e=>{
   if(!start||e.pointerId!==start.id)return;
   const dx=Math.abs(e.clientX-start.x),dy=Math.abs(e.clientY-start.y);
   if(dx>14||dy>14)start.moved=true;
   if(!start.horizontal&&dy>22&&dy>dx){start.vertical=true;return;}
   if(!start.vertical&&dx>18&&dx>1.5*dy){start.horizontal=true;if(e.cancelable)e.preventDefault();}
 },{capture:true,passive:false});
 document.addEventListener('pointercancel',clear,true);
 document.addEventListener('pointerup',e=>{
   const s=start;clear();if(!s||e.pointerId!==s.id)return;
   const dx=e.clientX-s.x,dy=e.clientY-s.y,now=performance.now();
   if(s.moved||Math.abs(dx)>14||Math.abs(dy)>14)suppressUntil=now+550;
   if(s.vertical||Math.abs(dx)<70||Math.abs(dx)<1.6*Math.abs(dy)||now-s.time>1200)return;
   if(s.kind==='mouse'&&String(window.getSelection()).trim()&&String(window.getSelection())!==s.selection)return;
   if(e.cancelable)e.preventDefault();navigate(dx<0?1:-1);
 },true);
 document.addEventListener('click',e=>{
   if(e.isTrusted&&e.detail!==0&&performance.now()<suppressUntil){e.preventDefault();e.stopImmediatePropagation();suppressUntil=0;}
 },true);
 // Horizontal two-finger trackpad gesture on desktop. One transition per
 // gesture burst; ordinary wheel scrolling and zoom gestures remain untouched.
 document.addEventListener('wheel',e=>{
   if(e.ctrlKey||e.metaKey||!allowed(e.target)||Math.abs(e.deltaX)<1.5*Math.abs(e.deltaY)||!e.deltaX)return;
   const now=performance.now();if(now-lastWheel>220){wheelTotal=0;wheelLocked=false;}lastWheel=now;
   if(e.cancelable)e.preventDefault();if(wheelLocked)return;
   wheelTotal+=e.deltaX*(e.deltaMode===1?16:e.deltaMode===2?innerWidth:1);
   if(Math.abs(wheelTotal)>=65){wheelLocked=true;navigate(wheelTotal>0?1:-1);}
 },{passive:false,capture:true});
})();
