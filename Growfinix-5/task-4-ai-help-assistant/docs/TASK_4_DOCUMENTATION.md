# Task 4 — Help Assistant Documentation

## 1. Architecture (`js/assistant.js`)
The assistant is decoupled from `js/app.js` and communicates via `window.StudyFlowApp.getMetrics()`, allowing it to reference real task counts (Pending, In Progress, Completed, and completion percentage) without duplicating Local Storage logic.

## 2. Demo Responses vs. Live AI API
- **Current Implementation:** `generateDemoReply(promptText, metrics)` matches keywords (`prioritize`, `progress`, `search`, `filter`, `create`) and returns structured guidance using the student's live task metrics.
- **Transparency:** The UI displays a `Demo Mode (Local)` badge and an explicit notice stating that no external AI API is connected.
- **Future Upgrade Path:** Replacing the `setTimeout` block in `handleUserQuery()` with an async `fetch()` call to a backend proxy would connect a live LLM API without changing the chat UI, loading state, or error banner.

## 3. Loading & Error States
- **Loading (`#chatLoading`):** Shown for 450ms while disabling `#chatSendBtn` to prevent duplicate submissions.
- **Error Handling (`#chatError`):** Triggered on empty input or `"simulate error"`. Stores `lastFailedPrompt` so clicking `#chatRetryBtn` recovers cleanly.
