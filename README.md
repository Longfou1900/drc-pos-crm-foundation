# DRC POS & CRM

An integrated Point of Sale (POS) and Customer Relationship Management (CRM) system designed to manage sales, products, inventory, customers, warehouses, and business operations.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React + Vite |
| Backend | NestJS |
| Database | PostgreSQL |
| ORM | Prisma |
| Runtime | Node.js |
| Containerization | Docker |

## Project Structure

```text
drc-pos-crm/
├── apps/
│   ├── api/                 # NestJS backend
│   └── web/                 # React + Vite frontend
├── docker-compose.yml       # Docker services
├── package.json             # Root dependencies
├── README.md                # Project overview
└── SETUP.md                 # Installation instructions
```

## Main Features

- Point of Sale (POS)
- Customer Relationship Management (CRM)
- Product management
- Inventory management
- Warehouse management
- User and role management
- Permission management
- Sales management

Note: Feature availability depends on the current implementation.

## Getting Started

### Prerequisites

- Node.js (LTS)
- npm
- Docker Engine
- Docker Compose
- Git

### Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd drc-pos-crm
```

Install dependencies:

```bash
npm install
```

Configure environment variables:

```bash
cp apps/api/.env.example apps/api/.env
```

Configure the database credentials and other required settings in `apps/api/.env`.

Start PostgreSQL:

```bash
docker compose up -d db
```

Initialize the database from `apps/api`:

```bash
cd apps/api

npx prisma generate
npx prisma migrate dev --name init

docker compose exec -T db psql -U drc -d drc_pos < prisma/sql/001_constraints_and_append_only.sql

npx prisma db seed
```

If the database is already migrated, do not create another initial migration unnecessarily. Use the existing migration workflow.

### Run Backend

From `apps/api`:

```bash
npm run start:dev
```

### Run Frontend

From `apps/web`:

```bash
npm run dev
```

Open the local Vite URL shown in the terminal, normally:
##web
```text
http://localhost:5173
```
##api-backend
```text
http://localhost:3000/docs
```

## Documentation

See [SETUP.md](SETUP.md) for complete installation, database configuration, migration, seeding, troubleshooting, and development instructions.

## Environment Variables

Environment files must remain private.

- `apps/api/.env.example` — Example configuration.
- `apps/api/.env` — Local configuration (do not commit).

## Database

The application uses PostgreSQL with Prisma ORM.

Database initialization includes:

1. Prisma migrations.
2. Additional SQL constraints.
3. Initial seed data.

## Security

- Keep credentials and secrets private.
- Do not commit environment files.
- Use secure authentication and authorization.
- Use HTTPS in production.
- Back up production data.

## Development

Check project changes:

```bash
git status
```

Commit changes:

```bash
git add .
git commit -m "Update project documentation"
git push
```

---

**DRC POS & CRM**