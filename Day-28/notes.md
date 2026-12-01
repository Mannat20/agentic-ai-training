#  Day 15 – Notes: OpenAI → Gemini Migration

## 1. Why migrate?

- OpenAI API usage is paid; Gemini offers a **free API key** suitable for a training project.
- Proxy only needs the LLM to (a) understand a natural-language query and (b) extract attributes so the right function can be called. Any capable chat model can do this.

## 2. Proxy's LLM flow (recap)

```
User query  →  LLM extracts attributes  →  matching function(s) called  →  result shown in Streamlit
```

Example: "call rohan tomorrow at 5" → LLM returns action = call, contact = rohan, time = tomorrow 5 PM → call function runs.

## 3. Core concept: OpenAI-compatible endpoint

Gemini exposes an endpoint that accepts the **same request format** as the OpenAI chat-completions API. So we keep using the `openai` Python package and only change:

1. the **API key**
2. the **base URL**
3. the **model name**

Everything else (messages list, roles, response parsing) stays as it is.

## 4. Step-by-step

### Step 1 – Get the key
- Open Google AI Studio, create an API key (free tier).
- Never commit it to GitHub.

### Step 2 – Update `.env`
```
GEMINI_API_KEY=your_key_here
GEMINI_MODEL=your_gemini_model_name
```
Add `.env` to `.gitignore` if it is not already there.

### Step 3 – Change the client setup (illustrative)
Before:
```python
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
```
After:
```python
client = OpenAI(
    api_key=os.getenv("GEMINI_API_KEY"),
    base_url="https://generativelanguage.googleapis.com/v1beta/openai/",
)
MODEL = os.getenv("GEMINI_MODEL")
```

### Step 4 – Change the model in each call
Replace the hard-coded OpenAI model name in every `client.chat.completions.create(...)` with `MODEL`.

### Step 5 – Search for leftovers
Search the project for `OPENAI`, `gpt-` and `openai.com` to be sure nothing still points to the old provider.

### Step 6 – Test the flow
Run a few queries covering each function (add task, add contact, call, etc.) and compare the extracted attributes with what OpenAI gave before.

## 5. Things that can differ between models

| Point | What to check |
|-------|---------------|
| Output format | Does the model return the exact JSON/keys the code expects? |
| Strictness | Extra text around JSON can break parsing; tighten the system prompt if so |
| Function / tool calling | Confirm arguments arrive in the same structure |
| Speed & limits | Free tier has requests-per-minute and daily caps |

## 6. Error handling added

- Catch API exceptions around the LLM call.
- On rate-limit/quota errors, show a friendly message ("Please try again in a moment") and optionally retry after a short delay.
- Never show the raw key or full stack trace to the user.

## 7. Revision points

- Provider change = **key + base URL + model**.
- Keep configuration in `.env`.
- Re-test structured outputs after every model change.
- Plan for free-tier limits.
