# Team Collaboration App (Starter Template)

A lightweight full-stack starter for a team collaboration app.

- Frontend: React + Vite + Tailwind
- Backend: Node.js + Express
- Database: MongoDB (Mongoose)
- Realtime: Socket.IO
- Auth: JWT

## Monorepo layout

```
team-collaboration-app/
  backend/
  frontend/
```

## Backend

1) Configure environment

Copy `backend/.env.example` to `backend/.env` and update values if needed.

```
PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/team_collab_app
JWT_SECRET=change_me
CLIENT_ORIGIN=http://localhost:5173
```

2) Install & run

```bash
cd backend
npm install
npm run dev
```

Backend runs on `http://localhost:4000`.

## Frontend

1) Environment

Create `frontend/.env` (optional). You can set the backend URL (default is http://localhost:4000):

```
VITE_API_URL=http://localhost:4000
```

2) Install & run

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`.

## Features

- Sign up, log in (JWT stored in localStorage)
- Create projects and view your projects
- Inside a project: create tasks, toggle completion
- Realtime updates for task create/update/delete across project members

## Notes

- Add members to a project via POST `/api/projects/:id/members` with `{ userId }` (basic path included; UI not implemented in this starter).
- Tailwind is preconfigured with minimal utility classes.

## Scripts

- Backend: `npm run dev` (nodemon), `npm start`
- Frontend: `npm run dev`, `npm run build`, `npm run preview`

## Production

- Configure CORS, secure JWT secret, and deploy MongoDB. Build the frontend and serve it statically or behind a reverse proxy with the backend.