# HemoCount 3.0.0-beta.2 • Oligosoft

Offline-first bilingual hematology counting, morphology, calculation, and review workspace.
Designed by **Hooman Ramezany** • **Oligosoft**.

**Beta — not validated for clinical deployment.** Previous version directories remain unchanged. See [release notes](v3/RELEASE_V3_BETA.md) (or `RELEASE_V3_BETA.md` in the v3 directory).

## Mobile installation and recovery
Open https://hemo.oligosoft.ir/ online. On iOS use Safari → Share → Add to Home Screen (enable Open as Web App if offered); on Android use Install app or Add to Home screen. The app offers guidance once, and installation remains available in Settings. Installation is optional. Browser and installed-app storage may be separate: export existing records before switching.
If an existing app is stuck at startup, retry online at https://hemo.oligosoft.ir/?hemo_recovery=1 in the same browser context. Do not clear site data or delete an installed app before securing local records. A cold first launch requires network access; offline use requires successful shell installation.

## Local QA
Serve root or v3 over localhost HTTPS/HTTP (localhost is a secure context for service workers). Run `node counter-core.test.js`, `node count-voice.test.js`, and browser regression scripts `qa-startup.cjs`, `qa-counter.cjs`, `qa-mobile-shell.cjs`, `qa-count-voice.cjs`, `qa-update.cjs`. Install playwright-core in your test environment, use Edge or set HEMO_QA_BROWSER to Chromium. The migration test requires the repository root with v2.3 preserved.

## Publication
The version archive is `v3/`. The root is the deployment entry point. `publish.ps1 -Version v3` publishes the selected local version to GitHub main and replaces build placeholders in the root shell and service worker with one unique ID. Review and test before running this publishing command. Never commit patient data, secret keys or tokens. Local backups are plaintext; keep them private. Use the clinical application only according to local SOP after validation.

## Single-request app shell (beta.2)
Edit `index.source.html` and the original JavaScript/CSS files. **Do not edit generated `index.html`**. Run `node build-shell.cjs` after any source change, then `node build-shell.cjs --check`. For every public release, choose a fresh build identifier in the source template before building (the publisher does this automatically). The build embeds all local runtime JS/CSS and adds exact SHA-256 CSP hashes; the worker validates the entire script payload before activation. No cloud or CDN request is required for local counting.
