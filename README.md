# Reno Notice Board

A production-oriented Notice Board built with Next.js (Pages Router), TypeScript, Prisma, Tailwind CSS and a hosted PostgreSQL database (Neon). This repository follows the Reno Platforms assignment requirements: server-side validation, REST API under `pages/api`, Prisma queries, and urgent-first ordering done at the database level.

## Tech stack

- Next.js (Pages Router)
- TypeScript
- Prisma ORM
- PostgreSQL (Neon recommended)
- Tailwind CSS
- Vercel (deploy)

## Quick status

- Routes: `/` (home), `/notice/new` (create), `/notice/[id]` (edit)
- API: `pages/api/notices` and `pages/api/notices/[id]` (GET/POST/PUT/DELETE)
- Server validation and Prisma `orderBy: [{ priority: 'desc' }, { publishDate: 'desc' }]` implemented

## Prerequisites

- Node.js 18+ and npm
- A hosted PostgreSQL database (Neon or Supabase recommended)
- Git (for version history and deployment)

## Environment variables

Create a `.env` file at the project root (do NOT commit). An example is included as `.env.example`.

Required variable:

```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"
```

Keep this secret. Rotate credentials after sharing.

## Local setup

1. Install dependencies

```bash
npm install
```

2. Generate Prisma client

```bash
npx prisma generate
```

3. Apply schema to your hosted DB

There are two common flows:

- Development (interactive migrations):

  ```bash
  npx prisma migrate dev --name init
  ```

- If the provider prevents using a shadow DB (Neon shadow conflicts), push schema directly without migration history:

  ```bash
  npx prisma db push
  ```

  `db push` syncs the schema without creating migration files. For production, use `prisma migrate deploy` with migration files created locally via `--create-only` if you need a migration history.

4. (Optional) Open Prisma Studio to inspect data:

```bash
npx prisma studio --port 5555
```

5. Run the dev server

```bash
npm run dev
# The app prints the local URL (port 3000 or the next available port)
```

## API routes

- `GET /api/notices` — list all notices (urgent-first ordering via Prisma)
- `POST /api/notices` — create a notice (server validation)
- `GET /api/notices/:id` — get one notice
- `PUT /api/notices/:id` — update (server validation)
- `DELETE /api/notices/:id` — delete

Example `POST /api/notices` JSON body:

```json
{
  "title": "Exam schedule",
  "body": "Midterm exams next week.",
  "category": "Exam",
  "priority": "Urgent",
  "publishDate": "2026-07-07",
  "image": null
}
```

Server validation rules (implemented in the API):

- `title` required and non-empty
- `body` required and non-empty
- `publishDate` must be a valid date
- `category` must be one of `Exam | Event | General`
- `priority` must be `Normal | Urgent`

Status codes used: `200`, `201`, `204`, `400`, `404`, `405`, `500`.

## Frontend pages

- Home: `/` — shows responsive cards. Each card shows Title, Body, Category, Publish Date, Priority. `Urgent` notices show a red badge. Edit and Delete buttons available.
- Add: `/notice/new` — single form used for creating notices.
- Edit: `/notice/[id]` — same form pre-filled for editing.

## Components

- `components/NoticeCard.tsx` — card UI
- `components/NoticeForm.tsx` — reusable create/edit form
- `components/ConfirmDialog.tsx` — delete confirmation modal
- `components/Layout.tsx` — header/footer layout

## Folder structure

```
/
├─ components/
├─ lib/
│  └─ prisma.ts
├─ pages/
│  ├─ api/
│  │  └─ notices/
│  ├─ notice/
│  │  ├─ [id].tsx
│  │  └─ new.tsx
│  └─ index.tsx
├─ prisma/
│  └─ schema.prisma
├─ styles/
└─ README.md
```

## Testing CRUD locally

1. Start the app (`npm run dev`).
2. Open the site (the terminal prints the local URL, e.g. `http://localhost:3001`).
3. Create a notice at `/notice/new`. The server validates and stores data in your hosted DB.
4. Verify the list on `/` and check Prisma Studio if needed.
5. Edit a notice at `/notice/[id]` and delete with the confirmation modal.

## Common issues & troubleshooting

- 404 on `/notices/new`: The correct path is `/notice/new` (singular). The app uses the Pages Router and exact paths.
- Port in use: Next tries the next free port (3001, 3002...). Check the terminal for the actual URL.
- Shadow DB error when running `prisma migrate dev`: some hosted providers (Neon) block creating the shadow DB while other sessions exist. Workarounds:
	- Use `npx prisma db push` to sync schema (no migrations).
	- Close other sessions or use a dedicated shadow DB.
	- Create migration files locally with `--create-only` then run `prisma migrate deploy` in CI.

## Deployment (Vercel)

1. Push repository to GitHub with meaningful commits (the assignment requires commit history). Example commits: initialize, add Prisma, add API, add UI, deploy.
2. In Vercel, Import Project → select GitHub repo.
3. In Project Settings → Environment Variables, add `DATABASE_URL` (value = your Neon connection string).
4. Make sure to apply migrations before or during deployment:

```bash
# Locally create migration files
npx prisma migrate dev --create-only --name init
# Deploy migrations to the production DB
npx prisma migrate deploy --preview-feature
```

Alternatively, use `prisma db push` for a quick sync (but it does not create migration history).

## Seed data (optional)

You can add a `prisma/seed.ts` script and run it via `ts-node` to populate initial notices, or add rows using Prisma Studio.

## Security note

- Never commit `.env` or the DB URL. Rotate credentials if they were shared. Use Vercel environment variables for production.

## Future improvements

- Image upload (presigned S3/Cloudinary) instead of URL
- Pagination and search on the list page
- Improved accessibility and unit tests
- Better error UI and toasts

## AI usage

I used an automated assistant to scaffold and implement features: project setup, API routes, Prisma schema wiring, frontend pages/components, and test-run the app locally. All logic and code are in this repo and should be reviewed before submission.

## Contact / support

If you hit problems, paste the terminal output (errors) and I will help debug.

>>>>>>> b82efb2 (Initial commit)

Server validation rules (implemented in the API):

- `title` required and non-empty
- `body` required and non-empty
- `publishDate` must be a valid date
- `category` must be one of `Exam | Event | General`
- `priority` must be `Normal | Urgent`

Status codes used: `200`, `201`, `204`, `400`, `404`, `405`, `500`.

## Frontend pages

- Home: `/` — shows responsive cards. Each card shows Title, Body, Category, Publish Date, Priority. `Urgent` notices show a red badge. Edit and Delete buttons available.
- Add: `/notice/new` — single form used for creating notices.
- Edit: `/notice/[id]` — same form pre-filled for editing.

## Components

- `components/NoticeCard.tsx` — card UI
- `components/NoticeForm.tsx` — reusable create/edit form
- `components/ConfirmDialog.tsx` — delete confirmation modal
- `components/Layout.tsx` — header/footer layout

## Folder structure

```
/
├─ components/
├─ lib/
│  └─ prisma.ts
├─ pages/
│  ├─ api/
│  │  └─ notices/
│  ├─ notice/
│  │  ├─ [id].tsx
│  │  └─ new.tsx
│  └─ index.tsx
├─ prisma/
│  └─ schema.prisma
├─ styles/
└─ README.md
```

## Testing CRUD locally

1. Start the app (`npm run dev`).
2. Open the site (the terminal prints the local URL, e.g. `http://localhost:3001`).
3. Create a notice at `/notice/new`. The server validates and stores data in your hosted DB.
4. Verify the list on `/` and check Prisma Studio if needed.
5. Edit a notice at `/notice/[id]` and delete with the confirmation modal.

## Common issues & troubleshooting

- 404 on `/notices/new`: The correct path is `/notice/new` (singular). The app uses the Pages Router and exact paths.
- Port in use: Next tries the next free port (3001, 3002...). Check the terminal for the actual URL.
- Shadow DB error when running `prisma migrate dev`: some hosted providers (Neon) block creating the shadow DB while other sessions exist. Workarounds:
  - Use `npx prisma db push` to sync schema (no migrations).
  - Close other sessions or use a dedicated shadow DB.
  - Create migration files locally with `--create-only` then run `prisma migrate deploy` in CI.

## Deployment (Vercel)

1. Push repository to GitHub with meaningful commits (the assignment requires commit history). Example commits: initialize, add Prisma, add API, add UI, deploy.
2. In Vercel, Import Project → select GitHub repo.
3. In Project Settings → Environment Variables, add `DATABASE_URL` (value = your Neon connection string).
4. Make sure to apply migrations before or during deployment:

```bash
# Locally create migration files
npx prisma migrate dev --create-only --name init
# Deploy migrations to the production DB
npx prisma migrate deploy --preview-feature
```

Alternatively, use `prisma db push` for a quick sync (but it does not create migration history).

## Seed data (optional)

You can add a `prisma/seed.ts` script and run it via `ts-node` to populate initial notices, or add rows using Prisma Studio.

## Security note

- Never commit `.env` or the DB URL. Rotate credentials if they were shared. Use Vercel environment variables for production.

## Future improvements

- Image upload (presigned S3/Cloudinary) instead of URL
- Pagination and search on the list page
- Improved accessibility and unit tests
- Better error UI and toasts

## AI usage

I used an automated assistant to scaffold and implement features: project setup, API routes, Prisma schema wiring, frontend pages/components, and test-run the app locally. All logic and code are in this repo and should be reviewed before submission.

## Contact / support

If you hit problems, paste the terminal output (errors) and I will help debug.
