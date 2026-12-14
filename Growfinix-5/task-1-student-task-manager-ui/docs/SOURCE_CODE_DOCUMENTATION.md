# Task 1 — Source Code Documentation

## 1. HTML5 Structure (`index.html`)
The page is organized into semantic regions so screen readers, search engines, and developers can easily understand each part of the dashboard:

- **`.app-shell`:** Outer flex container holding the fixed-width sidebar on the left and the fluid workspace on the right.
- **`<aside class="sidebar">`:** Contains the `StudyFlow` brand header, the Growfinix internship badge (`GFX-2026-2117`), workspace and course navigation links, and the student profile footer.
- **`<header class="topbar">`:** Displays the page title, search input (`.search-input`), status filter `<select>` (`.filter-select`), and `+ New Task` button.
- **`<main class="dashboard-content">`:** Divided into three clear `<section>` blocks:
  1. `#dashboard-overview` (`.kpi-grid`): Four `<article class="kpi-card">` summary cards.
  2. `.overview-grid`: Two `<article class="panel-card">` panels — Semester Progress Overview and Upcoming Deadlines.
  3. `#task-board` (`.task-section`): Quick filter pills and a 3-column `.task-cards-grid` containing six `<article class="task-card">` items.

## 2. Bootstrap 5 Integration
Bootstrap 5.3.3 CSS and JS bundle are linked via CDN in `index.html`:
- Form inputs and buttons use `.form-control`, `.form-select`, and `.btn .btn-primary`.
- Custom classes in `css/styles.css` build on top of Bootstrap without sacrificing a clean, custom SaaS visual identity.

## 3. CSS3 Architecture (`css/styles.css`)
- **Design Tokens (`:root`):** All brand colors (`--primary: #4f46e5`), neutral surfaces (`--bg-app`, `--bg-surface`, `--bg-sidebar`), and accessible status badge colors (`--pending-*`, `--progress-*`, `--completed-*`) are centralized as CSS variables.
- **Layout Systems:**
  - `.app-shell` uses **Flexbox** (`display: flex`) for the sidebar + main area split.
  - `.kpi-grid` (`repeat(4, 1fr)`), `.overview-grid` (`1.15fr 1fr`), and `.task-cards-grid` (`repeat(3, 1fr)`) use **CSS Grid** for clean alignment and consistent `16px` gaps.
- **Status Pills:** `.status-pending`, `.status-in-progress`, and `.status-completed` use high-contrast pill badges so task states are scannable at a glance.

## 4. How AI Assisted in Task 1
- **UI Hierarchy:** Suggested grouping KPIs, progress/deadlines, and the task board into three distinct visual bands.
- **Accessibility & Contrast:** Verified readable font sizes (`15px` base, `13px–13.5px` secondary text) and WCAG AA contrast ratios for status pills.
- **Code Clarity:** Structured comments and modular CSS sections so the codebase is easy to extend in Tasks 2–5.
