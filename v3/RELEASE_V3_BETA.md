# HemoCount 3.0.0-beta.4 — Adaptive Mobile UI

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
- Some older tests were updated to match beta.4 cache identifiers and the new visible close affordance; outdated expectations were not treated as product failures.

## Release gate
All available Chromium emulation suites and Node regressions are green; the maintained `v3/` snapshot passes its build-integrity check. WebKit could not be installed because the browser CDN and fallback DNS were unavailable, and physical iOS/Android acceptance is still outstanding. The owner has requested publication; proceed as a beta release with this limitation explicitly recorded, verify Enzonic build and production smoke test, and keep rollback available. No clinical validation is claimed.


## Production deployment — 2026-12-23
- PR #12 merged into main (merge commit `48bba99`).
- Established publisher completed successfully; production publish commit `bb7c876`.
- Live release identifier: `3.0.0-beta.4-b7b5df7927454babbade153d8984a2f7`.
- Verified `https://hemo.oligosoft.ir/`, `release.json`, and `sw.js` return the same beta.4 build identifier (HTTP 200).
- Production Chromium smoke PASS: guest startup, activated matching service worker/cache, settings controls, background selection/intensity, outside-tap close, 320 px layout, desktop layout, and offline cold reload.
- WebKit download and physical iOS/Android acceptance remain outstanding; this is a beta UI release, not clinical validation.

## Beta.4 follow-up — settings dock and responsive header
- Fixed desktop/fullscreen settings: compact trigger and anchored, scroll-safe popover instead of a scattered inline control row.
- Rebuilt Mini Dock as a true edge-recessed drawer tab; closed state exposes only a narrow grab strip and reserves no page space. Opening expands inward and provides a visible close affordance. Side and bottom anchors are supported.
- Floating Assistant behavior and visual treatment retained.
- Compact hamburger mode moved below the header so it cannot collide with pinned shortcuts; its control and open panel are reduced in size.
- Header shortcuts now use compact, consistent icon buttons with non-overlapping flex layout. Language uses a modern globe/locale SVG instead of a text glyph.
- New browser regression: qa-dock-header-fix.cjs validates Pixel 7/iPhone 13 emulation and 1366/1920 desktop layouts.
- PASS: adaptive UI, locale/dock, standalone update, and new dock/header regression suites on Chromium.
- This is a beta UI patch. Production publish is gated on the full regression suite and smoke verification.

## Beta.4 production deployment verified — 2026-12-23
- PR #13 merged: merge commit 5af612199120e4cf0f27639ab469f14392e31024; feature commit 4cb37886694c5abf783f7a0a7960da7195fd74f8.
- Established publish.ps1 -Version v3 completed; production publish commit 80d604f.
- Live domain https://hemo.oligosoft.ir/ serves 3.0.0-beta.4-b3f3cea1de714ed48e29d4f4e5d29434. index.html, release.json and sw.js returned HTTP 200 and identical build IDs.
- Production Chromium smoke PASS on Pixel 7 and iPhone 13 emulation: active matching service worker/cache, recessed Mini Dock, open/close, hamburger separation, globe Language icon, 320px responsive fit. Desktop 1920px settings popover PASS. Offline cold reload PASS.
- Regression PASS: dock/header, adaptive UI, locale/dock, mobile shell, beta.1→beta.4 startup migration, counter, voice, update, standalone update and UX Chromium path; 4/4 Node suites; 34 JS syntax checks; root/v3 shell integrity.
- WebKit/Safari download remains blocked by CDN/DNS; physical iOS/Android acceptance pending. Beta UI only, not clinical validation.

## Beta.5 — Mobile UX Evolution
See MOBILE_UX_BETA5.md for implementation and QA details. Beta.5 introduces fixed mobile navigation, coordinated sticky counter layers, a sticky morphology reset bar, side-only Mini Dock, circular Floating Assistant, header-aligned hamburger, zoom lock shortcuts, and grouped counter actions. Desktop layout remains unchanged.


## Beta 6 — Mobile Navigation Placement
See MOBILE_NAV_BETA6.md. Restores the original six-tab HemoCount navigation styling on mobile and adds a persistent Top/Bottom docking preference. No redesign of the desktop header or changes to counting, morphology, Smart Review or saved data.


## Beta 7 — Compact navigation and restored ODS header
- Restored original tab icon presentation: desktop no longer receives oversized inline SVGs; mobile reuses the original CSS-masked icon artwork.
- Compact mobile dock: 60px high (58px on narrow screens), tighter gaps and smaller labels/icons.
- Restored the original frosted header surface and subtle border. ODS scroll-linked glass detachment, dynamic corners and recoil remain active.
- Hamburger mode now uses the actual settings button as the first 40×40 header shortcut, aligned with theme and language. The drawer opens below the header.
- Preserved Top/Bottom position preference, Mini Dock, Floating Assistant, safe-area behavior and all clinical workflows.
- QA: Pixel 7/iPhone 13 Chromium emulation, desktop 1366/1920, all 9 browser suites and 4 Node regression suites passed; 46 JS/CJS syntax checks passed. Safari/WebKit and physical devices remain pending.
- Detailed record: MOBILE_NAV_BETA7.md.


## GitHub root shell deployment
- PR #16 merged: 03687204720872523a99d8fa26d40c7bd880d3d8.
- Root app.js, beta5-mobile-ux.js, beta5-mobile-ux.css and index.source.html synchronized with the tested v3 source.
- Root index.html, sw.js and release.json updated to build 3.0.0-beta.7-compact20261223. The embedded app SHA-256 in the Content-Security-Policy matches the Service Worker APP_HASH; the unchanged boot hash was independently checked against the prior CSP.
- The versioned v3 shell is synchronized at 3.0.0-beta.7-local.
- GitHub main is verified. Enzonic domain propagation and physical Safari/iOS acceptance still require a final browser/device check; the external domain could not be fetched from this session.


## Beta 8 — Settings, Navigation, Footer & Morphology Atlas (2026-12-23)
- Retained the original six-tab navigation and ODS header identity; added persistent optional tab labels and scroll-linked compact density.
- Hamburger Settings is first in the same 36px shortcut row in mobile and desktop menu modes; Theme and Language follow.
- Settings reorganized into Account, Quick Controls, Appearance, Navigation, Accessibility, Resources & References, and Support & About.
- Feedback, Support/Admin, Telegram and GitHub moved out of the footer; footer now shows only Oligosoft and date. Compact version label ver 3.0 beta.8 is beside HemoCount.
- Calculator general references centralized in Settings; method-specific clinical citations remain at point of use and are also indexed centrally when available.
- Counter and Morphology Atlas share one book icon and one atlas dialog/API. Lymphoid sub-count and nested morphology cards have separate rounded inner surfaces and balanced insets.
- See MOBILE_NAV_BETA8.md for detailed implementation and QA results.
