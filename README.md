# Zahran

A tiny full-stack TypeScript **task board**, used as a runnable starter for the
Zahran project and its Cursor Cloud Agent development environment.

- **Server** — Express + TypeScript REST API (in-memory todo store) on port `3001`.
- **Client** — Vite + React + TypeScript UI on port `5173`, proxying `/api` to the server.

## Prerequisites

- Node.js `>= 20` (developed against Node 22)
- npm `>= 10`

## Getting started

```bash
npm install          # installs all workspaces (server + client)
npm run dev          # runs the API and the web client together
```

Then open http://localhost:5173.

You can also run the services individually:

```bash
npm run dev:server   # API only  -> http://localhost:3001
npm run dev:client   # web only  -> http://localhost:5173
```

## Useful commands

| Command | Description |
| --- | --- |
| `npm run dev` | Run the API and web client together (watch mode). |
| `npm run build` | Type-check and build both workspaces. |
| `npm run typecheck` | Type-check both workspaces without emitting. |
| `npm test` | Run the server test suite (Vitest + Supertest). |

## API

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check. |
| `GET` | `/api/todos` | List todos. |
| `POST` | `/api/todos` | Create a todo (`{ "title": string }`). |
| `PATCH` | `/api/todos/:id` | Update a todo (`{ "title"?, "done"? }`). |
| `DELETE` | `/api/todos/:id` | Delete a todo. |

## Project layout

```
.
├── client/          # Vite + React + TypeScript front-end
├── server/          # Express + TypeScript API + Vitest tests
├── package.json     # npm workspaces + top-level scripts
└── .cursor/         # Cloud Agent environment configuration
```
