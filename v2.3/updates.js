(() => {
  if (!("serviceWorker" in navigator)) return;
  const banner=document.getElementById("updateBanner");
  let waiting, applying=false;
  const localize=()=>{
    const fa=db.lang!=="en";banner.dir=fa?"rtl":"ltr";banner.lang=fa?"fa":"en";
    document.getElementById("updateTitle").textContent=fa?"نسخه جدید آماده است":"Update available";
    document.getElementById("updateMessage").textContent=fa?"شمارش فعلی حفظ می‌شود. هر زمان آماده بودید به‌روزرسانی کنید.":"Your active count is kept. Update when you are ready.";
    document.getElementById("applyUpdate").textContent=applying?(fa?"در حال به‌روزرسانی…":"Updating…"):(fa?"به‌روزرسانی":"Update");
    document.getElementById("deferUpdate").textContent=fa?"بعداً":"Later";
  };
  document.addEventListener("hemo-language",localize);localize();
  const announce=worker=>{waiting=worker;localize();banner.hidden=false;};
  navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).then(reg=>{
    if (reg.waiting) announce(reg.waiting);
    reg.addEventListener("updatefound",()=>{
      const worker=reg.installing;
      worker?.addEventListener("statechange",()=>{
        if(worker.state==="installed" && navigator.serviceWorker.controller) announce(worker);
      });
    });
    const check=()=>reg.update().catch(()=>{});
    window.addEventListener("online",check);
    document.addEventListener("visibilitychange",()=>{if(!document.hidden)check();});
    setInterval(check,60000);
    check();
  }).catch(()=>{});
  document.getElementById("deferUpdate").onclick=()=>{banner.hidden=true;};
  document.getElementById("applyUpdate").onclick=()=>{
    if (!waiting || !persistDraft()) return;
    applying=true; localize();document.getElementById("applyUpdate").disabled=true;waiting.postMessage({type:"ACTIVATE_UPDATE"});
  };
  navigator.serviceWorker.addEventListener("controllerchange",()=>{
    // Other tabs are never force-reloaded. Active tab reloads only after a successful draft write.
    if(applying && persistDraft()) location.reload();
  });
})();
