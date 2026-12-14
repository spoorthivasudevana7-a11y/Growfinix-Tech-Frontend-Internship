const assert = require('assert');
const assistant = require('../js/assistant.js');

const sampleMetrics = { total: 6, pending: 2, inProgress: 2, completed: 2, completionPct: 33 };

// Test 1: Prioritize pending tasks reply
const r1 = assistant.generateDemoReply('How should I prioritize my pending tasks?', sampleMetrics);
assert.ok(r1.includes('2 Pending'), 'Should reference live pending count');

// Test 2: Progress summary reply
const r2 = assistant.generateDemoReply('Summarize my current progress', sampleMetrics);
assert.ok(r2.includes('33% done'), 'Should reference live completion percentage');

// Test 3: Search and filter guidance
const r3 = assistant.generateDemoReply('How do I search and filter tasks?', sampleMetrics);
assert.ok(r3.includes('search bar'), 'Should explain search bar');

// Test 4: Empty input error state
assert.throws(() => assistant.generateDemoReply('   ', sampleMetrics), /enter a question/i);

// Test 5: Simulated error state
assert.throws(() => assistant.generateDemoReply('simulate error', sampleMetrics), /Simulated assistant error/i);

console.log('ALL 5 ASSISTANT TESTS PASSED!');
