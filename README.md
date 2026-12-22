# HemoCount 3.0.0-beta.4 • Oligosoft

Offline-first bilingual hematology counting, morphology, calculation, and review workspace.
Designed by **Hooman Ramezany** • **Oligosoft**.

**Beta — not validated for clinical deployment.** Previous version directories remain unchanged. The maintained release snapshot is `v3/`; see [release notes](RELEASE_V3_BETA.md).

## Adaptive interface

Mobile/tablet settings: a recessed edge Mini Dock, translucent Floating Assistant with idle fade, or compact hamburger menu below the header. Responsive header includes compact, non-overlapping Theme and Language shortcuts with a globe icon. Desktop settings use a compact anchored popover, including fullscreen layouts.

Background presets: Hematology Bokeh, Blood Film, Clinical Glass, Oligosoft Signature, and Plain / Performance. Background intensity is adjustable; light/dark mode is independent. Preferences are stored locally and do not reset count/profile/history data.

## Mobile installation and recovery

Open https://hemo.oligosoft.ir/ online. On iOS use Safari → Share → Add to Home Screen (enable Open as Web App if offered); on Android use Install app or Add to Home screen. Browser and installed-app storage may be separate: export existing records before switching.
If an existing app is stuck at startup, retry online at https://hemo.oligosoft.ir/?hemo_recovery=1 in the same browser context. Do not clear site data or delete an installed app before securing local records. Offline use requires successful shell installation.

## Local QA

Run `node build-shell.cjs` then `node build-shell.cjs --check`. Pure Node suites: `node --test counter-core.test.js count-voice.test.js qa-esr.test.js qa-swipe.test.js`. Browser suites include `qa-adaptive-ui.cjs`, `qa-locale-dock.cjs`, `qa-mobile-shell.cjs`, `qa-startup.cjs`, `qa-counter.cjs`, `qa-ux.cjs`, `qa-count-voice.cjs`, and `qa-update.cjs`. Install `playwright-core`; set `HEMO_QA_BROWSER` to a supported Chromium executable. WebKit browser download was blocked by network/DNS in this QA run; physical iOS/Android acceptance remains outstanding.

## Publication

The maintained version archive is `v3/`; repository root is the deployment entry point. Run `./publish.ps1 -Version v3` only after release review. It clones the current GitHub `main`, copies the selected snapshot into the root and archive, generates a unique shell build ID, validates the offline shell, and pushes the release commit to `main`. Enzonic production follows the configured main-branch deployment. Review the deployment build and public URL before declaring release complete.

Never commit patient data, secret keys or tokens. Local backups are plaintext; keep them private. Use the clinical application only according to local SOP after validation.
