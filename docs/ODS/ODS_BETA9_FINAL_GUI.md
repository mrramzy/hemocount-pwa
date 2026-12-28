# ODS — Beta 9 final GUI polish

- Settings access (hamburger/dock/assistant) is separated from header/main-menu preferences. Layout order stays LTR for every locale; user-facing Persian labels retain bidirectional text isolation. Language is an explicit native Persian/English choice; header shortcut retains the existing toggle.
- Settings dismisses on a deliberate outside click or explicit close, not a gesture started inside the scroll region. Mobile dock contains vertical scroll.
- Main menu uses one moving active selection surface, follows resize/compact/dock changes, and respects reduced motion. No changes to counting or clinical logic.
- Update card shows installed version/build plus latest published version/build only when verified by the release endpoint; icon-only refresh preserves current updater and accessible label. Support labels corrected. Persian differential label is bidi-isolated.
- Typeface candidate: Vazirmatn for dense application controls, Parastoo for editorial or longer Persian content. No font asset or change pending approval.
- Version remains 3.0 beta 9; build derived automatically from source via build-shell.cjs.
