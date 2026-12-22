# HemoCount 3.0.0-beta.2-20261223g

- ESR is one collapsed parent section, with Fabry, Miller, and historical EDTA conversion as children. The existing calculations and method restrictions are preserved.
- Persian calculator/history UI uses RTL; formulas, numeric outputs, Latin units and acronyms use LTR isolation. CSF chemistry and differential results are separate, labelled cards, not an inline sentence.
- The mobile settings handle is a compact circular edge dock, with pointer-based dragging, left/right/bottom snapping, persistent location, safe-area/keyboard-aware panel placement, and tap-to-open. Controls share a consistent size; direct text input opens the mobile keyboard on tap.
- Existing count and profile data are not reset. Build files are regenerated through build-shell.cjs.
- Added QA coverage for the grouped ESR, CSF sample arithmetic and direction, missing/invalid inputs, name editing, equal icons, touch drag, placement persistence and counter retention. Actual iOS keyboard and native installed PWA behavior still require physical-device checks.

Browser QA: the first run passed the locale/dock and UX suites on Chromium and WebKit, plus standalone update/offline on Chromium. WebKit's Linux runner aborted reload with its internal navigation error under context offline emulation. The follow-up tests a disconnected origin socket instead, preserving the service worker and testing recall from its cache; this is not a substitute for real iPhone airplane-mode testing.
