# HemoCount 3.0.0-beta.3 — Adaptive Mobile UI

Base branch: `feature/adaptive-mobile-ui-20261223`
Candidate commit: `cf5a666` plus QA corrections in progress
Maintained release snapshot: `v3/`

## Delivered
- Three selectable mobile/tablet settings patterns: Mini Dock / PiP, Floating Assistant with idle fade, and compact hamburger menu.
- Responsive mobile/tablet header with pinnable Theme and Language shortcuts; desktop controls layout retained.
- Five background presets with adjustable intensity and independent light/dark theme.
- Persistent preferences on the current device; existing count/profile/history storage keys are unchanged.
- Visible close affordance for expanded dock; consistent 44 px utility controls and compact 36 px close control.
- Background intensity applies in light and dark themes.
- Shell, CSP hashes and service-worker build identity regenerated.

## QA evidence
- PASS: shell build and integrity check.
- PASS: four pure Node regression suites (0 failures).
- PASS: Chromium Pixel 7 and iPhone 13 emulation — three settings modes, open/close, five backgrounds, intensity, pinned shortcuts, persistence, outside-tap close, 320 px fit, desktop layout.
- PASS: Chromium Pixel 7 and iPhone 13 emulation — ESR and CSF calculations, Persian/English bidi, quick-name editing, settings icon sizing, dock drag/snap/persistence, count retention.
- PASS: mobile shell — theme persistence, safe-area simulation, rapid WBC/PLT taps, no zoom, swipe safety, offline shell and draft retention.
- PASS: startup recovery/install bridge, voice/count suites, and update checks where completed.
- BLOCKED: WebKit installation failed because the browser CDN connection reset and fallback host DNS resolution failed. Native iOS/Android device acceptance remains outstanding.
- Some older tests were updated to match beta.3 cache identifiers and the new visible close affordance; outdated expectations were not treated as product failures.

## Release gate
All available Chromium emulation suites and Node regressions are green; the maintained `v3/` snapshot passes its build-integrity check. WebKit could not be installed because the browser CDN and fallback DNS were unavailable, and physical iOS/Android acceptance is still outstanding. The owner has requested publication; proceed as a beta release with this limitation explicitly recorded, verify Enzonic build and production smoke test, and keep rollback available. No clinical validation is claimed.


## Production deployment — 2026-12-23
- PR #12 merged into main (merge commit `48bba99`).
- Established publisher completed successfully; production publish commit `bb7c876`.
- Live release identifier: `3.0.0-beta.3-b7b5df7927454babbade153d8984a2f7`.
- Verified `https://hemo.oligosoft.ir/`, `release.json`, and `sw.js` return the same beta.3 build identifier (HTTP 200).
- Production Chromium smoke PASS: guest startup, activated matching service worker/cache, settings controls, background selection/intensity, outside-tap close, 320 px layout, desktop layout, and offline cold reload.
- WebKit download and physical iOS/Android acceptance remain outstanding; this is a beta UI release, not clinical validation.
