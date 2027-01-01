# NotesApp

A simple notes app built with React, Express and MongoDB.

## Features

- Add, edit and delete notes
- Search notes by title or content
- Sort notes by newest, oldest or title
- Dark and light mode, remembered after a refresh
- Settings for theme, sort order, delete confirmation and deleting all notes
- Not found page for wrong links

## Tech stack

- **Frontend:** React, Vite, TanStack Router, Zod
- **Backend:** Node.js, Express, Mongoose, Zod
- **Database:** MongoDB

## Run it on your computer

You need Node.js and a MongoDB database, such as a free MongoDB Atlas cluster.

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
```

Open `.env` and set `MONGO_URI` to your MongoDB connection string. If you use
Atlas, also add your IP address under **Network Access**. Then start the server:

```bash
npm run dev
```

The backend runs on http://localhost:4000.

### 2. Frontend

In a second terminal:

```bash
cd frontend/client
npm install
npm run dev
```

Open http://localhost:5173.

## API

| Method | Address          | Action        |
| ------ | ---------------- | ------------- |
| GET    | `/api/health`    | Check server  |
| GET    | `/api/notes`     | Get all notes |
| POST   | `/api/notes`     | Add a note    |
| PUT    | `/api/notes/:id` | Edit a note   |
| DELETE | `/api/notes/:id` | Delete a note |

## Note

This is a practice project. It has no login, so everyone using the same backend
can see, edit and delete the same notes.
