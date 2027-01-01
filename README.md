# Operations Core

<p align="center">
  <img src="./banner-operations-core.png" alt="Operations Core — Pineapple Stack, Leather Shelf, Codigram, M-ployee and WareTrack" width="100%">
</p>

<p align="center">
  <strong>5 Operations Backend APIs • Shared Database • NestJS + Prisma + PostgreSQL</strong>
</p>

---

## Overview

**Operations Core** provides five independently runnable APIs for community discussions, social posts, library catalogs, employee records and warehouse inventory. The applications share a PostgreSQL database and user accounts. Each API manages its own domain records.

A member can use the same account to start a thread in Pineapple Stack and publish a photo in Codigram. Administrators manage library records, employee profiles and inventory through their respective APIs.

For product catalogs, carts, checkout and payments, see [Commerce Core](https://github.com/PrivateStack-TownHall/commerce-core).

---

## Applications

| Directory | Reference App | Domain | Example Endpoints |
| --- | --- | --- | --- |
| [`pineapple-stack/`](./pineapple-stack) | Pineapple Stack | Discussion forum | `/threads`, `/threads/:threadId/comments`, `/threads/me/starred` |
| [`codigram/`](./codigram) | Codigram | Social posts | `/posts`, `/post-categories`, `/posts/:postId/comments` |
| [`leather-shelf/`](./leather-shelf) | Leather Shelf | Library catalog | `/books`, `/authors`, `/publishers`, `/genres` |
| [`m-ployee/`](./m-ployee) | M-ployee | Human resources | `/departments`, `/jobs`, `/employee-profiles`, `/dependents` |
| [`waretrack/`](./waretrack) | WareTrack | Warehouse inventory | `/warehouses`, `/warehouse-locations`, `/stocks`, `/movements` |

Each API defaults to port `3000` and serves Swagger UI at `http://localhost:<PORT>/api`. Assign a different `PORT` to each app when running several locally.

---

## Shared Architecture & Features

- **Framework & Stack:** NestJS 11, TypeScript, Express, Prisma ORM 6, PostgreSQL, Jest, ESLint and Prettier.
- **Authentication & RBAC:** Register with `POST /auth/register`, sign in at `POST /auth/login` and read the current user at `GET /auth/me`. The APIs use JWT bearer tokens and bcrypt password hashing. New accounts default to `MEMBER`. Administrative routes require `ADMIN`.
- **Domain Workflows:**
  - **Pineapple Stack:** Search threads by title, filter by category, comment, like and star threads.
  - **Codigram:** Publish text or image posts, filter by category, like posts and comment. Both social apps support notifications and read status.
  - **Leather Shelf:** Manage books, authors, publishers and genres. Members can review books.
  - **M-ployee:** Manage locations, departments, jobs, employee profiles and dependents. Each employee profile links to a user account.
  - **WareTrack:** Manage products, suppliers, warehouses and storage locations. Adjust stock with `PATCH /stocks/:id/adjust`, inspect movements and track purchases and transfers.
- **Audit and monitoring:** Each API provides `/audit-logs`, `/health`, `/stats`, `/activities` and `/monitoring`. The available read-only `/public` routes depend on the app.
- **Standardized API Responses & Validation:** Global validation rejects unexpected fields and transforms supported input values. The response interceptor converts Prisma decimal values to JSON numbers. CORS is enabled.

---

## Database Architecture & Automatic Fallback

All five apps use the same `prisma/schema.prisma` for the `operations_core` database. The shared `users` table stores accounts and roles. Notifications and audit logs also use shared tables. Domain records such as threads, posts, books, employee profiles and stock have dedicated tables.

The runtime and database scripts try `DATABASE_URL` first and fall back to `LOCAL_DATABASE_URL` when the primary connection is unavailable. Use the same database settings for every app. The local fallback uses PostgreSQL on port `1000` by default.

**Migration ownership:** Only `codigram/prisma/migrations/` contains migration history. Run migrations once from `codigram/` for the shared database. After a schema change, update the schema in all five apps and regenerate each Prisma Client.

---

## Getting Started

### Prerequisites

- Node.js 20 or later and npm
- PostgreSQL on Neon or a local PostgreSQL instance

### Run an Application

Start in the repository root. Copy and configure the environment file before installing dependencies.

```bash
cd codigram
cp .env.example .env
# Set the database URLs, JWT_SECRET and PORT in .env
npm install

# Initialize the shared database once
npm run db:create
npm run db:migrate:deploy

# Optional sample data for a fresh development database
npm run db:seed

npm run start:dev
```

Open Swagger UI at `http://localhost:3000/api` or use the configured port. For another app, open a separate terminal in its folder, configure its `.env`, run `npm install` and start it with `npm run start:dev`. The install step generates Prisma Client.

### Environment Variables

| Variable | Description |
| --- | --- |
| `DATABASE_URL` | Primary PostgreSQL connection string shared by all five apps |
| `LOCAL_DATABASE_URL` | Local fallback connection string for `operations_core` |
| `JWT_SECRET` | Secret used to sign and verify tokens. Use the same value across apps for token reuse. |
| `PORT` | HTTP port for this app, default `3000` |

---

## Seeded Demo Accounts

Run `npm run db:seed` inside the app whose sample data you need. Each seed creates accounts and domain records. Use an empty development database for the first run. Repeating a seed can cause duplicate email conflicts.

| App | Seeded Admin Account |
| --- | --- |
| `pineapple-stack` | `admin@pineapplestack.com` |
| `codigram` | `admin@codigram.com` |
| `leather-shelf` | `admin@leathershelf.com` |
| `m-ployee` | `admin@mployee.com` |
| `waretrack` | `admin@waretrack.com` |

The seed scripts also create member accounts. Use the demo credentials only in a disposable development environment.

---

## Common Scripts

Run scripts inside an app directory. Use `codigram/` for migration and reset commands. A reset affects the entire shared database.

| Command | Description |
| --- | --- |
| `npm run start:dev` | Start in watch mode for development |
| `npm run build` | Run `prisma generate` and compile with Nest CLI |
| `npm run start:prod` | Run compiled production build (`node dist/src/main`) |
| `npm run db:create` | Create the target database (Neon or local fallback) |
| `npm run db:generate` | Generate Prisma Client |
| `npm run db:migrate` | Create a development migration from `codigram/` |
| `npm run db:migrate:deploy` | Apply shared migrations from `codigram/` |
| `npm run db:seed` | Run `prisma/seed.ts` with DB fallback |
| `npm run db:studio` | Open Prisma Studio with DB fallback |
| `npm run db:reset` | Reset the shared development database from `codigram/` |
| `npm run test` | Run Jest unit tests |
| `npm run test:cov` | Run unit tests with coverage |
| `npm run test:e2e` | Run end-to-end tests |
| `npm run lint` | Run ESLint with auto-fix |
| `npm run format` | Format `src/` and `test/` with Prettier |

---

## Repository Structure

```text
operations-core/
├── codigram/             # Social posts and shared Prisma migrations
├── leather-shelf/        # Library catalog and reviews
├── m-ployee/             # Employee profiles and departments
├── pineapple-stack/      # Discussion threads and comments
├── waretrack/            # Warehouse inventory and movements
├── banner-operations-core.png
└── README.md
```
