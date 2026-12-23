# ODS — HemoCount UI refinement
Date: 2026-12-23
Status: Approved design requirements; implementation and QA pending verification.

## Navigation
- Compact means intrinsic reduced width, padding and inter-button gaps, not merely hidden labels. Match the existing scrolled top-header appearance.
- Label visibility is independent of compact mode, position and viewport. Preserve accessible names.
- Bottom navigation stays compact and fixed without scroll animation. Footer and Oligosoft logo remain fixed independently; reserve content space and safe-area insets.

## Cell cards
- Hide zero counts and zero percentages visually; preserve numeric data, calculation and report semantics. Keep card geometry stable.
- Replace standalone Lymphoid & plasma cell detail with contextual disclosure from ALY, ABL and PLS as appropriate. Separate disclosure from increment actions; rounded inset panels with independent borders and spacing. Preserve taxonomy and prevent double counting; hairy/villous forms belong in abnormal lymphoid taxonomy rather than reactive by default.

## Atlas
- One shared Morphology Atlas module, consistent book icon and terminology across Counter and Morphology; future image archive, education, identification and grading integration. Preserve existing content and contextual references.

## Settings
- Repair existing settings behavior; grouped accordion sections: Appearance, Navigation & Layout, Counting, Language, Laboratory, References & Resources, App & Updates, About & Feedback. Move general resources here while preserving contextual scientific references.
- Floating settings control: round, movable horizontally and vertically, edge docking and reveal, safe-area aware; outside click dismissal, consistent icon sizes, keyboard accessibility.

## Release gates
- Audit previous UI redesign requests against latest main and preserve concurrent SRE changes; do not overwrite deployment structure or historical versions.
- Test compact/regular × labels on/off × top/bottom × light/dark × FA/EN; narrow 320/375/390px and tablet/desktop; RTL mixed strings, safe areas, scroll, touch, keyboard, settings persistence and dismissal.
- Verify counter increment/undo, zero hiding, subtype disclosure without increment, no duplicate totals, atlas routing, report and SRE regression, guest reload, offline/PWA update and existing history preservation.
- Run Chromium, Firefox, WebKit and actual Android/iOS PWA checks where available; distinguish emulation from physical devices. Record actual results, failures and untested items. No release-ready claim until verified.
