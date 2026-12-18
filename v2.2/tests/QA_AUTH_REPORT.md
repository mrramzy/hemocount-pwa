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

## Developer field test — 2026-12-19
I registered through the live HemoCount application, received the Supabase confirmation email and followed its confirmation link. When I attempted to sign in, the application returned HTTP 400 (invalid_credentials).
My next step is to verify the account's confirmation timestamp and corresponding Auth log in Supabase, then test password recovery. I have not yet established the root cause or validated cloud synchronization. I will preserve email confirmation and existing account security.

## Mobile workflow and guest preference
I successfully registered, confirmed my email and signed in during my field test. I then identified repeated guest login prompts and excessive mobile UI density. I added a persistent non-sensitive guest preference, a Login / Sign up entry point and a compact three-column mobile layout with collapsible settings. Desktop layout remains unchanged except for the account entry label/icon. Core regression passed; mobile physical-device ergonomics and real cloud sync remain open.
