# Notes App

A simple full-stack notes application for creating, viewing, updating, and deleting notes. The backend uses Node.js, Express, and PostgreSQL, while the frontend is built with HTML, CSS, and JavaScript.

## Features

- Create notes with a title and content
- View all notes
- Edit existing notes
- Delete notes
- PostgreSQL database storage
- RESTful API

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** PostgreSQL
- **Environment configuration:** dotenv

## Prerequisites

Before running the project, make sure you have:

- [Node.js](https://nodejs.org/) installed
- [PostgreSQL](https://www.postgresql.org/) installed and running
- `npm` available

## Installation

1. Clone the repository:

```bash
git clone https://github.com/sireeshaS56/notes-app.git
cd notes-app
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the project root:

```env
DB_USER=your_postgres_user
DB_HOST=localhost
DB_NAME=notes_app
DB_PASSWORD=your_postgres_password
DB_PORT=5432
PORT=5000
```

4. Create the PostgreSQL database and notes table:

```sql
CREATE DATABASE notes_app;

CREATE TABLE notes (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Running the Application

Start the server in normal mode:

```bash
npm start
```

Or start it with Nodemon for development:

```bash
npm run dev
```

Then open `http://localhost:5000` in your browser.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/notes` | Get all notes |
| `GET` | `/api/notes/:id` | Get a note by ID |
| `POST` | `/api/notes` | Create a new note |
| `PUT` | `/api/notes/:id` | Update an existing note |
| `DELETE` | `/api/notes/:id` | Delete a note |

## Example Request

Create a note:

```bash
curl -X POST http://localhost:5000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"title":"My First Note","content":"This is my note content."}'
```

## Project Structure

```text
notes-app/
├── public/
│   ├── index.html
│   ├── script.js
│   └── style.css
├── db.js
├── server.js
├── package.json
└── .gitignore
```

## License

This project does not currently specify a license.
