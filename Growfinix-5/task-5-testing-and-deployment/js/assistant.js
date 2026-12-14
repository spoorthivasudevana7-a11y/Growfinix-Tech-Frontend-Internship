/**
 * StudyFlow — Task 4: AI-Style Help Assistant (Demo Mode)
 * Clearly distinguishes predefined local demo responses from a live AI API.
 */

(function (root) {
  'use strict';

  /**
   * Generates a context-aware predefined demo response based on the user's
   * prompt and current task metrics. Throws an error when testing error state
   * or when the prompt is empty.
   */
  function generateDemoReply(promptText, metrics) {
    const q = (promptText || '').trim().toLowerCase();
    if (!q) {
      throw new Error('Please enter a question before sending.');
    }
    if (q.includes('simulate error') || q.includes('test error')) {
      throw new Error('Simulated assistant error: Could not reach demo responder.');
    }

    const stats = metrics || { total: 6, pending: 2, inProgress: 2, completed: 2, completionPct: 33 };

    if (q.includes('prioritize') || q.includes('pending')) {
      return `Demo Tip: You currently have ${stats.pending} Pending and ${stats.inProgress} In Progress tasks.\n1. Start with High Priority tasks that have the earliest due dates.\n2. Finish your In Progress items first to build momentum.\n3. Break large assignments into 25-minute focus blocks.`;
    }

    if (q.includes('progress') || q.includes('summarize') || q.includes('summary')) {
      return `Progress Summary (Local Data): You have completed ${stats.completed} out of ${stats.total} tasks (${stats.completionPct}% done). Keep going — ${stats.inProgress} tasks are already In Progress!`;
    }

    if (q.includes('search') || q.includes('filter')) {
      return 'How to Search & Filter:\n• Use the top search bar to filter by task title, course code, or keyword.\n• Use the status dropdown or quick filter pills (All, Pending, In Progress, Completed) to narrow your board.';
    }

    if (q.includes('create') || q.includes('add') || q.includes('new')) {
      return 'To create a new task, click "+ New Task" in the top right, fill in the title, course, due date, and priority, then click Save Task. It saves automatically to Local Storage.';
    }

    return `Demo Assistant: I can help you prioritize your ${stats.pending} pending tasks, summarize your ${stats.completionPct}% progress, or explain how to search and filter your StudyFlow board. (Note: Demo Mode uses local rules, not a live API.)`;
  }

  const assistantApi = { generateDemoReply };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = assistantApi;
  }

  if (typeof document === 'undefined') return;

  const chatMessages = document.getElementById('chatMessages');
  const chatLoading = document.getElementById('chatLoading');
  const chatError = document.getElementById('chatError');
  const chatErrorText = document.getElementById('chatErrorText');
  const chatRetryBtn = document.getElementById('chatRetryBtn');
  const suggestedQuestions = document.getElementById('suggestedQuestions');
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');
  const chatSendBtn = document.getElementById('chatSendBtn');

  let lastFailedPrompt = '';

  function appendMessage(text, sender) {
    const wrapper = document.createElement('div');
    wrapper.className = `chat-msg ${sender === 'user' ? 'msg-user' : 'msg-bot'}`;
    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';
    bubble.textContent = text;
    wrapper.appendChild(bubble);
    chatMessages.appendChild(wrapper);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function getCurrentMetrics() {
    if (root.StudyFlowApp && typeof root.StudyFlowApp.getMetrics === 'function') {
      return root.StudyFlowApp.getMetrics();
    }
    return { total: 6, pending: 2, inProgress: 2, completed: 2, completionPct: 33 };
  }

  function handleUserQuery(promptText, isRetry) {
    const trimmed = (promptText || '').trim();
    chatError.hidden = true;

    if (!trimmed) {
      chatErrorText.textContent = 'Please type a question or click a suggested prompt.';
      chatError.hidden = false;
      return;
    }

    if (!isRetry) {
      appendMessage(trimmed, 'user');
    }

    chatLoading.hidden = false;
    chatSendBtn.disabled = true;

    setTimeout(() => {
      chatLoading.hidden = true;
      chatSendBtn.disabled = false;

      try {
        // If retrying a simulated error, recover cleanly with a helpful response
        const effectivePrompt = isRetry && trimmed.toLowerCase().includes('simulate error')
          ? 'Summarize my current progress'
          : trimmed;
        const reply = generateDemoReply(effectivePrompt, getCurrentMetrics());
        appendMessage(reply, 'bot');
        lastFailedPrompt = '';
      } catch (err) {
        lastFailedPrompt = trimmed;
        chatErrorText.textContent = err.message;
        chatError.hidden = false;
      }
    }, 450);
  }

  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = chatInput.value;
    chatInput.value = '';
    handleUserQuery(val, false);
  });

  suggestedQuestions.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip-btn');
    if (!chip) return;
    const prompt = chip.getAttribute('data-prompt');
    handleUserQuery(prompt, false);
  });

  chatRetryBtn.addEventListener('click', () => {
    if (lastFailedPrompt) {
      handleUserQuery(lastFailedPrompt, true);
    } else {
      chatError.hidden = true;
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
