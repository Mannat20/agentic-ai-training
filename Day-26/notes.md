# Day 26 Notes - Flask Framework & Google Cloud Firestore

## 1. Introduction to Flask

**Flask** is a lightweight Python web framework used to develop web applications, REST APIs, and microservices.

### Python Web Frameworks

| Framework | Main Use |
|---|---|
| Flask | Lightweight applications and microservices |
| FastAPI | High-performance APIs and asynchronous applications |
| Django | Full-stack web applications |

### Basic Flask Application

```python
from flask import Flask

app = Flask('MyApp')

@app.route('/')
def home():
    return 'Welcome to Flask'

if __name__ == '__main__':
    app.run(debug=True)
```

- `Flask()` creates the application instance.
- `@app.route()` defines a URL endpoint.
- `app.run(debug=True)` starts the development server.

## 2. Flask Routing & Request Handling

Flask supports static routes, dynamic URL parameters, and query string parameters.

### A. Static Routes

```python
@app.route('/about')
def about():
    return 'About Us'
```

### B. Dynamic URL Parameters

Dynamic routes accept values directly from the URL.

```python
@app.route('/hello/<name>')
def hello(name):
    return f"Hello {name}"
```

Example: `/hello/Mannat` returns `Hello Mannat`.

### C. Query Parameters

`request.args.get()` retrieves values from an HTTP GET query string.

```python
from flask import request

@app.route('/search')
def search():
    keyword = request.args.get('q')
    city = request.args.get('city')
    return f"Searching {keyword} in {city}"
```

Example URL:

```text
/search?q=flask&city=ludhiana
```

### D. JSON Responses

`jsonify()` converts Python dictionaries into JSON HTTP responses.

```python
from flask import jsonify

@app.route('/weather')
def weather():
    data = {
        'city': 'ludhiana',
        'temperature': '24 degrees',
        'rain': 75
    }
    return jsonify(data)
```

## 3. HTML Template Rendering – Jinja2

Instead of writing HTML directly inside Python functions, Flask provides `render_template()` to render separate HTML files.

**Project structure:**

```text
project/
├── session25A.py
└── templates/
    └── index.html
```

**Flask example:**

```python
from flask import Flask, render_template

app = Flask('MyApp')

@app.route('/')
def home():
    return render_template(
        'index.html',
        name='Task Delegation Agent'
    )
```

- `render_template()` loads an HTML file from the `templates` folder.
- Jinja2 allows dynamic values to be passed into HTML templates.

## 4. Google Cloud Firestore

**Firestore** is a cloud-hosted NoSQL document database provided by Google Firebase.

Unlike relational databases that organize data into tables and rows, Firestore stores information in collections and documents.

### Firestore Data Structure

```text
users (Collection)
│
├── john (Document)
│   ├── name
│   ├── email
│   └── orders (Sub-collection)
│       ├── o1 (Document)
│       └── o2 (Document)
│
└── jim (Document)
    └── name
```

**Main components:**

- Collection – Groups related documents.
- Document – Stores data as key-value fields.
- Sub-collection – Stores nested collections inside documents.

### Firebase Admin SDK Connection

A service account JSON key is used to authenticate the Python application with Firebase.

```python
import firebase_admin
from firebase_admin import credentials, firestore

cred = credentials.Certificate('service-account-key.json')
firebase_admin.initialize_app(cred)

db = firestore.client()
```

## 5. Firestore CRUD Operations

CRUD stands for **Create, Read, Update, and Delete**.

| Operation | Firestore Method | Purpose |
|---|---|---|
| Create | `.add()` | Adds a new document |
| Read | `.stream()` | Retrieves documents |
| Filter | `.where()` | Retrieves matching documents |
| Update | `.update()` | Modifies document fields |
| Delete | `.delete()` | Removes a document |

### A. Create

```python
db.collection('tasks').add({
    'title': 'Send report',
    'status': 'pending'
})
```

### B. Read

```python
docs = db.collection('tasks').stream()

for task in docs:
    print(task.id, task.to_dict())
```

### C. Filter

```python
docs = db.collection('tasks').where(
    'status', '==', 'pending'
).stream()
```

### D. Update

```python
db.collection('tasks').document(doc_id).update({
    'status': 'completed'
})
```

### E. Delete

```python
db.collection('tasks').document(doc_id).delete()
```

## 6. Flask POST Endpoint with Firestore

The final practical combined Flask form handling with Firestore database storage.

### Important Concepts

- GET – Used to request a page or retrieve information.
- POST – Used to submit data to the server.
- `request.form` – Retrieves submitted HTML form values.
- `methods=['POST']` – Allows a route to handle POST requests.

### Example Workflow

1. User opens the registration page.
2. Flask renders `register-user.html`.
3. User submits the registration form.
4. Flask receives data through `request.form`.
5. Firebase Admin SDK saves the data in Firestore.
6. Flask renders a confirmation page.

**Example POST route:**

```python
@app.route('/save-user', methods=['POST'])
def save_user_in_db():
    user_data = {
        'name': request.form['name'],
        'email': request.form['email']
    }

    db.collection('users').add(user_data)

    return render_template(
        'home.html',
        name=user_data['name']
    )
```

## 7. Complete Flask & Firestore Workflow

```text
Browser / Client
       |
       | GET /
       v
Flask Application
       |
       v
Render Registration Form
       |
       | POST /save-user
       v
request.form
       |
       v
Firebase Admin SDK
       |
       v
Google Cloud Firestore
       |
       v
Save User Document
       |
       v
Render Confirmation Page
```

## Quick Revision

- Flask – Lightweight Python web framework.
- `@app.route()` – Defines application routes.
- `<name>` – Dynamic URL parameter.
- `request.args` – Reads GET query parameters.
- `jsonify()` – Returns JSON responses.
- `render_template()` – Renders HTML templates using Jinja2.
- Firestore – Cloud-based NoSQL document database.
- Firebase Admin SDK – Connects Python applications with Firebase.
- `.add()`, `.stream()`, `.where()`, `.update()`, `.delete()` – Firestore database operations.
- `request.form` – Reads submitted HTML form data.

**Key Learning:** Understood how Flask handles web requests and connects with Google Cloud Firestore to build cloud-integrated Python applications.
