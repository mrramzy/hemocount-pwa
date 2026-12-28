# Clinical guides · 2026-12-23 · beta
## Morphology
The offline rule library uses the peripheral blood recommendations of Palmer et al.,
ICSH 2015, Table 1 ([doi:10.1111/ijlh.12327](https://doi.org/10.1111/ijlh.12327)).
Each supported morphology has its own numerator and relevant cell denominator.
For RBC quantitation the guide requires at least 1,000 RBC, per the ICSH text;
for neutrophil/platelet features the operator confirms the local SOP count is adequate.
No rounding is used to assign a cutoff. A positive observation below the published
range is recorded as Present, not assigned an invented 1+. Zero does not generate
a finding. ICSH 1+ is specific to schistocytes; 4+ is not defined by Table 1.
Existing manual grades remain available for local validated SOPs.
For schistocytes the newer [ICSH 2021 update](https://doi.org/10.1111/ijlh.13682)
prioritizes percent and population-specific interpretation. The existing SRE
schistocyte review consumes guided counts only when explicit SRE counts are blank.
Manual changes remove quantitative provenance. Provenance is local to the active
session/history/backup; counts-only cloud synchronization is unchanged.
The guide is not an image recognizer and does not infer a finding from a CBC.

## CSF Smart Review
Separate result entry, pattern rules and editable draft, with no transfer to CBC.
Select adult lumbar CSF before screening thresholds are applied. Other contexts
require appropriate site/age-specific SOP intervals and do not receive adult
pattern classifications. Source: WHO 2025 meningitis guidelines,
[Chapter 3](https://www.ncbi.nlm.nih.gov/books/NBK614844/), A.2.1 and table 3.1.
Screening thresholds are not universal reference intervals. Confirm time pairing
of glucose; missing values are not zero, invalid inputs withhold pattern rules.
Predominance (>50%) and patterns are transparent implementation conventions, not
etiologic diagnoses or validated diagnostic prediction rules. Gram stain organisms
and classic concerning profiles prompt expert verification/local escalation.
No automatic traumatic-tap correction; do not exclude infection on normal or
negative findings. Only explicit same-specimen imports, as snapshots, from CSF
calculator or completed QC-acceptable CSF chamber/differential counts. Review
and re-import if source counts change. CSF inputs/drafts are volatile and cleared
on sample/session change; copy the reviewed draft according to laboratory SOP.
No LLM, external model, or clinical data transmission.

## Validation scope and beta 9 integration (2026-12-28)
Rebased onto root production beta 9 (base commit 5779854); historical version
directories, existing settings UI, counters and translations preserved. The
new content-derived build identity activates the normal PWA update mechanism.
The morphology reset also clears count evidence; saved records remain unchanged.

Synthetic fixtures only. Run `node clinical-guides.test.cjs`,
`node build-shell.cjs --check` and `node qa-clinical-guides.cjs` with
Playwright-core and an installed Edge/Chromium (set HEMO_QA_BROWSER and NODE_PATH
as appropriate). Python smoke test is optional.

- PASS: 186 rule/boundary/error assertions and reproducible shell/CSP/SW hashes.
- PASS: Windows Edge Chromium at 320px, Pixel 7 and iPhone 13 emulation, and
  1440px desktop. Tested guided grades, report/SRE provenance, manual override,
  CSF concerning pattern and editable report, invalid differential rejection,
  age-context gating, CBC/CSF isolation, offline reload/draft retention, reset,
  no horizontal overflow or runtime JS errors.
- PASS: pre-existing counter-core, count-voice, swipe and ESR unit tests;
  interactive counter/platelet/Neubauer/retic/marrow/fluid/history/atlas suite;
  beta 9 settings/navigation/UI regression in all four viewport profiles.
- Native iOS Safari, physical Android acceptance and prospective clinical
  validation are not established. Clinical use requires local SOP review and
  validation against expert smear/CSF reports. No automatic release.
