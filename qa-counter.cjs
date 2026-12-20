// Run with playwright-core + Microsoft Edge installed; set HEMO_QA_URL optionally.
const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(process.env.HEMO_QA_ROOT||__dirname);
const types={'.html':'text/html','.js':'application/javascript','.css':'text/css','.png':'image/png','.json':'application/json','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{let f=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);if(f===root)f=path.join(root,'index.html');if(!f.startsWith(root+path.sep)){res.writeHead(403);return res.end();}fs.readFile(f,(e,b)=>{if(e){res.writeHead(404);return res.end();}res.writeHead(200,{'Content-Type':types[path.extname(f)]||'text/plain','Cache-Control':'no-store'});res.end(b);});});
(async()=>{let browser;try{
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));browser=await chromium.launch({channel:'msedge',headless:true,args:['--disable-gpu']});
 const context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1});const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());page.setDefaultTimeout(5000);
 const url=process.env.HEMO_QA_URL||'http://127.0.0.1:'+server.address().port+'/';
 await page.goto(url);await page.waitForTimeout(300);if(await page.locator('#guestButton').isVisible())await page.locator('#guestButton').click();
 const b=id=>page.locator('#'+id).click(),val=id=>page.locator('#'+id).inputValue(),txt=id=>page.locator('#'+id).textContent();
 const set=async(id,v)=>{await page.locator('#'+id).fill(String(v));await page.locator('#'+id).blur();};
 const mode=async k=>{await b('counterModeToggle');await page.locator('[data-mode="'+k+'"]').click();await page.waitForTimeout(260);assert.equal(await val('counterMode'),k);};
 const fit=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'horizontal overflow');
 const shot=async name=>{if(process.env.HEMO_QA_SHOTS)await page.screenshot({path:path.join(process.env.HEMO_QA_SHOTS,name+'.png'),fullPage:true});};
 assert.deepEqual(errors,[]);await fit();await page.locator('.cell-card').first().click();assert.equal(await txt('totalLabel'),'1 / 100');
 await b('btnUndo');assert.equal(await txt('totalLabel'),'0 / 100');await b('btnRedo');assert.equal(await txt('totalLabel'),'1 / 100');
 await b('counterPrefsToggle');await set('countTarget',300);assert.equal(await txt('totalLabel'),'1 / 300');
 await page.locator('#countVoice').selectOption('25');await b('countLayoutEdit');const before=await page.locator('.cell-card .code').first().innerText();
 await page.locator('.layout-arrange button').nth(1).click();assert.notEqual(await page.locator('.cell-card .code').first().innerText(),before);await b('layoutEditDone');await shot('differential');
 console.log('PASS WBC count/undo/redo, arbitrary target, rearrangement, width');
 await mode('plt');await fit();await shot('platelet');assert.equal(await val('pltCurrent'),'0');for(let i=0;i<10;i++){await set('pltCurrent',12);await b('pltNext');if(i===0)assert.equal(await page.locator('.manual-result strong').innerText(),'—');}
 assert.match(await page.locator('.manual-result strong').innerText(),/240/);await page.locator('#pltClumps').check();assert.equal(await page.locator('.manual-result strong').innerText(),'—');await page.locator('#pltClumps').uncheck();
 await page.keyboard.press('1');assert.equal(await txt('totalLabel'),'1 / 300');await page.reload();await page.waitForTimeout(350);assert.equal(await val('counterMode'),'plt');assert.match(await page.locator('.manual-result strong').innerText(),/240/);await shot('platelet-result');
 console.log('PASS 10-field PLT, clump gate, draft reload, keyboard isolation');
 await mode('neub');await fit();await shot('neubauer');for(let i=0;i<8;i++){await set('neubCount',10);await b('neubNext');}
 assert.match(await page.locator('.manual-result strong').innerText(),/2,000/);await shot('neubauer-result');
 await mode('retic');await page.locator('[data-tally="0"]').click();await page.locator('[data-tally="1"]').click();assert.match(await page.locator('.manual-metrics').innerText(),/50/);
 await b('tallyUndo');await b('tallyRedo');await mode('marrow');await page.locator('[data-tally="1"]').click();await page.locator('[data-tally="8"]').click();await page.locator('[data-tally="10"]').click();assert.equal(await page.locator('.manual-result strong').innerText(),'2');await page.locator('[data-tally="0"]').click();assert.equal(await page.locator('.manual-result strong').innerText(),'—');await mode('fluid');await page.locator('[data-tally="0"]').click();await page.locator('#counterManual > div.card > details.manual-settings > summary').click();await page.locator('#fluidSpecimen').selectOption('CSF');await mode('custom');await page.locator('#counterManual > div.card > details.manual-settings > summary').click();await page.locator('#customLabels').fill('Alpha\nBeta');await b('customApply');await page.locator('[data-tally="0"]').click();
 console.log('PASS interactive Neubauer, retic, marrow, fluid and custom');
 await b('atlasCounter');await page.locator('#atlasQuery').fill('platelet');assert.equal(await page.locator('#atlasResults a').count(),1);await b('atlasClose');
 await b('tabReport');assert.match(await txt('reportOut'),/Estimated PLT: 240/);assert.match(await txt('reportOut'),/\[NEUBAUER W\]/);assert.match(await txt('reportOut'),/Specimen: CSF/);await b('btnSaveCase');await b('tabCounter');
 // New sample preserves the saved record.
 await b('counterPrefsToggle');await b('newSample');assert.equal(await val('counterMode'),'diff');assert.equal(await txt('totalLabel'),'0 / 100');await mode('custom');assert.match(await page.locator('[data-tally="0"]').innerText(),/Alpha/);await mode('diff');
 const db=await page.evaluate(()=>JSON.parse(localStorage.getItem('hemocount_v22_guest')));assert.ok(db.profiles[0].records.some(r=>r.manual.plt.fields.length===10));await fit();await page.setViewportSize({width:320,height:740});await page.evaluate(()=>document.documentElement.dataset.theme='light');await mode('plt');await fit();await shot('platelet-light-320');await mode('diff');await page.locator('#counterModeToggle').click();await page.waitForTimeout(300);await shot('mode-menu-light-320');await page.keyboard.press('Escape');
 // Service worker cache is validated separately from network/cloud.
 await page.evaluate(()=>navigator.serviceWorker.ready);await page.waitForTimeout(300);const cached=await page.evaluate(async()=>{const keys=await caches.keys();const c=await caches.open(keys.find(k=>k.includes('beta5')));return !!(await c.match('./counter-core.js'))&&!!(await c.match('./counter-workspace.css'))&&!!(await c.match('./atlas-reference.js'));});assert.ok(cached);
 await context.setOffline(true);await page.reload();await page.waitForTimeout(300);assert.equal(await txt('totalLabel'),'0 / 100');assert.deepEqual(errors,[]);console.log('PASS atlas search, report/save, new sample safety, cached shell offline, no JavaScript errors');
 }catch(e){console.error(e);process.exitCode=1;}finally{if(browser)await browser.close();server.close();}})();
