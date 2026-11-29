# Day 20 - Delegate AI: Project Foundation and Contact Management

**Training Program:** Agentic AI Training  
**Organization:** Auribises Technologies  
**Day:** 20

---

## 📖 Session Overview

The twentieth day marked the beginning of the capstone project, **Delegate AI**.

This session focused on building the project's foundation by organizing the application into modules, configuring external services using environment variables, creating a reusable MongoDB helper class, and importing contacts from a JSON file into MongoDB Atlas.

These contacts will be used later by the AI agent to perform calling tasks.

---

## 📚 Topics Covered

### 1. Project Structure
- Organizing a Python application into multiple modules.
- Separating configuration, database, AI, contacts, and calling functionalities.
- Installing the required dependencies.

### 2. Configuration
- Understanding environment variables.
- Using `python-dotenv` and `load_dotenv()`.
- Accessing environment variables using `os.getenv()`.
- Configuring OpenAI, ElevenLabs, and MongoDB clients in one place.

### 3. Database Initialization
- Creating a reusable `DBHelper` class.
- Working with MongoDB collections: `tasks` and `contacts`.
- Understanding database operations:
  - `save()`
  - `save_many()`
  - `retrieve()`
  - `update()`
  - `delete()`

### 4. Contact Management
- Storing contacts in a JSON file.
- Reading and parsing JSON data using `json.loads()`.
- Importing multiple documents into MongoDB using `insert_many()`.

---

## 🎯 Learning Outcomes

By the end of this session, I learned:

- How to organize a Python project into separate modules.
- Why configuration should be separated from application logic.
- How to protect API keys and credentials using environment variables.
- How to create a reusable database helper class.
- How to import initial data from a JSON file into MongoDB.

---

## 📂 Folder Structure

```text
Day-20/
│
├── README.md
├── Notes.md
├── assignment/
│   └── README.md
└── images/
    ├── day20-project-directory.png
    ├── day20-config-file.png
    ├── day20-database-helper.png
    └── day20-contacts-import.png
```

---

## 🛠️ Technologies Used

- Python 3
- python-dotenv
- OpenAI API
- ElevenLabs
- MongoDB Atlas
- PyMongo
- JSON
- Visual Studio Code
- Git and GitHub

---

## 📌 Key Takeaways

- A modular project structure makes applications easier to maintain, debug, and extend.
- API keys and sensitive credentials should be stored in a `.env` file and excluded through `.gitignore`.
- A centralized configuration module makes service clients reusable across the application.
- JSON files provide a simple way to store and import initial data into a database.
