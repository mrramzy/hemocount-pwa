const {chromium,webkit,devices}=require('playwright-core'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=__dirname,types={'.html':'text/html','.js':'application/javascript','.css':'text/css','.png':'image/png','.json':'application/json','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{let f=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);if(f===root)f=path.join(root,'index.html');if(!f.startsWith(root+path.sep)){res.writeHead(403);return res.end();}fs.readFile(f,(e,b)=>{if(e){res.writeHead(404);return res.end();}res.writeHead(200,{'Content-Type':types[path.extname(f)]||'text/plain','Cache-Control':'no-store'});res.end(b);});});
(async()=>{try{
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
 for(const [engine,device] of [[chromium,'Pixel 7'],[webkit,'iPhone 13']]){
  const browser=await engine.launch({headless:true,...(engine===chromium?{args:['--no-sandbox']}: {})});
  try{
   const ctx=await browser.newContext({...devices[device],deviceScaleFactor:1});const page=await ctx.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());
   await page.addInitScript(()=>{localStorage.setItem('hemo_guest_preference','1');localStorage.setItem('hemo_install_prompt_seen','1');});
   await page.goto('http://127.0.0.1:'+server.address().port+'/');await page.waitForFunction(()=>!document.querySelector('#splash')||document.querySelector('#splash').hidden);
   const click=id=>page.locator('#'+id).click(),txt=id=>page.locator('#'+id).textContent();
   await page.locator('.cell-card').first().tap();assert.equal(await txt('totalLabel'),'1 / 100');
   const swipe=async(selector,dx,dy)=>page.locator(selector).first().evaluate((el,[dx,dy])=>{
    const r=el.getBoundingClientRect(),x=Math.round(r.left+r.width/2),y=Math.round(r.top+r.height/2);
    // Synthetic touch stream is used consistently on both engines. Physical gesture behavior remains device QA.
    const touch=(cx,cy)=>({identifier:1,clientX:cx,clientY:cy,target:el});
    const dispatch=(type,touches,changed)=>{const e=new Event(type,{bubbles:true,cancelable:true});Object.defineProperties(e,{touches:{value:touches},changedTouches:{value:changed}});el.dispatchEvent(e);};
    dispatch('touchstart',[touch(x,y)],[touch(x,y)]);dispatch('touchmove',[touch(x+dx,y+dy)],[touch(x+dx,y+dy)]);dispatch('touchend',[],[touch(x+dx,y+dy)]);
   },[dx,dy]);
   await swipe('.cell-card',-100,0);assert.equal(await txt('totalLabel'),'1 / 100');assert.equal(await page.locator('.panel.active').getAttribute('id'),'counter');
   await swipe('#totalLabel',-5,110);assert.equal(await page.locator('.panel.active').getAttribute('id'),'counter');
   await swipe('#totalLabel',-100,5);assert.equal(await page.locator('.panel.active').getAttribute('id'),'morphology');
   await swipe('#morphology',100,0);assert.equal(await page.locator('.panel.active').getAttribute('id'),'counter');
   await click('tabReport');await page.locator('#sampleId').fill('QA-001');await page.locator('#patientName').fill('QA Synthetic');await click('btnSaveCase');
   await click('tabHistory');assert.equal(await txt('historyCount'),'1');assert.match(await txt('historyList'),/QA-001/);
   await page.locator('#historySearch').fill('QA Synthetic');assert.equal(await txt('historyCount'),'1');
   await page.locator('#historySearch').fill('none');assert.match(await txt('historyList'),/نتیجه‌ای یافت نشد/);
   await page.locator('#historySearch').fill('');assert.match(await txt('historyList'),/محلی/);
   await page.locator('#history .history-settings').first().locator('summary').click();assert.doesNotMatch(await txt('syncStatus'),/Local|Pending/);
   await page.locator('#btnLang').evaluate(e=>e.click());assert.match(await txt('syncStatus'),/Local-only guest/);assert.doesNotMatch(await txt('historyCardTitle'),/[\u0600-\u06ff]/);
   assert.equal(await page.locator('#accountButton svg').count(),1);
   await click('tabCalculators');assert.ok(await page.locator('#calculatorList summary').filter({hasText:'Platelets — oil immersion'}).count());const esr=page.locator('#esrCalculatorList details');assert.equal(await esr.count(),4);
   await esr.first().locator('summary').click();const inputs=esr.first().locator('input');await inputs.nth(0).fill('80');await inputs.nth(1).fill('25.8');assert.equal(await esr.first().locator('output').innerText(),'41.10 mm/h');
   await inputs.nth(1).fill('55');assert.equal(await esr.first().locator('output').innerText(),'Outside method range');
   await page.locator('#btnLang').evaluate(e=>e.click());assert.equal(await esr.first().locator('output').innerText(),'خارج از محدوده روش');
   for(const tab of ['tabCounter','tabHistory','tabCalculators']){await page.setViewportSize({width:320,height:740});await click(tab);assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),tab+' overflow');}
   assert.deepEqual(errors,[]);console.log('PASS '+engine.name()+' '+device+': swipe and protected counting, history filters, FA/EN, ESR input guards, 320px fit');
  }finally{await browser.close();}
 }
}catch(e){console.error(e);process.exitCode=1;}finally{server.close();}})();
