# Taskboard

A task management UI — sign in, drag tasks across a kanban board, and manage them through modals. Built with React 19 + Vite, and pairs with the `task-manager-api` backend.

## Tech Stack

- **React 19** — UI library
- **Vite** — build tool / dev server
- **React Router v7** — client-side routing (protected + public-only routes)
- **TanStack Query v5** — server state (tasks), caching, and optimistic updates
- **Zustand** — client state (auth session, modal/dialog visibility), persisted to `localStorage`
- **@dnd-kit/core** + **@dnd-kit/sortable** — drag-and-drop, including reordering columns and cards
- **Axios** — HTTP client with a centralized instance (auth header injection, response unwrapping, 401 handling)
- **Tailwind CSS v4** — styling, via a small custom design-token theme (see `src/index.css`)
- **react-hot-toast** — success/error notifications
- **lucide-react** — icons

## Getting Started

```bash
npm install
cp .env.example .env   # defaults already point at http://localhost:3200/api
npm run dev
```

The app runs at **http://localhost:3080** (see `vite.config.js`). Make sure the `task-manager-api` backend is running first (default port 3200) — the board has nothing to show without it.

## Folder Structure

```
src/
├── api/                    # A single axios instance: baseURL, auth header
│   └── axiosClient.js         injection, response unwrapping, 401 → logout
├── services/                # Dedicated API-call modules, one per resource
│   ├── authService.js         # register / login / getMe
│   └── taskService.js         # task CRUD
├── assets/                 # Static media
├── components/
│   ├── common/              # Generic, reusable UI (Button, Input, Modal, Badge, ...)
│   ├── layout/               # App shell pieces (Header, MainLayout, route guards)
│   └── tasks/                 # Task-domain UI (TaskBoard, TaskCard, TaskFormModal, ...)
├── config/                  # Third-party library configuration (React Query client + query keys)
├── constants/                # Route paths, task status/priority metadata, API endpoint paths
├── hooks/                     # Reusable hooks (useAuth, useTasks, useDebounce)
├── pages/                      # Route-level page components (one folder per page)
├── routes/                     # AppRouter.jsx — all route definitions
├── store/                       # Zustand stores (authStore, taskUIStore)
└── utils/                        # Pure helper functions (dates, classnames, initials)
```

### Conventions

- Every component lives in its own folder with an `index.js` barrel export,
  so imports stay clean: `import Button from "@/components/common/Button"`.
- Use the `@/` path alias (configured in `vite.config.js` and `jsconfig.json`)
  instead of relative `../../../` imports.
- `api/` only holds the shared axios instance — actual endpoint calls live in
  `services/`, one dedicated file per resource (`authService`, `taskService`).
  Hooks call the service, never axios directly.
- Server state (tasks, auth mutations) belongs in TanStack Query. Client-only
  state (the logged-in session, which modal is open) belongs in Zustand.
- The backend always responds `{ success, message, body, error }` — the axios
  response interceptor unwraps `body` once, so every service function and
  every React Query hook just deals with plain data.
- New pages: add the component under `src/pages/`, register the route in
  `src/routes/AppRouter.jsx`, and its path in `src/constants/routePaths.js`.

## Features

- **Auth** — register / login / logout, JWT persisted in `localStorage` via Zustand,
  attached to every request automatically. A 401 response anywhere logs the person
  out and redirects to `/login`.
- **User-defined columns** — the board has no fixed statuses; each person creates
  their own columns (e.g. "Queued", "In Review", "Blocked"). A persistent
  "Add column" button lives in the filter bar so it's reachable without scrolling,
  even once the board has more columns than fit on screen; a matching "+" tile at
  the end of the board offers the same action once you're already scrolled there.
- **Board** — one column per user-defined column, fetched from the server and
  rendered in order. Fetches all of a user's tasks and groups them client-side.
- **Full drag-and-drop reordering** — columns can be dragged to reorder the board
  (via a grip handle that appears on hover), and cards can be dragged both within
  a column (to reorder) and across columns (to move). The whole card is also the
  click target for editing; dnd-kit tells a real drag apart from a plain click by
  requiring a small pointer-movement threshold before a drag starts. Every drag
  updates the board instantly and persists the new order/column in the background.
- **Create / edit / delete** — a shared modal handles both create and edit, with a
  column picker; delete asks for confirmation first and soft-deletes on the
  backend. Deleting a column asks for confirmation too, since it cascades to every
  task still inside it.
- **Filters** — debounced search (title/description) and a priority filter, both
  applied across the whole board.

## Design

The visual direction is a bright "mission console" — status colors act as signal
lights (slate = queued, blue = active, green = done) instead of a single accent
doing everything. Tokens live in `src/index.css` under `@theme`.

## Environment Variables

| Variable              | Default                          | Description                  |
|------------------------|-----------------------------------|-------------------------------|
| `VITE_API_BASE_URL`    | `http://localhost:3200/api`      | Base URL of the backend API   |
