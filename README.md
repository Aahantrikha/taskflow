# TaskFlow — Team Task Manager

TaskFlow is a role-based project and task management prototype. It includes projects, assigned tasks, team roles, review remarks, attendance punch in/out, dashboard summaries, and account/profile flows.

## Architecture

- **Frontend:** React 19, TypeScript, Vite 7, React Router, Tailwind CSS, Zustand, Framer Motion, and Recharts.
- **Backend:** Node.js, Express 4, TypeScript, Prisma 5, and PostgreSQL.
- **Authentication:** JWT bearer tokens with role checks in backend middleware.

The root directory contains the Vite frontend. The Express API and Prisma schema are in `server/`.

## Roles

The schema defines four roles: `admin`, `project_lead`, `quality_reviewer`, and `tasker`. The frontend uses role-aware views/actions; backend middleware restricts some operations to admins and project leads.

## Run locally

Prerequisites: Node.js 18 or later, npm, and PostgreSQL.

### 1. Configure and start the backend

From the repository root:

```bash
cd server
npm install
```

Create `server/.env` with your local database URL, a unique JWT secret, and the local frontend origin:

```env
DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/taskflow
JWT_SECRET=SET_A_LONG_UNIQUE_LOCAL_SECRET
PORT=4000
FRONTEND_URL=http://localhost:3000
```

The root `.env.example` is for the frontend and does not provide the backend variables. Apply migrations and start the API:

```bash
npx prisma migrate dev
npm run dev
```

The API defaults to `http://localhost:4000` and exposes `GET /health`.

### 2. Configure and start the frontend

In a second terminal, from the repository root:

```bash
npm install
```

Set the root `.env` variable so the client reaches the backend:

```env
VITE_API_URL=http://localhost:4000
```

Then run:

```bash
npm run dev
```

Vite uses port 3000. Open `http://localhost:3000`.

## API areas

The API mounts authentication, projects, tasks, users, dashboard, remarks, and attendance routes under `/api`. See `server/src/index.ts` and `server/src/routes/` for the current route definitions.

## Development commands

Frontend commands from the repository root:

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

Backend commands from `server/`:

```bash
npm run dev
npm run build
npm run start
npm run db:migrate
npm run db:push
npm run db:seed
```

No test script is defined in the backend package. No tests were run as part of this documentation review.

## Seed data warning

`server/src/seed.ts` clears existing activities, tasks, project memberships, projects, and users before creating demo users with a shared, publicly known password. Run the seed only against a disposable local database. Do not run it against a database with data you need to keep, and do not use its demo accounts in a deployed environment. Those credentials were published in the old README and in source; rotate them if they were ever used for a real deployment.

## Deployment status

The README previously linked to `https://taskflow-production-d1fe.up.railway.app` as a live application. On 2026-12-13 that URL returned HTTP 404 at both the root and `/api/health`. No working frontend or backend deployment was verified. Railway configuration files are present, but hosting status and end-to-end behavior are not established.

## Security note

The auth route and middleware use a hard-coded fallback JWT signing secret when `JWT_SECRET` is missing. Set a unique secret, and replace/remove the fallback in source before deploying. The code change is outside this documentation-only PR.

## License

No root `LICENSE` file was found in this checkout. Confirm the intended license before redistribution.
