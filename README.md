# TaskFlow — Team Task Manager

A full-stack collaborative task management application with role-based access control.

## 🚀 Live Application

**[Free Render preview](https://aahan-taskflow.onrender.com/)**

The existing service runs in Virginia and is preserved for current users. A separate Singapore preview is pending an isolated database connection and live verification; no Singapore URL is claimed yet.

## Support

For help with this preview, contact [aahantrikha19@gmail.com](mailto:aahantrikha19@gmail.com).

## Tech Stack

- **Frontend**: React 19 + TypeScript + Vite + Tailwind CSS + Zustand + Framer Motion
- **Backend**: Node.js + Express + Prisma ORM + PostgreSQL
- **Auth**: JWT-based authentication
- **Deployment**: Render free preview

## Roles

| Role | Permissions |
|------|-------------|
| Admin | Full control + assign roles |
| Project Lead | Create/manage projects & tasks, assign to users |
| Quality Reviewer | Review tasks, add remarks, change status |
| Tasker | Update status of assigned tasks |

## Local Setup

### Prerequisites
- Node.js 18+
- PostgreSQL

### Backend
```bash
cd server
cp .env.example .env
# Edit .env with your DATABASE_URL, JWT_SECRET
npm install
npx prisma migrate dev
npm run dev
```

### Frontend
```bash
# From root
npm install
npm run dev
```

## Deployment on Railway

### 1. Create a Railway project

Go to [railway.app](https://railway.app) and create a new project.

### 2. Add PostgreSQL

- Click "New" → "Database" → "PostgreSQL"
- Railway auto-provisions the database and sets `DATABASE_URL`

### 3. Deploy Backend

- Click "New" → "GitHub Repo" (or "Empty Service")
- Set root directory to `server`
- Add environment variables:
  - `DATABASE_URL` → (auto-set by Railway if linked to PG)
  - `JWT_SECRET` → a long random string
  - `FRONTEND_URL` → your frontend Railway URL (set after deploying frontend)
  - `PORT` → Railway sets this automatically
- Build command: `npm run build`
- Start command: `npm run start`

### 4. Deploy Frontend

- Click "New" → "GitHub Repo" (or "Empty Service")
- Set root directory to `.` (root)
- Add environment variable:
  - `VITE_API_URL` → your backend Railway URL (e.g., `https://taskflow-server-production.up.railway.app`)
- Build command: `npm install && npm run build`
- Start command: `npx serve dist -s -l $PORT`

### 5. Create the first admin

Sign up through the app using an account you control. With that database's `DATABASE_URL` set in a local secure environment, run from `server`:

```bash
npm run db:bootstrap-admin -- your-account@example.com
```

The command promotes only that existing account and refuses to run if an admin already exists. Sign out and back in afterward to refresh the role in the browser. Do not use `db:seed` on a deployed database: it deletes existing records and creates accounts with a published password.

## Environment Variables

### Backend (`server/.env`)
```
DATABASE_URL=postgresql://user:pass@host:5432/dbname
JWT_SECRET=your-secret-key
PORT=4000
FRONTEND_URL=https://your-frontend.railway.app
```

### Frontend (`.env`)
```
VITE_API_URL=https://your-backend.railway.app
```
