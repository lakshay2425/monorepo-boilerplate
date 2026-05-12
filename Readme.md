# Dockerized Monorepo Project Boilerplate

A full-stack, Dockerized monorepo project boilerplate.

## Project Structure

```
dockerized_Monorepo_project_boilerplate/
├── Docker/                        # Docker Compose files
│   ├── compose.yml                # Production stack
│   └── compose.dev.yml            # Development stack (hot reload)
├── backend/                       # Express + TypeScript API
│   ├── Docker/
│   │   ├── Dockerfile             # Multi-stage production build
│   │   ├── Dockerfile.dev         # Development image
│   │   └── entrypoint.sh          # Env injection on startup
│   ├── src/
│   │   ├── app.ts                 # Express app setup & routes
│   │   └── server.ts              # Server entry point
│   ├── package.json
│   └── tsconfig.json
├── frontend/                      # React + Vite SPA
│   ├── Docker/
│   │   ├── Dockerfile             # Multi-stage production build (serve)
│   │   ├── Dockerfile.dev         # Development image (Vite dev server)
│   │   └── entrypoint.sh
│   ├── src/
│   │   ├── main.tsx               # React entry point
│   │   ├── App.tsx                # Root component
│   │   ├── components/            # Reusable UI components
│   │   └── service/               # API service layer
│   ├── public/
│   ├── package.json
│   ├── vite.config.ts
│   └── tsconfig.json
├── .env                           # Root environment variables
├── .env.sample                    # Environment variable template
├── .gitignore
└── .dockerignore
```

## Tech Stack

| Layer    | Technology                                      |
|----------|-------------------------------------------------|
| Frontend | React 19, Vite, TypeScript, TailwindCSS 4, React Router 7, TanStack Query |
| Backend  | Node.js, Express 5, TypeScript, Mongoose, Zod   |
| Database | MongoDB 7                                       |
| Auth     | JWT, bcrypt, Google OAuth2 (googleapis)         |
| Infra    | Docker, Docker Compose                          |

## Prerequisites

- [Docker](https://www.docker.com/) & Docker Compose
- [Node.js](https://nodejs.org/) 20+ (for local development without Docker)

## Environment Variables

Copy the sample env file and fill in the required values:

```bash
cp .env.sample .env
```

Required variables:

| Variable                       | Description                      | Default    |
|--------------------------------|----------------------------------|------------|
| `MONGO_PORT`                   | MongoDB host port                | `27017`    |
| `MONGO_INITDB_ROOT_USERNAME`   | MongoDB root user                | —          |
| `MONGO_INITDB_ROOT_PASSWORD`   | MongoDB root password            | —          |
| `BACKEND_PORT`                 | Backend API port                 | `3000`     |
| `FRONTEND_PORT`                | Frontend dev server / serve port | `5173`     |

Backend-specific variables are placed in `backend/.env.development` or `backend/.env.production` depending on the environment.

## Getting Started

### Development (with Docker)

Build and start all services with hot reload:

```bash
docker compose -f Docker/compose.dev.yml build
docker compose -f Docker/compose.dev.yml up -d
```

This starts:

- **MongoDB** on `localhost:27017`
- **Backend** (Express) on `localhost:3000` — source mounted for live reload via `tsx watch`
- **Frontend** (Vite dev server) on `localhost:5173` — source mounted for HMR

Stop the stack:

```bash
docker compose -f Docker/compose.dev.yml down
```

To also remove volumes (resets the database):

```bash
docker compose -f Docker/compose.dev.yml down -v
```

### Development (without Docker)

**Backend:**

```bash
cd backend
npm install
npm run dev       # starts tsx watch on port 3000
```

**Frontend:**

```bash
cd frontend
npm install
npm run dev       # starts Vite dev server on port 5173
```

### Production

```bash
docker compose -f Docker/compose.yml build
docker compose -f Docker/compose.yml up -d
```

The production stack uses multi-stage Docker builds:

- **Backend**: Compiles TypeScript with `tsc`, runs the compiled output
- **Frontend**: Builds with Vite, serves static files via `serve` on port 5173

## Available Scripts

### Backend

| Script    | Command                                               | Description                        |
|-----------|-------------------------------------------------------|------------------------------------|
| `dev`     | `tsx watch --env-file=.env.development ./src/server.ts` | Start dev server with hot reload  |
| `build`   | `tsc`                                                 | Compile TypeScript to `dist/`     |

### Frontend

| Script    | Command            | Description                        |
|-----------|--------------------|------------------------------------|
| `dev`     | `vite`             | Start Vite dev server              |
| `build`   | `tsc -b && vite build` | Type-check & build for production |
| `preview` | `vite preview`     | Preview production build locally   |
| `lint`    | `eslint .`         | Run ESLint                         |

## Health Checks

Both compose files include health checks for each service:

- **Database**: `mongosh` ping via admin command
- **Backend**: HTTP `GET /health` endpoint (returns `{ ok: true }`)
- **Frontend**: Depends on backend being healthy before starting

## Docker Image Details

| Service  | Base Image         | Dev Port | Prod Port |
|----------|--------------------|----------|-----------|
| Database | `mongo:7`          | 27017    | 27017     |
| Backend  | `node:24` / `node:24-alpine` | 3000 | 3000  |
| Frontend | `node:24` / `node:24-alpine` | 5173 | 5173  |
