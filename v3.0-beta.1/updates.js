(() => {
 if (!("serviceWorker" in navigator)) return;
 const banner=document.getElementById("updateBanner"),apply=document.getElementById("applyUpdate");
 let waiting,applying=false,activationTimer,lastCheck=0;
 const fa=()=>db.lang!=="en";
 const localize=()=>{
  banner.dir=fa()?"rtl":"ltr";banner.lang=fa()?"fa":"en";
  document.getElementById("updateTitle").textContent=fa()?"نسخه جدید آماده است":"Update available";
  document.getElementById("updateMessage").textContent=fa()?"شمارش فعلی حفظ می‌شود. هر زمان آماده بودید به‌روزرسانی کنید.":"Your active count is kept. Update when you are ready.";
  apply.textContent=applying?(fa()?"در حال به‌روزرسانی…":"Updating…"):(fa()?"به‌روزرسانی":"Update");
  document.getElementById("deferUpdate").textContent=fa()?"بعداً":"Later";
 };
 document.addEventListener("hemo-language",localize);localize();
 const announce=worker=>{if(waiting===worker&&!applying)return;waiting=worker;localize();banner.hidden=false;};
 const register=()=>{
  navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).then(reg=>{
   const watch=worker=>{if(!worker)return;const check=()=>{if(worker.state==="installed"&&navigator.serviceWorker.controller)announce(worker);};worker.addEventListener("statechange",check);check();};
   if(reg.waiting)announce(reg.waiting);watch(reg.installing);
   reg.addEventListener("updatefound",()=>watch(reg.installing));
   const check=()=>{if(navigator.onLine&&Date.now()-lastCheck>45000){lastCheck=Date.now();reg.update().catch(()=>{});}};
   lastCheck=Date.now();window.addEventListener("online",check);
   document.addEventListener("visibilitychange",()=>{if(!document.hidden)check();});
   setInterval(check,60000);
  }).catch(()=>{});
 };
 document.getElementById("deferUpdate").onclick=()=>{banner.hidden=true;};
 apply.onclick=()=>{
  if(!waiting||applying)return;
  if(document.querySelector('#smartReview.active')&&!confirm(fa()?"پیش از به‌روزرسانی پیش‌نویس بازبینی هوشمند را ذخیره کنید. ادامه می‌دهید؟":"Save/export any Smart Review draft before updating. Continue?"))return;
  if(!persistDraft())return;
  applying=true;localize();apply.disabled=true;
  waiting.postMessage({type:"ACTIVATE_UPDATE"});
  activationTimer=setTimeout(()=>{applying=false;apply.disabled=false;localize();document.getElementById("updateMessage").textContent=fa()?"فعال‌سازی طول کشید. دوباره تلاش کنید یا برنامه را بعداً باز کنید.":"Activation is taking longer. Retry, or reopen the app later.";},15000);
 };
 navigator.serviceWorker.addEventListener("controllerchange",()=>{
  if(applying&&persistDraft()){
   clearTimeout(activationTimer);
   const url=new URL(location.href);url.searchParams.delete("hemo_recovery");location.replace(url.href);
  }
 });
 window.HemoBoot.onReady(register);
})();
