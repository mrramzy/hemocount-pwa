const {chromium,devices}=require('playwright-core'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=__dirname,oldRoot=path.join(root,'v2.3'),types={'.html':'text/html','.js':'application/javascript','.css':'text/css','.png':'image/png','.json':'application/json','.svg':'image/svg+xml'};
let old=false,missing='',slowWorker=false,optionalFailure=false;
const server=http.createServer((req,res)=>{
 const base=old?oldRoot:root;const u=new URL(req.url,'http://localhost'),name=u.pathname==='/'?'index.html':u.pathname.slice(1);const f=path.resolve(base,name);
 if(!f.startsWith(base+path.sep)){res.writeHead(403);return res.end();}
 const send=()=>{if(missing===name){res.writeHead(503);return res.end('unavailable');}
 fs.readFile(f,(e,b)=>{if(e){res.writeHead(404);return res.end();}res.writeHead(200,{'Content-Type':types[path.extname(f)]||'text/plain','Cache-Control':'no-store'});res.end(optionalFailure&&name==='index.html'?b.toString().replace('</body>','<script defer src="./optional-cdn-beacon.js"></script></body>'):b);});};
 if(slowWorker&&name==='sw.js')setTimeout(send,3000);else send();
});
let browser,url;
const launch=()=>chromium.launch({...(process.env.HEMO_QA_BROWSER?{executablePath:process.env.HEMO_QA_BROWSER}:{channel:'msedge'}),headless:true,args:['--disable-gpu','--no-sandbox']});
async function open(options={},seed){const ctx=await browser.newContext(options);if(seed)await ctx.addInitScript(seed);const p=await ctx.newPage();p.setDefaultTimeout(12000);return [ctx,p];}
const ready=p=>p.waitForFunction(()=>window.HemoBoot?.isReady()&&document.querySelector('#splash').hidden);
const control=p=>p.waitForFunction(()=>!!navigator.serviceWorker.controller,{},{timeout:30000});
const guest=async p=>{if(await p.locator('#guestButton').isVisible())await p.locator('#guestButton').click();};
const tap=async(p,n=1)=>{for(let i=0;i<n;i++)await p.locator('.cell-card').first().click();};
const total=(p,n)=>p.waitForFunction(v=>document.querySelector('#totalLabel')?.textContent.trim()===v,n+' / 100');
const guestSeed=()=>{localStorage.setItem('hemo_guest_preference','1');localStorage.setItem('hemo_install_prompt_seen','1');};
(async()=>{try{
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));url='http://127.0.0.1:'+server.address().port+'/';
 browser=await launch();
 // iPhone-sized first visit: registration delay must not delay the workspace.
 slowWorker=true;optionalFailure=true;
 let [ctx,p]=await open(devices['iPhone 13']);
 let errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(url);await ready(p);
 await p.locator('#installDialog').waitFor({state:'visible'});assert.match(await p.locator('#installSteps').innerText(),/Safari/);assert.equal(await p.evaluate(()=>!!navigator.serviceWorker.controller),false);
 await p.locator('#installLater').click();await guest(p);await tap(p,2);await total(p,2);await control(p);slowWorker=false;optionalFailure=false;
 await p.reload();await ready(p);assert.equal(await p.locator('#installDialog').isVisible(),false);await total(p,2);
 await ctx.setOffline(true);await p.reload();await ready(p);await total(p,2);assert.deepEqual(errors,[]);await ctx.close();
 console.log('PASS mobile first visit, optional install, fast local boot with slow worker, remembered skip, offline reload and counts');
 // Native Android prompt is browser-managed; simulate event to exercise UI bridge.
 [ctx,p]=await open(devices['Pixel 7']);await p.goto(url);await ready(p);
 await p.evaluate(()=>{const event=new Event('beforeinstallprompt',{cancelable:true});event.prompt=async()=>{window.qaPromptInvoked=true;};event.userChoice=Promise.resolve({outcome:'accepted'});window.dispatchEvent(event);});
 await p.locator('#installNow').click();assert.equal(await p.evaluate(()=>window.qaPromptInvoked),true);await guest(p);await ctx.close();
 [ctx,p]=await open(devices['iPhone 13'],()=>{Object.defineProperty(navigator,'standalone',{get:()=>true});localStorage.setItem('hemo_guest_preference','1');});
 await p.goto(url);await ready(p);assert.equal(await p.locator('#installDialog').isVisible(),false);await ctx.close();
 console.log('PASS Android prompt bridge (simulated event) and standalone skip');
 // Preserve real stored draft through a required-file failure and retry.
 [ctx,p]=await open({serviceWorkers:'block'},guestSeed);await p.goto(url);await ready(p);await tap(p,3);await total(p,3);
 missing='field-counter.js';await p.reload();await p.locator('#bootRetry').waitFor({state:'visible'});assert.equal(await p.evaluate(()=>window.HemoBoot.isReady()),false);
 const raw=await p.evaluate(()=>localStorage.getItem('hemocount_v22_guest'));assert.ok(raw);
 missing='';await p.locator('#bootRetry').click();await ready(p);await total(p,3);await ctx.close();
 [ctx,p]=await open({serviceWorkers:'block'},()=>{localStorage.setItem('hemocount_v22_guest','{broken');});
 await p.goto(url);await p.locator('#bootRetry').waitFor({state:'visible'});assert.equal(await p.evaluate(()=>localStorage.getItem('hemocount_v22_guest')),'{broken');
 const dl=p.waitForEvent('download');await p.locator('#bootExport').click();assert.equal((await dl).suggestedFilename(),'HemoCount-local-recovery.json');await ctx.close();
 console.log('PASS missing required file recovery, saved count intact, corrupt storage remains untouched, emergency export');
 if(!fs.existsSync(path.join(oldRoot,'index.html')))throw Error('Migration requires repository root with v2.3 archive');
 await browser.close();browser=await launch();
 old=true;[ctx,p]=await open({},guestSeed);await p.goto(url);await guest(p);await control(p);await tap(p,4);await total(p,4);
 old=false;missing='field-counter.js';await p.evaluate(async()=>{const reg=await navigator.serviceWorker.getRegistration();await reg.update();});await p.waitForFunction(async()=>{const r=await navigator.serviceWorker.getRegistration();return !r.installing&&!r.waiting;},{},{timeout:35000});await total(p,4);
 missing='';await p.evaluate(async()=>{const reg=await navigator.serviceWorker.getRegistration();await reg.update();});
 await p.locator('#updateBanner').waitFor({state:'visible',timeout:35000});await total(p,4);
 assert.match(await p.locator('footer').innerText(),/2\.3/);
 await p.locator('#applyUpdate').click();await ready(p);await total(p,4);assert.match(await p.locator('footer').innerText(),/3\.0\.0-beta\.1/);
 await ctx.setOffline(true);await p.reload();await ready(p);await total(p,4);await ctx.close();
 console.log('PASS actual V2.3 → V3 migration, incomplete update rejected, explicit activation, count retained and offline V3 boot');
 }catch(e){console.error(e);process.exitCode=1;}finally{if(browser)await browser.close();server.close();}})();
