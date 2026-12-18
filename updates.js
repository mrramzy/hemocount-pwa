(() => {
  if (!("serviceWorker" in navigator)) return;
  const banner=document.getElementById("updateBanner");
  let waiting, applying=false;
  const announce=worker=>{waiting=worker;banner.hidden=false;};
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
    if (!waiting) return;
    if (syncBusy || authBusy || profileBusy) { alert("Please wait for the current account operation before updating."); return; }
    if (account && !confirm("Your local history is retained. You will need to sign in to the same account after updating. Continue?"))return;
    if (!persistDraft()) return;
    applying=true; waiting.postMessage({type:"ACTIVATE_UPDATE"});
  };
  navigator.serviceWorker.addEventListener("controllerchange",()=>{
    // Other tabs are never force-reloaded. Active tab reloads only after a successful draft write.
    if(applying && persistDraft()) location.reload();
  });
})();

