
# Irfan Faizal — Portfolio

A server-rendered portfolio for exploring five AI engineering projects. Visitors can check a result against its source, distinguish a live demo from a recording and leave a moderated note.

[Portfolio website](https://irfanfaizal-portfolio.vercel.app/) · [Project catalog](src/data/projects.js) · [Local setup](#getting-started)

![Project navigation and the Contract Intelligence case study in the local preview](docs/projects.webp)

## How it works

```mermaid
flowchart TD
    Catalog[Project data and screenshots] --> SSR[TanStack Start and React]
    SSR --> Visitor[Portfolio visitor]
    Visitor --> Links[External demos, repositories and results]
    Visitor --> Form[Note and ALTCHA challenge]
    Form --> Server[Server validation and rate limits]
    Server --> Pending[(Pending notes in Supabase)]
    Auth[Supabase Auth] --> Admin[Server-verified administrator]
    Admin --> Review[Approve or reject]
    Pending --> Review
    Review -->|Approved only| SSR
```

The [project section](src/components/site/projects/ProjectsSection.jsx) renders local metadata, not inference requests. [Server functions](src/lib/server-fns.js) handle submissions and moderation. Visiting the site doesn't require a model API key.

## Tech Stack

- React 19
- TanStack Start
- TanStack Router
- Tailwind CSS
- Supabase (authentication and database)
- Vite
- Nitro

## Getting Started

### Requirements

- Node.js 22.22.0 or later
- npm

### Install dependencies

```bash
npm ci
```

### Configure environment variables

Create a `.env.local` file in the project root:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_publishable_key
SUPABASE_SECRET_KEY=your_supabase_secret_key
```

Never expose `SUPABASE_SECRET_KEY` in browser code or commit `.env.local`.

Use a separate development Supabase project with Auth and Row Level Security enabled. Environment variables alone do not provision the backend. This repository does not include database migrations.

- The `notes` table needs a generated string ID, `name`, `text`, `fingerprint`, `status` and a default `created_at` timestamp. The server uses `pending`, `approved` and `rejected`.
- The server reads `server_settings` by unique `name` and stores a `value`. The `check_rate_limit` RPC must match [the server calls](src/lib/security.server.js). Keep both server-only.
- Set `app_metadata.role` to `admin` through trusted Supabase administration for a development moderator. The server verifies the user before moderation.

### Start development server

```bash
npm run dev
```

Open the URL Vite prints. Select **Projects → Contract Intelligence**, then **Results** to compare the summary with the source benchmark. With a configured development backend, submit a test note and confirm it stays private until an administrator approves it.

### Build for production

```bash
npm run lint
npm run build
```

## Deployment

The application is intended for deployment on Vercel.

Configure the Supabase environment variables in the Vercel project settings before deploying.
