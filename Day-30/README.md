# Day 30 – Testing and Deployment of Proxy

> **Training:** Agentic AI – Auribises Technologies | **Project:** Proxy

---

## 📌 Overview

The final stage of the project: verify that every feature works end to end, fix what breaks, then prepare Proxy for deployment so it can run outside my laptop.

---

## 🎯 Objectives

- Test each feature with normal and edge-case inputs.
- Confirm the Gemini integration is stable.
- Prepare configuration and secrets for deployment.
- Deploy the app and run a post-deployment check.

---

## 🧪 Testing Summary

| Area | What was tested |
|------|-----------------|
| LLM (Gemini) | Attribute extraction for different phrasings, rate-limit handling |
| Contacts | Add / find with mixed-case input (stored in lowercase) |
| Tasks | Add, set priority, update and delete via chat |
| Calls | Immediate call, `call <name>`, scheduled call, retry delay |
| Call board | Status and transcript update after a call; no stuck tasks |
| Summaries | Summary generated and saved after a call |
| Listening | 🔊 Listen button plays audio for summary / transcript |
| UI | Dark/light toggle, layout, responsiveness |

Full test cases are in [Day-30-Notes.md](Day-30-Notes.md).

---

## 🚀 Deployment Summary

1. Cleaned the repo: `requirements.txt` complete, `.env` ignored by Git.
2. Moved secrets (Gemini key, MongoDB URI, Twilio credentials) to the hosting platform's secrets settings.
3. Allowed the deployed app to reach the MongoDB database.
4. Pushed the latest code to GitHub.
5. Deployed the app from the repository.
6. Ran a smoke test on the live app.

**Repository:** https://github.com/Mannat20/Proxy
**Live app:** https://mannat.streamlit.app/

---

## 💡 Key Takeaways

- Testing is where hidden bugs (like the stuck call status) get found.
- Secrets must never live in the repo; use environment variables / platform secrets.
- A deployed app depends on external services being reachable (database, calling API, LLM).
- A short smoke-test checklist after deployment saves a lot of debugging time.

---

## ⚠️ Challenges Faced

- Making sure every secret was configured in the deployed environment.
- Calling features depend on external services, so they need real credentials to test.

---

## ✅ Project Status

All planned Proxy features are complete: Gemini LLM, contacts, tasks with priority, chat-based update/delete, scheduled calls with retry, call summaries, listening feature, themed UI.

## 🏆 Certificate & Recognition

- Received a certificate from **Auribises Technologies** for completing the Agentic AI training program.
- Successfully completed the training with the development and testing of the Proxy project.
