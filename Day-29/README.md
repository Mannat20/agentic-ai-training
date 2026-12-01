# Day 29 – New Features Added to Proxy

> **Training:** Agentic AI – Auribises Technologies 

---

## 📌 Overview

With Gemini running, today was about **extending Proxy**: smarter calling, better task management from chat, a listening feature, and a more polished UI. I also fixed a bug where finished calls stayed stuck on the Execute Calls board.

---

## 🎯 Objectives

- Make calling more flexible and reliable.
- Let users manage tasks fully from the chat box.
- Make call summaries accessible through audio.
- Give the app a modern, interactive interface.

---

## ✨ Features Added

| # | Feature | What it does |
|---|---------|--------------|
| 1 | **Scheduled calls** | Calls can be set for a later time instead of immediately |
| 2 | **Retry delay** | If a call is not completed, Proxy retries after a set delay |
| 3 | **Call summaries** | After a call, a summary of the conversation is generated and stored |
| 4 | **Chat command `call <name>`** | Typing `call <name>` in chat triggers a call to that contact |
| 5 | **Task priority levels** | Tasks can be given a priority |
| 6 | **Update / delete task via chat** | Tasks are edited or removed by typing a request |
| 7 | **🔊 Listen button** | Text-to-speech (gTTS) reads a call summary or transcript aloud |
| 8 | **UI upgrade** | Modern, interactive look with a round moon icon dark/light toggle at the top right |

---

## 🐞 Bug Fixed

**Problem:** On the Execute Calls task board, a call finished but its transcript/status stayed stuck.
**Cause:** When the outbound call did not actually start, `conversation_id` was saved as `None`, so status could never be fetched.
**Fix (in `calleragent.py`):** added checks in `_place_call` and `fetch_conversation_status` so a missing `conversation_id` is handled instead of being saved and polled.

---

## 🔧 Small Design Decision

Contacts are **saved in lowercase** in the database, while typed commands can be in any case, so commands are lowercased before lookup.

---

## 💡 Key Takeaways

- Validate every external response (like a call ID) before storing it.
- Natural-language commands in chat need case-insensitive matching.
- Small accessibility features (audio playback) add a lot of value.
- UI polish (themes, spacing, interactivity) changes how professional a project feels.

---

## ⚠️ Challenges Faced

- Call state getting stuck when a call never started.
- Keeping chat commands and LLM-extracted attributes consistent with stored data.

---

## ➡️ Next

Day 17 – Testing and deployment.

📝 Detailed notes: [Day-16-Notes.md](Day-16-Notes.md)
