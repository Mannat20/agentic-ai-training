#  Day 28 – Switching Proxy's LLM from OpenAI to Google Gemini

> **Training:** Agentic AI – Auribises Technologies | **Project:** Proxy (AI-agentic task, contact & call manager)

---

## 📌 Overview

Proxy's brain is an LLM: the user types a query, the LLM extracts the relevant attributes (name, time, priority, etc.) and then the right function is called. So far this ran on the **OpenAI API**, which is paid. Today I migrated Proxy to a **free Google Gemini API key**, using Gemini's **OpenAI-compatible endpoint** so that almost none of the existing logic had to be rewritten.

---

## 🎯 Objectives

- Understand why and when to swap an LLM provider.
- Get a free Gemini API key and store it safely.
- Point the existing OpenAI client at Gemini's OpenAI-compatible endpoint.
- Confirm attribute extraction and function calling still behave the same.
- Handle free-tier limits (rate limits / quota errors) gracefully.

---

## 🛠 What I Did

1. Created a free API key from Google AI Studio.
2. Added `GEMINI_API_KEY` (and a model name) to the `.env` file; removed the dependency on `OPENAI_API_KEY`.
3. Changed the client setup to use the Gemini `base_url` and the new key.
4. Changed the model name used in every chat-completion call.
5. Re-tested the full flow: query → attribute extraction → function call.
6. Added error handling for quota / rate-limit responses.

---

## 🔄 Before vs After

| Area | Before (OpenAI) | After (Gemini) |
|------|-----------------|----------------|
| Cost | Paid API key | Free Gemini API key |
| Env variable | `OPENAI_API_KEY` | `GEMINI_API_KEY` |
| Client | `OpenAI(api_key=...)` | `OpenAI(api_key=..., base_url=<Gemini endpoint>)` |
| Model | An OpenAI model name | A Gemini model name (set in `.env`) |
| Rest of the code | – | Unchanged (same SDK, same call style) |
| Limits | Billing-based | Free-tier rate limits, needs retry handling |

---

## 💡 Key Takeaways

- The **OpenAI-compatible endpoint** means the provider can change by editing only the client setup and model name.
- Keep keys and model names in `.env`, never hard-coded, so switching again later is a one-line change.
- Free tiers have rate limits; the app should fail politely instead of crashing.
- Always re-test structured output (attribute extraction) after changing the model, since models differ in how strictly they follow format instructions.

---

## ▶️ How to Run

```bash
pip install -r requirements.txt
# .env
# GEMINI_API_KEY=your_key_here
# GEMINI_MODEL=your_gemini_model_name
streamlit run app.py
```

---

## ⚠️ Challenges Faced

- Making sure no leftover reference to the old OpenAI key/model remained.
- Occasional rate-limit errors on the free tier.

---
