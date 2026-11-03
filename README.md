# Taskboard

A full-stack kanban task manager. Sign up, drag tasks across a board (Queued
→ In Progress → Done), and track priority and due dates.

This repo has two independent projects:

| Folder                                    | What it is                          | Stack                                  |
|--------------------------------------------|--------------------------------------|------------------------------------------|
| [`task-manager-api`](./task-manager-api)   | REST API — auth, task CRUD           | Node.js, Express, TypeScript, MongoDB   |
| [`task-manager-ui`](./task-manager-ui)     | Frontend — the kanban board itself   | React 19, Vite, Tailwind CSS v4         |

Each folder has its own detailed README (endpoints, folder structure,
conventions, env variables). This one is just the map.

## Quick Start

You need both running at once — the UI has nothing to show without the API.

**1. Start MongoDB locally** (default: `mongodb://127.0.0.1:27017`)

**2. Backend** — runs on `http://localhost:3200`

```bash
cd task-manager-api
npm install
# .env is already included; replace JWT_SECRET before deploying
npm run dev
```

**3. Frontend** — runs on `http://localhost:3080`, in a separate terminal

```bash
cd task-manager-ui
npm install
cp .env.example .env   # already points at http://localhost:3200/api
npm run dev
```

**4. Open** `http://localhost:3080`, create an account, and start dragging
tasks around.

## Root Commands

Run these from the repo root. The root `package.json` only forwards to the
two projects — it has no dependencies or `node_modules` of its own.

| Command               | What it does                                      |
|-----------------------|---------------------------------------------------|
| `npm run install:all` | Install dependencies in both API and UI           |
| `npm run dev`         | Start API (3200) and UI (3080) together           |
| `npm run build`       | Build API, then UI                                |

Per-project variants: `install:api`, `install:ui`, `dev:api`, `dev:ui`,
`build:api`, `build:ui`.

## Repo Layout

```
task_mangement/
├── package.json          # Root commands only (install / dev / build)
├── scripts/dev.js        # Starts API + UI together for `npm run dev`
├── task-manager-api/     # Backend — see its own README for API docs
└── task-manager-ui/      # Frontend — see its own README for architecture
```

## Notes

- The two projects are decoupled — the UI only talks to the API over HTTP
  (`VITE_API_BASE_URL`), so either one can be deployed independently
  (e.g. API on Render, UI on Vercel — just set the root directory for each
  deploy to point at the right folder).
- Neither `.env` file is committed; both `.gitignore`s already exclude it.
  Copy the matching `.env.example` in each folder to get started.
