# MERN Notes App with Redis Rate Limitter

  ![enter image description here](https://github.com/lmadhuranga/MERN-Notes-App-with-Redis-Rate-Limitter/blob/main/screenshots/Screenshot-list.png?raw=true)

## Overview

- Full-stack notes app built with React + Vite on the frontend and Express + MongoDB on the backend.

- REST API under `/api/notes` supports CRUD; UI handles listing, creating, viewing, and deleting notes.

- Upstash Redis provides server-side rate limiting; client-side toasts surface feedback for errors and limits.

- Data persists in MongoDB via Mongoose (`backend/src/models/Note.js`).

## High-Level Flow

- Browser runs Vite-built React app (`frontend/src`) using React Router for pages (`/`, `/create`, `/note/:id`).

- API client (`frontend/src/libs/axios.js`) targets `http://localhost:3000/api`.

- Express server (`backend/src/server.js`) exposes `/api/notes` routes, applies JSON parsing, CORS, and rate limiting middleware.

- Data persists in MongoDB via Mongoose (`backend/src/models/Note.js`).

  

## Frontend (React 19 + Tailwind/DaisyUI)

- Routing: `src/App.jsx` wires `HomePage`, `CreatePage`, `NoteDetailsPage`.

- Data fetch/create/delete through `api` Axios instance; optimistic UI via local state updates.

- UX: `react-hot-toast` for success/error, `LoaderIconCmp` for loading states, rate-limit banner when HTTP 429 is detected.

- Styling: Tailwind v4 with DaisyUI components; radial gradient background defined in `App.jsx`.

  

## Backend (Express 5 + MongoDB)

- Entry: `backend/src/server.js` loads env, connects DB, mounts middleware, and starts server on `PORT` (default 3000).

- Middleware: CORS restricted to `http://localhost:5173`, `express.json`, and a global rate limiter (`src/middleware/rateLimiter.js`).

- Rate limiting: Upstash `@upstash/ratelimit` sliding window (10 requests / 20s) using a single key (`my-limit-key`); returns HTTP 429 when exceeded.

- Data model: `Note` schema (`title`, `content`, timestamps) in `src/models/Note.js`.

- Routes/controllers: `src/routes/noteRouter.js` -> `getAllNotes`, `getNoteById`, `createNote`, `updateNote`, `deleteNote` in `src/controllers/notesController.js`.

  

## API Surface (`/api/notes`)

-  `GET /api/notes` – list notes (newest first).

-  `GET /api/notes/:id` – fetch a single note.

-  `POST /api/notes` – create note `{ title, content }`.

-  `PUT /api/notes/:id` – update note `{ title, content }`.

-  `DELETE /api/notes/:id` – delete note.

  

## Local Development

1) Backend

-  `cd backend && npm install`

- Create `.env`:

```

PORT=3000

MONGODB_URI=mongodb://localhost:27017/notes_app

UPSTASH_REDIS_REST_URL=... # from Upstash

UPSTASH_REDIS_REST_TOKEN=... # from Upstash

```

-  `npm run dev` (nodemon) or `npm start`.

2) Frontend

-  `cd frontend && npm install`

-  `npm run dev` (Vite on 5173). Ensure `api` baseURL matches backend host/port.

  

## Notable Behaviors

- Rate-limit responses are surfaced to users with toast/banners; HTTP 429 short-circuits requests.

- Basic delete confirmation via `window.confirm` on both list and detail pages.

- Update route exists on the server but no edit UI is wired yet.


# Screenshots

### List Page
![enter image description here](https://github.com/lmadhuranga/MERN-Notes-App-with-Redis-Rate-Limitter/blob/main/screenshots/Screenshot-list.png?raw=true)

### Create Page
![enter image description here](https://github.com/lmadhuranga/MERN-Notes-App-with-Redis-Rate-Limitter/blob/main/screenshots/Screenshot-new.png?raw=true)

### Details Page
![enter image description here](https://github.com/lmadhuranga/MERN-Notes-App-with-Redis-Rate-Limitter/blob/main/screenshots/Screenshot-details.png?raw=true)