const {chromium,devices}=require('playwright-core'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=__dirname,types={'.html':'text/html','.js':'application/javascript','.css':'text/css','.png':'image/png','.json':'application/json','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{let f=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);if(f===root)f=path.join(root,'index.html');if(!f.startsWith(root+path.sep)){res.writeHead(403);return res.end()}fs.readFile(f,(e,b)=>{if(e){res.writeHead(404);return res.end()}res.writeHead(200,{'Content-Type':types[path.extname(f)]||'text/plain','Cache-Control':'no-store'});res.end(b)})});
(async()=>{await new Promise(ok=>server.listen(0,'127.0.0.1',ok));const b=await chromium.launch({headless:true,executablePath:process.env.HEMO_QA_BROWSER,args:['--no-sandbox']});let failures=0;try{
for(const device of ['Pixel 7','iPhone 13']){
 const c=await b.newContext({...devices[device]}),p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(15000);
 await p.addInitScript(()=>{localStorage.setItem('hemo_guest_preference','1');localStorage.setItem('hemo_install_prompt_seen','1');localStorage.setItem('hemo_settings_style','menu');localStorage.setItem('hemo_pin_theme','1');localStorage.setItem('hemo_pin_language','1');localStorage.setItem('hemo_nav_labels','1');localStorage.setItem('hemo_nav_compact','1');localStorage.setItem('hemo_navigation_position','bottom')});
 await p.goto('http://127.0.0.1:'+server.address().port);await p.waitForFunction(()=>window.HemoBoot?.isReady());
 const q=s=>p.locator(s),rect=s=>q(s).boundingBox(),v=()=>p.evaluate(()=>({w:innerWidth,h:innerHeight}));
 assert.match(await q('meta[name="hemo-build"]').getAttribute('content'),/^3\.0\.0-beta\.9-/);
 assert.equal((await q('#headerVersion').innerText()).trim(),'ver 3.0 β9');
 assert.match(await q('footer').innerText(),/OLIGOSOFT©/);assert.doesNotMatch(await q('footer').innerText(),/GitHub|Feedback|HemoCount Version/);assert.equal(await q('footer a').count(),0);assert.ok((await q('#footerDate').innerText()).length>0);
 assert.equal(await q('.tabs button').count(),6);assert.equal(await q('.tabs .tab-label').count(),6);
 assert.equal(await q('.tabs').evaluate(e=>getComputedStyle(e).position),'fixed');assert.equal(await q('.tabs').evaluate(e=>e.classList.contains('ods-glass')),true);
 assert.equal(await q('#atlasMorph .ui-icon').count(),1);assert.equal(await q('#atlasCounter .ui-icon').count(),1);
 assert.equal(await q('#atlasMorph .ui-icon').getAttribute('viewBox'),await q('#atlasCounter .ui-icon').getAttribute('viewBox'));
 assert.equal(await q('#mobileSettings').evaluate(e=>e.parentElement.classList.contains('header-shortcuts')),true);
 assert.equal(await q('.header-shortcuts').evaluate(e=>e.firstElementChild.id),'mobileSettings','hamburger is first shortcut');
 let d=await rect('#mobileSettings'),t=await rect('[data-shortcut="theme"]');assert.ok(Math.abs(d.width-t.width)<=1&&Math.abs(d.height-t.height)<=1&&Math.abs(d.y-t.y)<=1);
 await q('#mobileSettings').click();assert.ok(await q('#mobileDock').isVisible());
 assert.ok(await q('.settings-profile').isVisible());assert.equal(await q('.settings-action').count(),4);
 assert.ok(await q('#appearancePrefs').isVisible());assert.ok(await q('#navPrefs').isVisible());assert.ok(await q('#accessibilityPrefs').isVisible());
 assert.ok(await q('#zoomLockPreference').count()===1);assert.ok(await q('#adaptiveNavPosition').count()===1);
 assert.ok(await q('#settingsResources').count()===1);assert.equal(await q('#calculatorReferences').count(),1);assert.equal(await q('#calculatorReferences').evaluate(e=>e.closest('#settingsResources')!==null),true);
 assert.ok(await q('#settingsResources #settingsOpenAtlas').count()===1);
 for(const id of ['linkSupport','linkFeedback','linkTelegram'])assert.equal(await q('#'+id).evaluate(e=>e.closest('#settingsMenu')!==null),true);
 await q('#navPrefs').evaluate(e=>e.open=true);await q('#navLabelsVisible').uncheck();assert.equal(await q('.tabs').evaluate(e=>e.classList.contains('labels-hidden')),true);assert.equal(await q('.tab-label').first().evaluate(e=>getComputedStyle(e).display),'none');
 await q('#navLabelsVisible').check();assert.equal(await q('.tabs').evaluate(e=>e.classList.contains('labels-hidden')),false);
 await q('#adaptiveNavPosition').selectOption('top');assert.equal(await q('body').getAttribute('data-nav-position'),'top');
 await q('#adaptiveNavPosition').selectOption('bottom');assert.equal(await q('body').getAttribute('data-nav-position'),'bottom');
 await q('#navCompactEnabled').check();await p.evaluate(()=>scrollTo(0,500));await p.waitForTimeout(450);assert.equal(await q('.tabs').evaluate(e=>e.classList.contains('is-compact')),true);assert.ok((await rect('.tabs')).height<=53);
 await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(450);assert.equal(await q('.tabs').evaluate(e=>e.classList.contains('is-compact')),true);
 await q('#settingsResources > summary').click();await q('#settingsOpenAtlas').click();assert.equal(await q('#atlasClose').evaluate(e=>e.closest('dialog').open),true);assert.equal(await q('#mobileDock').isVisible(),false);await q('#atlasClose').click();assert.equal(await q('#atlasClose').evaluate(e=>e.closest('dialog').open),false);await q('#atlasMorph').evaluate(e=>e.click());assert.equal(await q('#atlasClose').evaluate(e=>e.closest('dialog').open),true);await q('#atlasClose').click();
 await q('#tabMorph').click();await q('.morph-group').first().locator('summary').first().click();const group=q('.morph-group').first();assert.ok(parseFloat(await group.evaluate(e=>getComputedStyle(e).borderRadius))>=16);const cat=q('.morph-category').first();if(await cat.count()){assert.ok(parseFloat(await cat.evaluate(e=>getComputedStyle(e).borderRadius))>=13);assert.ok(parseFloat(await cat.evaluate(e=>getComputedStyle(e).marginLeft))>=0)}
 await q('#tabCounter').click();const lymph=q('.lymphoid-counter');if(await lymph.count()){assert.ok(parseFloat(await lymph.evaluate(e=>getComputedStyle(e).borderRadius))>=17);assert.ok(parseFloat(await lymph.locator('summary').evaluate(e=>getComputedStyle(e).marginBottom))>=6)}
 await p.setViewportSize({width:320,height:740});assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(errors,[]);
 console.log('PASS '+device+': footer/version, shared atlas, structured settings, resource move, labels toggle, compact-on-scroll, Top/Bottom, morphology card spacing, 320px, no JS errors');await c.close();
}
for(const width of [1366,1920]){
 const c=await b.newContext({viewport:{width,height:900}}),p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.addInitScript(()=>{localStorage.setItem('hemo_guest_preference','1');localStorage.setItem('hemo_install_prompt_seen','1');localStorage.setItem('hemo_settings_style','menu');localStorage.setItem('hemo_pin_theme','0');localStorage.setItem('hemo_pin_language','0')});
 await p.goto('http://127.0.0.1:'+server.address().port);await p.waitForFunction(()=>window.HemoBoot?.isReady());const q=s=>p.locator(s);
 assert.equal(await q('.header-shortcuts').isVisible(),true);assert.equal(await q('.header-shortcuts').evaluate(e=>e.firstElementChild.id),'mobileSettings');const a=await q('#mobileSettings').boundingBox();assert.ok(Math.abs(a.width-36)<=1&&Math.abs(a.height-36)<=1);
 assert.notEqual(await q('.tabs').evaluate(e=>getComputedStyle(e).position),'fixed');assert.equal(await q('.tabs button').count(),6);
 await q('#mobileSettings').click();assert.ok(await q('#settingsMenu').isVisible());assert.equal(await q('.settings-action').count(),4);await q('#navPrefs').evaluate(e=>e.open=true);await q('#navLabelsVisible').uncheck();assert.equal(await q('.tabs').evaluate(e=>e.classList.contains('labels-hidden')),true);await q('#navLabelsVisible').check();
 await p.evaluate(()=>{document.body.style.minHeight='1800px';scrollTo(0,500)});await p.waitForTimeout(350);assert.equal(await q('.tabs').evaluate(e=>e.classList.contains('is-compact')),true);
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(errors,[]);console.log('PASS desktop '+width+': hamburger first/36px, structured settings, label toggle, scroll compaction, desktop tabs and no JS errors');await c.close();
}
}catch(e){console.error(e);process.exitCode=1}finally{await b.close();server.close()}})();
