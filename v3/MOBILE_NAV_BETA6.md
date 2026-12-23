# HemoCount 3.0.0-beta.6 — Original Navigation, User-Positionable

## User feedback addressed
Beta 5 replaced the original, carefully styled header tabs on mobile with a visually unrelated six-button strip. That was not the requested change. Beta 6 restores the same six original HemoCount navigation destinations and their icon/label identity; it changes only their mobile placement and compact dock treatment.

## Behavior
- Desktop: original header/tab navigation is unchanged.
- Mobile: the existing six-tab navigation is a single floating, fixed, rounded glass panel with the app's original icons, localized labels, active state, subtle border and curved corners.
- Position options: Top of workspace (below the app header) or Bottom of workspace (above the device safe area).
- Default remains Bottom to preserve the Beta 5 behavior; users can choose either position in Settings -> Interface preferences -> Main navigation position.
- Preference is saved locally as `hemo_navigation_position` and survives reloads/app updates.
- In Top mode, the content and sticky counter toolbar/monitor are offset to avoid overlap. In Bottom mode, the workspace reserves the required scroll space and morphology actions remain above the dock.
- Counting focus and authentication dialog continue to hide the navigation as before.

## Explicitly preserved
- No desktop header redesign.
- No changes to CBC/differential counting logic, morphology taxonomy/grades, Smart Review Engine, reports, user history, authentication, or stored clinical data.
- Existing settings-control styles (Mini Dock, Floating Assistant, Hamburger) are not changed.

## QA
- Added Beta 6 navigation regression coverage to `qa-beta6-mobile-nav.cjs`: Pixel 7 and iPhone 13 Chromium emulation, Top/Bottom switch, persisted preference, original six icons and labels, header/nav separation, safe-area dock placement, no 320px horizontal overflow, existing settings controls, counter toolbar/monitor offsets, morphology reset, and desktop 1366/1920 layout.
- This is a navigation UX beta patch, not clinical validation. Safari/WebKit and physical-device acceptance are still required.

## Verification results
- PASS qa-beta6-mobile-nav.cjs: Pixel 7, iPhone 13, Top/Bottom selection, local preference persistence after reload, 320px layout, settings controls, morphology reset and desktop 1366/1920.
- PASS qa-adaptive-ui.cjs, qa-locale-dock.cjs, qa-mobile-shell.cjs, qa-counter.cjs, qa-count-voice.cjs, qa-update.cjs, qa-standalone-update.cjs and qa-ux.cjs.
- PASS 4/4 Node suites: counter-core, count-voice, ESR and swipe.
- qa-startup.cjs: first-visit, offline, damaged-bundle and recovery scenarios pass; its historical beta.1-to-current migration segment cannot run in this clean worktree because its required v3.0-beta.1 fixture folder is not present. This is a missing legacy test fixture, not a navigation regression.


## Production deployment — 2026-12-23
- PR #15 merged successfully: merge commit `052c5db8c49f03d541da38abb97a145c919d1c95`.
- Published with the established `publish.ps1 -Version v3` workflow; deployment commit `4d6b3b8`.
- Live build: `3.0.0-beta.6-e8e45a5e9b8042e99b11cc8b061ebb57` at https://hemo.oligosoft.ir/.
- Production Chromium smoke PASS on Pixel 7 and iPhone 13 emulation: six original tabs/icons/labels, Top/Bottom dock, saved preference across reload, sticky toolbar clearance, matching active Service Worker, normal root navigation served from the active worker, and 320px width.
- Production desktop 1920px smoke PASS; desktop tabs remain in their original position and layout.
- Note: Enzonic's cached bare `/` HTML briefly continued to return Beta 5. The versioned `?v=<build>`/`?hemo_v=<build>` shell, release.json and sw.js returned Beta 6; after the Beta 6 Service Worker became active, the normal root URL correctly served the Beta 6 shell. Existing installed clients update through that worker.
- WebKit/Safari and physical-device acceptance remain pending. This is a navigation UX beta patch, not clinical validation.
