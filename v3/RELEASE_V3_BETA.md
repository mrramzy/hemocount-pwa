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
