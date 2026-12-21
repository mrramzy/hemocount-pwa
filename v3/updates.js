(() => {
 const banner=document.getElementById("updateBanner"),apply=document.getElementById("applyUpdate"),checkButton=document.getElementById("btnCheckUpdate"),status=document.getElementById("pwaStatus"),installStatus=document.getElementById("installOfflineStatus");
 const supported="serviceWorker" in navigator&&window.isSecureContext;
 const sw=supported?navigator.serviceWorker:null;
 let registration,waiting,applying=false,activationTimer,lastCheck=0,inflight=null,state="preparing",offlineReady=false;
 const watched=new WeakSet(),observed=new WeakSet();
 const fa=()=>db.lang!=="en",tr=(en,ir)=>fa()?ir:en;
 const messages={
  preparing:["Preparing offline access…","در حال آماده‌سازی اجرای آفلاین…"],
  ready:["Offline ready","آماده اجرا به‌صورت آفلاین"],
  checking:["Checking for updates…","در حال بررسی به‌روزرسانی…"],
  waiting:["Update available","نسخه جدید آماده است"],
  offline:["Offline — updates resume when connected.","آفلاین؛ با اتصال مجدد به‌روزرسانی بررسی می‌شود."],
  unavailable:["Offline setup/update failed. Retry when connected.","آماده‌سازی آفلاین یا به‌روزرسانی ناموفق؛ پس از اتصال دوباره تلاش کنید."],
  unsupported:["Offline updates unavailable in this browser.","به‌روزرسانی آفلاین در این مرورگر در دسترس نیست."],
  current:["Update check complete","بررسی به‌روزرسانی انجام شد"]
 };
 function paint(){
  const m=messages[state];status.textContent=(offlineReady&&state!=="ready"?tr("Offline ready · ","آماده آفلاین · "):"")+tr(...m);
  installStatus.textContent=offlineReady?tr("Offline files are ready on this device.","فایل‌های آفلاین روی این دستگاه آماده‌اند."):tr("You can count now. Keep this page open until offline files are ready.","اکنون می‌توانید بشمارید؛ تا آماده شدن فایل‌های آفلاین صفحه را باز نگه دارید.");
  checkButton.textContent=tr("Check for updates","بررسی به‌روزرسانی");
  checkButton.disabled=!supported||state==="checking"||applying;
  banner.dir=fa()?"rtl":"ltr";banner.lang=fa()?"fa":"en";
  document.getElementById("updateTitle").textContent=tr("Update available","نسخه جدید آماده است");
  document.getElementById("updateMessage").textContent=tr("Your active count is kept. Update when you are ready.","شمارش فعلی حفظ می‌شود. هر زمان آماده بودید به‌روزرسانی کنید.");
  apply.textContent=applying?tr("Updating…","در حال به‌روزرسانی…"):tr("Update","به‌روزرسانی");
  document.getElementById("deferUpdate").textContent=tr("Later","بعداً");
 }
 function setState(next){state=next;paint();}
 document.addEventListener("hemo-language",paint);
 const announce=(worker,manual=false)=>{
  // WebKit can dispatch "installed" after the new first controller is already
  // assigned. Only an actual waiting worker distinct from the active controller
  // is an update; first installation must not offer a bogus restart.
  if(!worker||!sw?.controller||worker===sw.controller||worker.state==="activated"||worker.state==="redundant"||registration?.waiting!==worker)return;
  const same=waiting===worker;waiting=worker;setState("waiting");if(!same||manual)banner.hidden=false;
 };
 function clearObsoleteWaiting(){
  if(waiting&&(waiting===sw?.controller||waiting.state==="activated"||waiting.state==="redundant"||registration&&!registration.waiting&&waiting.state!=="installed")){
   waiting=null;banner.hidden=true;if(!applying)setState(offlineReady?"ready":"preparing");
  }
 }
 function verifyController(){
  const controller=sw?.controller;
  if(!controller||typeof MessageChannel==="undefined"){offlineReady=false;return;}
  const channel=new MessageChannel();let done=false;
  const finish=value=>{if(done)return;done=true;clearTimeout(timer);channel.port1.close();offlineReady=value;clearObsoleteWaiting();if(value&&state!=="waiting"&&state!=="checking")setState("ready");else paint();
    if(value){const u=new URL(location.href);if(u.searchParams.has("hemo_recovery")){u.searchParams.delete("hemo_recovery");u.searchParams.delete("t");try{history.replaceState(null,"",u.href);}catch{}}}
  };
  const timer=setTimeout(()=>finish(false),1500);
  channel.port1.onmessage=e=>finish(e.data?.build===window.HemoBoot.build);
  try{controller.postMessage({type:"GET_BUILD"},[channel.port2]);}catch{finish(false);}
 }
 function watch(worker){
  if(!worker||watched.has(worker))return;watched.add(worker);
  const changed=()=>{
   if(worker.state==="installed")setTimeout(()=>announce(registration?.waiting),100);
   if(worker.state==="redundant"&&!registration?.waiting)setState("unavailable");
   if(worker.state==="activated")verifyController();
  };
  worker.addEventListener("statechange",changed);changed();
 }
 function observe(reg){
  registration=reg;
  if(!observed.has(reg)){observed.add(reg);reg.addEventListener("updatefound",()=>watch(reg.installing));}
  watch(reg.installing);
  if(reg.waiting)announce(reg.waiting);
  verifyController();
 }
 async function check(manual=false,force=false){
  if(!supported){setState("unsupported");return;}
  if(!navigator.onLine){setState("offline");return;}
  if(registration?.waiting){announce(registration.waiting,manual);return;}
  if(inflight)return inflight;
  if(!manual&&!force&&Date.now()-lastCheck<15000)return;
  lastCheck=Date.now();
  if(manual)setState("checking");else if(!offlineReady)setState("preparing");
  inflight=(async()=>{
   try{
    const reg=await sw.getRegistration("./");
    if(!reg){observe(await sw.register("./sw.js",{scope:"./",updateViaCache:"none"}));}
    else{observe(reg);if(!reg.installing)await reg.update();}
    if(registration?.waiting)announce(registration.waiting,manual);
    else if(registration?.installing)setState("preparing");
    else setState(offlineReady?"ready":manual?"current":"preparing");
   }catch{setState("unavailable");}
  })().finally(()=>{inflight=null;});return inflight;
 }
 checkButton.onclick=()=>check(true,true);
 document.getElementById("deferUpdate").onclick=()=>{banner.hidden=true;};
 apply.onclick=()=>{
  if(!waiting||applying)return;
  if(document.querySelector('#smartReview.active')&&!confirm(tr("Save/export any Smart Review draft before updating. Continue?","پیش از به‌روزرسانی پیش‌نویس بازبینی هوشمند را ذخیره کنید. ادامه می‌دهید؟")))return;
  if(!persistDraft())return;
  applying=true;paint();apply.disabled=true;
  waiting.postMessage({type:"ACTIVATE_UPDATE"});
  activationTimer=setTimeout(()=>{applying=false;apply.disabled=false;paint();document.getElementById("updateMessage").textContent=tr("Activation is taking longer. Retry, or reopen the app later.","فعال‌سازی طول کشید. دوباره تلاش کنید یا برنامه را بعداً باز کنید.");},15000);
 };
 if(supported){
  sw.addEventListener("controllerchange",()=>{
   if(applying&&persistDraft()){clearTimeout(activationTimer);const u=new URL(location.href);u.searchParams.delete("hemo_recovery");u.searchParams.delete("t");location.replace(u.href);}
   else{clearObsoleteWaiting();verifyController();if(registration?.waiting)announce(registration.waiting);}
  });
  window.addEventListener("online",()=>check(false,true));window.addEventListener("offline",()=>setState("offline"));
  window.addEventListener("pageshow",()=>check(false,false));window.addEventListener("focus",()=>check(false,false));
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)check(false,false);});
  setInterval(()=>{if(!document.hidden)check(false,false);},60000);
 }
 window.HemoBoot.onReady(()=>{paint();check(false,true);});
})();
