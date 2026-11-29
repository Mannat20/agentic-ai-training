# Day 23 Notes - Web Search APIs & Web Scraping

## 1. Introduction

Web search APIs and web scraping help Python applications retrieve information from the internet.

Two approaches covered:
- **API Integration:** Retrieves structured data from an external service.
- **Web Scraping:** Extracts information directly from a website's HTML.

## 2. Using Serper Search API

**Serper** provides search engine results through an API.

**Libraries used:**
- `requests` – Sends HTTP requests to the API.
- `json` – Handles JSON data.

**Working:**
1. Prepare a search query.
2. Send it to the Serper API using an HTTP POST request.
3. Pass the query as a JSON payload.
4. Receive the response in JSON format.
5. Extract organic search results.
6. Display each result's title and snippet.

**Important concepts:**
- **POST Request:** Sends data to an API.
- **JSON Payload:** Data sent in JSON format.
- **JSON Response:** Structured data returned by the API.
- **Organic Results:** Regular search results returned by the search engine.

## 3. Introduction to Web Scraping

Web scraping is the process of extracting useful information from website pages.

**Libraries used:**

| Library | Purpose |
|---|---|
| `requests` | Fetches webpage HTML |
| `BeautifulSoup` | Parses HTML content |

**Working:**
1. Send an HTTP request to a website using `requests`.
2. Fetch the HTML response.
3. Parse the HTML using BeautifulSoup.
4. Locate required HTML elements.
5. Extract and display their text.

### Extracting Anchor Tags

- Anchor tags (`<a>`) represent links in HTML.
- BeautifulSoup can locate these elements.
- Their text content can be extracted for display.

## 4. API Integration vs Web Scraping

| API Integration | Web Scraping |
|---|---|
| Uses an API to retrieve data | Extracts data from webpage HTML |
| Usually returns structured data | Parses HTML content |
| Uses API endpoints | Uses website URLs |
| Depends on API availability and access | Depends on webpage structure and access |

## 5. Class Activity

- Connected to Serper using HTTP POST requests.
- Sent search queries through JSON payloads.
- Extracted titles and snippets from search results.
- Retrieved webpage HTML using Requests.
- Parsed HTML and extracted anchor tag content using BeautifulSoup.

## 6. Quick Revision

- **REST API:** Allows applications to communicate through HTTP requests.
- **Requests:** Python library for sending HTTP requests.
- **JSON:** Format used to exchange structured data.
- **Serper:** Search API used to retrieve web search results.
- **Web Scraping:** Extracting information from websites.
- **BeautifulSoup:** Python library for parsing HTML.
- **Anchor Tag:** HTML `<a>` element used to create links.

## Key Takeaway

APIs provide structured access to external services, while web scraping extracts information from website content. Both techniques help AI agents gather information dynamically.
