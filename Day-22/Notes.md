# Day 22 Notes - Multi-Page Navigation and Agentic Task Saving

---

## 1. Multi-Page Streamlit Application

A multi-page application organizes different features into separate Python files and connects them through a navigation system.

**Streamlit function:** `st.navigation()`

### Pages in DelegatAI

| Page | Purpose |
|---|---|
| `save_tasks.py` | AI-powered task saving |
| `execute_calls.py` | Phone call execution |
| `dashboard.py` | Dashboard and analytics |

### Navigation Workflow

```text
app.py
  ↓
st.navigation()
  ↓
Sidebar Menu
  ↓
User Selects Page
  ↓
Corresponding Page Function
```

Each page function is imported into the main `app.py` file.

---

## 2. Single Responsibility Principle (SRP)

SRP states that each module or function should have **one responsibility and one reason to change**.

### Application Structure

| Module | Responsibility |
|---|---|
| `config.py` | Configuration |
| `database.py` | Database operations |
| `aiagent.py` | AI logic and function tools |
| `app.py` | Application navigation |
| `pages/save_tasks.py` | Chat interface |

**Benefits:**
- Easier debugging and maintenance.
- Reduced code duplication.
- Independent module development.
- Better code organization.

---

## 3. Separating AI Logic from UI

The earlier `session16C.py` implementation contained the chat interface, AI logic, function tools, and database operations in one file.

To improve maintainability, the functionality was separated into two modules.

| Module | Main Functionality |
|---|---|
| `aiagent.py` | AI interactions, function tools, and database-saving logic |
| `pages/save_tasks.py` | Chat interface and user interaction |

This separation allows the AI agent and user interface to be modified independently.

---

## 4. GenAI Function Calling

Function calling allows an LLM to select predefined Python functions based on a user's natural language request.

### Example

**User:** "Save a task for Amandeep to review the report by Friday."

The LLM extracts the following information:

| Parameter | Value |
|---|---|
| Function | `save_task` |
| Assignee | Amandeep |
| Task | Review the report |
| Deadline | Friday |

### Function Tool Components

- **Name:** Function identifier.
- **Description:** Explains the function's purpose.
- **Parameters:** Defines the required inputs.

### Function Calling Workflow

```text
User Request
     ↓
LLM Understands Intent
     ↓
Selects Function Tool
     ↓
Extracts Parameters
     ↓
Python Executes Function
     ↓
Task Saved in MongoDB
     ↓
Result Returned to LLM
     ↓
Confirmation Displayed
```

**Important:** The LLM selects the function, but the application executes the actual Python function.

---

## 5. Streamlit Chat Interface

The chat interface was implemented in `pages/save_tasks.py`.

### Important Streamlit Components

| Component | Purpose |
|---|---|
| `st.chat_message()` | Displays chat messages |
| `st.chat_input()` | Accepts user input |

The page captures user messages, calls the AI agent, and displays the generated responses.

---

## 6. Complete Application Workflow

```text
User Opens Application
        ↓
      app.py
        ↓
    Navigation
        ↓
     Save Tasks
        ↓
    User Input
        ↓
    aiagent.py
        ↓
    GenAI Model
        ↓
  Function Tool Execution
        ↓
   database.py
        ↓
   MongoDB Atlas
        ↓
 Confirmation in Chat
```

---

## 7. Quick Revision

| Concept | Purpose |
|---|---|
| `st.navigation()` | Multi-page navigation |
| SRP | One responsibility per module |
| `st.chat_message()` | Displays chat messages |
| `st.chat_input()` | Accepts user input |
| `aiagent.py` | Handles AI agent logic |
| Function Calling | Invokes predefined Python functions |
| MongoDB | Stores extracted task information |

### Summary

Day 22 focused on converting DelegatAI into a modular, multi-page application. The main learning was separating the Streamlit chat interface from AI agent logic and using GenAI function calling to extract task details and save them into MongoDB.
