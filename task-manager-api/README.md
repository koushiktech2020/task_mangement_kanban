# Task Management API

A Task Management REST API built with Node.js, Express and TypeScript. Connects to a local MongoDB via Mongoose, with full CRUD support and JWT-based authentication.

## Tech Stack

- Node.js
- Express.js
- TypeScript
- MongoDB (local) + Mongoose
- JWT (jsonwebtoken) + bcryptjs for authentication
- **Zod** for route-level request validation
- CORS, Morgan (logger), Dotenv

## Prerequisites

- Node.js (v18+ recommended)
- MongoDB installed locally and running (default: `mongodb://127.0.0.1:27017`)

## Setup

```bash
# 1. Extract the zip and go inside the folder
cd task-manager-api

# 2. Install dependencies
npm i

# 3. A .env file is already included (PORT=3200, MONGO_URI, JWT_SECRET, JWT_EXPIRES_IN)
#    Make sure to replace JWT_SECRET with a long random string before deploying to production

# 4. Run in development mode (with auto-reload)
npm run dev

# or build for production
npm run build
npm start
```

The server will start at: **http://localhost:3200**

## Project Structure

```
task-manager-api/
├── src/
│   ├── config/
│   │   └── db.ts                 # MongoDB connection
│   ├── controllers/
│   │   ├── auth.controller.ts    # register / login / me
│   │   └── task.controller.ts    # Task CRUD (req/res only)
│   ├── middlewares/
│   │   ├── auth.middleware.ts    # JWT verification (route-level guard)
│   │   ├── validate.middleware.ts# Generic Zod validation middleware (route-level)
│   │   └── errorHandler.ts       # Global error + 404 handler
│   ├── models/
│   │   ├── user.model.ts         # User schema (password hashing via pre-save hook)
│   │   └── task.model.ts         # Task schema (owned by a user, soft-delete support)
│   ├── routes/
│   │   ├── auth.routes.ts        # /api/auth routes
│   │   └── task.routes.ts        # /api/tasks routes (authMiddleware applied here)
│   ├── services/
│   │   ├── auth.service.ts       # Auth business logic (dedicated to auth.controller)
│   │   └── task.service.ts       # Task business logic (dedicated to task.controller)
│   ├── types/
│   │   ├── express/index.d.ts    # Augments Express Request with `user`
│   │   ├── task.types.ts         # Task interfaces/enums/DTOs
│   │   └── user.types.ts         # User interfaces/DTOs/JWT payload
│   ├── utils/
│   │   ├── apiResponse.ts        # Standard response wrapper
│   │   ├── ApiError.ts           # Custom error class
│   │   ├── asyncHandler.ts       # try-catch wrapper for async routes
│   │   └── jwt.ts                # signToken / verifyToken helpers
│   ├── schemas/
│   │   ├── auth.schema.ts        # Zod schemas: register / login (.strict())
│   │   └── task.schema.ts        # Zod schemas: create / update / query / id param (.strict())
│   ├── messages/
│   │   ├── validation.messages.ts# Centralized validation error strings
│   │   └── response.messages.ts  # Centralized success/error response strings
│   ├── app.ts                    # Express app config
│   └── index.ts                  # Entry point
├── .env
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## Authentication

JWT-based. The token must be sent in the `Authorization` header as `Bearer <token>`. **All checks happen at the route level** — `task.routes.ts` has `router.use(authMiddleware)` applied, so every route under `/api/tasks` is blocked without a valid token. Each user can only CRUD their own tasks (ownership is enforced via the `user` field on the Task schema).

### 1. Register
`POST /api/auth/register`

```json
{
  "name": "Koushik",
  "email": "koushik@example.com",
  "password": "secret123"
}
```

The response includes both `user` and `token`.

### 2. Login
`POST /api/auth/login`

```json
{
  "email": "koushik@example.com",
  "password": "secret123"
}
```

### 3. Get Current User
`GET /api/auth/me`
Header: `Authorization: Bearer <token>`

## Request Validation (Zod)

All input is validated **at the route level** — via the `validate(schema)` middleware, before it ever reaches the controller. It can validate body, query, or params:

```ts
router.post("/", validate(createTaskSchema), createTask);
router.get("/", validate(getAllTasksQuerySchema, "query"), getAllTasks);
router.get("/:id", validate(taskIdParamSchema, "params"), getTaskById);
```

Schemas live in `src/schemas/`, and all validation messages are centralized in `src/messages/validation.messages.ts` — the schema files only reference constants from there (e.g. `VALIDATION_MESSAGES.TITLE_REQUIRED`), so no message is duplicated and everything can be updated from one place. Similarly, every controller/service response message comes from `src/messages/response.messages.ts`.

Every schema uses **`.strict()`** — meaning any field that isn't explicitly defined is not silently dropped; it triggers a `400` error instead:

```json
// POST /api/auth/register — sent with an extra "test" field
{
  "success": false,
  "message": ": Unrecognized key: \"test\""
}
```

For a regular validation failure (missing/invalid field), all error messages come back together in one `400` response:

```json
{
  "success": false,
  "message": "title: Title is required, dueDate: dueDate must be a valid date"
}
```

Fields like `dueDate` are coerced right in the schema (string → Date), so no manual parsing is needed in the controller/service.

## Column Model

Columns are user-defined board lanes (e.g. "Queued", "In Review", "Blocked") — there's no fixed status enum anymore. Every task belongs to one of the logged-in user's own columns.

| Field       | Type          | Required | Default   | Notes                                          |
|-------------|---------------|----------|-----------|--------------------------------------------------|
| user        | ObjectId (ref)| ✅ (auto)| -         | set from the token, never sent in the request body |
| name        | String        | ✅       | -         | max 50 chars                                    |
| color       | String        | ❌       | auto      | hex color, auto-assigned from a rotating palette if omitted |
| order       | Number        | auto     | -         | display order; new columns append to the end    |
| createdAt   | Date          | auto     | -         | -                                                |
| updatedAt   | Date          | auto     | -         | -                                                |

Deleting a column (`DELETE /api/columns/:id`) also soft-deletes every task still under it — a task can't be left pointing at a column that no longer exists.

## Task Model

| Field       | Type          | Required | Default   | Notes                                          |
|-------------|---------------|----------|-----------|--------------------------------------------------|
| user        | ObjectId (ref)| ✅ (auto)| -         | set from the token, never sent in the request body |
| column      | ObjectId (ref)| ✅       | -         | must be one of the logged-in user's own columns |
| title       | String        | ✅       | -         | max 150 chars                                   |
| description | String        | ❌       | ""        | max 1000 chars                                  |
| priority    | String        | ❌       | medium    | `low` \| `medium` \| `high`                     |
| dueDate     | Date          | ❌       | null      | ISO date string                                 |
| order       | Number        | auto     | appended  | position within its column, for drag-to-reorder |
| isDeleted   | Boolean       | auto     | false     | soft-delete flag, hidden from normal reads      |
| deletedAt   | Date          | auto     | null      | set when the task is soft-deleted               |
| createdAt   | Date          | auto     | -         | -                                                |
| updatedAt   | Date          | auto     | -         | -                                                |

`DELETE /api/tasks/:id` does not remove the document — it only sets `isDeleted: true` and `deletedAt`. The model has a query middleware that automatically excludes soft-deleted tasks from every `find`/`findOne`/`findOneAndUpdate`, so all other endpoints work as normal without needing to filter `isDeleted: false` manually anywhere.

## API Endpoints

Base URL: `http://localhost:3200`

Every endpoint below requires the header: `Authorization: Bearer <token>`

### Columns

#### 1. Create Column
`POST /api/columns`

```json
{
  "name": "In Review"
}
```

`color` is optional — omit it and one gets auto-assigned from a rotating palette.

#### 2. Get All Columns
`GET /api/columns`

Response body: `{ columns: [...], count: number }`, ordered by `order`.

#### 3. Update Column
`PATCH /api/columns/:id`

```json
{
  "name": "Blocked",
  "order": 2
}
```

#### 4. Delete Column
`DELETE /api/columns/:id`

Cascades: every task still in this column is soft-deleted too.

### Tasks

#### 1. Create Task
`POST /api/tasks`

```json
{
  "title": "Finish Raya dashboard",
  "description": "Add revenue trend chart",
  "column": "64f1a2b3c4d5e6f7a8b9c0aa",
  "priority": "high",
  "dueDate": "2026-07-20"
}
```

`column` must be the id of one of the logged-in user's own columns — the server verifies ownership before saving.

#### 2. Get All Tasks (filter + pagination, own tasks only)
`GET /api/tasks?column=64f1a2b3c4d5e6f7a8b9c0aa&priority=high&search=dashboard&page=1&limit=10`

Response body: `{ tasks: [...], count: number }` — `count` is the total number of matching tasks (not just the current page).

#### 3. Get Single Task
`GET /api/tasks/:id`

#### 4. Update Task
`PATCH /api/tasks/:id`

```json
{
  "column": "64f1a2b3c4d5e6f7a8b9c0bb"
}
```

At least one field is required; only the fields you send get updated. Moving a task to a different column (e.g. via drag-and-drop on the board) is just a `column` update — the new column's ownership is re-verified the same way as on create.

#### 5. Delete Task (soft delete)
`DELETE /api/tasks/:id`

## Response Format

Every response follows a standard structure (**`body`** instead of `data`), and Mongoose's `_id`/`__v` are replaced with a clean `id` field:

```json
{
  "success": true,
  "message": "Task created successfully",
  "body": {
    "id": "64f1a2b3c4d5e6f7a8b9c0d1",
    "user": "64f1a2b3c4d5e6f7a8b9c0d0",
    "column": "64f1a2b3c4d5e6f7a8b9c0aa",
    "title": "Finish Raya dashboard",
    "priority": "high",
    "isDeleted": false,
    "createdAt": "2026-07-16T10:00:00.000Z",
    "updatedAt": "2026-07-16T10:00:00.000Z"
  }
}
```

On error:

```json
{
  "success": false,
  "message": "Task not found",
  "error": "..."
}
```

## Notes

- To change the port, update the `PORT` variable in `.env`.
- To use MongoDB Atlas or any other remote DB, just update `MONGO_URI` — no other code changes are needed.
- Before deploying to production, make sure to replace `JWT_SECRET` in `.env` with a strong random string.
