## **Notes – Day 21: Agentic Task Manager**

### **1. Streamlit**

Streamlit is a Python framework used to build interactive web applications, especially for data science and AI projects.

Important concepts:

- `st.chat_input()` – Accepts messages from users.
- `st.chat_message()` – Displays messages in a chat interface.
- Session State – Maintains conversation history and application data during user interaction.

### **2. Agentic Task Manager**

An Agentic Task Manager uses an AI agent to understand user instructions and perform task-related operations automatically.

The main operations include:

| Operation | Description                  |
| --------- | ---------------------------- |
| Create    | Add a new task               |
| Read      | Retrieve and display tasks   |
| Update    | Modify existing task details |
| Delete    | Remove a task                |

These four operations are collectively known as **CRUD operations**.

### **3. OpenAI Function Calling**

Function Calling allows an LLM to interact with predefined application functions.

**Working process:**

1. User provides an instruction in natural language.
2. The LLM interprets the user's request.
3. The model selects the appropriate function.
4. Required parameters are generated.
5. The application executes the selected function.
6. The result is returned to the user.

**Example:**

User: "Create a task to call Rahul tomorrow."

The AI identifies the task creation operation and generates the required parameters for the application to save the task.

**Important:** The LLM selects the function and provides arguments; the application executes the actual function.

### **4. MongoDB Integration**

MongoDB is a NoSQL database that stores information in flexible, document-oriented structures.

In the Agentic Task Manager, MongoDB Atlas is used to store task information.

A task document may contain:

- Task title
- Description
- Action type
- Contact name
- Creation timestamp
- Current status

The application uses database operations to create, retrieve, update, and delete task records.

### **5. Natural Language Task Management**

Natural Language Processing enables users to interact with the application using ordinary conversational instructions instead of manually selecting options.

Examples:

- "Add a reminder for tomorrow."
- "Show all my pending tasks."
- "Update my meeting task."
- "Delete the completed task."

The AI interprets these instructions and converts them into structured function calls.

### **6. Overall Workflow**

```
User's Natural Language Input
             |
             v
     Streamlit Chat UI
             |
             v
       OpenAI LLM
             |
             v
    Function Selection
             |
             v
     Backend Functions
             |
             v
      MongoDB Atlas
             |
             v
      Execution Result
             |
             v
       User Response
```

### **Key Takeaways**

- Streamlit helps create interactive conversational interfaces.
- Function Calling connects LLMs with external application functions.
- CRUD operations enable complete task management.
- MongoDB Atlas stores and manages task-related information.
- Natural-language instructions make AI applications more intuitive and user-friendly.
