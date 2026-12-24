/* A single hash-verified local shell, with optional install assets. */
const BUILD = "3.0.0-beta.9-6bdec22e426c3183b7b2368f6294262e";
const BOOT_HASH = "8LrK4WRBgDWzDhwPg8ALxUGZlS6nVYQWHylZRPF0L20=";
const APP_HASH = "FNPAgDcJa9YErj7Oih0K4fKcIBKQ7DLtjKOaF5HqCYE=";
const CACHE = "hemocount-v3.0.0-beta.9-6bdec22e426c3183b7b2368f6294262e-" + self.registration.scope;
const SCOPE = new URL(self.registration.scope);
const SHELL = new URL("index.html?hemo_v="+BUILD,SCOPE).href;
const optional = new Set(["manifest.json","assets/logo.png","assets/icon-192.png","assets/icon-512.png","assets/maskable-512.png","assets/apple-touch-icon.png","assets/favicon.png"].map(p=>new URL(p,SCOPE).href));
const unavailable=()=>new Response("HemoCount: app files unavailable. Reconnect and retry.",{status:503,headers:{"Content-Type":"text/plain;charset=utf-8"}});
async function bounded(input,ms,verify){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),ms);
 try{
  const response=await fetch(input,{cache:"no-cache",signal:controller.signal});
  if(!response.ok)throw Error("HTTP "+response.status);
  if(verify)await verify(response.clone());
  return response;
 }finally{clearTimeout(timer);}
}
async function hash(text){
 const digest=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(text));
 return btoa(String.fromCharCode(...new Uint8Array(digest)));
}
async function validateShell(response){
 if(!/text\/html/i.test(response.headers.get("Content-Type")||""))throw Error("Invalid HTML");
 const html=await response.text();
 if(!html.includes('name="hemo-build" content="'+BUILD+'"')||!html.includes("<!-- hemocount-shell-complete -->"))throw Error("Incomplete/mismatched app shell");
 for(const [id,expected] of [["hemo-boot-shell",BOOT_HASH],["hemo-app-shell",APP_HASH]]){
  const match=html.match(new RegExp('<script\\b[^>]*\\bid="'+id+'"[^>]*>([\\s\\S]*?)<\\/script>','i'));
  if(!match||await hash(match[1].replace(/\r\n?/g,"\n"))!==expected)throw Error("Shell integrity: "+id);
 }
}
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 try{
  let response;
  try{response=await bounded(SHELL,20000,validateShell);}
  catch{const retry=new URL(SHELL);retry.searchParams.set("retry",String(Date.now()));response=await bounded(retry.href,18000,validateShell);}
  await cache.put(SHELL,response);
 }
 catch(e){throw e;}
 // Optional assets are best-effort and fully time bounded, including slow bodies.
 await Promise.allSettled([...optional].map(async url=>{
  const r=await bounded(url,3000,async response=>{await response.arrayBuffer();});
  await cache.put(url,r);
 }));
})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 const old=(await caches.keys()).filter(k=>k!==CACHE&&k.startsWith("hemocount-v")&&k.endsWith(self.registration.scope));
 await Promise.all(old.slice(0,Math.max(0,old.length-2)).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener("message",event=>{
 if(event.data?.type==="ACTIVATE_UPDATE")event.waitUntil(self.skipWaiting());
 if(event.data?.type==="GET_BUILD"&&event.ports[0])event.ports[0].postMessage({build:BUILD});
});
self.addEventListener("fetch",event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=="GET"||url.origin!==SCOPE.origin||req.headers.has("Authorization"))return;
 const nav=req.mode==="navigate"&&(url.pathname===SCOPE.pathname||url.pathname===new URL("index.html",SCOPE).pathname);
 // Never serve a cached release indicator. An unavailable connection must not
 // fabricate a newer version or prevent using the active offline workspace.
 if(url.pathname===new URL("release.json",SCOPE).pathname){event.respondWith(fetch(req,{cache:"no-store"}).catch(()=>unavailable()));return;}
 if(nav){
  event.respondWith((async()=>{
   const cache=await caches.open(CACHE),hit=await cache.match(SHELL);
   // Recovery is a deliberate network bypass, not the normal cached startup.
   if(url.searchParams.get("hemo_recovery")==="1")try{
    const r=await bounded(req,hit?5000:30000,async res=>{
     if(!/text\/html/i.test(res.headers.get("Content-Type")||""))throw Error("Not HTML");
     await res.text();
    });return r;
   }catch{}
   if(hit)return hit;
   // Recover the most recent previously verified, self-contained shell.
   const previous=(await caches.keys()).filter(k=>k!==CACHE&&k.startsWith("hemocount-v")&&k.endsWith(self.registration.scope)).reverse();
   for(const name of previous){
    const old=await caches.open(name);
    for(const key of await old.keys()){
     if(new URL(key.url).pathname!==new URL("index.html",SCOPE).pathname)continue;
     const saved=await old.match(key);
     if(saved&&saved.ok&&/text\/html/i.test(saved.headers.get("Content-Type")||"")&&(await saved.clone().text()).includes("<!-- hemocount-shell-complete -->"))return saved;
    }
   }
   try{return await bounded(req,30000,async r=>{await r.text();});}catch{return unavailable();}
  })());return;
 }
 if(optional.has(req.url))event.respondWith((async()=>{
  const c=await caches.open(CACHE),hit=await c.match(req);
  return hit||bounded(req,5000,async r=>{await r.arrayBuffer();}).catch(()=>unavailable());
 })());
 // Legacy open tabs may request their own older VERSIONED static files.
 // Never try to substitute a different version; exact matches only.
 if(url.searchParams.has("hemo_v")&&req.destination!=="document"){
  event.respondWith((async()=>{
   const keys=(await caches.keys()).filter(k=>k.startsWith("hemocount-v")&&k.endsWith(self.registration.scope));
   for(const k of keys){const hit=await(await caches.open(k)).match(req);if(hit)return hit;}
   return fetch(req);
  })());
 }
});
