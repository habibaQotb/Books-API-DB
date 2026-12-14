# Books REST API

A REST API built with Node.js, Express, and MongoDB (via Mongoose) that manages a collection of books on port 5000 for CSE343 Lab 9.

## Features
- Read all books or fetch a single book by its MongoDB `_id`
- Add a new book with automatic MongoDB `_id` assignment and input validation (`title` and `author` required)
- Delete an existing book by `_id`
- Persistent data storage in MongoDB Atlas using Mongoose (`{ strict: false }` schema)
- JSON request body parsing via `express.json()`

## Getting Started

### Prerequisites
- Node.js (which includes npm)
- A MongoDB Atlas cluster connection string

### Installation & Running
1. Clone the repository
   ```bash
   git clone [https://github.com/habibaQotb/Books-API.git](https://github.com/habibaQotb/Books-API.git)
    ```
2. Navigate to the project directory
    ```bash
    cd Books-API
    ```
3. Install dependencies (`express` and `mongoose`)
    ```bash
    npm install
    ```
4. Copy `.env.example` to `.env`, set `MONGODB_URI` to your MongoDB connection string, and ensure `models/BooksSchema.js` is present.
5. Start the server
    ```bash
    node app.js
    ```
Or, to auto-restart on file changes:
    ```bash
    npm run dev
    ```
The server listens at `http://localhost:5000`.

## Project Structure

```text
Books-API/
├── models/
│   └── BooksSchema.js
├── app.js
└── package.json

```

## Endpoints

* `GET /books`: Returns all books stored in MongoDB (`200 OK`).
* `GET /books/:id`: Returns the book matching the MongoDB `_id` (`200 OK`), or `{ "error": "Book not found" }` (`404 Not Found`).
* `POST /books`: Creates a book document from a JSON body containing `title` and `author` (`year` is optional). MongoDB automatically generates `_id` and sets `available: true` (`201 Created`), or returns `{ "error": "Title and author are required" }` (`400 Bad Request`) if either required field is missing.
* `DELETE /books/:id`: Removes the book matching the MongoDB `_id` and returns `{ "message": "Book deleted" }` (`200 OK`), or `{ "error": "Book not found" }` (`404 Not Found`).

## Example Requests

* **Get all books:**
`GET http://localhost:5000/books`
* **Get book by ID:**
`GET http://localhost:5000/books/<book_id>`
* **Create a book:**
`POST http://localhost:5000/books` with `Content-Type: application/json`
```json
{
  "title": "Brave New World",
  "author": "Aldous Huxley",
  "year": 1932
}

```


* **Delete a book:**
`DELETE http://localhost:5000/books/<book_id>`