# HemoCount V2.2 RC3 • Oligosoft

Offline-first bilingual peripheral blood smear differential counter and reporting PWA.
Designed by **Hooman Ramezany** • **Oligosoft**.

**Release candidate only — not validated for clinical deployment.** Historical v1/v2/v2.1 directories remain unchanged.

## Setup Supabase (before enabling public sign-ups)

1. In the authorized Supabase project, open SQL Editor. Inspect and run [v2.2/supabase/schema.sql](v2.2/supabase/schema.sql). This creates an owner-isolated count-event table using RLS. Do not use any other database connection credentials in the browser.
2. In Authentication, enable the email provider and email confirmation. In URL Configuration set Site URL to the exact HTTPS deployment URL of HemoCount and add the expected allowed redirect URL. Use a separate test project if available. For public signup, configure a proper SMTP provider and review email rate limits.
3. The app uses the browser-safe Project URL and publishable key in auth-config.js. **Never use a secret/service-role key, database password or JWT signing secret in this file or source control.**
4. Test two independent synthetic accounts: sign up, confirm email, sign in, edit account display name, opt in to cloud snapshots, save and sync, verify isolation across accounts, verify sign-out and same-account sign-in after update. No identifiable patient data in testing.
5. Local operator profiles and identifiable report fields stay on-device. Only opt-in non-identifying count snapshots and explicitly saved account display name are sent to Supabase. On reload the session is intentionally memory-only: sign into the same account to access its existing on-device history.

Docs: [Supabase API keys](https://supabase.com/docs/guides/getting-started/api-keys), [redirects](https://supabase.com/docs/guides/auth/redirect-urls), [API security](https://supabase.com/docs/guides/api/securing-your-api).

## Updates and history
Do not clear browser storage, uninstall the PWA or change its origin to receive an update. Back up local JSON before updating; backups may contain patient data and are not encrypted. The RC3 waiting worker applies only after explicit confirmation and a successful draft save; historical account/guest keys remain unchanged. The current URL/origin matters for local storage.

## Clinical review prompts
The CLSI H20-Ed3 standard (Apr 2026) supersedes H20-A2 and describes a reference differential method, not reference interval cutoffs. The app **does not assert new CLSI compliance**. A trained operator can enter lab-approved relative reference intervals for the current case; percentage-range prompts are deferred until the count target is reached. Suspicious morphology and blasts prompt review even on an incomplete count. Clinical context, absolute counts, independent smear review and local SOP are essential. No alert is a diagnosis; do not use for patient care before local validation.

References: [CLSI H20](https://clsi.org/shop/standards/h20/), [Evaluation of Patients with Leukocytosis](https://www.aafp.org/afp/2015/1201/p1004), [University of Rochester — Peripheral blood blasts](https://www.urmc.rochester.edu/pathology-labs/education/pathology-now/case-86/diagnosis).

## QA and local staging
Run `node v2.2/tests/core.cjs` and `node v2.2/tests/rc3.cjs` from the repo root. For browser smoke testing serve the root over localhost, install Playwright and Chromium, and run `node v2.2/tests/smoke.cjs`. Run the worker update test from the archive with its assets in place: `node v2.2/tests/update.cjs`. For an isolated staged deployment, run `v2.2/publish.ps1 -Destination <empty-directory>` with PowerShell; it does not push to GitHub.

RC3 automated Node tests passed including mocked network requests. Browser smoke and end-to-end Supabase authentication/RLS tests are still mandatory before merge or deployment. RC3 includes changes to logo presentation, visual background, account metadata editing, one percentage per grid cell, support contact and review prompts. No production or database change is implied by this branch.
