const {chromium}=require("playwright");
const assert=require("node:assert/strict");
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:["--no-sandbox"]});
 try{
 const page=await browser.newPage();
 await page.goto("https://hemo.oligosoft.ir/");
 await page.locator("#authDialog").waitFor({state:"visible"});
 assert.equal(await page.locator("#signupButton").isEnabled(),true);
 await page.locator("#authLanguage").click();
 assert.equal(await page.locator("#signupButton").innerText(),"ثبت‌نام");
 assert.equal(await page.locator("#authDialog").evaluate(e=>getComputedStyle(e).direction),"ltr");
 await page.locator("#authLanguage").click();
 assert.equal(await page.locator("#signupButton").innerText(),"Sign up");
 // Intercept signup: no real account or email is created.
 await page.route("**/auth/v1/signup",r=>r.fulfill({status:429,contentType:"application/json",body:JSON.stringify({code:"over_email_send_rate_limit",msg:"email rate limit exceeded"})}));
 await page.locator("#authEmail").fill("qa@example.invalid");
 await page.locator("#authPassword").fill("SyntheticTest123!");
 await page.locator("#signupButton").click();
 await page.waitForFunction(()=>document.querySelector("#authStatus").textContent.length>0);
 console.log("Signup UI error:",await page.locator("#authStatus").innerText());
 console.log("PASS: language, LTR, enabled signup, intercepted signup error");
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
