/* HemoCount boot & install coordinator. No cloud requests or destructive storage operations. */
window.HemoBoot=(()=>{
 const $=id=>document.getElementById(id);
 const root=document.documentElement,build=document.querySelector('meta[name="hemo-build"]')?.content||"";
 const readyCallbacks=[],afterInstallCallbacks=[];
 let core=false,ready=false,failed=false,installPrompt=null,installOpen=false,onboardingDone=false;
 const safeGet=k=>{try{return localStorage.getItem(k);}catch{return null;}};
 const safeSet=(k,v)=>{try{localStorage.setItem(k,v);}catch{}};
 const fa=()=>{try{if(typeof db!=="undefined")return db.lang!=="en";}catch{}try{const v=JSON.parse(safeGet("hemocount_v22_guest")||"null");if(v?.lang)return v.lang!=="en";}catch{}return (navigator.language||"").toLowerCase().startsWith("fa");};
 const tr=(en,ir)=>fa()?ir:en;
 const standalone=()=>navigator.standalone===true||matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches;
 const ios=/iPad|iPhone|iPod/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
 const mobile=ios||/Android|Mobile/i.test(navigator.userAgent)||(matchMedia("(pointer: coarse)").matches&&navigator.maxTouchPoints>0);
 const recoveryUrl=()=>{const url=new URL("./",location.href);url.searchParams.set("hemo_recovery","1");url.searchParams.set("t",String(Date.now()));return url.href;};
 function localizeBoot(){
  $("bootStatus").textContent=tr("Starting HemoCount…","در حال اجرای HemoCount…");
  $("bootHelp").textContent=tr("Taking longer than expected? Retry online or export a local recovery copy.","اگر اجرا طول کشید، دوباره آنلاین تلاش کنید یا پشتیبان بازیابی محلی بگیرید.");
  $("bootRetry").textContent=tr("Retry online","تلاش مجدد آنلاین");
  $("bootExport").textContent=tr("Export local recovery backup","خروجی پشتیبان بازیابی محلی");
  $("bootRetry").href=recoveryUrl();
 }
 function trouble(code="WAITING_FOR_CORE"){
  if(ready)return;
  $("splash").dataset.state="recovery";
  $("bootStatus").textContent=tr("Startup did not finish","اجرای برنامه کامل نشد");
  $("bootCode").textContent=code+" · "+build;
 }
 function error(code){if(!ready){failed=true;trouble(code);}}
 function safeRun(fn){try{fn();}catch(e){console.error("HemoCount startup hook failed",e);}}
 // The app is a fixed, hash-authorized inline bundle. Fail closed if its execution
 // aborts, but never wait on DOMContentLoaded, an analytics script, an icon or cloud.
 window.addEventListener("error",e=>{
  if(!ready&&e instanceof ErrorEvent&&e.filename&&e.filename.split("#")[0]===location.href.split("#")[0])error("CORE_EXECUTION");
 },true);
 document.addEventListener("securitypolicyviolation",e=>{
  if(!ready&&e.blockedURI==="inline"&&e.effectiveDirective.startsWith("script-src"))error("CORE_POLICY");
 });
 localizeBoot();
 const watchdog=setTimeout(()=>trouble("CORE_NOT_READY"),7000);
 $("bootExport").hidden=false;
 $("bootExport").onclick=()=>{
   try{
     const data={};for(let i=0;i<localStorage.length;i++){
       const key=localStorage.key(i);
       if(key==="hemocount_v2_db"||key==="hemo_guest_preference"||key==="hemo_theme"||key.startsWith("hemocount_v22_")||key.startsWith('["hemocount_sre_reference_v1",'))data[key]=localStorage.getItem(key);
     }
     const a=document.createElement("a");const url=URL.createObjectURL(new Blob([JSON.stringify({format:"hemocount-recovery-v1",build,storage:data},null,2)],{type:"application/json"}));a.href=url;a.download="HemoCount-local-recovery.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
     $("bootHelp").textContent=tr("Recovery copy downloaded. Keep this file private.","نسخه بازیابی دریافت شد؛ فایل را محرمانه نگه دارید.");
   }catch{$("bootHelp").textContent=tr("Local storage is unavailable. No data was deleted.","حافظه محلی در دسترس نیست؛ هیچ داده‌ای حذف نشد.");}
 };
 function localizeInstall(){
  const dialog=$("installDialog");dialog.dir=fa()?"rtl":"ltr";dialog.lang=fa()?"fa":"en";
  $("installTitle").textContent=tr("Install HemoCount","نصب HemoCount");
  $("installLead").textContent=tr("Open from your Home Screen for a focused, offline-ready counting workspace.","برای شمارش سریع و متمرکز، برنامه را از صفحه اصلی گوشی باز کنید.");
  $("installSteps").replaceChildren(...(ios?[
    tr("Open the page in Safari.","صفحه را در Safari باز کنید."),
    tr("Tap Share → Add to Home Screen.","اشتراک‌گذاری (Share) ← Add to Home Screen"),
    tr("Enable Open as Web App if shown, then tap Add.","در صورت نمایش، Open as Web App را فعال کنید و Add بزنید.")
  ]:installPrompt?[tr("Tap Install to open your browser’s installation prompt.","برای نمایش پنجره نصب مرورگر، نصب را بزنید.")]:[
    tr("Open the browser menu (⋮).","منوی مرورگر (⋮) را باز کنید."),
    tr("Choose Install app or Add to Home screen.","Install app یا Add to Home screen را انتخاب کنید.")
  ]).map(s=>{const li=document.createElement("li");li.textContent=s;return li;}));
  $("installBackup").textContent=tr("Already have counts in this browser? Export a backup before switching to the installed app; storage may be separate.","اگر قبلاً شمارش ذخیره کرده‌اید، پیش از انتقال به برنامه نصب‌شده پشتیبان بگیرید؛ حافظه ممکن است جدا باشد.");
  $("installNow").hidden=!installPrompt||standalone();
  $("installNow").textContent=tr("Install","نصب برنامه");
  $("installLater").textContent=tr("Continue in browser","ادامه در مرورگر");
  $("btnInstall").textContent=tr("Install app","نصب برنامه");
  $("btnInstall").hidden=standalone()||(!mobile&&!installPrompt);
 }
 function endOnboarding(){
  if(onboardingDone)return;onboardingDone=true;for(const fn of afterInstallCallbacks.splice(0))safeRun(fn);
 }
 function closeInstall(){
  safeSet("hemo_install_prompt_seen","1");installOpen=false;
  const d=$("installDialog");if(d.open)d.close();endOnboarding();
 }
 function showInstall(){
  if(standalone()){endOnboarding();return;}
  localizeInstall();const d=$("installDialog");
  if(!d.open){if(typeof d.showModal!=="function"){endOnboarding();return;}d.showModal();installOpen=true;}
 }
 window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;if(ready)localizeInstall();});
 window.addEventListener("appinstalled",()=>{installPrompt=null;if(installOpen)closeInstall();if(ready)localizeInstall();});
 $("installLater").onclick=closeInstall;
 $("installDialog").addEventListener("cancel",e=>{e.preventDefault();closeInstall();});
 $("installNow").onclick=async()=>{
  const p=installPrompt;if(!p)return;
  installPrompt=null;$("installNow").disabled=true;
  try{await p.prompt();await p.userChoice;}catch{}finally{$("installNow").disabled=false;closeInstall();localizeInstall();}
 };
 $("btnInstall").onclick=showInstall;
 document.addEventListener("hemo-language",()=>{if(ready)localizeInstall();});
 function finish(){
  if(ready)return;
  if(!core||failed){error("CORE_NOT_READY");return;}
  ready=true;clearTimeout(watchdog);$("splash").hidden=true;
  localizeInstall();
  // The counting workspace is fully usable before any service-worker install,
  // cloud request, or user decision about adding it to the home screen.
  for(const fn of readyCallbacks.splice(0))safeRun(fn);
  if(mobile&&!standalone()&&safeGet("hemo_install_prompt_seen")!=="1")showInstall();else endOnboarding();
 }
 // The generated bundle explicitly calls finish after the last required module.

 return {build,onReady(fn){if(ready)safeRun(fn);else readyCallbacks.push(fn);},afterInstall(fn){if(onboardingDone)safeRun(fn);else afterInstallCallbacks.push(fn);},markCore(){core=true;},finish,isReady:()=>ready};
})();
