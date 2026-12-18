# Stage only the public application; run from any directory. No deployment/overwrite by default.
param(
  [Parameter(Mandatory=$true)][string]$Destination,
  [string]$SupabaseUrl = $env:HEMO_SUPABASE_URL,
  [string]$PublishableKey = $env:HEMO_SUPABASE_PUBLISHABLE_KEY
)
$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$dest = [IO.Path]::GetFullPath($Destination)
if ((Test-Path $dest) -and @(Get-ChildItem -Force $dest).Count -gt 0) { throw 'Destination must be empty; use a new staging directory.' }
if ($SupabaseUrl -or $PublishableKey) {
  if ($SupabaseUrl -notmatch '^https://[a-z0-9-]+\.supabase\.co$' -or $PublishableKey -notmatch '^sb_publishable_[A-Za-z0-9_-]+$') { throw 'Supply only an HTTPS Supabase project URL and public publishable key.' }
}
$files = @('index.html','app.js','cloud.js','auth-config.js','auth.css','updates.js','manifest.json','sw.js')
$assets = @('logo.png','icon-192.png','icon-512.png','maskable-512.png','apple-touch-icon.png','favicon.png','oligosoft-icon-dark.svg','oligosoft-icon-light.svg','oligosoft-stacked-dark.svg','oligosoft-stacked-light.svg','oligosoft-wordmark-dark.svg','oligosoft-wordmark-light.svg')
foreach ($f in $files) { if (!(Test-Path (Join-Path $root $f) -PathType Leaf)) { throw "Missing app file: $f" } }
foreach ($f in $assets) { if (!(Test-Path (Join-Path $root "assets/$f") -PathType Leaf)) { throw "Missing asset: $f" } }
New-Item -ItemType Directory -Force -Path $dest,(Join-Path $dest 'assets') | Out-Null
foreach ($f in $files) { Copy-Item (Join-Path $root $f) (Join-Path $dest $f) }
foreach ($f in $assets) { Copy-Item (Join-Path $root "assets/$f") (Join-Path $dest "assets/$f") }
if ($SupabaseUrl) {
  $config = @{url=$SupabaseUrl;publishableKey=$PublishableKey} | ConvertTo-Json -Compress
  [IO.File]::WriteAllText((Join-Path $dest 'auth-config.js'),"window.HEMO_AUTH_CONFIG = $config;")
}
# Include staged public configuration and all asset bytes in the cache identity.
$hashParts = @()
foreach ($f in ($files + @($assets | ForEach-Object { "assets/$_" }) | Sort-Object)) {
  $hashParts += "$f=$((Get-FileHash (Join-Path $dest $f) -Algorithm SHA256).Hash)"
}
$sha = [Security.Cryptography.SHA256]::Create()
$build = [BitConverter]::ToString($sha.ComputeHash([Text.Encoding]::UTF8.GetBytes(($hashParts -join "
")))).Replace('-','').Substring(0,16).ToLowerInvariant()
$sha.Dispose()
$worker = Join-Path $dest 'sw.js'
[IO.File]::WriteAllText($worker, [IO.File]::ReadAllText($worker).Replace('HEMO_BUILD_ID',$build))
Write-Host "Staged HemoCount V2.2 RC3 in $dest. Test before switching the server."

