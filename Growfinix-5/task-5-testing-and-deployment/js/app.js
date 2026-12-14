/**
 * StudyFlow — Interactive Student Task Management (Task 3: Days 6–8)
 * Features:
 *  - Create tasks with validation
 *  - Real-time search across title, course, and description
 *  - Filter by status (All, Pending, In Progress, Completed)
 *  - Update task status & delete tasks
 *  - Persist tasks in browser Local Storage
 *  - Pure helper functions exported for Node.js automated testing
 */

(function (root) {
  'use strict';

  const STORAGE_KEY = 'studyflow_tasks_v1';

  const DEFAULT_TASKS = [
    {
      id: 'task-1',
      title: 'Implement AVL Tree Rotations',
      course: 'CS301 • Data Structures',
      priority: 'High',
      status: 'In Progress',
      dueDate: '2026-12-16',
      description: 'Write insertion, LL/RR/LR/RL balancing rotations, and time-complexity notes for lab evaluation.'
    },
    {
      id: 'task-2',
      title: 'Build Student Dashboard Wireframe',
      course: 'WD201 • Frontend Lab',
      priority: 'Medium',
      status: 'Completed',
      dueDate: '2026-12-14',
      description: 'Create semantic HTML5 layout with Bootstrap 5 grid, sidebar navigation, and summary KPI cards.'
    },
    {
      id: 'task-3',
      title: 'Linear Regression Dataset Cleanup',
      course: 'AI402 • Machine Learning',
      priority: 'High',
      status: 'Pending',
      dueDate: '2026-12-18',
      description: 'Handle missing values, normalize numerical features, and prepare train/test split notebook.'
    },
    {
      id: 'task-4',
      title: '3NF Normalization Case Study',
      course: 'DB304 • Database Systems',
      priority: 'Medium',
      status: 'Pending',
      dueDate: '2026-12-21',
      description: 'Convert university enrollment schema from 1NF to 3NF and verify foreign key constraints.'
    },
    {
      id: 'task-5',
      title: 'Responsive Breakpoints & Media Queries',
      course: 'WD201 • Frontend Lab',
      priority: 'Low',
      status: 'In Progress',
      dueDate: '2026-12-19',
      description: 'Verify Flexbox and CSS Grid layouts across 1360px, 768px, and 390px viewports.'
    },
    {
      id: 'task-6',
      title: 'Stack & Queue Practice Sheet',
      course: 'CS301 • Data Structures',
      priority: 'Low',
      status: 'Completed',
      dueDate: '2026-12-13',
      description: 'Solved 10 infix-to-postfix and circular queue problems with dry-run complexity verification.'
    }
  ];

  // =========================================================================
  // PURE DATA & STORAGE FUNCTIONS (Testable in Node.js and Browser)
  // =========================================================================

  function loadTasks(storage) {
    try {
      const raw = storage.getItem(STORAGE_KEY);
      if (!raw) {
        const seed = DEFAULT_TASKS.map((t) => Object.assign({}, t));
        storage.setItem(STORAGE_KEY, JSON.stringify(seed));
        return seed;
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : DEFAULT_TASKS.map((t) => Object.assign({}, t));
    } catch (err) {
      return DEFAULT_TASKS.map((t) => Object.assign({}, t));
    }
  }

  function saveTasks(storage, tasks) {
    storage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  function createTaskObject(input) {
    const title = (input.title || '').trim();
    const course = (input.course || '').trim();
    if (!title || !course) {
      throw new Error('Task title and course are required.');
    }
    return {
      id: 'task-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      title: title,
      course: course,
      priority: input.priority || 'Medium',
      status: input.status || 'Pending',
      dueDate: input.dueDate || '2026-12-20',
      description: (input.description || '').trim() || 'No additional notes.'
    };
  }

  function filterTasks(tasks, query, statusFilter) {
    const q = (query || '').trim().toLowerCase();
    const status = statusFilter || 'all';
    return tasks.filter((task) => {
      const matchesStatus = status === 'all' || task.status === status;
      if (!matchesStatus) return false;
      if (!q) return true;
      return (
        task.title.toLowerCase().includes(q) ||
        task.course.toLowerCase().includes(q) ||
        task.description.toLowerCase().includes(q)
      );
    });
  }

  function updateTaskStatus(tasks, taskId, newStatus) {
    return tasks.map((task) =>
      task.id === taskId ? Object.assign({}, task, { status: newStatus }) : task
    );
  }

  function deleteTaskById(tasks, taskId) {
    return tasks.filter((task) => task.id !== taskId);
  }

  function computeMetrics(tasks) {
    const total = tasks.length;
    const pending = tasks.filter((t) => t.status === 'Pending').length;
    const inProgress = tasks.filter((t) => t.status === 'In Progress').length;
    const completed = tasks.filter((t) => t.status === 'Completed').length;
    const completionPct = total > 0 ? Math.round((completed / total) * 100) : 0;
    const activePct = total > 0 ? Math.round((inProgress / total) * 100) : 0;
    return { total, pending, inProgress, completed, completionPct, activePct };
  }

  // Export for Node.js testing if module.exports exists
  const api = {
    STORAGE_KEY,
    DEFAULT_TASKS,
    loadTasks,
    saveTasks,
    createTaskObject,
    filterTasks,
    updateTaskStatus,
    deleteTaskById,
    computeMetrics
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }

  // =========================================================================
  // BROWSER UI CONTROLLER
  // =========================================================================
  if (typeof document === 'undefined') return;

  function getSafeStorage() {
    try {
      const testKey = '__sf_test__';
      window.localStorage.setItem(testKey, '1');
      window.localStorage.removeItem(testKey);
      return window.localStorage;
    } catch (e) {
      const mem = {};
      return {
        getItem: (k) => (Object.prototype.hasOwnProperty.call(mem, k) ? mem[k] : null),
        setItem: (k, v) => { mem[k] = String(v); }
      };
    }
  }

  const activeStorage = getSafeStorage();
  let tasks = loadTasks(activeStorage);
  let activeQuery = '';
  let activeStatus = 'all';

  // DOM Elements
  const menuToggle = document.getElementById('mobileMenuToggle');
  const sidebar = document.getElementById('sidebarNav');
  const searchInput = document.getElementById('searchInput');
  const statusSelect = document.getElementById('statusFilterSelect');
  const filterPills = document.getElementById('filterPills');
  const taskCardsGrid = document.getElementById('taskCardsGrid');
  const deadlineList = document.getElementById('deadlineList');
  const resetDemoBtn = document.getElementById('resetDemoBtn');

  // Modal Elements
  const taskModal = document.getElementById('taskModal');
  const openCreateModalBtn = document.getElementById('openCreateModalBtn');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const cancelModalBtn = document.getElementById('cancelModalBtn');
  const createTaskForm = document.getElementById('createTaskForm');

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatDisplayDate(isoDate) {
    if (!isoDate) return 'TBD';
    const parts = isoDate.split('-');
    if (parts.length !== 3) return isoDate;
    const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    const mIdx = parseInt(parts[1], 10) - 1;
    return { day: parts[2], month: months[mIdx] || 'DEC', full: `${parts[2]} ${months[mIdx] || ''} ${parts[0]}` };
  }

  function statusClass(status) {
    if (status === 'Completed') return 'status-completed';
    if (status === 'In Progress') return 'status-in-progress';
    return 'status-pending';
  }

  function renderDashboard() {
    const metrics = computeMetrics(tasks);

    // Update KPIs & Progress
    document.getElementById('kpiTotal').textContent = metrics.total;
    document.getElementById('kpiPending').textContent = metrics.pending;
    document.getElementById('kpiProgress').textContent = metrics.inProgress;
    document.getElementById('kpiCompleted').textContent = metrics.completed;
    document.getElementById('kpiCompletionRate').textContent = `${metrics.completionPct}% completion rate`;

    document.getElementById('navTotalCount').textContent = metrics.total;
    document.getElementById('navUrgentCount').textContent = metrics.pending + metrics.inProgress;

    document.getElementById('progressBadge').textContent = `${metrics.completionPct}% Done`;
    document.getElementById('barCompleted').style.width = `${metrics.completionPct}%`;
    document.getElementById('barActive').style.width = `${metrics.activePct}%`;
    document.getElementById('legendCompleted').textContent = `Completed (${metrics.completed})`;
    document.getElementById('legendProgress').textContent = `In Progress (${metrics.inProgress})`;
    document.getElementById('legendPending').textContent = `Pending (${metrics.pending})`;

    // Update Filter Pills
    const pillButtons = filterPills.querySelectorAll('.filter-pill');
    pillButtons.forEach((btn) => {
      const f = btn.getAttribute('data-filter');
      btn.classList.toggle('active', f === activeStatus);
      if (f === 'all') btn.textContent = `All (${metrics.total})`;
      if (f === 'Pending') btn.textContent = `Pending (${metrics.pending})`;
      if (f === 'In Progress') btn.textContent = `In Progress (${metrics.inProgress})`;
      if (f === 'Completed') btn.textContent = `Completed (${metrics.completed})`;
    });

    // Update Upcoming Deadlines (next 3 non-completed sorted by date)
    const upcoming = tasks
      .filter((t) => t.status !== 'Completed')
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
      .slice(0, 3);

    document.getElementById('deadlinesBadge').textContent = `${upcoming.length} Active`;
    if (upcoming.length === 0) {
      deadlineList.innerHTML = '<li class="deadline-item"><div class="deadline-info"><div class="deadline-title">All caught up!</div><div class="deadline-meta">No pending deadlines remaining.</div></div></li>';
    } else {
      deadlineList.innerHTML = upcoming.map((t) => {
        const d = formatDisplayDate(t.dueDate);
        return `
          <li class="deadline-item">
            <div class="deadline-date-box">
              <span class="date-day">${escapeHtml(d.day)}</span>
              <span class="date-month">${escapeHtml(d.month)}</span>
            </div>
            <div class="deadline-info">
              <div class="deadline-title">${escapeHtml(t.title)}</div>
              <div class="deadline-meta">${escapeHtml(t.course)} • ${escapeHtml(t.priority)} Priority</div>
            </div>
            <span class="status-pill ${statusClass(t.status)}">${escapeHtml(t.status)}</span>
          </li>
        `;
      }).join('');
    }

    // Render Filtered Task Cards
    const visibleTasks = filterTasks(tasks, activeQuery, activeStatus);
    document.getElementById('taskCountLabel').textContent = `Showing ${visibleTasks.length} of ${tasks.length} tasks`;

    if (visibleTasks.length === 0) {
      taskCardsGrid.innerHTML = `
        <div class="empty-state-box">
          <strong>No matching tasks found.</strong>
          <p style="margin:6px 0 0 0;">Try clearing your search or click "+ New Task" to add one.</p>
        </div>
      `;
      return;
    }

    taskCardsGrid.innerHTML = visibleTasks.map((t) => {
      const d = formatDisplayDate(t.dueDate);
      const priorityCls = t.priority === 'High' ? 'priority-high' : t.priority === 'Low' ? 'priority-low' : 'priority-medium';
      return `
        <article class="task-card ${t.status === 'Completed' ? 'is-completed' : ''}" data-id="${escapeHtml(t.id)}">
          <div class="task-card-top">
            <span class="course-tag">${escapeHtml(t.course)}</span>
            <span class="status-pill ${statusClass(t.status)}">${escapeHtml(t.status)}</span>
          </div>
          <h3 class="task-card-title">${escapeHtml(t.title)}</h3>
          <p class="task-card-desc">${escapeHtml(t.description)}</p>
          <div class="task-meta-row">
            <span class="priority-tag ${priorityCls}">&#9679; ${escapeHtml(t.priority)} Priority</span>
            <span class="due-date">Due: ${escapeHtml(d.full)}</span>
          </div>
          <div class="task-card-footer">
            <select class="status-select-mini" data-action="status" data-id="${escapeHtml(t.id)}" aria-label="Update status for ${escapeHtml(t.title)}">
              <option value="Pending" ${t.status === 'Pending' ? 'selected' : ''}>Pending</option>
              <option value="In Progress" ${t.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
              <option value="Completed" ${t.status === 'Completed' ? 'selected' : ''}>Completed</option>
            </select>
            <button type="button" class="btn-delete-task" data-action="delete" data-id="${escapeHtml(t.id)}">Delete</button>
          </div>
        </article>
      `;
    }).join('');
  }

  // Event Listeners
  if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', () => {
      const isOpen = sidebar.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  searchInput.addEventListener('input', (e) => {
    activeQuery = e.target.value;
    renderDashboard();
  });

  statusSelect.addEventListener('change', (e) => {
    activeStatus = e.target.value;
    renderDashboard();
  });

  filterPills.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-pill');
    if (!btn) return;
    activeStatus = btn.getAttribute('data-filter');
    statusSelect.value = activeStatus;
    renderDashboard();
  });

  taskCardsGrid.addEventListener('change', (e) => {
    if (e.target.matches('[data-action="status"]')) {
      const id = e.target.getAttribute('data-id');
      tasks = updateTaskStatus(tasks, id, e.target.value);
      saveTasks(activeStorage, tasks);
      renderDashboard();
    }
  });

  taskCardsGrid.addEventListener('click', (e) => {
    const delBtn = e.target.closest('[data-action="delete"]');
    if (delBtn) {
      const id = delBtn.getAttribute('data-id');
      tasks = deleteTaskById(tasks, id);
      saveTasks(activeStorage, tasks);
      renderDashboard();
    }
  });

  function openModal() {
    taskModal.hidden = false;
    document.getElementById('taskTitleInput').focus();
  }

  function closeModal() {
    taskModal.hidden = true;
    createTaskForm.reset();
  }

  openCreateModalBtn.addEventListener('click', openModal);
  closeModalBtn.addEventListener('click', closeModal);
  cancelModalBtn.addEventListener('click', closeModal);

  createTaskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    try {
      const newTask = createTaskObject({
        title: document.getElementById('taskTitleInput').value,
        course: document.getElementById('taskCourseInput').value,
        dueDate: document.getElementById('taskDueInput').value,
        priority: document.getElementById('taskPriorityInput').value,
        status: document.getElementById('taskStatusInput').value,
        description: document.getElementById('taskDescInput').value
      });
      tasks.unshift(newTask);
      saveTasks(activeStorage, tasks);
      closeModal();
      renderDashboard();
    } catch (err) {
      alert(err.message);
    }
  });

  resetDemoBtn.addEventListener('click', () => {
    tasks = DEFAULT_TASKS.map((t) => Object.assign({}, t));
    saveTasks(activeStorage, tasks);
    activeQuery = '';
    activeStatus = 'all';
    searchInput.value = '';
    statusSelect.value = 'all';
    renderDashboard();
  });

  root.StudyFlowApp = { getMetrics: () => computeMetrics(tasks) };

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!taskModal.hidden) closeModal();
      if (sidebar && sidebar.classList.contains('is-open')) {
        sidebar.classList.remove('is-open');
        if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
      }
    }
  });

  // Initial Render
  renderDashboard();
})(typeof window !== 'undefined' ? window : globalThis);
