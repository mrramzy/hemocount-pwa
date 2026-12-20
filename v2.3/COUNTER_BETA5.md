# HemoCount 2.3.0-beta.5 — Counter Workspace candidate
Issue #5, base: cbde2afdeac5dfa0d06d22bd1ecd122c1fa06687.

## Workflow
- Compact animated mode menu; independent counter preferences (arbitrary positive WBC target, speech interval, vibration, columns, cell order per operator).
- Platelet smear: ten representative oil immersion fields by default; field tally, correction and undo, field average, 20,000/µL example multiplier, editable calibration, explicit clump gate, provisional until local lab validation. FN 22 and objective 100 are example optics, not universal ICSH standards.
- Improved Neubauer: WBC/RBC/PLT and separate CSF WBC/RBC presets; editable dilution, actual counted square area, depth, one or two chambers, optional lab-defined disagreement limit. The examples require laboratory SOP validation.
- Retic count includes mature RBC and retics in total; absolute calculation when CBC RBC is entered. Bone marrow and body fluid tallies plus custom categories; marrow M:E follows ICSH inclusion of granulocytes, monocytes and their precursors relative to erythroblasts; withhold if unclassified cells or no erythroblasts. Editable 500-cell target; operator must confirm adequate smears and SOP. Fluid specimen type is explicitly recorded. Custom labels persist per profile.
- Offline per-draft state and local record history; manual results and nonstandard WBC targets remain local (no untested schema migration). Explicit new-sample action clears the unsaved workspace; WBC reset affects only WBC. Existing saved cases stay intact.
- Atlas reference directory uses verified ASH links with authors; no unlicensed image redistribution. Embedded image atlas, offline thumbnails, comprehensive classification and MLE integration remain future work.
- This candidate is an educational/laboratory workflow aid. Clinical validity, SOP limits and microscopy factors require laboratory-specific verification. Do not use for final clinical release without review.

## Sources
- Webb et al. PMID 15999911: https://pubmed.ncbi.nlm.nih.gov/15999911/
- Microscope-dependent factor: https://pmc.ncbi.nlm.nih.gov/articles/PMC9506600/
- ICSH/ISLH platelet reference method (fluorescence flow cytometry, not smear multiplier): https://pubmed.ncbi.nlm.nih.gov/11246942/
- ICSH bone marrow guideline: https://doi.org/10.1111/j.1751-553X.2008.01100.x
- ASH image bank: https://imagebank.hematology.org/atlas-images/

## QA
Run `node counter-core.test.js`; syntax-check JavaScript. Browser workflow test uses Playwright + Edge, only synthetic counts, no live patient information.

Validated on 2026-12-20 in headless Microsoft Edge on the authorized Windows test machine (390 px and 320 px viewport; dark and light):
- numerical regression (estimates, chamber geometry, retic absolute count, classified M:E and invalid input normalization)
- WBC count/undo/redo, custom target, profile layout rearrangement
- platelet ten-field tally, clump result suppression, reload and keyboard isolation
- interactive dual-chamber WBC, retic, marrow M:E, CSF specimen-type tally and custom labels
- atlas search, report/record save, clean new-sample workflow (saved record retained), service worker asset cache and offline reload
- no page errors or horizontal overflow on tested sizes

Remaining: physical phone audio/vibration and usability testing; laboratory calibration and method validation; real clinical use and live cloud sync not tested (manual data local by design); full image licensing/embedded offline atlas.
