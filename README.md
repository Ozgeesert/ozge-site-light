# ozge-site

Personal full-stack website for **Özge Büyüktorun** — Senior QA & Test Automation Engineer (SDET).

A production-shaped monorepo: a React + TypeScript frontend with a "passing test suite"
visual identity, backed by an Express + Prisma + PostgreSQL API that serves the site
content and stores contact-form submissions.

---

## Stack

| Layer    | Tech                                                                 |
| -------- | ------------------------------------------------------------------- |
| Frontend | React 18, TypeScript, Vite, TanStack Query                          |
| Backend  | Node.js, TypeScript, Express, Zod, Prisma, Pino                     |
| Database | PostgreSQL                                                          |
| Infra    | Docker / docker-compose, nginx (SPA + API proxy), GitHub Actions CI |
| Tests    | Vitest + Supertest (API)                                            |

## Repository layout

```
ozge-site/
├─ apps/
│  ├─ api/                 # Express + Prisma backend
│  │  ├─ prisma/           # schema.prisma + seed.ts
│  │  └─ src/
│  │     ├─ app.ts         # express app factory (used by server + tests)
│  │     ├─ index.ts       # server bootstrap + graceful shutdown
│  │     ├─ env.ts         # zod-validated environment
│  │     ├─ middleware/    # error handler, 404
│  │     └─ modules/       # health, content, contact (routes/service/schema)
│  └─ web/                 # React + Vite frontend
│     └─ src/
│        ├─ components/    # Hero, About, Results, Skills, Experience, Contact…
│        ├─ data/          # fallback content (renders offline)
│        ├─ hooks/         # useReveal (scroll animations)
│        └─ lib/           # api client
├─ docker-compose.yml      # db + api + web
└─ .github/workflows/ci.yml
```

## Prerequisites

- Node.js 20+
- A PostgreSQL database (local install, Docker, or a managed provider)

---

## Quickstart — local (without Docker)

```bash
# 1. install everything (npm workspaces)
npm install

# 2. configure the API environment
cp apps/api/.env.example apps/api/.env
#    edit DATABASE_URL to point at your Postgres

# 3. create tables + seed content
cd apps/api
npm run prisma:generate
npm run prisma:migrate      # creates the initial migration
npm run seed
cd ../..

# 4. run both apps together
npm run dev
```

- Web: http://localhost:5173
- API: http://localhost:4000/api/health

In dev, the frontend calls `/api/...` and Vite proxies it to the API, so no CORS setup is needed.

## Quickstart — Docker (db + api + web)

```bash
docker compose up --build
# web:  http://localhost:8080   (nginx serves the SPA and proxies /api to the api service)
# api:  http://localhost:4000

# seed content once the stack is up:
docker compose exec api npm run seed
```

---

## Environment variables

**apps/api/.env**

| Var           | Example                                          | Notes                              |
| ------------- | ------------------------------------------------ | ---------------------------------- |
| `NODE_ENV`    | `development`                                     | `development` \| `test` \| `production` |
| `PORT`        | `4000`                                            | API port                           |
| `DATABASE_URL`| `postgresql://ozge:ozge@localhost:5432/ozge_site` | PostgreSQL connection string       |
| `CORS_ORIGIN` | `http://localhost:5173`                           | Comma-separated allowed origins    |

**apps/web/.env**

| Var            | Example                       | Notes                                                        |
| -------------- | ----------------------------- | ------------------------------------------------------------ |
| `VITE_API_URL` | *(empty)*                     | Leave empty for same-origin `/api`. Set only if the API lives on another domain. |

---

## API

| Method | Path           | Description                                  |
| ------ | -------------- | -------------------------------------------- |
| GET    | `/api/health`  | Liveness + DB connectivity check             |
| GET    | `/api/content` | Profile, stats, skills, experience, etc.     |
| POST   | `/api/contact` | Submit the contact form (validated, rate-limited, honeypot) |

`POST /api/contact` body:

```json
{ "name": "Jane Doe", "email": "jane@acme.com", "message": "Let's talk about your test suite." }
```

## Scripts

Root: `npm run dev`, `npm run build`, `npm run lint`, `npm run typecheck`, `npm test`.

API (`apps/api`): `dev`, `build`, `start`, `test`, `seed`, `prisma:migrate`, `prisma:deploy`, `db:reset`.

Web (`apps/web`): `dev`, `build`, `preview`, `typecheck`, `lint`.

---

## Editing content

Content lives in two places that should stay in sync:

1. `apps/api/prisma/seed.ts` — the source of truth in the database.
2. `apps/web/src/data/fallback.ts` — the offline copy that renders if the API is down.

Edit, then `cd apps/api && npm run seed` to refresh the database.

## Security notes

- `helmet` for security headers, strict `cors` allowlist, JSON body capped at 10 kB.
- Contact endpoint: Zod validation, `express-rate-limit` (5 / 15 min per IP), and a honeypot field.
- `trust proxy` is enabled so client IPs and rate limits work behind a reverse proxy.
- All input is validated server-side; the database is never trusted to the client.

---

## Deployment recommendations

A clean, low-cost split that fits this repo:

**Frontend → Vercel (or Netlify / Cloudflare Pages)**
- Project root: `apps/web`, build command `npm run build`, output `dist`.
- Set `VITE_API_URL` to your API's public URL (e.g. `https://api.ozgebuyuktorun.dev`).

**Backend → Render, Railway, or Fly.io**
- Deploy `apps/api` (the Dockerfile builds and runs migrations on boot).
- Set `DATABASE_URL`, `CORS_ORIGIN` (your frontend origin), `NODE_ENV=production`.

**Database → Neon, Supabase, or Railway Postgres**
- Managed Postgres with automated backups. Copy its connection string into `DATABASE_URL`.
- Run `npm run prisma:deploy` (handled automatically by the API container at startup),
  then seed once: `npm run seed`.

**Alternative — single host:** ship the whole `docker-compose.yml` to one VPS behind a
reverse proxy (Caddy/nginx) with TLS. Simplest to operate, less elastic.

### Suggested go-live checklist
- [ ] Buy a domain; point `www`/apex at the frontend, `api.` at the backend.
- [ ] Managed Postgres with backups; `DATABASE_URL` set as a secret (never committed).
- [ ] `CORS_ORIGIN` restricted to the real frontend origin.
- [ ] HTTPS everywhere (platforms handle this automatically).
- [ ] Wire the contact form to email/Slack notification (see roadmap).
- [ ] Add analytics that respect privacy (Plausible / Umami).

## Roadmap / nice-to-haves

- Email or Slack notification on new contact messages (Nodemailer / webhook).
- A tiny admin route to read submissions, or pipe them straight to a mailbox.
- Light/dark theme toggle.
- A "Projects / case studies" section once there's public work to show.
- A downloadable CV (PDF) button.
- Playwright E2E tests for the contact flow — fitting, given the subject.

---

© Özge Büyüktorun. Built and tested.
