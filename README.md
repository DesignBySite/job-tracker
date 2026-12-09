# Job Tracker

A simple full-stack app for tracking job applications. I built this as a deliberate practice project to refresh React, Node/Express, and PostgreSQL skills.

## Stack

- Frontend: React + TypeScript + Vite
- Backend: Node.js + Express
- Database: PostgreSQL

## Current status

| Feature | Status |
|--------|--------|
| Project scaffold with Vite + Express | Done |
| Dockerized Postgres database | Done |
| Backend health check (`GET /health`) | Done |
| TypeScript migration of the frontend | Done |
| Controlled add-job form (`Form.tsx`) | In progress |
| `POST /api/jobs` to insert a job | TODO (stripped to 501 placeholder) |
| `GET /api/jobs` to list jobs | TODO (stripped to 501 placeholder) |
| Render job list on the frontend | TODO |

## Quick start

1. Start Postgres:
   ```bash
   docker compose up -d
   ```
   If you don't have Docker, install PostgreSQL locally, create a `jobtracker` database, and run `backend/init.sql` to create the `jobs` table.

2. Start the backend:
   ```bash
   cd backend
   npm install
   cp .env.example .env   # already present; edit credentials if needed
   npm run dev
   ```

3. Start the frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. Open the Vite URL (usually http://localhost:5173) and check that the status shows **DB: connected**.

## API endpoints

- `GET  /health`      – server + DB health check
- `GET  /api/jobs`    – list all jobs (TODO)
- `POST /api/jobs`    – create a job (TODO)

Expected request body for `POST /api/jobs`:

```json
{
  "company": "Example Corp",
  "title": "Frontend Engineer",
  "status": "applied",
  "url": "https://example.com/job/123",
  "notes": "Applied via referral"
}
```

## Why this exists

This project is intentionally stripped back. I removed the original `GET` and `POST` implementations, plus most of the frontend UI, so I can re-implement them from scratch and relearn the wiring end-to-end.
