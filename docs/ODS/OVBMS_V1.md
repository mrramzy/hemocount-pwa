# Oligosoft Version & Build Management Standard (OVBMS V1.0)

- version.json is the authoritative release version for HemoCount.
- Routine fixes and small features retain the visible version.
- Significant module changes increment the minor version; architectural breaking changes increment the major version.
- The owner may explicitly override the version or beta number by editing version.json.
- Every changed embedded application shell generates a deterministic content-derived build ID.
- Run node build-shell.cjs and node build-shell.cjs --check before committing generated artifacts.
- The generated header, release manifest, service worker and cache identity must agree.
- Settings/About read the generated build metadata, not a separately maintained version constant.
- Never clear user data or the last known healthy offline shell merely to update.
- Version folders are historical archives and must not be rewritten.
- A successful build does not substitute for browser and offline recovery tests.