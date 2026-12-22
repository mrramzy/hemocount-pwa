# HemoCount GUI / UI / UX — Adaptive UI increment (2026-12-23)

## Decision

Implement all three user-requested settings-control patterns as selectable modes, with one shared control system:

1. **Mini Dock / Picture-in-Picture** — default on mobile; expands from a compact floating handle.
2. **Floating Assistant** — translucent floating control that fades while idle and becomes visible on interaction.
3. **Minimal hamburger** — compact top-corner menu.

Tablet uses the same selectable modes; the default presentation is Floating Assistant. Desktop retains the established header/control layout.

## Header and quick actions

- Responsive header retains Oligosoft brand identity.
- Theme and Language shortcuts are independently pinnable.
- Safe-area-aware top spacing is applied for mobile browser chrome and notches.
- The desktop layout remains unchanged.

## Background theme engine

- Hematology Bokeh: stylized, soft-focus red-cell-inspired field.
- Blood Film: subdued burgundy / red smear-inspired background.
- Clinical Glass: cool cyan / blue glass palette.
- Oligosoft Signature: brand red / blue accents.
- Plain / Performance: no decorative background.

Background intensity is adjustable and persisted. Existing light/dark theme is independent. A user can select Plain / Performance to reduce visual effects on lower-powered devices.

## Persistence

- `hemo_settings_style`
- `hemo_background`
- `hemo_background_intensity`
- `hemo_pin_theme`
- `hemo_pin_language`

These keys are separate from count/profile/history storage.

## Implementation

- `adaptive-ui.js`: creates preferences, pins shortcuts, applies stored choices and idle assistant behavior.
- `adaptive-ui.css`: responsive dock modes, header layout and backgrounds.
- `app.js`: tablet breakpoint extended to 760 px; dragging disabled for hamburger mode.
- `build-shell.cjs`: embeds new JS/CSS in the generated offline shell.
- `publish.ps1`: includes adaptive source assets in release archives.

## Verification

Build and build-integrity check passed. Four Node regression suites passed. Browser automation is blocked because `playwright-core` is absent. Native device QA is outstanding. No production deployment or main-branch merge has occurred.


## Final QA run — 2026-12-23
- PASS: `qa-adaptive-ui.cjs` — Pixel 7 and iPhone 13 Chromium emulation; all three settings modes, visible close control, idle fade, five backgrounds, intensity in light/dark, shortcut pinning, persistence, outside-tap close, 320 px and desktop layout.
- PASS: `qa-locale-dock.cjs` — Pixel 7 and iPhone 13; ESR/CSF arithmetic, Persian/English bidi, editable operator name, icon sizing, dock drag/snap, persistence and count retention.
- PASS: `qa-mobile-shell.cjs` — theme/safe-area, rapid WBC/PLT taps, no zoom, swipe safety, offline shell and draft retention.
- PASS: `qa-ux.cjs` — mobile swipe and protected counting, history filters, language, ESR input guards, 320 px fit, desktop drag and horizontal wheel.
- PASS: `qa-startup.cjs` — first install, restricted-network startup, recovery, storage preservation, beta.1 → beta.3 worker migration and offline boot.
- PASS: `qa-counter.cjs`, `qa-count-voice.cjs`, `qa-update.cjs`, `qa-standalone-update.cjs` — counting/calculators, voice, service-worker update and standalone offline continuity.
- PASS: 4 Node regression suites; 22 JavaScript syntax checks; generated shell integrity; Git diff whitespace check.
- BLOCKED: Playwright WebKit browser download failed after CDN connection reset and DNS failures on fallback hosts. Physical iOS/Android device acceptance remains outstanding. This is not a clinical validation claim.


## Production deployment — 2026-12-23
- PR #12 merged into main (merge commit `48bba99`).
- Established publisher completed successfully; production publish commit `bb7c876`.
- Live release identifier: `3.0.0-beta.3-b7b5df7927454babbade153d8984a2f7`.
- Verified `https://hemo.oligosoft.ir/`, `release.json`, and `sw.js` return the same beta.3 build identifier (HTTP 200).
- Production Chromium smoke PASS: guest startup, activated matching service worker/cache, settings controls, background selection/intensity, outside-tap close, 320 px layout, desktop layout, and offline cold reload.
- WebKit download and physical iOS/Android acceptance remain outstanding; this is a beta UI release, not clinical validation.

## Beta.4 follow-up — dock and responsive header correction
- Root cause: competing legacy dock rules in the inline shell overrode adaptive dock geometry; header grid reserved a third column while controls were reparented, causing pinned shortcut collisions.
- Desktop/fullscreen settings now use a compact 40px trigger and anchored popover; checked at 1366px and 1920px with no control overlap.
- Mini Dock now uses a recessed edge tab (approximately 16–20px visible), no bottom padding or lost work area, opens inward and exposes a dedicated close affordance. Side and bottom docking remain draggable and persistent.
- Floating Assistant appearance retained; hamburger menu is compact and moved below the header to avoid pinned shortcuts.
- Theme/Language shortcuts are compact, non-overlapping; Language now uses a globe SVG.
- PASS: qa-dock-header-fix.cjs on Pixel 7 and iPhone 13 Chromium emulation, plus desktop 1366/1920.
- PASS: qa-adaptive-ui.cjs on Pixel 7/iPhone 13; qa-locale-dock.cjs on Pixel 7/iPhone 13 including dock drag/snap/persistence; qa-mobile-shell.cjs; qa-startup.cjs beta.1→beta.4 migration; qa-counter.cjs; qa-count-voice.cjs; qa-update.cjs; qa-standalone-update.cjs; qa-ux.cjs Chromium path.
- PASS: 4/4 Node regression suites, shell integrity and JavaScript syntax checks.
- WebKit browser is not installed in this environment; WebKit/Safari and physical device acceptance remain pending.
- Release candidate: 3.0.0-beta.4. This is a UI beta patch, not clinical validation.

## Beta.4 production deployment verified — 2026-12-23
- PR #13 merged: merge commit 5af612199120e4cf0f27639ab469f14392e31024; feature commit 4cb37886694c5abf783f7a0a7960da7195fd74f8.
- Established publish.ps1 -Version v3 completed; production publish commit 80d604f.
- Live domain https://hemo.oligosoft.ir/ serves 3.0.0-beta.4-b3f3cea1de714ed48e29d4f4e5d29434. index.html, release.json and sw.js returned HTTP 200 and identical build IDs.
- Production Chromium smoke PASS on Pixel 7 and iPhone 13 emulation: active matching service worker/cache, recessed Mini Dock, open/close, hamburger separation, globe Language icon, 320px responsive fit. Desktop 1920px settings popover PASS. Offline cold reload PASS.
- Regression PASS: dock/header, adaptive UI, locale/dock, mobile shell, beta.1→beta.4 startup migration, counter, voice, update, standalone update and UX Chromium path; 4/4 Node suites; 34 JS syntax checks; root/v3 shell integrity.
- WebKit/Safari download remains blocked by CDN/DNS; physical iOS/Android acceptance pending. Beta UI only, not clinical validation.
