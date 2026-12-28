(() => {
 const banner=document.getElementById("updateBanner"),apply=document.getElementById("applyUpdate"),checkButton=document.getElementById("btnCheckUpdate"),status=document.getElementById("pwaStatus"),installStatus=document.getElementById("installOfflineStatus");
 const supported="serviceWorker" in navigator&&window.isSecureContext;
 const sw=supported?navigator.serviceWorker:null;
 let registration,waiting,applying=false,activationTimer,lastCheck=0,inflight=null,state="preparing",offlineReady=false,controllerBuild=null,releaseBuild=null,recovery=false,pausedAt=0,announcedMismatch=null,verifySequence=0,controllerChanged=false;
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
  current:["Update check complete","بررسی به‌روزرسانی انجام شد"],
  release:["New release detected — download pending","نسخه جدید شناسایی شد؛ دریافت در انتظار است"],
  stale:["New offline version ready — restart when ready","نسخه آفلاین جدید آماده است؛ در فرصت مناسب باز کنید"]
 };
 function paintRelease(){
  const latest=document.getElementById("odsLatestVersion"),build=document.getElementById("odsLatestBuild");if(!latest||!build)return;
  const match=releaseBuild?.match(/^(\d+\.\d+)\.0-beta\.(\d+)-(.+)$/);
  latest.textContent=match?"ver "+match[1]+" β"+match[2]:tr("Not verified yet","هنوز بررسی نشده");
  build.textContent=match?match[3]:"—";
 }
 document.addEventListener("hemo-release-ui-ready",paintRelease);
 function paint(){
  paintRelease();
  const m=messages[state];status.textContent=(offlineReady&&state!=="ready"?tr("Offline ready · ","آماده آفلاین · "):"")+tr(...m)+" · "+tr("Build","بیلد")+" "+window.HemoBoot.build.split("-").at(-1);
  installStatus.textContent=offlineReady?tr("Offline files are ready on this device.","فایل‌های آفلاین روی این دستگاه آماده‌اند."):tr("You can count now. Keep this page open until offline files are ready.","اکنون می‌توانید بشمارید؛ تا آماده شدن فایل‌های آفلاین صفحه را باز نگه دارید.");
  checkButton.textContent=tr("Check for updates","بررسی به‌روزرسانی");checkButton.title=checkButton.textContent;checkButton.setAttribute("aria-label",checkButton.textContent);
  checkButton.disabled=!supported||state==="checking"||applying;
  banner.dir=fa()?"rtl":"ltr";banner.lang=fa()?"fa":"en";
  document.getElementById("updateTitle").textContent=tr("Update available","نسخه جدید آماده است");
  document.getElementById("updateMessage").textContent=recovery?tr("A new release was detected. Retry online; your active count is saved before reopening.","نسخه جدید شناسایی شد. آنلاین دوباره تلاش کنید؛ شمارش فعلی پیش از باز شدن ذخیره می‌شود."):tr("Your active count is kept. Update when you are ready.","شمارش فعلی حفظ می‌شود. هر زمان آماده بودید به‌روزرسانی کنید.");
  apply.textContent=applying?tr("Updating…","در حال به‌روزرسانی…"):recovery?tr("Retry online","تلاش مجدد آنلاین"):tr("Update","به‌روزرسانی");
  document.getElementById("deferUpdate").textContent=tr("Later","بعداً");
 }
 function setState(next){state=next;paint();}
 document.addEventListener("hemo-language",paint);
 const announce=(worker,manual=false)=>{
  // WebKit can dispatch "installed" after the new first controller is already
  // assigned. Only an actual waiting worker distinct from the active controller
  // is an update; first installation must not offer a bogus restart.
  if(!worker||!sw?.controller||worker===sw.controller||worker.state==="activated"||worker.state==="redundant"||registration?.waiting!==worker)return;
  const same=waiting===worker;waiting=worker;recovery=false;setState("waiting");if(!same||manual)banner.hidden=false;
 };
 function clearObsoleteWaiting(){
  if(waiting&&(waiting===sw?.controller||waiting.state==="activated"||waiting.state==="redundant"||registration&&!registration.waiting&&waiting.state!=="installed")){
   waiting=null;banner.hidden=true;if(!applying)setState(offlineReady?"ready":"preparing");
  }
 }
 function notifyMismatch(manual=false){
  if(waiting||applying)return;
  // A newer activated controller can exist when a standalone PWA resumes an
  // old in-memory page; reload locally, even without internet.
  const pageBuild=window.HemoBoot.build;
  // A recovery page can temporarily be newer than its OLD controller. Never
  // offer a local reload back to an older cached shell in that case.
  const ordered=b=>b?.match(/^3\.0\.0-beta\.(\d+)-(\d{8}[a-z])$/);
  const active=ordered(controllerBuild),page=ordered(pageBuild);
  const orderedNewer=active&&page&&(Number(active[1])>Number(page[1])||active[1]===page[1]&&active[2]>page[2]);
  const mismatch=controllerBuild&&controllerBuild!==pageBuild&&releaseBuild!==pageBuild&&(controllerChanged||releaseBuild===controllerBuild||orderedNewer);
  const detected=releaseBuild&&releaseBuild!==window.HemoBoot.build;
  if(!mismatch&&!detected)return;
  const next=mismatch?"stale":"release",key=(mismatch?controllerBuild:releaseBuild)+":"+next,show=announcedMismatch!==key||manual;
  recovery=!mismatch;setState(next);if(show){announcedMismatch=key;banner.hidden=false;}
 }
 async function probeRelease(){
  const ac=new AbortController(),timer=setTimeout(()=>ac.abort(),4500);
  try{const url=new URL("./release.json",location.href);url.searchParams.set("t",String(Date.now()));const response=await fetch(url.href,{cache:"no-store",signal:ac.signal});if(!response.ok)return;const v=await response.json();if(typeof v.build==="string"&&/^3\.0\.0-beta\.\d+-[A-Za-z0-9.-]+$/.test(v.build))releaseBuild=v.build;}catch{}finally{clearTimeout(timer);paintRelease();}
 }
 function limited(p,ms){let timer;return Promise.race([p,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error("Update timeout")),ms)})]).finally(()=>clearTimeout(timer));}
 function verifyController(){
  const seq=++verifySequence,controller=sw?.controller;
  if(!controller||typeof MessageChannel==="undefined"){offlineReady=false;return;}
  const channel=new MessageChannel();let done=false;
  const finish=value=>{if(done)return;done=true;clearTimeout(timer);channel.port1.close();if(seq!==verifySequence)return;offlineReady=value;clearObsoleteWaiting();if(value&&state!=="waiting"&&state!=="checking"&&state!=="release")setState("ready");else paint();notifyMismatch();
    if(value){const u=new URL(location.href);if(u.searchParams.has("hemo_recovery")){u.searchParams.delete("hemo_recovery");u.searchParams.delete("t");try{history.replaceState(null,"",u.href);}catch{}}}
  };
  const timer=setTimeout(()=>finish(false),1500);
  channel.port1.onmessage=e=>{if(seq!==verifySequence){finish(false);return;}controllerBuild=typeof e.data?.build==="string"?e.data.build:null;finish(controllerBuild===window.HemoBoot.build);};
  try{controller.postMessage({type:"GET_BUILD"},[channel.port2]);}catch{finish(false);}
 }
 function watch(worker){
  if(!worker||watched.has(worker))return;watched.add(worker);
  const changed=()=>{
   if(worker.state==="installed")setTimeout(()=>announce(registration?.waiting),100);
   if(worker.state==="redundant"&&!registration?.waiting){setState("unavailable");notifyMismatch();}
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
  if(!navigator.onLine){setState("offline");verifyController();return;}
  if(registration?.waiting){announce(registration.waiting,manual);return;}
  if(inflight)return inflight;
  if(!manual&&!force&&Date.now()-lastCheck<15000)return;
  lastCheck=Date.now();
  if(manual)setState("checking");else if(!offlineReady)setState("preparing");
  inflight=(async()=>{
   const probe=probeRelease();
   try{
    const reg=await limited(sw.getRegistration("./"),5000);
    if(!reg){observe(await limited(sw.register("./sw.js",{scope:"./",updateViaCache:"none"}),15000));}
    else{observe(reg);if(!reg.installing)await limited(reg.update(),15000);}
    if(registration?.waiting)announce(registration.waiting,manual);
    else if(registration?.installing)setState("preparing");
    else setState(offlineReady?"ready":manual?"current":"preparing");
   }catch{setState("unavailable");}finally{await probe;notifyMismatch(manual);}
  })().finally(()=>{inflight=null;});return inflight;
 }
 checkButton.onclick=()=>check(true,true);
 document.getElementById("deferUpdate").onclick=()=>{banner.hidden=true;};
 apply.onclick=()=>{
  if((!waiting&&!recovery&&state!=="stale")||applying)return;
  if(document.querySelector('#smartReview.active')&&!confirm(tr("Save/export any Smart Review draft before updating. Continue?","پیش از به‌روزرسانی پیش‌نویس بازبینی هوشمند را ذخیره کنید. ادامه می‌دهید؟")))return;
  if(!persistDraft())return;
  if(!waiting){
   if(recovery&&!navigator.onLine){setState("offline");return;}
   const u=new URL(location.href);if(recovery){u.searchParams.set("hemo_recovery","1");u.searchParams.set("t",String(Date.now()));}else{u.searchParams.delete("hemo_recovery");u.searchParams.delete("t");}
   location.replace(u.href);return;
  }
  applying=true;paint();apply.disabled=true;
  waiting.postMessage({type:"ACTIVATE_UPDATE"});
  activationTimer=setTimeout(()=>{applying=false;apply.disabled=false;paint();document.getElementById("updateMessage").textContent=tr("Activation is taking longer. Retry, or reopen the app later.","فعال‌سازی طول کشید. دوباره تلاش کنید یا برنامه را بعداً باز کنید.");},15000);
 };
 if(supported){
  sw.addEventListener("controllerchange",()=>{
   controllerChanged=true;
   if(applying&&persistDraft()){clearTimeout(activationTimer);const u=new URL(location.href);u.searchParams.delete("hemo_recovery");u.searchParams.delete("t");location.replace(u.href);}
   else{clearObsoleteWaiting();verifyController();if(registration?.waiting)announce(registration.waiting);}
  });
  window.addEventListener("online",()=>check(false,true));window.addEventListener("offline",()=>setState("offline"));
  window.addEventListener("pageshow",()=>check(false,false));window.addEventListener("focus",()=>check(false,false));
  document.addEventListener("visibilitychange",()=>{if(document.hidden){pausedAt=Date.now();return;}verifyController();check(false,Date.now()-pausedAt>5000);});
  window.addEventListener("resume",()=>{verifyController();check(false,true);});
  setInterval(()=>{if(!document.hidden)check(false,false);},60000);
 }
 window.HemoBoot.onReady(()=>{paint();check(false,true);});
})();
