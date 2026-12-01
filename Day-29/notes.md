#  Day 29 – Notes: New Features in Proxy

## 1. Calling features

### 1.1 Scheduled calls
- User chooses a date/time; the call is stored as a pending task and executed when due.
- The Execute Calls task board shows pending, in-progress and finished calls.

### 1.2 Retry delay
- If a call fails or is not answered, the app waits a defined delay and tries again.
- Delay is kept configurable so it is easy to tune.

### 1.3 Call summaries
- When a call ends, its conversation is fetched and condensed into a short summary.
- Summary and transcript are saved so they can be revisited later.

### 1.4 Chat command `call <name>`
- Typing `call <name>` finds the contact and triggers the call directly.
- Because contacts are stored in lowercase, the typed name is lowercased before searching.

## 2. Task management from chat

### 2.1 Priority levels
- Each task carries a priority (for example low / medium / high).
- Lets the user sort or focus on what matters first.

### 2.2 Update and delete via chat
- User types a request such as changing a task's details or removing it.
- The LLM extracts which task and what change, then the matching function updates or deletes the record in MongoDB.
- Same pattern as everything else in Proxy: **query → attributes → function call**.

## 3. Listening feature (🔊)

- Library: **gTTS** (Google Text-to-Speech).
- A **Listen** button sits beside a call summary or transcript.
- On click, the text is converted to audio and played in the Streamlit page.
- Benefit: quickly hear a long summary without reading it.

## 4. UI upgrade

- Goal: look intermediate-to-advanced and interactive, like a modern portfolio site.
- Added a **round moon icon toggle** at the top right for dark/light mode.
- Improved spacing, cards and layout for readability.

## 5. Bug fix walkthrough (stuck call status)

| Step | Detail |
|------|--------|
| Symptom | Call finished, but the board kept showing no transcript / old status |
| Root cause | Outbound call never started, yet `conversation_id` was saved as `None` |
| Effect | Status fetch had nothing valid to query, so the task never updated |
| Fix | Check the result in `_place_call` before saving; guard `fetch_conversation_status` against a missing ID |
| Result | Failed starts are detected and handled instead of leaving a stuck task |

**Lesson:** never store or poll an ID you have not confirmed exists.

## 6. Revision points

- Chat commands must be case-insensitive when data is stored in lowercase.
- Validate external API results before saving them.
- gTTS turns any text into spoken audio with a few lines of code.
- Feature list for the report: scheduling, retry, summaries, chat call, priority, update/delete, listen, themed UI.
