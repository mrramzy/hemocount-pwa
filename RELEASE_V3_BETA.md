# HemoCount 3.0.0-beta.1 — startup reliability & install UX
Base: 03eb2860d4b5ab64019a7ca9c525af9a4b5a6f0d (current SRE reference presets and count-voice guard).
- First mobile visit: optional localized standard PWA installation guidance. Standalone sessions skip it. Uses a native prompt when available; iOS uses Safari instructions. Does not claim to install silently.
- Startup: render local workspace independently of registration or cloud networking; defer script execution; skip hidden history/morphology rendering and redundant disk writes. 7-second watchdog with a retry route and optional local-only recovery export; missing script or corrupt local data cannot reveal an incomplete clinical workspace.
- Version-specific shell/JS/CSS URLs, checked complete required asset set before activating; failed installs leave previous active worker in control. Scoped cleanup retains two predecessors. No site-data clearing, auth-token caching, or automatic reload of unrelated tabs.
- Update approval persists current count; active Smart Review drafts are transient and must be saved/exported before updating. Offline use requires a successfully installed shell. A raw emergency backup preserves accessible local storage, not an automatic import or cloud upload.
- Existing database keys, clinical calculation logic, manifest identity and previous version directories are retained. Browser/standalone storage can differ.
- Native iOS/Android installation and physical-device performance require device QA. No clinical-validation claim.
