const {chromium,webkit,devices}=require('playwright-core'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=__dirname,types={'.html':'text/html','.js':'application/javascript','.css':'text/css','.png':'image/png','.json':'application/json','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{let f=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);if(f===root)f=path.join(root,'index.html');if(!f.startsWith(root+path.sep)){res.writeHead(403);return res.end();}fs.readFile(f,(e,b)=>{if(e){res.writeHead(404);return res.end();}res.writeHead(200,{'Content-Type':types[path.extname(f)]||'text/plain','Cache-Control':'no-store'});res.end(b);});});
(async()=>{try{
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
 for(const [engine,device] of (process.env.HEMO_QA_ENGINE==='chromium'?[[chromium,'Pixel 7']]:[[chromium,'Pixel 7'],[webkit,'iPhone 13']])){
  const browser=await engine.launch({headless:true,...(engine===chromium?{args:['--no-sandbox'],...(process.env.HEMO_QA_BROWSER?{executablePath:process.env.HEMO_QA_BROWSER}:{})}: {})});
  try{
   const ctx=await browser.newContext({...devices[device],deviceScaleFactor:1});const page=await ctx.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());
   await page.addInitScript(()=>{localStorage.setItem('hemo_guest_preference','1');localStorage.setItem('hemo_install_prompt_seen','1');});
   await page.goto('http://127.0.0.1:'+server.address().port+'/');await page.waitForFunction(()=>!document.querySelector('#splash')||document.querySelector('#splash').hidden);
   const click=id=>page.locator('#'+id).click(),txt=id=>page.locator('#'+id).textContent();
   await page.locator('.cell-card').first().tap();assert.equal(await txt('totalLabel'),'1 / 100');
   const active=()=>page.locator('.panel.active').getAttribute('id');
   const swipe=async(selector,dx,dy)=>page.locator(selector).first().evaluate(async(el,[dx,dy])=>{
    const r=el.getBoundingClientRect(),x=Math.round(r.left+r.width/2),y=Math.round(r.top+r.height/2);
    const dispatch=(type,cx,cy,end=false)=>{const evt=new Event(type,{bubbles:true,cancelable:true});const p={identifier:17,clientX:cx,clientY:cy,target:el};Object.defineProperties(evt,{touches:{value:end?[]:[p]},changedTouches:{value:[p]}});el.dispatchEvent(evt);};
    dispatch('touchstart',x,y);for(let i=1;i<=6;i++){dispatch('touchmove',x+dx*i/6,y+dy*i/6);await new Promise(r=>setTimeout(r,12));}dispatch('touchend',x+dx,y+dy,true);
   },[dx,dy]);
   await swipe('.cell-card',-45,12);assert.equal(await txt('totalLabel'),'1 / 100');assert.equal(await active(),'morphology');
   await swipe('#morphology',45,8);assert.equal(await active(),'counter');
   await swipe('#totalLabel',-5,110);assert.equal(await active(),'counter');
   // Real Chromium touch gesture, not a forged DOM event.
   if(engine===chromium){
    const cdp=await ctx.newCDPSession(page),box=await page.locator('.cell-card').nth(1).boundingBox(),x=Math.round(box.x+box.width*.75),y=Math.round(box.y+box.height/2);
    await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
    for(let d=8;d<=48;d+=8){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x-d,y:y+d*.22}]});await page.waitForTimeout(12);}
    await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    assert.equal(await active(),'morphology');assert.equal(await txt('totalLabel'),'1 / 100');
    await click('tabCounter');
    // Genuine quick reverse swipe on the tab strip, and short cancel/normal tap.
    const nav=await page.locator('#tabCounter').boundingBox(),nx=Math.round(nav.x+nav.width/2),ny=Math.round(nav.y+nav.height/2);
    await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:nx+70,y:ny}]});
    for(let d=9;d<=45;d+=9)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:nx+70-d,y:ny}]});
    await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});assert.equal(await active(),'morphology');
    await click('tabCounter');assert.equal(await txt('totalLabel'),'1 / 100');
   }
   // Native mouse drag from a cell; no accidental count.
   const box=await page.locator('.cell-card').nth(1).boundingBox();
   await page.mouse.move(box.x+box.width*.75,box.y+box.height/2);await page.mouse.down();await page.mouse.move(box.x+box.width*.75-100,box.y+box.height/2,{steps:8});await page.mouse.up();
   assert.equal(await active(),'morphology');assert.equal(await txt('totalLabel'),'1 / 100');
   if(engine===chromium){const nav=await page.locator('#tabMorph').boundingBox();await page.mouse.move(nav.x+nav.width/2,nav.y+nav.height/2);await page.mouse.wheel(-110,0);await page.waitForFunction(()=>document.querySelector('.panel.active')?.id==='counter');}else{await swipe('#morphology',45,8);assert.equal(await active(),'counter');}
   assert.equal(await txt('totalLabel'),'1 / 100');
   await click('tabReport');await page.locator('#sampleId').fill('QA-001');await page.locator('#patientName').fill('QA Synthetic');await click('btnSaveCase');
   await click('tabHistory');assert.equal(await txt('historyCount'),'1');assert.match(await txt('historyList'),/QA-001/);
   await page.locator('#historySearch').fill('QA Synthetic');assert.equal(await txt('historyCount'),'1');
   await page.locator('#historySearch').fill('none');assert.match(await txt('historyList'),/نتیجه‌ای یافت نشد/);
   await page.locator('#historySearch').fill('');assert.match(await txt('historyList'),/محلی/);
   await page.locator('#history .history-settings').first().locator('summary').click();assert.doesNotMatch(await txt('syncStatus'),/Local|Pending/);
   await page.locator('#btnLang').evaluate(e=>e.click());assert.match(await txt('syncStatus'),/Local-only guest/);assert.doesNotMatch(await txt('historyCardTitle'),/[\u0600-\u06ff]/);
   assert.equal(await page.locator('#accountButton svg').count(),1);
   await click('tabCalculators');assert.ok(await page.locator('#calculatorList summary').filter({hasText:'Platelets — oil immersion'}).count());const esr=page.locator('#esrCalculatorList details');assert.equal(await esr.count(),3);
   assert.equal(await page.locator('#accountButton').evaluate(e=>getComputedStyle(e,'::before').content),'none');
   assert.ok(await page.locator('#calculatorReferences').evaluate(e=>e.closest('#settingsResources')!==null),'general references are centralized in Settings');
   assert.doesNotMatch(await page.locator('footer').innerText(),/Designed by Hooman/);
   const logo=page.locator('.brand-theme-logo');assert.equal(await logo.count(),1);const oldColor=await logo.evaluate(e=>getComputedStyle(e).color);await page.locator('#mobileSettings').click();await page.locator('#mobileTheme').click();await page.locator('#mobileSettings').click();assert.notEqual(await logo.evaluate(e=>getComputedStyle(e).color),oldColor);await page.locator('#mobileSettings').click();await page.locator('#mobileTheme').click();await page.locator('#mobileSettings').click();
   await page.locator('#esrGroup > summary').click();await esr.first().locator('summary').click();const inputs=esr.first().locator('input');await inputs.nth(0).fill('80');await inputs.nth(1).fill('25.8');assert.equal(await esr.first().locator('output').innerText(),'41.10 mm/h');
   await inputs.nth(1).fill('55');assert.equal(await esr.first().locator('output').innerText(),'Outside method range');
   await page.locator('#millerESR summary').click();await page.locator('#millerAge').fill('60');await page.locator('#millerSex').selectOption('male');await page.locator('#millerMeasured').fill('45');
   assert.equal(await txt('millerLimit'),'30.00 mm/h');assert.equal(await txt('millerValue'),'45 mm/h');
   await page.locator('#millerMeasured').fill('90');assert.equal(await txt('millerLimit'),'30.00 mm/h');assert.equal(await txt('millerValue'),'90 mm/h');
   await page.locator('#millerSex').selectOption('female');assert.equal(await txt('millerLimit'),'35.00 mm/h');
   await page.locator('#millerAge').fill('70');assert.equal(await txt('millerLimit'),'Outside method range');
   await page.locator('#btnLang').evaluate(e=>e.click());assert.equal(await esr.first().locator('output').innerText(),'خارج از محدوده روش');assert.equal(await txt('millerLimit'),'خارج از محدوده روش');
   for(const tab of ['tabCounter','tabHistory','tabCalculators']){await page.setViewportSize({width:320,height:740});await click(tab);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),tab+' overflow');}
   assert.deepEqual(errors,[]);console.log('PASS '+engine.name()+' '+device+': swipe and protected counting, history filters, FA/EN, ESR input guards, 320px fit');
   await ctx.close();
   // Desktop trackpad/wheel and mouse drag must use a desktop context:
   // Playwright does not implement mouse.wheel in mobile WebKit.
   const desk=await browser.newContext({viewport:{width:500,height:880},deviceScaleFactor:1});const dp=await desk.newPage();
   await dp.addInitScript(()=>{localStorage.setItem('hemo_guest_preference','1');localStorage.setItem('hemo_install_prompt_seen','1');});
   await dp.goto('http://127.0.0.1:'+server.address().port+'/');await dp.waitForFunction(()=>!document.querySelector('#splash')||document.querySelector('#splash').hidden);
   await dp.locator('.cell-card').first().click();assert.equal(await dp.locator('#totalLabel').textContent(),'1 / 100');
   const dbx=await dp.locator('.cell-card').nth(1).boundingBox();await dp.mouse.move(dbx.x+dbx.width*.78,dbx.y+dbx.height/2);await dp.mouse.down();await dp.mouse.move(dbx.x+dbx.width*.78-100,dbx.y+dbx.height/2,{steps:8});await dp.mouse.up();
   assert.equal(await dp.locator('.panel.active').getAttribute('id'),'morphology');assert.equal(await dp.locator('#totalLabel').textContent(),'1 / 100');
   const dnav=await dp.locator('#tabMorph').boundingBox();await dp.mouse.move(dnav.x+dnav.width/2,dnav.y+dnav.height/2);await dp.mouse.wheel(-120,0);await dp.waitForFunction(()=>document.querySelector('.panel.active')?.id==='counter');
   assert.equal(await dp.locator('#totalLabel').textContent(),'1 / 100');await desk.close();console.log('PASS '+engine.name()+' 500px desktop: real mouse drag, horizontal wheel, no extra count');
  }finally{await browser.close();}
 }
}catch(e){console.error(e);process.exitCode=1;}finally{server.close();}})();
