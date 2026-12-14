# Task 2 — Responsive Testing Report

**Project:** StudyFlow — Student Task Manager  
**Internship ID:** GFX-2026-2117  
**Test Method:** Headless Chromium multi-viewport rendering (`1360px`, `768px`, `390px`) and CSS inspection.

## 1. Viewport Test Matrix

| Viewport | Width | Sidebar Behavior | KPI Grid | Overview Row | Task Cards | Horizontal Overflow | Result |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Desktop** | `1360px` | Fixed `256px` left sidebar | 4 columns | 2 columns (`1.15fr 1fr`) | 3 columns | None | **PASS** |
| **Tablet** | `768px` | Collapsed behind `Menu` button | 2 columns | 1 column (stacked) | 2 columns | None | **PASS** |
| **Mobile** | `390px` | Collapsed behind `Menu` button | 2 columns (compact) | 1 column (stacked) | 1 column | None | **PASS** |

## 2. Issues Identified & Resolved (AI-Assisted Review)
1. **Fixed Sidebar Width on Tablet/Mobile:**
   - *Before:* Fixed `256px` sidebar compressed the main workspace on `768px` and broke `390px` viewports.
   - *Fix:* Added `.mobile-header` and `@media (max-width: 1024px)` to hide `.sidebar` by default and toggle `.sidebar.is-open` via `#mobileMenuToggle`.
2. **Search Input Overflow on `390px` Mobile:**
   - *Before:* Fixed `width: 230px` on `.search-input` and `145px` on `.filter-select` caused awkward wrapping.
   - *Fix:* Applied `width: 100%` to `.search-box` / `.search-input` and `flex: 1; min-width: 0` to `.filter-select` and `.btn-new-task` under `@media (max-width: 640px)`.
3. **Course Progress Row Compression:**
   - *Before:* `160px` fixed course label squeezed the progress bar on mobile.
   - *Fix:* Switched `.course-bar-row` to `grid-template-columns: 1fr 38px` with `grid-column: 1 / -1` on `.course-bar-label` below `640px`.
