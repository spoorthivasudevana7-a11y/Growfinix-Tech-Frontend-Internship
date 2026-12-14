# Task 4: AI-Powered Help Assistant (Days 9–11)

**Internship:** Growfinix Tech — Frontend Development Internship (`GFX-2026-2117`)  
**Assignment Title:** 15 Days: AI Integration – AI-assisted coding, debugging and testing (Starter)  

## Objective
Integrate a chat-style **Help Assistant** into the **StudyFlow Student Task Manager** that guides students on managing tasks, featuring suggested questions, context-aware demo responses, loading indicators, and error handling.

## Important Implementation Note (Demo Mode vs. Live API)
This assistant runs in **Demo Mode (Predefined Local Responses)** using rule-based JavaScript (`js/assistant.js`) and live task metrics from `StudyFlowApp.getMetrics()`. **No live external AI API (such as OpenAI or Gemini API) is connected**, and the UI explicitly displays a `Demo Mode (Local)` badge and notice to keep this distinction transparent.

## Features Implemented
- **Chat-Style Interface (`#assistant-panel`):** Clean message feed with distinct user and assistant bubbles and `aria-live="polite"`.
- **Suggested Questions:** Clickable prompt chips (`Prioritize pending tasks`, `Summarize progress`, `Search & filter help`, `Test error state`).
- **Loading Indicator (`#chatLoading`):** Displays a brief typing/thinking indicator while generating responses.
- **Error Handling & Retry (`#chatError`):** Catches empty input or simulated errors and displays an accessible alert banner with a `Retry` button.
- **Automated Tests (`tests/test_assistant.js`):** 5/5 Node.js unit tests passing.
