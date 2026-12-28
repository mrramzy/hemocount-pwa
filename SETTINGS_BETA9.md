# ODS — Settings refinement, HemoCount 3.0 Beta 9 (2026-12-28)

## Scope and baseline
- Authoritative root of main at `732dc4645f34e5bf5161cc33b7f11a0375ddc4f5`, release `3.0.0-beta.9-6bdec22e426c3183b7b2368f6294262e`. The v3 folder is an older snapshot, not the current release source. No copying root from that folder and no publisher invocation.
- Retain the visible version 3.0 Beta 9 and deterministic root build; keep the mobile full-screen settings workspace, desktop panel, existing modes, clinical rules, counter data, navigation dock, focus mode and adaptive progress logic.

## Delivered
- Scoped settings styling: aligned profile/name and action controls, 48 CSS-pixel touch targets, 8/12/16 spacing, line icons, consistent radii, full-width disclosure rows, accessible checkbox switches, improved search with empty state, light/dark and RTL/LTR.
- Preserve existing IDs, handlers, persisted storage keys, native selects and controls. Desktop settings stays open when a preference changes. Search matches bilingual labels; version string is short with full build in a tooltip.
- Updated the counter QA sequence to close the Beta 9 subtype picker before activating a different cell and to find the active build's service-worker cache, rather than Beta 8 specifically.
- Regenerated root index.html, release.json and sw.js using build-shell.cjs.

## Baseline QA (before edits)
Build check and four Node suites (counter-core, count-voice, ESR, swipe) passed. Real service-worker update passed. Nine legacy browser suites had at least one failing assertion or timeout: adaptive-ui, beta8-settings-navigation, dock-header-fix, counter, UX, mobile-shell, locale-dock, standalone-update, startup. Several assert pre-Beta-9 behavior (PiP default, popover geometry, 53px labeled dock, old sizes, clicking hidden hamburger instead of close, direct update button without opening its accordion). They are not treated as green. The counter failure was reproduced as a modal picker intercepting clicks; the test now uses the visible close control. Startup's restricted-network readiness, first visit/offline, remembered prompt and Android install bridge passed before its legacy update-button step failed.

## Candidate QA
- `node build-shell.cjs --check`, `git diff --check`, four Node suites: PASS.
- `node qa-settings-polish.cjs`: PASS at 320px, Pixel 7, iPhone 13 and desktop 1440×900, Chromium. Real control geometry, no overflow, valid touch sizes, both themes, search, accordion, settings persistence, language/RTL, all three mobile modes, navigation labels/pin/accessibility, close, shared atlas and progress-track boundary (test-only spacer if the page cannot physically scroll far enough). Visual screenshots reviewed in both themes.
- `node qa-counter.cjs` (aligned with current picker/cache): PASS WBC undo/redo, lymphoid/plasma roll-up, PLT, Neubauer, retic, marrow, fluids, custom, atlas, report/save, offline cache.
- `node qa-update.cjs`: PASS real service-worker update, active count retained, localized update notice and 320px layout.
- Adaptive progress probe on untouched baseline and candidate returned the same geometry and state. iPhone 13 shows progress when track crosses the header even while summary remains partly visible and restores logo on scroll up; tall Pixel viewport cannot scroll far enough in the initial layout, so panel correctly remains hidden.
- The remaining eight legacy suites have not been rewritten/requalified against Beta 9. Physical devices and native Safari/WebKit are not covered; clinical analytical validation is out of scope.

Candidate build: `3.0.0-beta.9-200ccdefba3e53db031432a703dee4a4`.
