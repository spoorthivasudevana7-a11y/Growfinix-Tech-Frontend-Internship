# Task 3 — Functional Testing Report

**Project:** StudyFlow — Interactive Student Task Manager  
**Internship ID:** GFX-2026-2117  
**Test Runner:** Node.js (`tests/test_app.js`) + Headless Chromium Live DOM Render  

## Automated Test Suite Results (`node tests/test_app.js`)
All **7 / 7** automated functional tests passed with exit code `0`:

| Test # | Feature Tested | Verification Assertion | Result |
| :--- | :--- | :--- | :--- |
| **1** | Local Storage Seeding | Initial load seeds 6 default tasks and writes JSON to `studyflow_tasks_v1` | **PASS** |
| **2** | Create Task & Persistence | Creating a new task updates count to 7 and survives simulated page reload | **PASS** |
| **3** | Live Keyword Search | `filterTasks(tasks, 'AVL', 'all')` returns the exact matching task | **PASS** |
| **4** | Status Filtering | `filterTasks(tasks, '', 'Pending')` returns all 3 Pending tasks | **PASS** |
| **5** | Status Update Persistence | Updating status from `Pending` to `Completed` persists across reload | **PASS** |
| **6** | Dynamic KPI Calculation | `computeMetrics()` accurately computes Total (`7`), Completed (`3`), Pending (`2`), In Progress (`2`) | **PASS** |
| **7** | Delete Task | `deleteTaskById()` removes the target task and persists updated list (`6` tasks) | **PASS** |

## Edge Cases Handled (AI-Assisted Debugging)
- **Restricted `localStorage` Environments:** Added `getSafeStorage()` in `js/app.js` so sandboxed iframes or strict privacy modes fall back gracefully to in-memory storage instead of throwing `SecurityError`.
- **XSS Prevention:** All user-entered task fields pass through `escapeHtml()` before rendering into the DOM.
