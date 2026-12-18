# DRC POS & CRM — Team Setup Guide

This guide explains how to install, configure, initialize, and run the DRC POS & CRM project locally.

## 1. Technology Stack

- Frontend: React + Vite
- Backend: NestJS
- Database: PostgreSQL
- ORM: Prisma
- Runtime: Node.js
- Containerization: Docker

## 2. Prerequisites

Install the following tools:

- Node.js (LTS)
- npm
- Docker Engine
- Docker Compose
- Git

Verify installations:

```bash
node -v
npm -v
docker --version
docker compose version
git --version
```

## 3. Get the Project

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd drc-pos-crm
```

If you already downloaded the project, open its root directory instead.

## 4. Install Dependencies

From the project root:

```bash
npm install
```

## 5. Configure Environment Variables

Create the backend environment file:

```bash
cp apps/api/.env.example apps/api/.env
```

Open it:

```bash
nano apps/api/.env
```

Configure the database connection and other required environment variables.

Example database URL:

```env
DATABASE_URL="postgresql://drc:YOUR_PASSWORD@localhost:5433/drc_pos?schema=public"
```

Important:
- Use the database credentials configured in Docker Compose.
- The example above assumes the database is exposed on port 5433.
- Never commit your actual `.env` file to GitHub.

## 6. Start PostgreSQL with Docker

From the project root:

```bash
docker compose up -d db
```

Check the running containers:

```bash
docker compose ps
```

Wait until PostgreSQL is healthy before continuing.

If your database service has a different Compose service name, replace `db` with the correct service name.

## 7. Initialize the Database

All Prisma commands must be executed from:

```bash
cd apps/api
```

### Step 1: Generate Prisma Client

```bash
npx prisma generate
```

### Step 2: Run Database Migration

```bash
npx prisma migrate dev --name init
```

This creates the database tables and records the migration history.

For an existing database with migrations already applied, use:

```bash
npx prisma migrate dev
```

Do not reset the database unless you intentionally want to delete its data.

### Step 3: Apply Additional SQL Constraints

Run the additional SQL script using the Docker Compose service:

```bash
docker compose exec -T db psql -U drc -d drc_pos < prisma/sql/001_constraints_and_append_only.sql
```

This applies additional database constraints and append-only protections defined by the project.

If your database container is not managed by the current Compose project, use its actual container name:

```bash
docker exec -i infra-db-1 psql -U drc -d drc_pos < prisma/sql/001_constraints_and_append_only.sql
```

Do not select a PostgreSQL container using an ambiguous `docker ps -qf name=db` command when multiple PostgreSQL containers are running.

### Step 4: Seed the Database

```bash
npx prisma db seed
```

The seed script initializes the required starting data, including:

- Roles
- Permissions
- Super Admin
- MAIN warehouse

### Step 5: Verify Migration Status

```bash
npx prisma migrate status
```

Expected result:

```text
Database schema is up to date!
```

Return to the project root:

```bash
cd ../..
```

## 8. Run the Backend

From the project root:

```bash
cd apps/api
npm run start:dev
```

The NestJS backend should start in development mode.

Keep this terminal running.

## 9. Run the Frontend

Open another terminal:

```bash
cd path/to/drc-pos-crm
cd apps/web
npm run dev
```

Open the Vite URL displayed in your terminal, normally:

```text
http://localhost:5173
```

## 10. Useful Database Commands

Run from the `apps/api` directory.

Check migration status:

```bash
npx prisma migrate status
```

Open Prisma Studio:

```bash
npx prisma studio
```

Generate Prisma Client:

```bash
npx prisma generate
```

Run database seeding:

```bash
npx prisma db seed
```

## 11. Troubleshooting

### Database authentication failed (P1000)

Check:
- Database username and password.
- `DATABASE_URL` in `apps/api/.env`.
- PostgreSQL port.
- Docker container status.

Check running containers:

```bash
docker ps
```

Check database logs:

```bash
docker compose logs db
```

### PostgreSQL connection refused

Make sure PostgreSQL is running:

```bash
docker compose up -d db
```

Check the configured port in Docker Compose and make sure it matches `DATABASE_URL`.

### Multiple PostgreSQL containers

If you have multiple PostgreSQL containers running, identify the correct one:

```bash
docker ps
```

Use the container or Compose service belonging to this project.

### Prisma migration drift detected

Prisma detected differences between the database schema and migration history.

Do not automatically approve a database reset if you have important data.

Investigate the schema differences and migration history before making changes.

### Database seed errors

Run:

```bash
npx prisma generate
npx prisma db seed
```

If TypeScript compilation fails, check the seed script and its dependencies.

### Port already in use

Check which process is using the required port:

```bash
sudo lsof -i :5433
```

Do not terminate an unrelated database process without checking it first.

## 12. Important Security Notes

- Never commit `.env` files.
- Never publish database passwords or API keys.
- Use strong passwords for production.
- Do not expose PostgreSQL publicly without appropriate security controls.
- Use HTTPS in production.
- Configure proper authentication and authorization.
- Back up production databases regularly.

## 13. Development Workflow

Before pushing changes:

```bash
git status
```

Review your changes, then commit and push:

```bash
git add .
git commit -m "Describe your changes"
git push
```

---

**DRC POS & CRM — Team Development Setup Guide**