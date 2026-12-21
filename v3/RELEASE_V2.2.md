# HemoCount V2.2 RC1 – release handoff (2026-12-18)

## Baseline and changes
Base main: 33d1b5ef2111f58bb5a2eced7498489ff2e6d8b7. Live site browser showed HemoCount v2.1, counter, morphology, report and history tabs. No app console error was observed in the sampled console (one browser-extension error). No live clinical data was entered. Root GitHub manifest referenced missing assets; publish.ps1 and the claimed schema were absent. Historical v2.1/ and main preserved; release candidate prepared separately.

- Original six Oligosoft SVGs and generated solid-background logo, 192/512 PNG, separate 512 maskable icon, favicon and Apple touch icon.
- Nonblocking splash, bilingual guest/sign-in/sign-up; Supabase password auth client with memory-only tokens and refresh. Signup requires email verification at provider; user signs in manually after confirmation. Cloud is disabled until public config is provided. Password reset and persistent sign-in not implemented.
- Guest migrates a sanitized COPY of old local data on first load; no old token or endpoint migrated. Account data is stored under separate user-specific keys; switching local profiles restores independent drafts. Signed-in users must sign in online again after closing/reloading the page; guest remains available offline. Guest data is not auto-transferred to an account.
- Drafts persist on count, report and morphology changes, reset clears draft/id/header and grades, undo handles specific decrement correctly. Saves are independent snapshots (not overwrite). Backup/restore imports local-only copies, does not overwrite existing reports. Drafts and backups are unencrypted and may contain locally entered names/IDs: use non-identifying data and a trusted device; do not share backups. Local storage writes fail closed if a competing tab changed the data; export before reload. This is not a transactional multi-tab database.
- Opt-in cloud sync for NEW count snapshots only: random IDs, target, allowlisted integer counts, server timestamp/owner; no name, sample ID, operator, raw WBC, grades or notes. Local history is retained on network failure. Immutable events and tombstones prevent destructive upserts, duplicate retries and stale deleted snapshot resurrection. Remote snapshots appear in Cloud snapshots profile, partial by design; they are not full clinical reports. Counts linked to an account can still be sensitive; obtain institutional approval before clinical use. No real patient data used.
- Supabase schema restricts SELECT and INSERT to authenticated owner using RLS; no anonymous access or UPDATE/DELETE. Tombstones are logical, not physical erasure. No deployed Supabase connection or RLS integration test yet. Retention/erasure policy, MFA and password reset remain future work.
- Service worker caches explicit same-origin app shell only, no API/auth response, waits for user-directed activation or natural shutdown. Update prompt checkpoints draft before reload, other tabs are not forcibly reloaded. Existing caches intentionally left intact for rollback/old tabs; future scoped cleanup required. Bump cache version on every release/config change. V2.1 active in-memory count cannot be recovered by V2.2: save/export before first update, close all old app tabs and reopen online. Never clear site storage to refresh.
- New publish.ps1 stages only allowlisted assets/site files to a new empty folder; never publishes automatically. On host set Cache-Control: no-cache for sw.js, index.html, manifest.json and auth-config.js (and avoid immutable caching for unversioned assets); use atomic directory switch, not incremental overwrite. HTTPS required.

## QA
Executed node syntax checks, core regression with VM DOM and mocked cloud (actual functions), PNG dimension assertions. Synthetic arithmetic: 100 WBC, 60 neutrophils/40 lymphocytes, 20 NRBC, raw 12 → 10.00; 200 WBC 120/80, 20 NRBC, raw 11 → 10.00; zero denominator and negative raw suppress correction. Verified decrement/undo, grade, save, profile/account isolation, mock pending sync and tombstone, reset, credential stripping. The correction assumes an uncorrected nucleated count; verify analyzer behavior and local SOP. Existing smudge classification, morphology grades and clinical warning thresholds require hematology expert review against applicable CLSI standards; arithmetic tests do not certify clinical accuracy or conformity.

Live V2.1 opened in browser. Local V2.2 full browser suite could not launch because the environment's Chromium wrapper points to a missing binary. Browser suite is supplied but not passed. PowerShell and PostgreSQL/Supabase not installed here, so staging script and schema need runtime tests. Actual email confirmation, account isolation using two real test accounts, malicious owner substitution RLS, network loss/retry, tombstones, PWA installation, desktop/mobile layout and real waiting-worker activation are release gates. Run tests only with synthetic data. Verify SQL and authentication in a staging project before configuring production.

## Release gates / rollout
1. Back up existing deployed files and V2.1 data; export any active count. Keep main unchanged.
2. Use separate Supabase staging project; email confirmations enabled; site URL and redirect allowlist limited to the verified app origin. Apply schema; test two accounts and anon (no cross-owner reads or writes). Do not expose secret/service_role keys.
3. Stage using publish.ps1; validate test origin over HTTPS on Chrome/Edge/mobile, offline cold/warm starts, PWA icons, update while a draft is active, sign-out and re-login. Test same-account concurrent tabs, local quota and storage denial. Run browser suite and validate clinical workflow with lab staff on synthetic samples.
4. After all release gates pass, merge candidate and publish atomically. Roll back to retained V2.1 deployment if needed; V2.2 local data uses separate keys and is not automatically backwards migrated.


## RC2 – local acceptance build
- Added dependency-free Python staging and loopback-only HTTP server, Windows START_TEST.cmd, no execution-policy changes.
- Cache identity is derived from staged public app/asset bytes, including public auth configuration, in both staging flows.
- Sign-out switches to the guest context before network logout; imported backup drafts are restored under new local profile IDs.
- RC1 baseline core suite also passed on the owner's Windows machine. RC2 core suite and Python staging passed locally. Supabase remains unconfigured; browser acceptance and clinical review are release gates. No production deployment.

### Windows acceptance QA (2026-12-18)
- Checked out RC2 commit fb7953f on the owner's Windows device into a separate Desktop test directory; no production files modified.
- Node core regression PASS on Windows.
- Python staging and loopback HTTP server PASS (HTTP 200 and RC2 marker).
- Playwright 1.51.1 using installed Google Chrome: PASS guest, keyboard counting, decrement/undo, synthetic correction arithmetic, local save, escaping sample ID, draft recovery, offline reload, reset; no page errors.
- Additional tests/update.cjs executed on an independent ephemeral loopback origin: PASS real service worker waiting, defer, explicit activation and preservation of active count across reload.
- PowerShell execution disabled by device policy. No policy changed; use Python or START_TEST.cmd. PowerShell script runtime remains unverified.
- Real Supabase sign-up/email verification, RLS against two actual accounts, actual cloud sync and laboratory acceptance remain pending. This is a test build, not a clinical production release.
