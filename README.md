# DRC Technology — POS + CRM System

Web-based Sales and Customer Relationship Management system (POS, CRM, inventory, purchasing,
online store, payments and delivery) for DRC Technology. Fourth-year university project, 4-member team, Agile.

> **Status:** Backend foundation (Sprints 0–2) and the frontend shell (storefront, back office, i18n, themes) are implemented. Business modules follow the roadmap.

## Tech stack
| Layer | Technology |
|---|---|
| Frontend | React, TypeScript, Vite, Tailwind CSS, TanStack Query, Zustand, React Hook Form + Zod, react-i18next |
| Backend | NestJS, REST, OpenAPI (Swagger), class-validator |
| Database | PostgreSQL 16 with Prisma |
| Security | Argon2id, JWT access token + rotating refresh cookie, RBAC with ranks, Helmet, rate limiting |
| Infra | Docker Compose (local), GitHub Actions (planned) |

## Repository structure
```
drc-pos-crm/
├─ apps/
│  └─ api/            NestJS backend (prisma/, src/common, src/modules/{auth,rbac,audit})
├─ infra/             docker-compose.yml
├─ packages/          shared contracts (planned)
├─ docs/              SRS, architecture, database, API, testing (planned)
├─ .gitignore
└─ README.md
```

## Prerequisites
Node.js 20+, Docker Desktop, Git.

## Getting started
```bash
# 1. Database
docker compose -f infra/docker-compose.yml up -d

# 2. API setup
cd apps/api
cp .env.example .env        # set JWT_ACCESS_SECRET (32+ chars) and SEED_SUPERADMIN_PASSWORD
npm install

# 3. Tables, constraints, seed data
npx prisma migrate dev --name init
docker exec -i $(docker ps -qf name=db) psql -U drc -d drc_pos < prisma/sql/001_constraints_and_append_only.sql
npx prisma db seed

# 4. Run
npm run start:dev
```

## Run the frontend
```bash
cd apps/web
npm install
npm run dev        # http://localhost:5173
```
Sign in with the seeded Super Admin to open the back office at `/admin`. The storefront, cart, POS and dashboard use sample data until the Catalog, Orders and Reports APIs exist; roles and audit pages use the real API.

- API base URL: `http://localhost:3000/api/v1`
- Swagger docs: `http://localhost:3000/docs`
- Email verification and reset tokens print to the terminal until the notification module is built.

## Environment variables (`apps/api/.env`)
| Variable | Purpose |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_ACCESS_SECRET` | Access-token signing secret (32+ characters) |
| `ACCESS_TTL` | Access-token lifetime (default `15m`) |
| `REFRESH_TTL_DAYS` | Refresh-token lifetime in days |
| `WEB_ORIGIN` | Allowed frontend origin (CORS and CSRF origin check) |
| `COOKIE_SECURE` | `true` in production (HTTPS) |
| `SEED_SUPERADMIN_EMAIL` / `SEED_SUPERADMIN_PASSWORD` | First Super Admin created by the seed |

## Implemented so far
- Registration, email verification, login, logout, password reset
- Rotating refresh tokens with reuse detection, account lockout, rate limiting
- Configurable roles and permissions with rank rules; access-request approval workflow
- Account suspend / ban / deactivate (sessions revoked)
- Audit logging in the same transaction as changes; append-only audit table

## Roadmap
1. Catalog and inventory, suppliers, purchasing
2. POS, payments, cashier shifts
3. React app shell (login, Khmer/English, light/dark)
4. Storefront, checkout, KHQR payment
5. Returns/refunds, reports, delivery, notifications

## Git workflow
- `main` is protected; work on short-lived branches: `feat/42-short-summary`
- Commits follow Conventional Commits, e.g. `feat(auth): add refresh rotation`
- Every pull request links an issue, passes CI and gets one approval (two for money, permissions or schema changes)

## Security notes
Never commit `.env` files or secrets. Authorization is enforced on the server for every request; the UI only hides what a user cannot use.
