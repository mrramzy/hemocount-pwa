# HemoCount 3.0.0-beta.8 — Navigation, Settings, Footer & Atlas Refinement

## Scope and design decisions

This is a controlled UX refinement. It does not redesign the HemoCount header animation, glass treatment, counter, morphology engine, calculators or Smart Review.

### Main navigation
- Preserve the existing six HemoCount tabs, original CSS/SVG icon identity, localization and active-state styling.
- Add a persistent Show navigation labels preference that works in desktop, top-docked and bottom-docked modes. Hidden labels retain accessible names.
- Add Compact navigation on scroll. The existing ODS floating/detachment behavior is retained; scrolling now also tightens tab spacing, padding, icon/label scale and the dock height. Scrolling upward restores the expanded state.
- Keep the existing Top/Bottom dock preference and safe-area offsets.
- Keep the compact behavior optional and user-controlled.

### Header shortcuts
- In Hamburger mode, the actual Settings trigger is always the first item in the header shortcut row on mobile and desktop.
- Theme and language shortcuts follow it, when pinned.
- Shortcut buttons use the same 36px hit target, icon size, offset and alignment. The settings popover opens below the header and never covers the shortcut row.

### Settings panel
- Reorganize the existing controls without changing their underlying handlers or preference keys.
- Account & Profile, Quick Controls, Appearance, Navigation, Accessibility, Resources & References, and Support & About are separate visual groups.
- Theme, language, sound and update actions remain directly available in a compact quick-control grid.
- Existing preferences for settings style, background theme/intensity, dock position, pinned shortcuts and zoom lock remain persistent.
- Feedback, Support/Admin, Telegram and GitHub links move out of the footer into Support & About.
- The global calculator reference list moves into Settings → Resources & References. Method-specific clinical citations remain next to the relevant method for traceability and are also indexed centrally when available.

### Footer and version
- Footer now contains only Oligosoft and the current date.
- The compact version label ver 3.0 β8 is displayed beside HemoCount in the header.
- The footer no longer duplicates the version or contains navigation/support links.

### Morphology atlas
- Counter Atlas and Morphology Atlas use the same book icon, labels, accessibility title and shared dialog.
- The Settings Resources section can open the same atlas.
- The shared atlas API is exposed as window.HemoMorphologyAtlas.open(); all entry points call the same implementation and data source.

### Card surfaces
- The lymphoid/plasma-cell sub-count group now has a rounded outer shell, a detached summary surface, and separate inset explanatory and cell-grid panels.
- Morphology groups and nested categories use balanced inset spacing, independent rounded borders and separate inner row surfaces. Clinical data, grades and taxonomy are unchanged.

## Files changed
- index.source.html: header version, footer, atlas trigger, support-link anchors.
- app.js: desktop hamburger placement in the first shortcut slot.
- adaptive-ui.js: settings information architecture, label/compact preferences, central resources, shared atlas launcher, footer date.
- beta5-mobile-ux.js: dock-position and zoom preferences are placed in their corresponding settings groups.
- beta5-mobile-ux.css: compact-on-scroll, labels, settings surfaces, shortcut alignment, atlas icons and rounded morphology/card panels.
- atlas-reference.js: shared atlas entry point and consistent labels.
- Regression suites updated to reflect the intended Beta 8 DOM contract.

## Verification

### New Beta 8 acceptance suite
qa-beta8-settings-navigation.cjs — PASS:
- Pixel 7 and iPhone 13 Chromium emulation.
- Desktop 1366px and 1920px.
- Header version and minimal footer.
- Settings groups and action controls.
- Global resource section and Support links.
- Labels visible/hidden in all navigation layouts.
- Compact-on-scroll and restoration on scroll-up.
- Top/Bottom dock persistence and safe-area fit.
- Shared atlas entry points and modal open/close.
- Morphology card and lymphoid panel spacing.
- 320px viewport without horizontal overflow.
- No uncaught JavaScript errors.

### Existing regression suites
PASS:
- qa-adaptive-ui.cjs: Mini Dock, Floating Assistant, Hamburger, theme backgrounds/intensity, pinned shortcuts, persistence, outside-tap behavior.
- qa-beta6-mobile-nav.cjs: top/bottom navigation, sticky counter monitor, morphology reset, zoom lock, all three settings modes, desktop layouts.
- qa-beta5-mobile-ux.cjs: mobile/desktop navigation and morphology workflows.
- qa-dock-header-fix.cjs: compact dock, shortcut alignment, settings popover bounds.
- qa-counter.cjs: WBC, PLT, retic, marrow, fluid, custom, report/save and offline shell.
- qa-mobile-shell.cjs: rapid touch counting, no duplicate counts/zoom, offline shell.
- qa-count-voice.cjs, qa-locale-dock.cjs, qa-update.cjs, qa-standalone-update.cjs.
- qa-ux.cjs (Chromium): swipe safety, history, bilingual behavior, ESR calculations and 320px fit.
- Node regression tests: 4/4 pass (counter-core, count-voice, qa-esr, qa-swipe).
- Shell build/integrity and JavaScript syntax checks pass.

### Limitations
- This is a GUI/UX beta release, not clinical validation.
- iOS Safari/WebKit and physical iPhone/Android device acceptance remain outstanding; the iPhone 13 test above is Chromium device emulation.
- The historical beta.1-to-current service-worker migration test is not run in this clean branch because the old beta.1 fixture directory is absent. Current offline/update regression suites pass.


## Production deployment — 2026-12-23
- PR #17 merged successfully (merge commit ca78099dca5e91e9b08c6076532fd8f6f152c7b6).
- Published with the established publish.ps1 -Version v3 workflow (deployment commit db8babf).
- Live build ID: 3.0.0-beta.8-a5369bdfd1974dfc81bdf8191f1acb61.
- Production HTTP verification: root /, /index.html, /release.json and /sw.js returned HTTP 200; root HTML, release.json and Service Worker all reported the same Beta 8 build ID. The Service Worker BUILD constant matched exactly.
- Production Playwright navigation attempt from the remote test browser encountered ERR_CONNECTION_RESET; this was a browser-to-site connection failure, not a UI assertion. Full Chromium regression suites against the exact release source passed locally. Physical-device Safari/WebKit acceptance remains pending.
- The temporary beta8 worktree was based on current GitHub main. The older local checkout was not reset or overwritten because it contains untracked version folders and is behind main; the clean beta8 worktree remains the current source workspace.
