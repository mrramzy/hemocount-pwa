# SRE external model audit

Research only; no clinical release.

- IronCBC: https://github.com/hussein-alnaffakh1984/IronCBC — README reports MIT, 100-tree JSON random forest, age/sex and nine CBC inputs; local calibration required. Verify license scope and model schema before importing weights. No weights imported yet.
- CBC autoverification: https://github.com/cpeempol/CBC-autoverification-ML — analyzer-specific flags, CBC and demographics; patient-level training data unavailable. License not established. Independently implemented flag review prompts only; no source copied or automatic release decision.
- Anemia subtype: https://github.com/ishad05/anemia_ml_project — Mentzer feature; independently implemented arithmetic only, no diagnostic threshold or pickle imported.
- Hemoglobinopathy: https://github.com/aschipper/hemoglobinopathies-AI — README reports MIT and regional validation; population-specific validation required.

CBC arithmetic uses RBC in 10^12/L, Hb g/dL, Hct %, MCV fL. Derived consistency differences are descriptive, not rejection thresholds. No diagnosis, automatic verification or model probabilities. All future models require license, input contract, calibration, parity tests and independent clinical review.


## Smart Review workspace (2026-12-20)
- Independent offline module and versioned preview; no new LLM, learned weights, or patient-level training data.
- Ten CBC discrimination indices: Mentzer, Kerman I/II, RDWI, Green–King, England–Fraser II, Shine–Lal, Srivastava, Sirdah, Ehsani. Formula/threshold convention: https://www.mdpi.com/2075-4418/14/21/2353 (Table 1). Kerman I/II thresholds 300/85 also reported in https://pmc.ncbi.nlm.nih.gov/articles/PMC6128243/; alternative cutoffs exist. RDW must be CV %, Hb g/dL, RBC 10^12/L, MCV fL, MCH pg, MCHC g/dL. Equal to cutoff is indeterminate; display rounded results only after comparing unrounded values.
- https://pubmed.ncbi.nlm.nih.gov/26536581/ — meta-analysis supports screening utility and non-diagnostic limitations. Direction disabled until both MCV and Hb are low versus user-confirmed local intervals and context explicitly confirmed; no voting, probability, or diagnostic conclusion. Mixed etiology, age, pregnancy, transfusion and population-specific performance require specialist review.
- https://doi.org/10.1111/ijlh.12327, https://doi.org/10.1111/ijlh.13682 — preserve recorded grades and prompt verification of applicable morphology grading; schistocytes require explicit quantitative inputs and population. No automatic grade conversion. ISLH analyzer flags remain candidate prompts, not local validated autoverification criteria.
- SRE excludes smudge cells from differential denominator and withholds absolute values if smudge cells, an unreliable WBC analyzer flag, incomplete count, or unconfirmed WBC correction. Existing Counter/Report calculation is intentionally not modified.
- Reference intervals are local, per account/operator, explicitly applied per sample. CBC, flags, review state and draft are in memory only, cleared on case replacement or sample/patient identifier change. Report remains independent; draft is editable/copyable and never automatically released.
- Clinical validation still pending. Run node v2.3/tests/sre.cjs for arithmetic and guardrail regressions. Browser QA is required before public deployment.
- Browser regression: `python v2.3/tests/sre_browser.py --browser <Chromium or Edge executable>` (requires Playwright; no production data). Synthetic 390px test covers Persian/English, dark/light themes, reference ranges, contextual indices, linked counts, acknowledged review items, editable draft, case reset, morphology-only review and offline reload. The first workspace candidate passed on Windows Edge with 21/21 engine checks; re-run after each UI change.
