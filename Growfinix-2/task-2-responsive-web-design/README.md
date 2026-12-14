# Task 2: Responsive Web Design (Days 4–5)

**Internship:** Growfinix Tech — Frontend Development Internship (`GFX-2026-2117`)  
**Assignment Title:** 15 Days: AI Integration – AI-assisted coding, debugging and testing (Starter)  

## Objective
Upgrade the **StudyFlow Student Task Manager** dashboard so it adapts seamlessly across **desktop (`> 1024px`)**, **tablet (`768px–1024px`)**, and **mobile (`<= 640px`)** viewports using **CSS Flexbox**, **CSS Grid**, **Media Queries**, and **Bootstrap 5**.

## Responsive Enhancements Implemented
- **Mobile & Tablet Header Drawer:** Added `.mobile-header` with a working `#mobileMenuToggle` button that toggles `.sidebar.is-open` on screens `<= 1024px`.
- **Fluid CSS Grid Breakpoints:**
  - Desktop (`> 1024px`): 4-column KPI grid, 2-column overview row, 3-column task board.
  - Tablet (`<= 1024px`): 2-column KPI grid, stacked 1-column overview row, 2-column task board.
  - Mobile (`<= 640px`): 2-column compact KPI grid, stacked course progress labels, 1-column task board.
- **Flexbox Wrapping & Overflow Prevention:** Added `flex-wrap: wrap`, `min-width: 0`, and `overflow-x: hidden` to prevent horizontal scrolling on 390px viewports.

## Folder Structure
```text
task-2-responsive-web-design/
├── index.html                          # Updated HTML5 with mobile header & toggle script
├── css/
│   └── styles.css                      # Responsive Flexbox, Grid & Media Queries
├── docs/
│   ├── RESPONSIVE_TESTING_REPORT.md    # Breakpoint & layout test results
│   └── TASK_2_COMPLETION_REPORT.md     # Official Task 2 completion report
├── linkedin/
│   └── TASK_2_LINKEDIN_POST.md         # Ready-to-publish LinkedIn caption
├── screenshots/
│   ├── before-task1-desktop.png        # Task 1 baseline screenshot
│   ├── after-task2-desktop.png         # Task 2 desktop (1360px)
│   ├── after-task2-tablet.png          # Task 2 tablet (768px)
│   └── after-task2-mobile.png          # Task 2 mobile (390px)
├── video/
│   └── task2-demo-video.mp4            # 1080p LinkedIn demonstration video
└── README.md
```
