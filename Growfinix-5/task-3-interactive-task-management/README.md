# Task 3: Interactive Task Management (Days 6–8)

**Internship:** Growfinix Tech — Frontend Development Internship (`GFX-2026-2117`)  
**Assignment Title:** 15 Days: AI Integration – AI-assisted coding, debugging and testing (Starter)  

## Objective
Add full client-side interactivity to the **StudyFlow Student Task Manager** using **JavaScript (ES6+)** and **Browser Local Storage**, enabling students to create, search, filter, update, and delete tasks with persistent state across page refreshes.

## Features Implemented
- **Create Tasks (`+ New Task` Modal):** Validates title, course, due date, priority, status, and description, then prepends the task and saves to Local Storage.
- **Real-Time Search:** Filters tasks dynamically as you type across title, course, and description.
- **Status Filtering:** Synchronized topbar dropdown and quick filter pills (`All`, `Pending`, `In Progress`, `Completed`) with live counts.
- **Status Management & Deletion:** Update any task's status (`Pending`, `In Progress`, `Completed`) or delete tasks directly from each card.
- **Local Storage Persistence:** Uses `localStorage` (`studyflow_tasks_v1`) with JSON serialization and a safe in-memory fallback for restricted environments.
- **Automated Functional Tests (`tests/test_app.js`):** 7 Node.js assertions verifying seed loading, creation, search, filtering, status updates, KPI metrics, and deletion.

## How to Run Tests
```bash
node tests/test_app.js
```
