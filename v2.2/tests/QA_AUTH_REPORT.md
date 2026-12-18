# HemoCount v2.2 — QA / Auth troubleshooting
Date: 2026-12-19
Baseline: 5dd7339
## Verified
- Supabase auth settings HTTP 200; email enabled, signup enabled, email confirmation required.
- Live website serves the corrected public configuration.
- core.cjs PASS: clinical calculations, local data, mocked sync.
- smoke.cjs PASS on live Edge: guest, count, report, XSS, offline, reload, reset.
- update.cjs PASS: real service worker waiting, defer, activation, preserved count.
- auth.cjs PASS: language toggle, LTR, enabled signup, intercepted HTTP 429.
## Defect
The UI discarded server error codes and showed a generic failure. cloud.js now retains HTTP status and safe error code; app.js displays localized diagnostics. A simulated 429 is not evidence of a real rate limit.
## Reproduce
PowerShell from v2.2:
    npm.cmd install --prefix "$env:TEMP\hemo-test-tools" playwright --no-audit --no-fund
    $env:NODE_PATH=Join-Path $env:TEMP 'hemo-test-tools\node_modules'
    $env:CHROMIUM_PATH='C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
    $env:HEMO_TEST_URL='https://hemo.oligosoft.ir/'
    node tests/core.cjs
    node tests/smoke.cjs
    node tests/update.cjs
    node tests/auth.cjs
## Real signup diagnosis
Open DevTools F12 > Network > signup > Response. Record HTTP status and error code only, never password or token.
Supabase dashboard > Logs > Auth: inspect matching request.
429: inspect email rate limits / SMTP. 400/422: inspect validation code. 500: inspect Auth logs, SMTP and database triggers.
Authentication > URL Configuration: verify site URL and allowed redirects.
Use an owned test mailbox to verify confirmation, login and sync; never use patient data.
## Remaining
Real account creation, confirmation, login and RLS-backed cloud sync not verified. No real account was created. The direct signup probe was blocked by the execution environment. No server security settings were changed.
