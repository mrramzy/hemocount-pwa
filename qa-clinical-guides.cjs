/* Synthetic specimens only. Node/Playwright-core + an installed Chromium/Edge. */
const {chromium,devices}=require("playwright-core"),assert=require("node:assert/strict"),http=require("node:http"),fs=require("node:fs"),path=require("node:path"),os=require("node:os");
const root=__dirname,types={".html":"text/html",".js":"application/javascript",".css":"text/css",".png":"image/png",".json":"application/json",".svg":"image/svg+xml",".webmanifest":"application/manifest+json"};
const server=http.createServer((req,res)=>{
 let f=path.resolve(root,"."+new URL(req.url,"http://localhost").pathname);if(f===root)f=path.join(root,"index.html");
 if(!f.startsWith(root+path.sep)){res.writeHead(403);return res.end();}
 fs.readFile(f,(err,data)=>{if(err){res.writeHead(404);return res.end();}res.writeHead(200,{"Content-Type":types[path.extname(f)]||"application/octet-stream","Cache-Control":"no-store"});res.end(data);});
});
(async()=>{
 let b;await new Promise(ok=>server.listen(0,"127.0.0.1",ok));
 try{
  b=await chromium.launch({...(process.env.HEMO_QA_BROWSER?{executablePath:process.env.HEMO_QA_BROWSER}:{channel:"msedge"}),headless:true,args:["--disable-gpu","--no-sandbox"]});
  const targets=[["320px",{viewport:{width:320,height:650},isMobile:true,hasTouch:true}],["Pixel 7",devices["Pixel 7"]],["iPhone 13",devices["iPhone 13"]],["desktop",{viewport:{width:1440,height:900}}]];
  for(const [name,opts] of targets){
   const ctx=await b.newContext({...opts,deviceScaleFactor:1}),page=await ctx.newPage(),errors=[];
   const q=s=>page.locator(s),click=s=>q(s).click(),fill=(s,v)=>q(s).fill(String(v)),fit=()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1);
   page.on("pageerror",e=>errors.push(e.message));page.on("dialog",d=>d.accept());page.setDefaultTimeout(10000);
   try{
    await page.addInitScript(()=>{localStorage.setItem("hemo_guest_preference","1");localStorage.setItem("hemo_install_prompt_seen","1");localStorage.setItem("hemo_settings_style","menu")});
    await page.goto("http://127.0.0.1:"+server.address().port+"/");await page.waitForFunction(()=>window.HemoBoot?.isReady());
    if(await q("#guestButton").isVisible())await click("#guestButton");
    await click('[data-tab="morphology"]');await fill("#morphSearch","Microcytosis");
    const row=q('[data-morph-id="micro"]');
    await row.locator("[data-morph-guide]").click();await fill("#guideExamined",999);await fill("#guideFound",250);assert.equal(await q("#guideApply").isDisabled(),true);
    await fill("#guideExamined",1000);assert.match(await q("#guideResult").innerText(),/3\+/);
    await click("#guideApply");assert.match(await row.innerText(),/25%/);assert.match(await q("#reportOut").textContent(),/250\/1000 = 25%/);
    await click("#tabSmartReview");await click("#sreRun");assert.match(await q("#smartReview").innerText(),/250\/1000 = 25%/);
    await click("#clinicalCsfMode");assert.equal(await q(".sre-shell").isVisible(),false);
    await q("#clinicalCsfPopulation").selectOption("adult");
    for(const [k,v] of Object.entries({wbc:450,rbc:10,protein:180,glucose:25,blood:100,neut:90,lymph:8,other:2}))await fill("#clinicalCsf-"+k,v);
    await q("#clinicalCsfPaired").check();assert.match(await q("#clinicalCsfResult").innerText(),/0\.250/);assert.equal(await q("#clinicalCsfResult .clinical-alert").count(),1);
    assert.ok(await fit(),"CSF horizontal overflow");
    await click("#clinicalCsfMake");const report=await q("#clinicalCsfDraft").inputValue();assert.match(report,/0\.250/);assert.match(report,/WHO 2025/);
    if(process.env.HEMO_QA_SHOTS){await page.screenshot({path:path.join(process.env.HEMO_QA_SHOTS,"clinical-csf-"+name.replace(/ /g,"-")+".png"),fullPage:true});}
    await fill("#clinicalCsf-neut",80);assert.equal(await q("#clinicalCsfMake").isDisabled(),true);assert.equal(await q("#clinicalCsfDraft").isVisible(),false);
    await fill("#clinicalCsf-neut",90);await q("#clinicalCsfPopulation").selectOption("other");assert.equal(await q("#clinicalCsfResult .clinical-alert").count(),0);
    await click("#clinicalBloodMode");assert.equal(await q(".sre-shell").isVisible(),true);assert.equal(await q("#sre-Hb").inputValue(),"");
    await click('[data-tab="morphology"]');await fill("#morphSearch","Microcytosis");await row.locator('[data-val="2+"]').click();
    assert.doesNotMatch(await q("#reportOut").textContent(),/250\/1000/);
    await row.locator("[data-morph-guide]").click();await fill("#guideExamined",1000);await fill("#guideFound",50);await click("#guideApply");
    assert.match(await q("#reportOut").textContent(),/50\/1000 = 5%/);assert.ok(await fit(),"Morphology horizontal overflow");
    if(process.env.HEMO_QA_SHOTS){await row.locator("[data-morph-guide]").click();await page.screenshot({path:path.join(process.env.HEMO_QA_SHOTS,"clinical-morph-"+name.replace(/ /g,"-")+".png")});await click("#morphGuideDialog .clinical-close");}
    await page.waitForFunction(()=>navigator.serviceWorker.controller!==null,undefined,{timeout:20000});await ctx.setOffline(true);
    await page.reload({waitUntil:"domcontentloaded"});await page.waitForFunction(()=>window.HemoBoot?.isReady());
    await click('[data-tab="morphology"]');await fill("#morphSearch","Microcytosis");assert.match(await row.innerText(),/50\/1000/);
    await row.locator("[data-morph-guide]").click();assert.equal(await q("#guideFound").inputValue(),"50");await click("#guideApply");
    await click("#morphReset");await fill("#morphSearch","Microcytosis");await row.locator("[data-morph-guide]").click();
    assert.equal(await q("#guideFound").inputValue(),"");await click("#morphGuideDialog .clinical-close");assert.doesNotMatch(await q("#reportOut").textContent(),/50\/1000/);
    assert.deepEqual(errors,[]);console.log("PASS "+name+": grading, report provenance, CSF patterns/draft, invalid inputs, mode isolation, offline retention/reset, no JS errors");
   }catch(e){console.error("FAIL "+name+": "+e.stack);try{await page.screenshot({path:path.join(os.tmpdir(),"hemo-clinical-failed-"+name.replace(/ /g,"-")+".png"),fullPage:true})}catch{};throw e;}finally{await ctx.close();}
  }
 }finally{if(b)await b.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
