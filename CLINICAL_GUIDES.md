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

## Validation scope
Synthetic fixtures only. Run `node clinical-guides.test.cjs`,
`node build-shell.cjs --check` and `python qa-clinical-guides.py --browser PATH`
(Python Playwright/Chromium required). Clinical use requires local SOP review and
prospective validation against expert smear/CSF reports. No automatic release.
