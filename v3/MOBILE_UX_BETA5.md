# HemoCount 3.0.0-beta.5 — Mobile UX Evolution

Base: HemoCount 3.0.0-beta.4 on main; feature branch feat/mobile-ux-evolution-beta5-20261223.

## Implemented
- Mobile header is compact and sticky at the top with safe-area-aware spacing.
- Main navigation becomes a fixed six-item bottom bar with icons, active state and safe-area padding. Desktop tabs retain their original layout.
- Counter mode toolbar and count monitor form coordinated sticky layers. Toolbar height is measured dynamically so the monitor cannot cover the mode dropdown.
- Counter action controls are grouped and separated: Undo/Redo, Reset, and Diff chart.
- Minus controls are visually quiet by default and reveal on hover, focus, or the selected/last-hit card.
- Morphology has a sticky action bar and a dedicated reset that clears only morphology grades and platelet estimate; WBC counts and saved reports are retained.
- Settings Mini Dock is side-only; the bottom anchor is removed and legacy bottom anchors migrate to the right edge. The drawer opens inward with no reserved page area.
- Floating Assistant is constrained to a true circular control.
- Hamburger is positioned beside pinned header shortcuts; its panel opens below the header without covering the pins.
- Zoom lock is user-controllable from the Login dialog and settings. It blocks pinch/gesture zoom on mobile; the viewport meta remains accessible (no fixed maximum-scale or user-scalable=no).
- The current PWA has no separate Audit route; the zoom shortcut is exposed on the Login dialog and in settings so it remains available at app entry and during use.
- Persian terminology in the user-facing counter alert uses “شمارش افتراقی” and the compact counter label uses “Diff/دیف”.

## QA
- PASS qa-beta5-mobile-ux.cjs: Pixel 7 and iPhone 13 Chromium emulation; sticky header/navigation, sticky monitor, morphology reset, all three settings styles, circular floating control, hamburger/pin non-overlap, zoom shortcuts, 320px fit.
- PASS desktop 1366px and 1920px layout retention.
- PASS qa-adaptive-ui.cjs, qa-locale-dock.cjs, qa-mobile-shell.cjs, qa-startup.cjs, qa-counter.cjs, qa-count-voice.cjs, qa-update.cjs, qa-standalone-update.cjs (Chromium), and qa-ux.cjs.
- PASS 4/4 Node regression suites and JavaScript syntax checks.
- WebKit is not installed in this environment. Pixel/iPhone checks are browser emulation, not physical-device certification.

## Constraints
- No patient data used.
- Morphology reset is scoped to unsaved current morphology findings and platelet estimate; saved records are not changed.
- This is a beta UX release, not clinical validation.


## Production deployment — 2026-12-23
- PR #14 merged successfully (merge commit 6c58880bf1241aae9c1e8b27033eb5d402d62f0f).
- Established publisher completed successfully; production publish commit 1025d1b.
- Live domain https://hemo.oligosoft.ir/ serves build 3.0.0-beta.5-37584102ff8541ed96036012edf4d794. Root index.html, release.json and sw.js were verified; release.json and Service Worker report the same build ID, and a no-cache HTML fetch confirms the matching index build.
- Production Chromium smoke PASS on Pixel 7 and iPhone 13 emulation: sticky header/navigation, sticky counter toolbar and monitor, morphology action/reset, Mini Dock, circular Floating idle/reveal, header-aligned hamburger, language shortcut, zoom controls, 320px responsive layout, active matching Service Worker/cache and offline cold reload.
- Production desktop 1920px smoke PASS; original desktop navigation remains in place.
- WebKit/Safari and physical iOS/Android acceptance remain pending. This is a beta UX release, not clinical validation.
