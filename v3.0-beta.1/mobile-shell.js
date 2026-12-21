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
