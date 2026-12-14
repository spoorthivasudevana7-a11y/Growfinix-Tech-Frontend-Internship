const assert = require('assert');
const app = require('../js/app.js');

// Mock LocalStorage for Node.js functional testing
function createMockStorage() {
  const store = {};
  return {
    getItem: (k) => (Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null),
    setItem: (k, v) => { store[k] = String(v); },
    clear: () => { Object.keys(store).forEach((k) => delete store[k]); }
  };
}

const storage = createMockStorage();

// Test 1: Initial load seeds LocalStorage with 6 default tasks
let tasks = app.loadTasks(storage);
assert.strictEqual(tasks.length, 6, 'Should seed 6 initial tasks');
assert.ok(storage.getItem(app.STORAGE_KEY), 'Should persist seeded tasks to LocalStorage');

// Test 2: Create a new task and persist it
const created = app.createTaskObject({
  title: 'Build Graph Traversal Visualizer',
  course: 'CS301 • Data Structures',
  priority: 'High',
  status: 'Pending',
  dueDate: '2026-12-22',
  description: 'BFS and DFS step-by-step trace'
});
tasks.unshift(created);
app.saveTasks(storage, tasks);

// Reload from storage to verify persistence across refresh
const reloaded = app.loadTasks(storage);
assert.strictEqual(reloaded.length, 7, 'Reloaded tasks should include newly created task');
assert.strictEqual(reloaded[0].title, 'Build Graph Traversal Visualizer');

// Test 3: Search tasks by keyword
const searchResults = app.filterTasks(reloaded, 'AVL', 'all');
assert.strictEqual(searchResults.length, 1, 'Search for "AVL" should return 1 task');

// Test 4: Filter tasks by status
const pendingTasks = app.filterTasks(reloaded, '', 'Pending');
assert.strictEqual(pendingTasks.length, 3, 'Should find 3 Pending tasks');

// Test 5: Update task status (Pending -> Completed) and persist
let updated = app.updateTaskStatus(reloaded, created.id, 'Completed');
app.saveTasks(storage, updated);
const afterStatusUpdate = app.loadTasks(storage);
const target = afterStatusUpdate.find((t) => t.id === created.id);
assert.strictEqual(target.status, 'Completed', 'Task status should persist as Completed');

// Test 6: Compute KPI metrics
const metrics = app.computeMetrics(afterStatusUpdate);
assert.strictEqual(metrics.total, 7);
assert.strictEqual(metrics.completed, 3);
assert.strictEqual(metrics.pending, 2);
assert.strictEqual(metrics.inProgress, 2);

// Test 7: Delete task
const afterDelete = app.deleteTaskById(afterStatusUpdate, created.id);
app.saveTasks(storage, afterDelete);
assert.strictEqual(app.loadTasks(storage).length, 6, 'Task count should return to 6 after deletion');

console.log('ALL 7 FUNCTIONAL TESTS PASSED!');
