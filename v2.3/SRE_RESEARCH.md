# SRE external model audit

Research only; no clinical release.

- IronCBC: https://github.com/hussein-alnaffakh1984/IronCBC — README reports MIT, 100-tree JSON random forest, age/sex and nine CBC inputs; local calibration required. Verify license scope and model schema before importing weights. No weights imported yet.
- CBC autoverification: https://github.com/cpeempol/CBC-autoverification-ML — analyzer-specific flags, CBC and demographics; patient-level training data unavailable. License not established. Independently implemented flag review prompts only; no source copied or automatic release decision.
- Anemia subtype: https://github.com/ishad05/anemia_ml_project — Mentzer feature; independently implemented arithmetic only, no diagnostic threshold or pickle imported.
- Hemoglobinopathy: https://github.com/aschipper/hemoglobinopathies-AI — README reports MIT and regional validation; population-specific validation required.

CBC arithmetic uses RBC in 10^12/L, Hb g/dL, Hct %, MCV fL. Derived consistency differences are descriptive, not rejection thresholds. No diagnosis, automatic verification or model probabilities. All future models require license, input contract, calibration, parity tests and independent clinical review.
