const {chromium,webkit,devices}=require('playwright-core'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=__dirname,oldRoot=path.join(root,'v3.0-beta.1'),types={'.html':'text/html','.js':'application/javascript','.css':'text/css','.png':'image/png','.json':'application/json','.svg':'image/svg+xml'};
let old=false,slowWorker=false,optionalHang=false,restricted=true,corruptPage=false,corruptInstall=false;
const seen=[];
const server=http.createServer((req,res)=>{
 const base=old?oldRoot:root,u=new URL(req.url,'http://localhost'),name=u.pathname==='/'?'index.html':u.pathname.slice(1),f=path.resolve(base,name);
 seen.push(name);
 if(!f.startsWith(base+path.sep)){res.writeHead(403);return res.end();}
 if(name==='optional-cdn-beacon.js'){
  const timer=setTimeout(()=>{res.writeHead(503);res.end('blocked');},16000);res.on('close',()=>clearTimeout(timer));return;
 }
 if(!old&&restricted&&name!=='sw.js'&&/\.(js|css)$/.test(name)){res.writeHead(503);return res.end('restricted path');}
 const send=()=>fs.readFile(f,(e,b)=>{
  if(e){res.writeHead(404);return res.end();}
  res.writeHead(200,{'Content-Type':types[path.extname(f)]||'text/plain','Cache-Control':'no-store'});
  if(name==='index.html'){
   let html=b.toString();
   if(!old&&optionalHang)html=html.replace('</body>','<script defer src="./optional-cdn-beacon.js"></script></body>');
   if(!old&&(corruptPage||corruptInstall&&u.searchParams.has('hemo_v')))html=html.replace('window.HemoBoot.finish();','window.HemoBoot.finish(); /* altered bundle */');
   return res.end(html);
  }
  res.end(b);
 });
 if(slowWorker&&name==='sw.js'){const timer=setTimeout(send,3000);res.on('close',()=>clearTimeout(timer));}else send();
});
let browser,url;
const engine=process.env.HEMO_QA_ENGINE==='webkit'?'webkit':'chromium';
const launch=()=>engine==='webkit'?webkit.launch({headless:true}):chromium.launch({...(process.env.HEMO_QA_BROWSER?{executablePath:process.env.HEMO_QA_BROWSER}:{channel:'msedge'}),headless:true,args:['--disable-gpu','--no-sandbox']});
async function open(options={},seed){const ctx=await browser.newContext(options);if(seed)await ctx.addInitScript(seed);const p=await ctx.newPage();p.setDefaultTimeout(14000);return [ctx,p];}
const ready=p=>p.waitForFunction(()=>window.HemoBoot?.isReady()&&document.querySelector('#splash').hidden);
const control=p=>p.waitForFunction(()=>!!navigator.serviceWorker.controller,{},{timeout:40000});
const offlineReady=p=>p.waitForFunction(()=>document.querySelector('#pwaStatus')?.textContent.includes('Offline ready')||document.querySelector('#pwaStatus')?.textContent.includes('آماده اجرا به‌صورت آفلاین')||document.querySelector('#pwaStatus')?.textContent.startsWith('آماده آفلاین · '),{},{timeout:40000});
const guest=async p=>{if(await p.locator('#guestButton').isVisible())await p.locator('#guestButton').click();};
const tap=async(p,n=1)=>{for(let i=0;i<n;i++)await p.locator('.cell-card').first().click();};
const total=(p,n)=>p.waitForFunction(v=>document.querySelector('#totalLabel')?.textContent.trim()===v,n+' / 100');
const guestSeed=()=>{localStorage.setItem('hemo_guest_preference','1');localStorage.setItem('hemo_install_prompt_seen','1');};
(async()=>{try{
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));url='http://127.0.0.1:'+server.address().port+'/';
 browser=await launch();
 let ctx,p;
 if(!process.env.HEMO_QA_ONLY_MIGRATION){
 // Reproduce Iran-like partial failure: every individual module and stylesheet
 // is unavailable; CDN-injected deferred request hangs for 16s; SW waits 3s.
 slowWorker=true;optionalHang=true;
 [ctx,p]=await open(devices['iPhone 13']);
 let errors=[];p.on('pageerror',e=>errors.push(e.message));let t=Date.now();
 await p.goto(url,{waitUntil:'commit'});await ready(p);const elapsed=Date.now()-t;
 assert.ok(elapsed<6000,'Startup waited for blocked resources: '+elapsed);
 await p.locator('#installDialog').waitFor({state:'visible'});assert.match(await p.locator('#installSteps').innerText(),/Safari/);
 assert.notEqual(await p.evaluate(()=>document.readyState),'complete');
 assert.equal(await p.evaluate(()=>!!navigator.serviceWorker.controller),false);
 await p.locator('#installLater').click();await guest(p);await tap(p,2);await total(p,2);await control(p);await offlineReady(p);await p.waitForTimeout(250);assert.equal(await p.locator("#updateBanner").isVisible(),false,"First installation must not announce an update");
 assert.equal(seen.filter(n=>n!=='sw.js'&&n!=='optional-cdn-beacon.js'&&/\.(js|css)$/.test(n)).length,0);
 console.log('PASS '+engine+' iPhone restricted network ready in '+elapsed+' ms; zero module/style requests; blocked deferred script does not prevent count');
 slowWorker=false;optionalHang=false;
 await p.reload({waitUntil:'commit'});await ready(p);assert.equal(await p.locator('#installDialog').isVisible(),false);await total(p,2);
 await ctx.setOffline(true);await p.reload({waitUntil:'commit'});await ready(p);await total(p,2);assert.deepEqual(errors,[]);await ctx.close();
 console.log('PASS iPhone first visit/offline readiness/remembered install dismissal/count preservation');
 if(engine==='chromium'){
  optionalHang=true;[ctx,p]=await open(devices['Pixel 7']);const at=Date.now();await p.goto(url,{waitUntil:'commit'});await ready(p);assert.ok(Date.now()-at<6000);optionalHang=false;
  await p.evaluate(()=>{const event=new Event('beforeinstallprompt',{cancelable:true});event.prompt=async()=>{window.qaPromptInvoked=true;};event.userChoice=Promise.resolve({outcome:'accepted'});window.dispatchEvent(event);});
  await p.locator('#installNow').click();assert.equal(await p.evaluate(()=>window.qaPromptInvoked),true);await guest(p);await ctx.close();
  console.log('PASS Android installation prompt bridge (simulated browser event)');
 }
 [ctx,p]=await open(devices['iPhone 13'],()=>{Object.defineProperty(navigator,'standalone',{get:()=>true});localStorage.setItem('hemo_guest_preference','1');});
 await p.goto(url);await ready(p);assert.equal(await p.locator('#installDialog').isVisible(),false);await control(p);await offlineReady(p);
 await p.locator('#mobileSettings').click();await p.locator('#btnCheckUpdate').click();await p.waitForFunction(()=>!document.querySelector('#btnCheckUpdate').disabled);
 await ctx.close();console.log('PASS standalone launch, no duplicate install prompt, manual update check');
 [ctx,p]=await open({serviceWorkers:'block'},guestSeed);await p.goto(url);await ready(p);await tap(p,3);await total(p,3);
 corruptPage=true;await p.reload();await p.locator('#bootRetry').waitFor({state:'visible'});assert.equal(await p.evaluate(()=>window.HemoBoot.isReady()),false);
 const raw=await p.evaluate(()=>localStorage.getItem('hemocount_v22_guest'));assert.ok(raw);
 corruptPage=false;await p.locator('#bootRetry').click();await ready(p);await total(p,3);await ctx.close();
 [ctx,p]=await open({serviceWorkers:'block'},()=>{localStorage.setItem('hemocount_v22_guest','{broken');});
 await p.goto(url);await p.locator('#bootRetry').waitFor({state:'visible'});assert.equal(await p.evaluate(()=>localStorage.getItem('hemocount_v22_guest')),'{broken');
 const dl=p.waitForEvent('download');await p.locator('#bootExport').click();assert.equal((await dl).suggestedFilename(),'HemoCount-local-recovery.json');await ctx.close();
 console.log('PASS invalid bundle CSP gate, startup recovery, intact draft, corrupt storage retained and backup');
 }
 if(!fs.existsSync(path.join(oldRoot,'index.html')))throw Error('Migration requires v3.0-beta.1 archive');
 await browser.close();browser=await launch();
 old=true;[ctx,p]=await open(devices[engine==='webkit'?'iPhone 13':'Pixel 7'],guestSeed);await p.goto(url);await guest(p);await control(p);await tap(p,4);await total(p,4);
 old=false;corruptInstall=true;await p.evaluate(async()=>{const reg=await navigator.serviceWorker.getRegistration();await reg.update();});
 await p.waitForFunction(async()=>{const r=await navigator.serviceWorker.getRegistration();return !r.installing&&!r.waiting;},{},{timeout:40000});await total(p,4);
 corruptInstall=false;
 // Wait for each update attempt to settle. Chromium can discard failed installs
 // and coalesce a subsequent immediate update into the failed update job.
 for(let attempt=1;attempt<=4;attempt++){
  await p.waitForTimeout(1200);await p.evaluate(async()=>{const reg=await navigator.serviceWorker.getRegistration();await reg.update();});
  await p.waitForFunction(async()=>{const r=await navigator.serviceWorker.getRegistration();return !!r.waiting||!r.installing;},{},{timeout:35000});
  const status=await p.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();return {waiting:!!r.waiting,installing:r.installing?.state,active:r.active?.state};});
  console.log('Update retry',attempt,JSON.stringify(status));if(status.waiting)break;
 }
 await p.locator('#updateBanner').waitFor({state:'visible',timeout:40000});await total(p,4);
 assert.match(await p.locator('footer').innerText(),/3\.0\.0-beta\.1/);
 await p.locator('#applyUpdate').click();await p.waitForFunction(()=>document.querySelector('meta[name=hemo-build]')?.content.includes('beta.6'),{},{timeout:40000});await ready(p);await total(p,4);assert.match(await p.locator('footer').innerText(),/3\\.0\\.0-beta\\.6/);await offlineReady(p);
 await ctx.setOffline(true);await p.reload({waitUntil:'commit'});await ready(p);await total(p,4);await ctx.close();
 console.log('PASS beta.1 → beta.6 actual worker migration, damaged bundle rejected, explicit activation, persisted count and offline boot');
 }catch(e){console.error(e);process.exitCode=1;}finally{if(browser)await browser.close();server.closeAllConnections?.();server.close();}})();
