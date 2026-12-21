// Real app + touchscreen emulation; native TTS is replaced with an adversarial test engine.
const {chromium,devices}=require('playwright-core'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=__dirname,types={'.html':'text/html','.js':'application/javascript','.css':'text/css','.png':'image/png','.json':'application/json','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{let f=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);if(f===root)f=path.join(root,'index.html');if(!f.startsWith(root+path.sep)){res.writeHead(403);return res.end();}fs.readFile(f,(e,b)=>{if(e){res.writeHead(404);return res.end();}res.writeHead(200,{'Content-Type':types[path.extname(f)]||'text/plain','Cache-Control':'no-store'});res.end(b);});});
(async()=>{let browser;try{
 await new Promise(ok=>server.listen(0,'127.0.0.1',ok));browser=await chromium.launch({...(process.env.HEMO_QA_BROWSER?{executablePath:process.env.HEMO_QA_BROWSER}:{channel:'msedge'}),headless:true,args:['--disable-gpu','--no-sandbox']});
 const context=await browser.newContext({...devices['iPhone 13'],deviceScaleFactor:1});const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());page.setDefaultTimeout(10000);
 await page.addInitScript(()=>{
  localStorage.setItem('hemo_guest_preference','1');localStorage.setItem('hemo_install_prompt_seen','1');
  class Utterance{constructor(text){this.text=text;}}
  const calls=[],items=[];let cancels=0;
  const synth={speaking:false,pending:false,paused:false,speak(u){calls.push(u.text);items.push(u);},cancel(){cancels++;}};
  Object.defineProperty(window,'speechSynthesis',{value:synth,configurable:true});Object.defineProperty(window,'SpeechSynthesisUtterance',{value:Utterance,configurable:true});
  window.voiceQA={calls,finish:()=>items.at(-1)?.onend?.(),get cancels(){return cancels;}};
 });
 await page.goto('http://127.0.0.1:'+server.address().port+'/');await page.waitForFunction(()=>document.querySelector('#splash').hidden);
 const tap=async selector=>{const box=await page.locator(selector).first().boundingBox();assert.ok(box);await page.touchscreen.tap(box.x+box.width/2,box.y+box.height/2);};
 const total=()=>page.locator('#totalLabel').innerText(),calls=()=>page.evaluate(()=>voiceQA.calls.slice()),finish=()=>page.evaluate(()=>voiceQA.finish());
 const voice=async n=>{await page.locator('#counterPrefsToggle').click();await page.locator('#countVoice').selectOption(String(n));await page.locator('#counterPrefsToggle').click();};
 const hits=async n=>{for(let i=0;i<n;i++)await tap('.cell-card .cell-name');};
 await voice(10);await hits(10);assert.equal(await total(),'10 / 100');assert.deepEqual(await calls(),['Count, ten.']);
 // A second checkpoint while the first message is still active must not queue.
 await hits(10);assert.equal(await total(),'20 / 100');assert.deepEqual(await calls(),['Count, ten.']);await finish();await page.waitForTimeout(350);assert.equal(await total(),'20 / 100');assert.equal((await calls()).length,1);
 await hits(10);assert.equal(await total(),'30 / 100');assert.deepEqual(await calls(),['Count, ten.','Count, thirty.']);
 await voice(0);assert.ok(await page.evaluate(()=>voiceQA.cancels>=1));await hits(10);assert.equal(await total(),'40 / 100');assert.equal((await calls()).length,2);
 await voice(25);await hits(10);assert.equal(await total(),'50 / 100');assert.equal((await calls()).at(-1),'Count, fifty.');await finish();await hits(25);assert.equal(await total(),'75 / 100');assert.equal((await calls()).at(-1),'Count, seventy-five.');await finish();await hits(25);assert.equal(await total(),'100 / 100');assert.equal((await calls()).at(-1),'Count, one hundred.');assert.equal((await calls()).filter(s=>s==='Count, one hundred.').length,1);
 await finish();await page.waitForTimeout(350);assert.equal(await total(),'100 / 100');
 const saved=await page.evaluate(()=>{const d=JSON.parse(localStorage.getItem('hemocount_v22_guest'));return Object.values(d.drafts[d.activeProfileId].counts).reduce((a,b)=>a+b,0);});assert.equal(saved,100);
 // Holding a physical keyboard key must not generate extra cell counts.
 await page.evaluate(()=>{document.activeElement?.blur();window.dispatchEvent(new KeyboardEvent('keydown',{key:'1',repeat:true,bubbles:true}));});assert.equal(await total(),'100 / 100');
 await page.evaluate(()=>window.dispatchEvent(new KeyboardEvent('keydown',{key:'1',repeat:false,bubbles:true})));assert.equal(await total(),'101 / 100');await page.locator('#btnUndo').click();assert.equal(await total(),'100 / 100');
 console.log('PASS 100 deliberate rapid touches with controlled TTS, exact persisted count, no unsolicited speech, 10/25/off, held-key guard');
 await voice(10);await page.locator('#counterModeToggle').click();await page.locator('[data-mode="plt"]').click();await page.waitForTimeout(300);for(let i=0;i<10;i++)await tap('#pltPlus');assert.equal(await page.locator('#pltCurrent').inputValue(),'10');assert.equal((await calls()).at(-1),'Platelets, ten.');
 const previous=await page.evaluate(()=>voiceQA.cancels);await page.locator('#pltNext').click();assert.equal(await page.locator('#pltCurrent').inputValue(),'0');assert.ok(await page.evaluate(()=>voiceQA.cancels)>previous);
 await page.locator('#counterModeToggle').click();await page.locator('[data-mode="retic"]').click();await page.locator('#reticFieldTotal').fill('200');await page.locator('#reticCurrent').fill('1');await page.locator('#reticNext').click();assert.equal((await calls()).at(-1),'Recorded R B C, two hundred.');
 await page.locator('#counterModeToggle').click();await page.locator('[data-mode="diff"]').click();assert.equal(await total(),'100 / 100');assert.deepEqual(errors,[]);
 console.log('PASS manual field isolation, distinct retic denominator announcement, cancelling old voice on field/mode change');
 }catch(e){console.error(e);process.exitCode=1;}finally{if(browser)await browser.close();server.close();}})();
