# Task 1: Student Task Manager UI (Days 1–3)

**Internship:** Growfinix Tech — Frontend Development Internship (`GFX-2026-2117`)  
**Assignment Title:** 15 Days: AI Integration – AI-assisted coding, debugging and testing (Starter)  
**Academic Context:** B.Tech, Malla Reddy Deemed to be University  

## Objective
Design and build a clean, professional SaaS-style **Student Task Manager Dashboard** (`StudyFlow`) using semantic **HTML5**, custom **CSS3**, **Bootstrap 5**, and **AI-assisted UI/UX refinement**.

## Features Implemented
- **Structured Sidebar Navigation:** Workspace links (`Dashboard`, `My Tasks`, `Upcoming Deadlines`, `Course Progress`), course shortcuts, internship badge (`GFX-2026-2117`), and student profile footer.
- **Top Action Bar:** Page header, assignment search input, status filter dropdown, and `+ New Task` action button (UI-ready for Task 3 JavaScript interactivity).
- **Task Summary KPI Cards:** Four overview cards displaying Total Tasks (`12`), Pending (`4`), In Progress (`3`), and Completed (`5`).
- **Semester Progress & Upcoming Deadlines:** Visual progress bar with status legend, per-course progress indicators, and prioritized upcoming deadlines list.
- **Task Management Board:** Six structured academic task cards with course tags, color-coded status labels (`Pending`, `In Progress`, `Completed`), priority indicators, due dates, and step counters.

## Technology Stack
- **HTML5:** Semantic landmarks (`<aside>`, `<header>`, `<main>`, `<section>`, `<article>`, `<nav>`).
- **CSS3:** Custom properties (`:root` variables), CSS Grid, Flexbox, accessible color contrast, and subtle elevation.
- **Bootstrap 5.3.3:** Integrated via CDN for form controls, buttons, and utility foundation.
- **AI Assistance (Gemini):** Used for UI hierarchy suggestions, accessible status badge contrast, and clean code documentation.

## Folder Structure
```text
task-1-student-task-manager-ui/
├── index.html                          # Complete dashboard HTML5 markup
├── css/
│   └── styles.css                      # Custom SaaS theme & layout CSS3
├── docs/
│   ├── SOURCE_CODE_DOCUMENTATION.md    # Beginner-friendly code walkthrough
│   └── TASK_1_COMPLETION_REPORT.md     # Official Task 1 completion report
├── linkedin/
│   └── TASK_1_LINKEDIN_POST.md         # Ready-to-publish LinkedIn caption
├── screenshots/
│   └── task1-dashboard-desktop.png     # Rendered desktop UI screenshot
├── video/
│   └── task1-demo-video.mp4            # 1080p LinkedIn demonstration video
└── README.md                           # Task 1 overview & setup guide
```

## How to Run Locally
1. Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox, Safari).
2. Or serve locally with Python:
   ```bash
   python3 -m http.server 8000
   ```
   Then visit `http://localhost:8000`.
