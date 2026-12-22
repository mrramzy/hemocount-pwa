# HemoCount 3.0.0-beta.3 • Oligosoft

Offline-first bilingual hematology counting, morphology, calculation, and review workspace.
Designed by **Hooman Ramezany** • **Oligosoft**.

**Beta — not validated for clinical deployment.** Historical version directories remain unchanged. See [release notes](RELEASE_V3_BETA.md).

## Adaptive interface (beta.3)

Mobile and tablet users can select Mini Dock / Picture-in-Picture, a translucent Floating Assistant with idle fade, or a compact hamburger menu. Desktop retains its established settings layout. The responsive header supports pinned Theme and Language shortcuts and respects mobile safe-area insets.

Background presets: Hematology Bokeh, Blood Film, Clinical Glass, Oligosoft Signature, and Plain / Performance. Light/dark mode is independent from the background. Intensity and preferences are stored locally on the current device; existing count/profile data is not reset.

## Mobile installation and recovery

Open https://hemo.oligosoft.ir/ online. On iOS use Safari → Share → Add to Home Screen (enable Open as Web App if offered); on Android use Install app or Add to Home screen. Browser and installed-app storage may be separate: export existing records before switching.
If an existing app is stuck at startup, retry online at https://hemo.oligosoft.ir/?hemo_recovery=1 in the same browser context. Do not clear site data or delete an installed app before securing local records. Offline use requires successful shell installation.

## Local QA

Run `node build-shell.cjs` then `node build-shell.cjs --check`. Pure Node regression suites: `node --test counter-core.test.js count-voice.test.js qa-esr.test.js qa-swipe.test.js`. Browser regression scripts require `playwright-core` and a supported installed browser; they were not executable in the current local environment because that dependency is not installed.

## Publication

This work is isolated on branch `feature/adaptive-mobile-ui-20261223` in the `adaptive-ui/` Git worktree. The root of this worktree is a reproducible beta.3 source/build workspace. The original dirty desktop checkout and historical version folders were not overwritten. Do not run the public publish command until browser and physical iOS/Android acceptance tests pass and the feature is reviewed/merged.

Edit `index.source.html`, original JS modules, and CSS modules; do not edit generated `index.html` directly. Run `node build-shell.cjs` after source changes. The build embeds local JS/CSS, regenerates SHA-256 CSP hashes and service-worker cache metadata.
