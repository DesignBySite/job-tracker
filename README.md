# Job Tracker

Bare-bones full-stack job tracker app.

## Stack

- Frontend: React + Vite
- Backend: Node.js + Express
- Database: PostgreSQL

## Quick start

1. Start Postgres:
   ```bash
   docker compose up -d
   ```
   (If you don't have Docker, install PostgreSQL locally and run `backend/init.sql` to create the `jobs` table.)

2. Start the backend:
   ```bash
   cd backend
   npm install
   cp .env.example .env   # already created; edit if needed
   npm run dev
   ```

3. Start the frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. Open the Vite URL (usually http://localhost:5173) and check that the status shows "DB: connected".

## API endpoints

- `GET  /health`      – server + DB health check
- `GET  /api/jobs`    – list all jobs
- `POST /api/jobs`    – create a job (`company`, `title`, `status`, `url`, `notes`)
