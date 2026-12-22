# HemoCount 3.0.0-beta.3 — Adaptive Mobile UI

Base branch: `feature/adaptive-mobile-ui-20261223`
Base commit: `9491219cda468e3a7b03326ca37d5c337b84eb50`
Local build: `3.0.0-beta.3-20261223a`

## Delivered in source

- Three selectable mobile/tablet settings patterns: Mini Dock / PiP, translucent Floating Assistant with idle fade, and compact hamburger menu.
- Responsive mobile/tablet header with Oligosoft identity, Theme and Language shortcuts that can independently be pinned/unpinned.
- Safe-area-aware layout and preservation of the existing desktop controls layout.
- Five persistent backgrounds: Hematology Bokeh, Blood Film, Clinical Glass, Oligosoft Signature, and Plain / Performance.
- Background intensity control; independent light/dark theme.
- Preferences saved locally under `hemo_settings_style`, `hemo_background`, `hemo_background_intensity`, `hemo_pin_theme`, and `hemo_pin_language`.
- Existing counting, profile and history data keys are not modified by the new module.
- New source files `adaptive-ui.js` and `adaptive-ui.css` are embedded by `build-shell.cjs`.

## Desktop synchronization and protection

- Synced from GitHub feature branch into a separate local Git worktree at `hemocount-pwa\adaptive-ui`.
- Original desktop checkout was behind `origin/main` by 146 commits and contained untracked local version folders. It was deliberately left untouched.
- Historical `v1`, `v2`, `v2.1`, `v2.2`, `v2.3` and other archived versions remain unchanged.
- Updated the isolated worktree's `publish.ps1` file list to include the adaptive module, stylesheet and GUI documentation in future version archives.

## Build and test evidence

- PASS: `node build-shell.cjs` — generated 378,706-byte shell with 16 embedded JS modules.
- PASS: `node build-shell.cjs --check` — generated shell, release metadata and service-worker hashes are synchronized.
- PASS: `node --test counter-core.test.js count-voice.test.js qa-esr.test.js qa-swipe.test.js` — 4 test files passed, 0 failures.
- BLOCKED: `qa-mobile-shell.cjs` and the other Playwright browser suites — `playwright-core` is not installed in this isolated worktree. No dependency installation was attempted.
- NOT YET VERIFIED: actual iPhone/Android installed-PWA behavior, tablet touch behavior, visual review, and full browser regression.
- NOT DEPLOYED: no merge to main, no push of generated build, and no production publish were performed.

## Acceptance checklist before release

- [ ] Install test dependency in a controlled QA environment and run Chromium + WebKit suites.
- [ ] Verify all three settings modes on iPhone, Android and tablet, including drag/touch and outside-tap close behavior.
- [ ] Verify shortcut pin persistence, language switching, light/dark mode, background intensity and each preset.
- [ ] Confirm header/Dynamic Island safe-area spacing and no obstruction of microscope/counting workspace.
- [ ] Confirm settings and background preferences survive reload, PWA restart and service-worker update.
- [ ] Check low-end mobile performance with Plain / Performance preset.
- [ ] Review generated diff and merge only after all acceptance checks pass.

Clinical calculation logic and morphology interpretation were not changed by this UI increment. This beta is not a claim of clinical validation.
