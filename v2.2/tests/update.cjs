// Standalone Chromium regression on its own temporary HTTP origin; does not touch the user's test server.
const {chromium}=require("playwright");
const fs=require("node:fs"), path=require("node:path"), http=require("node:http"), assert=require("node:assert/strict");
const root=path.resolve(__dirname,"..");
let revision="a";
const types={".html":"text/html",".js":"application/javascript",".css":"text/css",".json":"application/json",".png":"image/png",".svg":"image/svg+xml"};
const server=http.createServer((req,res)=>{
  const pathname=new URL(req.url,"http://localhost").pathname;
  const p=path.resolve(root,"."+ (pathname==="/"?"/index.html":pathname));
  if(!p.startsWith(root+path.sep)||!fs.existsSync(p)||!fs.statSync(p).isFile()){res.writeHead(404);res.end();return;}
  res.setHeader("Cache-Control","no-cache");res.setHeader("Content-Type",types[path.extname(p)]||"application/octet-stream");
  if(pathname==="/sw.js"){res.end(fs.readFileSync(p,"utf8").replace("HEMO_BUILD_ID","test-"+revision));return;}
  res.end(fs.readFileSync(p));
});
(async()=>{
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:["--no-sandbox"]});
  try {
    const ctx=await browser.newContext(), page=await ctx.newPage();
    await page.goto("http://127.0.0.1:"+server.address().port+"/");
    await page.locator("#guestButton").click();
    await page.locator("#totalLabel").click();
    await page.keyboard.press("1");await page.keyboard.press("3");
    assert.equal(await page.locator("#totalLabel").innerText(),"2 / 100");
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    revision="b";
    await page.evaluate(async()=>{const r=await navigator.serviceWorker.ready;await r.update();});
    await page.locator("#updateBanner").waitFor({state:"visible",timeout:15000});
    await page.locator("#deferUpdate").click();
    assert.equal(await page.locator("#totalLabel").innerText(),"2 / 100");
    // Reload with waiting worker: dialog reopens, but active count stays.
    await page.reload();await page.locator("#authDialog").waitFor({state:"hidden"});
    await page.locator("#updateBanner").waitFor({state:"visible"});
    await Promise.all([page.waitForNavigation(),page.locator("#applyUpdate").click()]);
    await page.locator("#authDialog").waitFor({state:"hidden"});
    assert.equal(await page.locator("#totalLabel").innerText(),"2 / 100");
    console.log("PASS: real service worker waiting, defer, explicit activation and preserved active count");
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>server.close());
