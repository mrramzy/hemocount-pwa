/* Reproducible offline shell. Edit index.source.html and individual modules, not
   generated index.html. No package install, CDN or runtime bundler required. */
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=__dirname,read=n=>fs.readFileSync(path.join(root,n),'utf8').replace(/\r\n?/g,'\n');
const version=JSON.parse(read('version.json'));
if(!/^\d+\.\d+$/.test(version.version)||!Number.isInteger(version.beta)||version.beta<0)throw Error('Invalid version.json');
const prefix=version.version+'.0'+(version.beta?'-beta.'+version.beta:'');
const display='ver '+version.version+(version.beta?' '+String.fromCharCode(946)+version.beta:'');
const template=read('index.source.html').replace(/(name="hemo-build" content=")[^"]+/, '$1'+prefix).replace(/(<small id="headerVersion" class="brand-version">)[^<]*/,(_,tag)=>tag+display);
const declaredBuild=template.match(/name="hemo-build" content="([^"]+)"/)?.[1];
if(!declaredBuild||!/^[A-Za-z0-9.-]+$/.test(declaredBuild))throw Error('Invalid build identifier');
const modules=['mobile-shell.js','auth-config.js','cloud.js','counter-core.js','count-voice.js','clinical-guides.js','app.js','calculators.js','manual-count.js','field-counter.js','atlas-reference.js','visual-report.js','updates.js','sre-patterns.js','sre-engine.js','sre-ui.js','adaptive-ui.js','beta5-mobile-ux.js','clinical-guides-ui.js'];
const boot='\n'+read('boot.js')+'\n';
const app='\n'+modules.map(n=>'/* HemoCount module: '+n+' */\n'+read(n)+'\n;\n').join('')+'\nwindow.HemoBoot.finish();\n';
const css='\n'+['auth.css','counter-workspace.css','sre.css','adaptive-ui.css','beta5-mobile-ux.css'].map(n=>'/* '+n+' */\n'+read(n)).join('\n')+'\n';
if(/<\/script/i.test(boot+app)||/<\/style/i.test(css))throw Error('Unsafe inline closing tag');
const hash=s=>crypto.createHash('sha256').update(s,'utf8').digest('base64');
const bh=hash(boot),ah=hash(app);

const workerSource=read('sw.js').replace(/const (BUILD|BOOT_HASH|APP_HASH|CACHE) = .*?;/g,'const $1 = "";');
const normalizedTemplate=template.replace(declaredBuild,prefix);
const build=prefix+'-'+crypto.createHash('sha256').update(JSON.stringify([normalizedTemplate,boot,app,css,workerSource])).digest('hex').slice(0,32);
const html=template.replace(declaredBuild,build).replace('HEMO_SHELL_CSP',"'sha256-"+bh+"' 'sha256-"+ah+"'").replace('<!-- HEMO_CSS -->','<style id="hemo-embedded-css">'+css+'</style>').replace('<!-- HEMO_BOOT -->','<script data-cfasync="false" id="hemo-boot-shell">'+boot+'</script>').replace('<!-- HEMO_APP -->','<script data-cfasync="false" id="hemo-app-shell">'+app+'</script>');
if(/<!-- HEMO_|HEMO_SHELL_CSP/.test(html))throw Error('Unexpanded shell placeholder');
const worker=read('sw.js').replace(/const BUILD = "[^"]*";/,'const BUILD = "'+build+'";').replace(/const BOOT_HASH = "[^"]*";/,'const BOOT_HASH = "'+bh+'";').replace(/const APP_HASH = "[^"]*";/,'const APP_HASH = "'+ah+'";').replace(/const CACHE = "[^"]*" \+ self\.registration\.scope;/,'const CACHE = "hemocount-v'+build+'-" + self.registration.scope;');
for(const [name,data] of [['index.html',html],['sw.js',worker],['release.json',JSON.stringify({build,version:version.version,beta:version.beta,display})+'\n']]){
 if(process.argv.includes('--check')){if(read(name)!==data)throw Error(name+' is stale; run node build-shell.cjs');}
 else fs.writeFileSync(path.join(root,name),data,'utf8');
}
console.log('HemoCount shell '+build+' • '+Buffer.byteLength(html)+' bytes • '+modules.length+' embedded modules');
