# HemoCount 3.0.0-beta.7 — Compact Navigation & Header Restoration

## User feedback addressed
Beta 6 was still too large and did not faithfully preserve the previous ODS design. Desktop tabs showed oversized SVGs, the mobile bar was too tall, the hamburger was detached from the shortcut group, and the header glass/border treatment had been overridden.

## Changes
- Removed injected inline SVGs from the six tab buttons. Desktop retains the original text-only presentation; mobile uses the original CSS-masked tab icons. This removes the browser's 300×150 default SVG sizing that caused desktop icons to balloon.
- Reduced the mobile navigation panel to 60px (58px on 360px and below), with tighter 1px column spacing, 18px legacy icons, compact labels and 8px outer insets.
- Preserved the original ODS scroll-linked detachment, dynamic border radius, translucent glass, blur and recoil/ripple animation.
- Restored the original frosted header surface, subtle border and 22px blur; removed the Beta 5 override that replaced it with a flat opaque surface.
- In Hamburger mode, the actual settings button is moved into the header shortcut group as its first child, with the same 40×40 dimensions, baseline and gap as theme/language shortcuts. The drawer opens below the header.
- Settings style changes preserve the drawer's open/closed state while reparenting the same control, and return controls to the desktop header on viewport changes.
- Kept Top/Bottom position preference, safe-area offsets, Mini Dock and Floating Assistant.
- No changes to counting, clinical calculations, morphology taxonomy, Smart Review, reports, auth, history or patient data.

## Verification
- PASS qa-beta7-compact-navigation.cjs: Pixel 7 and iPhone 13 Chromium emulation; compact 60px nav, original CSS-mask icons, no injected SVGs, ODS glass detachment/recoil, Top/Bottom persistence, hamburger first shortcut and exact 40×40 alignment, settings drawer below header, morphology reset, safe area and 320px width.
- PASS desktop 1366px and 1920px: no SVG overflow; original tab layout and header controls remain.
- PASS qa-adaptive-ui.cjs, qa-locale-dock.cjs, qa-mobile-shell.cjs, qa-counter.cjs, qa-count-voice.cjs, qa-update.cjs, qa-standalone-update.cjs and qa-ux.cjs using Chromium.
- PASS 4/4 Node suites: counter-core, count-voice, ESR and swipe.
- PASS build-shell generation/integrity, 46 JS/CJS syntax checks and git diff --check.
- Safari/WebKit and physical-device acceptance remain pending. This is a GUI/navigation patch, not clinical validation.


## GitHub root shell deployment
- PR #16 merged: 03687204720872523a99d8fa26d40c7bd880d3d8.
- Root app.js, beta5-mobile-ux.js, beta5-mobile-ux.css and index.source.html synchronized with the tested v3 source.
- Root index.html, sw.js and release.json updated to build 3.0.0-beta.7-compact20261223. The embedded app SHA-256 in the Content-Security-Policy matches the Service Worker APP_HASH; the unchanged boot hash was independently checked against the prior CSP.
- The versioned v3 shell is synchronized at 3.0.0-beta.7-local.
- GitHub main is verified. Enzonic domain propagation and physical Safari/iOS acceptance still require a final browser/device check; the external domain could not be fetched from this session.
