# Day 23 Notes - DelegatAI Caller Agent & Dashboard

**Date:** 24 July 2026

## 1. Centralized Database Configuration

The database name was moved to `config.py` to avoid hardcoding it across multiple files.

```python
DB_NAME = 'delegate_ai'
```

In `database.py`, the database and collection references are initialized using this configuration.

Main collections:
- `contacts`
- `tasks`
- `conversations`

## 2. Updating Task Information

The GenAI function tool was updated to extract the contact's name along with task details.

**Example:**

User prompt: *"Call Mannat and ask her to send the sales report by 4 PM."*

Extracted information:
- **Name:** Mannat
- **Task:** Send the sales report
- **Deadline:** 4 PM

This information is saved in MongoDB and displayed in the Streamlit interface.

## 3. Caller Agent – `calleragent.py`

A separate module was created to handle voice calling and conversation status tracking.

### `execute_pending_calls()`

This function:
1. Fetches pending tasks from MongoDB.
2. Finds the contact's phone number.
3. Sends an outbound call request to ElevenLabs.
4. Receives the `conversation_id`.
5. Updates the task status and saves the conversation ID in MongoDB.

### ElevenLabs Outbound Call API

**Endpoint:**
```text
https://api.elevenlabs.io/v1/convai/twilio/outbound-call
```

The request uses:
- ElevenLabs API key in the request header.
- Agent ID and recipient phone number in the request payload.
- Task instructions as the agent's conversation prompt.

## 4. Call Execution Interface

The `pages/execute_calls.py` page connects the Streamlit interface with `execute_pending_calls()`.

It displays:
- Contact name
- Task description
- Deadline
- Current task status
- Button to trigger outbound calls

After successful initiation, the returned results are displayed on the interface.

## 5. Conversation Status Tracking

Outbound calls are asynchronous, so their status may change after initiation.

Two functions were introduced in `calleragent.py`:

| Function | Purpose |
|---|---|
| `fetch_conversation_status()` | Fetches the status of a particular conversation using its ID |
| `update_all_call_statuses()` | Checks and updates statuses for active tasks |

The status API uses the conversation ID:

```text
https://api.elevenlabs.io/v1/convai/conversations/{conversation_id}
```

The retrieved status and call duration are synchronized with MongoDB.

**Important:** The `conversation_id` must be stored because it is required to retrieve the call's status and related details later.

## 6. Dashboard Integration

The `pages/dashboard.py` page displays task and call execution information.

Main dashboard features:
- Total tasks
- Pending tasks
- Initiated calls
- Completed calls
- Task execution table
- Call status and duration

The refresh button calls `update_all_call_statuses()` to fetch the latest available statuses from ElevenLabs.

## 7. Complete Application Workflow

1. User enters a task through the Streamlit chat interface.
2. GenAI extracts the contact name, task and deadline.
3. Task is saved in MongoDB with `pending` status.
4. User triggers outbound calls from the execution page.
5. Caller agent finds the contact's phone number.
6. ElevenLabs initiates the AI phone call through Twilio.
7. The returned `conversation_id` is saved in MongoDB.
8. Dashboard requests the latest conversation status.
9. MongoDB is updated and the dashboard displays the results.

## 8. Important Concepts

| Concept | Purpose |
|---|---|
| Outbound Call API | Initiates AI-powered phone calls |
| Conversation ID | Uniquely identifies a call conversation |
| Status Polling | Retrieves updated call status |
| MongoDB Collections | Store contacts, tasks and conversation data |
| Dashboard | Displays task and call execution metrics |
| SRP | Separates task saving, calling and dashboard responsibilities |

## Quick Revision

- `config.py` – Stores centralized configuration, including `DB_NAME = 'delegate_ai'`.
- `database.py` – Provides MongoDB database and collection references.
- `aiagent.py` – Extracts task details and contact names using GenAI function tools.
- `calleragent.py` – Handles outbound calls and conversation status fetching.
- `execute_calls.py` – Provides the call execution interface.
- `dashboard.py` – Displays task metrics and call statuses.

**Key Learning:** Integrated ElevenLabs outbound calling with DelegatAI and learned how to track asynchronous call execution using conversation IDs and a Streamlit dashboard.
