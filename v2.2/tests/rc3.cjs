const vm = require('node:vm'), fs = require('node:fs'), assert = require('node:assert/strict'), crypto = require('node:crypto');
const nodes=new Map(), memory=new Map(), timers=[];
function node(){return {style:{},dataset:{},attributes:{},setAttribute(k,v){this.attributes[k]=v},classList:{toggle(){},add(){},remove(){}},appendChild(){},querySelector(){return node()},querySelectorAll(){return []},addEventListener(){},showModal(){this.open=true},close(){this.open=false},reportValidity(){return true},value:"",hidden:false};}
const doc={getElementById(id){if(!nodes.has(id))nodes.set(id,node());return nodes.get(id)},querySelectorAll(){return []},createElement:node,addEventListener(){},documentElement:node()};
const ctx=vm.createContext({document:doc,window:{addEventListener(){}},navigator:{onLine:true},localStorage:{getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v)},crypto,location:{hash:""},history:{},confirm:()=>true,alert(){},setTimeout:(fn,ms)=>timers.push([fn,ms]),HemoCloud:{configured:true}});
const run=s=>vm.runInContext(s,ctx);
const file=name=>fs.readFileSync(name,'utf8');
run(file("app.js"));
assert.equal(doc.getElementById('splash').hidden,false); assert.equal(timers.at(-1)[1],850); timers.at(-1)[0](); assert.equal(nodes.get('splash').hidden,true);
assert.equal(nodes.get('linkSupport').href,'https://t.me/mrramzy');
// Auth language is independent, persists, changes status strings and never clears credentials.
assert.equal(nodes.get('authDialog').dir,'ltr');
assert.equal(nodes.get('loginButton').textContent,'Sign in');
doc.getElementById('authEmail').value='test@example.invalid';
doc.getElementById('authPassword').value='synthetic-password';
run('setAuthMessage("verify");document.getElementById("authLangFa").onclick()');
assert.equal(nodes.get('authDialog').dir,'rtl');
assert.equal(nodes.get('authDialog').lang,'fa');
assert.equal(nodes.get('loginButton').textContent,'ورود');
assert.match(nodes.get('authStatus').textContent,/ایمیل/);
assert.equal(nodes.get('authLangFa').attributes['aria-pressed'],'true');
assert.equal(nodes.get('authLangEn').attributes['aria-pressed'],'false');
assert.equal(memory.get('hemocount_auth_language'),'fa');
assert.equal(doc.getElementById('authEmail').value,'test@example.invalid');
assert.equal(doc.getElementById('authPassword').value,'synthetic-password');
run('document.getElementById("authLangEn").onclick()');
assert.equal(nodes.get('authDialog').lang,'en');
assert.equal(nodes.get('authDialog').dir,'ltr');
assert.match(nodes.get('authStatus').textContent,/Check your email/);
assert.equal(nodes.get('guestButton').textContent,'Continue as guest');
assert.equal(memory.get('hemocount_auth_language'),'en');
// A fresh JS runtime restores the device language without resetting other data.
run('setAuthLanguage("fa")');
const fresh=vm.createContext({document:doc,window:{addEventListener(){}},navigator:{onLine:true},localStorage:{getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v)},crypto,location:{hash:""},history:{},confirm:()=>true,alert(){},setTimeout:()=>{},HemoCloud:{configured:true}});
vm.runInContext(file("app.js"),fresh);
assert.equal(nodes.get('authDialog').lang,'fa');
assert.equal(nodes.get('loginButton').textContent,'ورود');
console.log('PASS: login English/Persian labels, RTL/LTR, status localization, persistent language, preserved input values');

run('replaceSession({target:100,counts:{neut:60,lymph:40}})');
for(const lang of ['en','both']){
  run('db.lang="'+lang+'"');
  const markup=run("renderCellCardGrid(WBC[0],0,100).innerHTML");
  assert.equal((markup.match(/60\.0%/g)||[]).length,1);
}
run('document.getElementById("btnTheme").onclick()');
assert.equal(doc.documentElement.dataset.theme,'light');assert.equal(memory.get('hemocount_theme'),'light');
const html=file('index.html'), worker=file('sw.js');
for(const kind of ['icon','stacked'])for(const mode of ['dark','light']){
 const asset='assets/oligosoft-'+kind+'-'+mode+'.svg';
 assert(fs.existsSync(asset),asset);assert(html.includes(asset));assert(worker.includes(asset));
}
assert.match(file('auth.css'),/data-theme="light".*logo-dark/);
assert.equal(run('JSON.stringify(parseReferenceRange("40–60"))'),'[40,60]');
assert.equal(run('parseReferenceRange("80-20")'),null);
assert.match(run('reviewAlerts({target:100,counts:{blast:1}}).join(" ")'),/urgent hematology review/);
assert(!run('reviewAlerts({target:100,counts:{neut:10},referenceRanges:{neut:[40,60]}}).join(" ")').includes('above lab interval'));
assert.match(run('reviewAlerts({target:100,counts:{neut:80,lymph:20},referenceRanges:{neut:[40,60]}}).join(" ")'),/above lab interval/);
assert(!run('reviewAlerts({target:100,counts:{neut:80,lymph:20}}).join(" ")').includes('above lab interval'));
run('replaceSession({target:100,counts:{neut:80,lymph:20},referenceRanges:{neut:[40,60]}});persistDraft()');
assert.match(memory.get('hemocount_v22_guest'),/"referenceRanges":{"neut":\[40,60\]}/);
const requests=[];
const cloudEnv={window:{HEMO_AUTH_CONFIG:{url:"https://test.supabase.co",publishableKey:"sb_publishable_test"}},fetch:async(url,opts)=>{requests.push({url,opts});const body=url.endsWith('/user')?{id:'test-user',user_metadata:{hemocount_display_name:'Synthetic'}}:{user:{id:'test-user'},access_token:'mock-access',refresh_token:'mock-refresh',expires_in:3600};return {ok:true,text:async()=>JSON.stringify(body)};},AbortSignal};
(async()=>{
  vm.runInNewContext(file('cloud.js'),cloudEnv);
  const cloud=cloudEnv.window.HemoCloud;
  assert(cloud.configured);
  await cloud.login('synthetic@example.invalid','test-password');await cloud.updateProfile('test-user','Synthetic');
  const put=requests[1];assert.equal(put.url,'https://test.supabase.co/auth/v1/user');assert.equal(put.opts.method,'PUT');assert.deepEqual(JSON.parse(put.opts.body),{data:{hemocount_display_name:'Synthetic'}});assert.equal(put.opts.headers.Authorization,'Bearer mock-access');
  await assert.rejects(()=>cloud.updateProfile('another-user','Synthetic'),/Account changed/);
  console.log('PASS: splash timing, theme persistence, SVG asset cache, admin link, single percentage, reference-interval gating, urgent review, local range persistence, account-profile REST contract (mock)');
})().catch(e=>{console.error(e);process.exitCode=1});
