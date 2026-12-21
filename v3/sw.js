/* Versioned, scoped app shell. Never intercept or cache patient/cloud data. */
const BUILD = "3.0.0-beta.1-HEMO_BUILD_ID";
const CACHE = "hemocount-v3.0-beta1-HEMO_BUILD_ID-" + self.registration.scope;
const SCOPE = new URL(self.registration.scope);
const REQUIRED = ["index.html","boot.js","mobile-shell.js","count-voice.js","app.js","sre-patterns.js","sre-engine.js","sre-ui.js","sre.css","counter-core.js","counter-workspace.css","calculators.js","manual-count.js","field-counter.js","atlas-reference.js","visual-report.js","cloud.js","auth-config.js","auth.css","updates.js"];
const OPTIONAL = ["manifest.json","assets/logo.png","assets/icon-192.png","assets/icon-512.png","assets/maskable-512.png","assets/apple-touch-icon.png","assets/favicon.png"];
const versioned = p => new URL(p+"?hemo_v="+BUILD,SCOPE).href;
const SHELL = versioned("index.html");
const required = new Map(REQUIRED.map(p=>[versioned(p),p]));
const optional = new Set(OPTIONAL.map(p=>new URL(p,SCOPE).href));
const unavailable=()=>new Response("HemoCount: app files unavailable. Reconnect and retry.",{status:503,headers:{"Content-Type":"text/plain;charset=utf-8"}});
async function fetchBounded(url,ms=20000){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),ms);
 try{return await fetch(url,{cache:"no-cache",signal:controller.signal});}finally{clearTimeout(timer);}
}
async function checked(url,path){
 const response=await fetchBounded(url);
 if(!response.ok)throw new Error("Missing "+path+" ("+response.status+")");
 const mime=response.headers.get("Content-Type")||"";
 if(path.endsWith(".js")&&!/(javascript|ecmascript)/i.test(mime))throw new Error("Invalid JS "+path);
 if(path.endsWith(".css")&&!/text\/css/i.test(mime))throw new Error("Invalid CSS "+path);
 if(path==="index.html"&&(!/text\/html/i.test(mime)||!(await response.clone().text()).includes('name="hemo-build" content="'+BUILD+'"')))throw new Error("Mismatched shell build");
 return response;
}
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 try{
  // Validate the shell before fetching assets and recheck after downloading.
  await cache.put(SHELL,await checked(SHELL,"index.html"));
  for(let i=1;i<REQUIRED.length;i+=4){
   const settled=await Promise.allSettled(REQUIRED.slice(i,i+4).map(async p=>cache.put(versioned(p),await checked(versioned(p),p))));
   const failure=settled.find(r=>r.status==="rejected");if(failure)throw failure.reason;
  }
  await checked(SHELL,"index.html");
 }catch(e){await caches.delete(CACHE);throw e;}
 // Icons and manifest do not determine whether the counting workspace can boot.
 await Promise.allSettled([...optional].map(async url=>{const r=await fetchBounded(url,5000);if(r.ok)await cache.put(url,r);}));
})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 // Leave the previous two scoped shells for existing open tabs. Other PWA caches
 // and all localStorage/IndexedDB records are deliberately untouched.
 const old=(await caches.keys()).filter(k=>k!==CACHE&&k.startsWith("hemocount-v")&&k.endsWith(self.registration.scope));
 await Promise.all(old.slice(0,Math.max(0,old.length-2)).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener("message",event=>{if(event.data?.type==="ACTIVATE_UPDATE")event.waitUntil(self.skipWaiting());});
self.addEventListener("fetch",event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=="GET"||url.origin!==SCOPE.origin||req.headers.has("Authorization"))return;
 const navigation=req.mode==="navigate"&&(url.pathname===SCOPE.pathname||url.pathname===new URL("index.html",SCOPE).pathname);
 if(navigation){
  event.respondWith((async()=>{
   const cache=await caches.open(CACHE);
   // Explicit recovery bypasses a stale shell without unregistering the worker.
   if(url.searchParams.get("hemo_recovery")==="1")try{
    const r=await fetchBounded(req,10000);if(r.ok&&/text\/html/i.test(r.headers.get("Content-Type")||""))return r;
   }catch{}
   const hit=await cache.match(SHELL);if(hit)return hit;
   try{return await fetchBounded(req,10000);}catch{return unavailable();}
  })());return;
 }
 if(required.has(req.url)){
  event.respondWith((async()=>{
   const cache=await caches.open(CACHE),hit=await cache.match(req);if(hit)return hit;
   // A missing file from an older build must not silently be replaced by newer code.
   try{await checked(SHELL,"index.html");const r=await checked(req.url,required.get(req.url));await cache.put(req,r.clone());return r;}catch{return unavailable();}
  })());return;
 }
 if(optional.has(req.url))event.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(req)||fetch(req);})());
});
