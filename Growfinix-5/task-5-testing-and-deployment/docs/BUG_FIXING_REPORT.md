# Task 5 — Bug-Fixing Report

**Project:** StudyFlow — Student Task Manager  
**Internship ID:** GFX-2026-2117  

| Bug ID | Area | Issue Observed | Root Cause | Fix Applied | Verification |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **BUG-01** | Storage (`js/app.js`) | `SecurityError` in sandboxed/private contexts when accessing `window.localStorage` directly | Direct property access on `window.localStorage` before `try/catch` | Added `getSafeStorage()` with automatic in-memory fallback | Verified via headless Chromium render & `test_e2e.js` |
| **BUG-02** | Mobile Layout (`css/styles.css`) | Search input & course progress labels crowded on `390px` screens | Fixed `230px` input width and `160px` grid column | Applied `width: 100%` on mobile search and `grid-column: 1 / -1` for course labels `<= 640px` | Verified via `390px` Chromium render |
| **BUG-03** | Security (`js/app.js`) | User-entered task titles/descriptions rendered as raw HTML strings | Direct template interpolation without escaping | Added `escapeHtml()` sanitizer on all task card & deadline fields | Verified in `js/app.js` |
| **BUG-04** | Keyboard UX (`js/app.js`) | Pressing `Escape` did not close open modal or mobile drawer | Missing `keydown` listener | Added `Escape` key handler closing `#taskModal` and `#sidebarNav` | Verified in `js/app.js` |
