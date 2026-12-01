# Day 30 – Notes: Testing & Deployment

## Part A – Testing

### A.1 Testing approach
- **Manual functional testing** of each feature through the Streamlit UI.
- **Edge cases:** wrong case, missing contact, empty input, unavailable service.
- Re-test after each fix (regression check).

### A.2 Test cases

| ID | Feature | Input / Action | Expected result | Status |
|----|---------|----------------|-----------------|--------|
| T1 | LLM extraction | "add task submit report priority high" | Task created with high priority | ☐ |
| T2 | LLM extraction | Same request, different wording | Same attributes extracted | ☐ |
| T3 | Rate limit | Many quick queries | Friendly message, no crash | ☐ |
| T4 | Contacts | Add "Rohan", search "ROHAN" | Found (stored lowercase) | ☐ |
| T5 | Contacts | Call a name not in DB | Clear "contact not found" message | ☐ |
| T6 | Tasks | Update a task via chat | Record updated in MongoDB | ☐ |
| T7 | Tasks | Delete a task via chat | Record removed | ☐ |
| T8 | Calls | `call <name>` | Call starts, appears on board | ☐ |
| T9 | Calls | Schedule a call | Executes at set time | ☐ |
| T10 | Calls | Unanswered / failed call | Retries after delay | ☐ |
| T11 | Calls | Call fails to start | No `None` ID saved; not stuck | ☐ |
| T12 | Summary | End of call | Summary generated and stored | ☐ |
| T13 | Listening | Click 🔊 Listen | Audio plays | ☐ |
| T14 | UI | Click moon toggle | Theme switches, persists on actions | ☐ |

*(Tick the Status column as you verify each case.)*

### A.3 Bug found during testing
- **Stuck call status** – caused by `conversation_id` saved as `None`; fixed with checks in `_place_call` and `fetch_conversation_status` (see Day 16).

## Part B – Deployment

### B.1 Pre-deployment checklist
- [ ] `requirements.txt` lists every package (streamlit, pymongo, openai, gTTS, etc.)
- [ ] `.env` is in `.gitignore`; no keys inside code
- [ ] App starts cleanly with `streamlit run app.py`
- [ ] Latest code pushed to GitHub

### B.2 Secrets and configuration
Store these as environment variables / platform secrets, **not** in the repo:

| Secret | Used for |
|--------|----------|
| `GEMINI_API_KEY`, `GEMINI_MODEL` | LLM |
| MongoDB connection string | Database |
| Twilio credentials | Calling |

### B.3 Database access
- The deployed app connects from a different network than my laptop, so the MongoDB cluster must allow it (network access / IP allow-list).

### B.4 Deploy steps
1. Push code to the GitHub repository.
2. Connect the repository to the hosting platform.
3. Select the main file (`app.py`) and branch.
4. Paste the secrets into the platform's secrets settings.
5. Deploy and wait for the build to finish.

### B.5 Post-deployment smoke test
1. Open the live URL.
2. Send one chat query (checks Gemini + extraction).
3. Add and view a contact/task (checks MongoDB).
4. Trigger a call (checks calling service).
5. Click 🔊 Listen on a summary.
6. Toggle dark/light mode.

### B.6 Common problems

| Problem | Likely cause |
|---------|--------------|
| Module not found | Package missing from `requirements.txt` |
| LLM errors on live app | Secret not set or quota reached |
| Database timeout | MongoDB network access not allowing the host |
| Calls don't start | Missing/incorrect calling credentials |

## Part C – Revision points

- Test normal cases **and** edge cases.
- Fix, then re-test.
- Secrets live in platform settings, never in Git.
- Always finish with a smoke test on the live app.
