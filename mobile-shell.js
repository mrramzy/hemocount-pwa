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

// Swipe between pages using non-interactive surfaces only; never interpret
// a swipe on a counting cell, form or scrollable widget as navigation.
(()=>{
 const excluded='button,a,input,select,textarea,label,summary,dialog,[contenteditable],[role="button"],[role="slider"],[role="listbox"],.cell-card,.grouped-card,.manual-tally-grid,.manual-count-entry,.counter-expand,.counter-alert-list,svg,canvas';
 const tabs=()=>Array.from(document.querySelectorAll('.tabs button[data-tab]'));
 let from=null;
 const clear=()=>{from=null;};
 document.addEventListener('touchstart',e=>{
   clear();if(e.touches.length!==1||document.body.classList.contains('counter-focus')||document.querySelector('dialog[open]')||document.querySelector('header.settings-open'))return;
   const el=e.target instanceof Element?e.target:null;
   if(!el||!el.closest('main .panel.active')||el.closest(excluded))return;
   for(let n=el;n&&n!==document.body;n=n.parentElement){
     const style=getComputedStyle(n);
     if(/auto|scroll/.test(style.overflowX)&&n.scrollWidth>n.clientWidth+2)return;
   }
   const t=e.touches[0];from={id:t.identifier,x:t.clientX,y:t.clientY,time:performance.now()};
 },{passive:true});
 document.addEventListener('touchmove',e=>{
   if(!from)return;
   if(e.touches.length!==1){clear();return;}
   const t=e.touches[0],dx=Math.abs(t.clientX-from.x),dy=Math.abs(t.clientY-from.y);
   if(t.identifier!==from.id||(dy>20&&dy>dx)){clear();}
 },{passive:true});
 document.addEventListener('touchcancel',clear,{passive:true});
 document.addEventListener('touchend',e=>{
   const s=from;clear();const t=e.changedTouches[0];
   if(!s||!t||e.touches.length||e.changedTouches.length!==1||t.identifier!==s.id||performance.now()-s.time>800||String(window.getSelection()).trim())return;
   const dx=t.clientX-s.x,dy=t.clientY-s.y;
   if(Math.abs(dx)<75||Math.abs(dx)<1.6*Math.abs(dy))return;
   const buttons=tabs(),i=buttons.findIndex(b=>b.classList.contains('active')),next=buttons[i+(dx<0?1:-1)];
   if(i<0||!next||!e.cancelable)return;
   e.preventDefault();next.click();window.scrollTo({top:0,behavior:'auto'});
 },{passive:false});
})();
