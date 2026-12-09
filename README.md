
# Irfan Faizal — Portfolio

Personal portfolio built with React 19, TanStack Start, and JavaScript.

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
npm install
```

### Configure environment variables

Create a `.env.local` file in the project root:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_publishable_key
SUPABASE_SECRET_KEY=your_supabase_secret_key
```

Never expose `SUPABASE_SECRET_KEY` in browser code or commit `.env.local`.

### Start development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

## Deployment

The application is intended for deployment on Vercel.

Configure the Supabase environment variables in the Vercel project settings before deploying.
