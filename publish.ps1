param([Parameter(Mandatory=$true)][string]$Version)
$ErrorActionPreference='Stop'
if($Version -notmatch '^v\d+(\.\d+)*$'){throw 'Invalid version'}
$src=Join-Path $PSScriptRoot $Version
if(!(Test-Path (Join-Path $src 'index.html'))){throw 'Version not found'}
$tmp=Join-Path ([IO.Path]::GetTempPath()) ('hemo-'+[guid]::NewGuid())
function CheckGit { if($LASTEXITCODE -ne 0){throw 'Command failed'} }
if(Test-Path (Join-Path $src 'build-shell.cjs')){node (Join-Path $src 'build-shell.cjs') --check; CheckGit}
try {
 git clone --quiet --branch main https://github.com/mrramzy/hemocount-pwa.git $tmp; CheckGit
 $archive=Join-Path $tmp $Version
 New-Item -ItemType Directory -Force $archive | Out-Null
 $files=@('index.html','index.source.html','build-shell.cjs','adaptive-ui.js','adaptive-ui.css','beta5-mobile-ux.css','beta5-mobile-ux.js','qa-beta5-mobile-ux.cjs','MOBILE_UX_BETA5.md','qa-beta8-settings-navigation.cjs','qa-beta6-mobile-nav.cjs','MOBILE_NAV_BETA8.md','GUI_LOCALE_DOCK_20261223.md','boot.js','mobile-shell.js','count-voice.js','app.js','sre-patterns.js','sre-engine.js','sre-ui.js','clinical-guides.js','clinical-guides-ui.js','sre.css','calculators.js','manual-count.js','field-counter.js','counter-core.js','counter-workspace.css','atlas-reference.js','visual-report.js','manifest.json','sw.js','release.json','README.md','auth-config.js','auth.css','cloud.js','updates.js','RELEASE_V2.2.md','RELEASE_V2.3.md','START_TEST.cmd','counter-core.test.js','qa-counter.cjs','qa-mobile-shell.cjs','qa-adaptive-ui.cjs','qa-locale-dock.cjs','qa-dock-header-fix.cjs','qa-update.cjs','count-voice.test.js','qa-count-voice.cjs','qa-startup.cjs','qa-ux.cjs','qa-swipe.test.js','qa-esr.test.js','qa-standalone-update.cjs','UX_ESR_20261222.md','RELEASE_20261222.md','RELEASE_V3_BETA.md','COUNTER_BETA5.md','SRE_RESEARCH.md','CLINICAL_GUIDES.md','clinical-guides.test.cjs','qa-clinical-guides.cjs','qa-clinical-guides.py','test_local.py','.gitignore')
 foreach($f in $files){if(Test-Path (Join-Path $src $f)){Copy-Item (Join-Path $src $f) $archive -Force; if($f -in @('index.html','index.source.html','build-shell.cjs','adaptive-ui.js','adaptive-ui.css','beta5-mobile-ux.css','beta5-mobile-ux.js','qa-beta5-mobile-ux.cjs','MOBILE_UX_BETA5.md','qa-beta8-settings-navigation.cjs','qa-beta6-mobile-nav.cjs','MOBILE_NAV_BETA8.md','GUI_LOCALE_DOCK_20261223.md','boot.js','mobile-shell.js','count-voice.js','app.js','sre-patterns.js','sre-engine.js','sre-ui.js','clinical-guides.js','clinical-guides-ui.js','sre.css','calculators.js','manual-count.js','field-counter.js','counter-core.js','counter-workspace.css','atlas-reference.js','visual-report.js','manifest.json','sw.js','release.json','README.md','auth-config.js','auth.css','cloud.js','updates.js')){Copy-Item (Join-Path $src $f) $tmp -Force}}}
 foreach($d in @('assets','supabase','tests')){if(Test-Path (Join-Path $src $d)){New-Item -ItemType Directory -Force (Join-Path $archive $d) | Out-Null; Copy-Item (Join-Path $src "$d\*") (Join-Path $archive $d) -Recurse -Force; if($d -eq 'assets'){New-Item -ItemType Directory -Force (Join-Path $tmp $d) | Out-Null; Copy-Item (Join-Path $src "$d\*") (Join-Path $tmp $d) -Recurse -Force}}}
 $build=[guid]::NewGuid().ToString('N')
 if(Test-Path (Join-Path $src 'build-shell.cjs')){
   $template=Join-Path $tmp 'index.source.html'
   $text=[IO.File]::ReadAllText($template)
   $text=$text -replace '(name="hemo-build" content="3\.0\.0-beta\.\d+-)[^"]+',('${1}'+$build)
   [IO.File]::WriteAllText($template,$text)
   node (Join-Path $tmp 'build-shell.cjs'); CheckGit
   node (Join-Path $tmp 'build-shell.cjs') --check; CheckGit
 } else {
   foreach($name in @('sw.js','index.html')){ $file=Join-Path $tmp $name; [IO.File]::WriteAllText($file,[IO.File]::ReadAllText($file).Replace('HEMO_BUILD_ID',$build)) }
 }
 Copy-Item $PSCommandPath (Join-Path $tmp 'publish.ps1') -Force
 git -C $tmp add --all; CheckGit
 git -C $tmp commit -m "Publish HemoCount $Version"; CheckGit
 git -C $tmp push origin main; CheckGit
} finally {if(Test-Path $tmp){Remove-Item $tmp -Recurse -Force}}
