// Desktop Edge emulates a touch-enabled iPhone viewport; real iOS testing remains separate.
const {chromium,devices}=require('playwright-core'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=__dirname,types={'.html':'text/html','.js':'application/javascript','.css':'text/css','.png':'image/png','.json':'application/json','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{let f=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);if(f===root)f=path.join(root,'index.html');if(!f.startsWith(root+path.sep)){res.writeHead(403);return res.end();}fs.readFile(f,(e,b)=>{if(e){res.writeHead(404);return res.end();}res.writeHead(200,{'Content-Type':types[path.extname(f)]||'text/plain','Cache-Control':'no-store'});res.end(b);});});
(async()=>{let browser;try{
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));browser=await chromium.launch({...(process.env.HEMO_QA_BROWSER?{executablePath:process.env.HEMO_QA_BROWSER}:{channel:'msedge'}),headless:true,args:['--disable-gpu','--no-sandbox']});
 const context=await browser.newContext({...devices['iPhone 13'],deviceScaleFactor:1});const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(10000);
 await page.addInitScript(()=>{localStorage.setItem('hemo_guest_preference','1');localStorage.setItem('hemo_install_prompt_seen','1');if(!localStorage.getItem('hemo_theme'))localStorage.setItem('hemo_theme','light');});
 await page.goto('http://127.0.0.1:'+server.address().port+'/');await page.waitForFunction(()=>!document.querySelector('#splash')||document.querySelector('#splash').hidden);
 const checkTheme=async(theme,rgb,hex)=>{
   const info=await page.evaluate(()=>{const root=document.documentElement;root.style.setProperty('--hemo-safe-top','47px');root.style.setProperty('--hemo-safe-left','12px');root.style.setProperty('--hemo-safe-right','12px');return {theme:root.dataset.theme,meta:document.querySelector('meta[name="theme-color"]').content,bg:getComputedStyle(root).backgroundColor,strip:getComputedStyle(document.body,'::before').backgroundColor,height:getComputedStyle(document.body,'::before').height,header:document.querySelector('header').getBoundingClientRect().top,scheme:getComputedStyle(root).colorScheme,width:root.scrollWidth,viewport:innerWidth,oldMeta:!!document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]'),touch:getComputedStyle(root).touchAction,viewportMeta:document.querySelector('meta[name="viewport"]').content};});
   assert.equal(info.theme,theme);assert.equal(info.meta,hex);assert.equal(info.bg,rgb);assert.equal(info.strip,rgb);assert.equal(info.height,'47px');assert.equal(info.scheme,theme);assert.ok(info.header>=47);assert.ok(info.width<=info.viewport);assert.equal(info.oldMeta,false);assert.equal(info.touch,'manipulation');assert.doesNotMatch(info.viewportMeta,/user-scalable=no|maximum-scale=1/);
 };
 await checkTheme('light','rgb(248, 250, 252)','#f8fafc');await page.locator('#mobileSettings').tap();await page.locator('#mobileTheme').tap();await page.locator('#mobileSettings').tap();await checkTheme('dark','rgb(15, 23, 42)','#0f172a');await page.reload();await checkTheme('dark','rgb(15, 23, 42)','#0f172a');await page.locator('#mobileSettings').tap();await page.locator('#mobileTheme').tap();await page.locator('#mobileSettings').tap();await checkTheme('light','rgb(248, 250, 252)','#f8fafc');
 console.log('PASS theme on reload, theme-color and simulated safe-area corners/light/dark, no overflow');
 await page.waitForTimeout(350);
 const tap=async selector=>{const box=await page.locator(selector).first().boundingBox();assert.ok(box);await page.touchscreen.tap(box.x+box.width/2,box.y+box.height/2);};
 const scale=()=>page.evaluate(()=>visualViewport.scale);
 const initial=await scale();
 // Count three quick taps on the same physical cell, including the legacy iOS fallback.
 for(let i=0;i<3;i++)await tap('.cell-card .cell-name');
 assert.equal(await page.locator('#totalLabel').innerText(),'3 / 100');assert.equal(await scale(),initial);
 await page.waitForTimeout(350);for(let i=0;i<2;i++)await tap('.cell-card .btn-minus');assert.equal(await page.locator('#totalLabel').innerText(),'1 / 100');assert.equal(await scale(),initial);
 await page.waitForTimeout(350);
 // Test quick count in the separate manual workspace as well.
 await page.locator('#counterModeToggle').tap();await page.locator('[data-mode="plt"]').tap();await page.waitForTimeout(300);
 for(let i=0;i<3;i++)await tap('#pltPlus');assert.equal(await page.locator('#pltCurrent').inputValue(),'3');assert.equal(await scale(),initial);
 // A normal scrolling gesture must not be converted into another count.
 const cdp=await context.newCDPSession(page);const p=await page.locator('#pltPlus').boundingBox();const x=Math.floor(p.x+p.width/2),y=Math.floor(p.y+p.height/2);await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});for(let i=1;i<=5;i++)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:y-i*22}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});assert.equal(await page.locator('#pltCurrent').inputValue(),'3');
 await page.evaluate(()=>navigator.serviceWorker.ready);await page.waitForFunction(()=>!!navigator.serviceWorker.controller);assert.ok(await page.evaluate(async()=>{const key=(await caches.keys()).find(k=>k.includes('v3.0.0-beta.2'));return !!key&&!!(await(await caches.open(key)).match('./index.html?hemo_v='+document.querySelector('meta[name=hemo-build]').content));}));
 await context.setOffline(true);await page.reload();assert.equal(await page.locator('#pltCurrent').inputValue(),'3');assert.equal(await page.evaluate(()=>document.documentElement.dataset.theme),'light');assert.deepEqual(errors,[]);
 console.log('PASS rapid WBC +/− and platelet taps, no zoom or missing/double counts, swipe safe, offline shell and draft');
 }catch(e){console.error(e);process.exitCode=1;}finally{if(browser)await browser.close();server.close();}})();
