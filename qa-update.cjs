const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=__dirname, types={'.html':'text/html','.js':'application/javascript','.css':'text/css','.png':'image/png','.json':'application/json','.svg':'image/svg+xml'};
let newWorker=false;
const server=http.createServer((req,res)=>{let f=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);if(f===root)f=path.join(root,'index.html');if(!f.startsWith(root+path.sep)){res.writeHead(403);return res.end();}fs.readFile(f,(e,b)=>{if(e){res.writeHead(404);return res.end();}res.writeHead(200,{'Content-Type':types[path.extname(f)]||'text/plain','Cache-Control':'no-store'});res.end(f.endsWith(path.sep+'sw.js')&&newWorker?b.toString().replace(/const CACHE = "([^"]+)"/,(_,key)=>'const CACHE = "'+key+'qa-"'):b);});});
(async()=>{let browser;try{
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));browser=await chromium.launch({...(process.env.HEMO_QA_BROWSER?{executablePath:process.env.HEMO_QA_BROWSER}:{channel:'msedge'}),headless:true,args:['--disable-gpu','--no-sandbox']});
 const context=await browser.newContext({viewport:{width:320,height:740}});const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(10000);
 const url='http://127.0.0.1:'+server.address().port+'/';await page.goto(url);
 if(await page.locator('#guestButton').isVisible())await page.locator('#guestButton').click();
 await page.evaluate(async()=>{await navigator.serviceWorker.ready;});await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 await page.locator('.cell-card').first().click();assert.equal(await page.locator('#totalLabel').innerText(),'1 / 100');
 newWorker=true;await page.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();await r.update();});await page.locator('#updateBanner').waitFor({state:'visible'});
 assert.match(await page.locator('#updateTitle').innerText(),/نسخه جدید/);assert.doesNotMatch(await page.locator('#updateBanner').innerText(),/Update|Later/);
 assert.ok(await page.locator('#updateBanner').evaluate(e=>{let r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.bottom<=innerHeight;}));
 await page.locator('#btnLang').evaluate(e=>e.click());assert.equal(await page.locator('#updateTitle').innerText(),'Update available');assert.doesNotMatch(await page.locator('#updateBanner').innerText(),/[\u0600-\u06ff]/);
 await Promise.all([page.waitForEvent('load'),page.locator('#applyUpdate').click()]);await page.waitForFunction(()=>document.querySelector('#totalLabel')?.textContent==='1 / 100');assert.equal(await page.locator('#totalLabel').innerText(),'1 / 100');assert.deepEqual(errors,[]);
 console.log('PASS real service-worker update: Persian/English exclusive, 320px safe fit, active count retained, no JS errors');
 }catch(e){console.error(e);process.exitCode=1;}finally{if(browser)await browser.close();server.close();}})();
