# Day 22 - DelegatAI: Multi-Page Navigation and Agentic Task Saving

**Training Program:** Agentic AI Training  
**Organization:** Auribises Technologies  
**Day:** 22  
**Date:** 23 July 2026

---

## 📖 Session Overview

This session focused on developing a multi-page Streamlit application and integrating GenAI function calling into DelegatAI. We learned to organize application pages, separate AI logic from the user interface, and save tasks in MongoDB through function tools.

## 📚 Topics Covered

### 1. Multi-Page Streamlit Application
- Creating separate application pages.
- Using `st.navigation()` for page navigation.
- Importing page functions into `app.py`.

### 2. Software Architecture
- Single Responsibility Principle (SRP).
- Separation of AI logic and UI.
- Modular application structure.

### 3. GenAI Function Calling
- Understanding function tools and their parameters.
- Extracting task details from natural language.
- Executing Python functions through LLM tool calls.
- Saving tasks into MongoDB.

### 4. Agentic Chat Interface
- Using `st.chat_message()` and `st.chat_input()`.
- Connecting the Streamlit interface with the AI agent.
- Displaying AI responses and task confirmations.

## 🎯 Learning Outcomes

- Built the structure of a multi-page Streamlit application.
- Understood the importance of SRP and modular design.
- Separated AI agent functionality from the chat interface.
- Learned how GenAI function calling works.
- Understood how natural language instructions can trigger database operations.

## 🛠️ Technologies Used

- Python
- Streamlit
- Google GenAI
- MongoDB Atlas
- PyMongo

## 📌 Key Takeaways

- `st.navigation()` enables multi-page navigation.
- SRP improves code organization and maintainability.
- Function calling connects LLM responses with Python functions.
- AI agents can extract task details and trigger database operations.
- Separating AI logic from UI makes applications easier to maintain.
