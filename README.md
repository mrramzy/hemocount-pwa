# HemoCount V2.2 RC2 • Oligosoft

Offline-first bilingual peripheral blood smear differential counter and reporting PWA.
Designed by **Hooman Ramezany** • **Oligosoft**.

**Release candidate only — not validated for clinical deployment.** The V2.1 production branch and historical directories are unchanged. See [RELEASE_V2.2.md](RELEASE_V2.2.md) for implementation, rollout, QA and blockers.

## Local development
Windows: double-click `START_TEST.cmd` (Python 3 required) or run `python test_local.py --open`. This stages public files only and serves http://127.0.0.1:8902/. For an already staged build, use `python test_local.py --serve-existing --open`. Guest mode works without Supabase. Run `node tests/core.cjs` for the dependency-free regression suite. For browser tests, install Playwright in a local development environment and its Chromium browser (or set CHROMIUM_PATH to an installed Chromium), then set HEMO_TEST_URL to the running local test URL and run `node tests/smoke.cjs`.

## Stage publication from PowerShell
```powershell
.\publish.ps1 -Destination .\dist\v2.2-rc2
```
The script stages only public assets and app files. It refuses nonempty destinations. It does not upload to production or make changes to Git.

Optional Supabase: apply `supabase/schema.sql` in a test project, configure email authentication, email confirmation and allowed redirect URLs. Set HEMO_SUPABASE_URL and HEMO_SUPABASE_PUBLISHABLE_KEY in the deployment environment, then run the script. Only a browser-safe publishable key is accepted. Never put a secret/service-role key, test patient data or tokens in source control. Account data and plaintext local backups are not encrypted; use only approved, non-identifying data pending institutional privacy and clinical validation.
