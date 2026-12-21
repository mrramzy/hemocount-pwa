# HemoCount 3.0.0-beta.1 — startup reliability & install UX
Base: 03eb2860d4b5ab64019a7ca9c525af9a4b5a6f0d (current SRE reference presets and count-voice guard).
- First mobile visit: optional localized standard PWA installation guidance. Standalone sessions skip it. Uses a native prompt when available; iOS uses Safari instructions. Does not claim to install silently.
- Startup: render local workspace independently of registration or cloud networking; defer script execution; skip hidden history/morphology rendering and redundant disk writes. 7-second watchdog with a retry route and optional local-only recovery export; missing script or corrupt local data cannot reveal an incomplete clinical workspace.
- Version-specific shell/JS/CSS URLs, checked complete required asset set before activating; failed installs leave previous active worker in control. Scoped cleanup retains two predecessors. No site-data clearing, auth-token caching, or automatic reload of unrelated tabs.
- Update approval persists current count; active Smart Review drafts are transient and must be saved/exported before updating. Offline use requires a successfully installed shell. A raw emergency backup preserves accessible local storage, not an automatic import or cloud upload.
- Existing database keys, clinical calculation logic, manifest identity and previous version directories are retained. Browser/standalone storage can differ.
- Native iOS/Android installation and physical-device performance require device QA. No clinical-validation claim.

## Regression evidence (21 December 2026)
QA executed against the candidate on desktop Edge (mobile emulation; localhost real service workers).
- PASS `qa-startup.cjs`: iPhone viewport first visit + slow worker (3 s), optional install and retained dismissal, offline reload with counts, simulated Android native prompt event, standalone skip, required file failure/retry, corrupt raw database and emergency export, actual archived v2.3 → v3 upgrade with a rejected incomplete install, explicit activation, retained count and offline recovery.
- PASS `qa-counter.cjs`, `qa-mobile-shell.cjs`, `qa-count-voice.cjs`, `qa-update.cjs`.
- PASS `counter-core.test.js`, `count-voice.test.js`, `v3/tests/references.cjs`, `v3/tests/sre.cjs` (21 tests), `v3/tests/patterns.cjs` (14 tests).
- An Edge process exited during the initial multi-context runner; restarting the browser before migration resolved the test-runner issue and the full startup suite passed (exit 0). Native physical mobile installation and timing remain outstanding.

### Production CDN compatibility
The first real-origin smoke test exposed Cloudflare Rocket Loader rewriting the deferred script tags and aborting dependency requests. V3 build `20261221b` opts every app script/dependency out of Rocket Loader using `data-cfasync="false"` before `src` (Cloudflare documentation: https://developers.cloudflare.com/speed/optimization/content/rocket-loader/ignore-javascripts/). Bootstrap error tracking is limited to required app scripts, so blocked optional analytics cannot stall startup. The existing restrictive Content Security Policy is unchanged. A new build ID keeps the cache separate from the initial candidate.

## Beta 2 — restricted/mobile-network startup
- Single generated HTML shell embeds 15 original JavaScript modules and all local styles. Source modules remain independent and editable. Startup is triggered by the final core module, not DOMContentLoaded or any optional network resource. Strict hash-based inline CSP authorization; Cloudflare opt-out remains.
- Offline worker validates matching build, complete shell marker and both SHA-256 script hashes. Optional icons/manifest never determine the local counting workspace. Update checks are independent of the core, including when returning to the installed app or reconnecting, with manual check and visible offline readiness.
- No notification or location/microphone permission is needed for updates. OS/browser lifecycle and a reachable HTTPS origin remain prerequisites. A cold launch cannot retrieve the shell if the app origin itself is unreachable.
- Previous beta 1 archived as `v3.0-beta.1/`; retain historical versions and local data keys.
- Build: `node build-shell.cjs` and `node build-shell.cjs --check`. Do not edit generated index directly.

### Mobile-restriction QA (22 December 2026)
- Playwright Chromium (Edge) and Playwright WebKit 27.2, iPhone 13 viewport/UA, Windows host. Local synthetic restricted-network harness blocked all separate runtime JS/CSS paths, held a deferred CDN-like request 16 s, and delayed worker registration 3 s. Core ready in 575 ms (Chromium) and 353 ms (WebKit); zero separate module/style requests. These are local harness timings, not Iranian carrier performance measurements.
- Both engines: first-launch setup, offline cache/readiness, retained count on offline reload, standalone launch, manual update check, damaged bundle rejection, local recovery export, actual beta.1 → beta.2 worker upgrade and count retention. Chromium additionally exercised Android Pixel 7 emulation with simulated native installation-prompt event. Initial migration harness had a coalesced update job and a reload race; sequential retry/wait for new build corrected the harness and both engines passed.
- Regression PASS: qa-update.cjs, qa-counter.cjs, qa-mobile-shell.cjs, qa-count-voice.cjs, counter-core.test.js, count-voice.test.js. Clinical calculations were not modified. Physical iOS/Android installation and direct Iranian no-VPN routing remain device/network acceptance tests.

- Live-origin QA for beta.2 build a: WebKit iPhone 13 profile HTTP 200, core ready 1714 ms; Chromium Pixel 7 profile HTTP 200, core ready 1978 ms. Both served gzip, completed a synthetic local count and offline reload with count intact and no page errors. Chromium installability check returned only the expected incognito-context limitation. WebKit exposed a first-install/update notification race; build b guards update notices against the waiting worker identity instead of treating a first activation as an upgrade.

Build b QA: complete qa-startup.cjs passed WebKit and Chromium, including no false first-install update banner, constrained network, real beta.1 migration and offline count retention; qa-update.cjs passed.
