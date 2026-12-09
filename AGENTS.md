
# AGENTS.md

## Project Context

This is Irfan Faizal's personal portfolio built with TanStack Start, React 19, and JavaScript.

The application uses:
- TanStack Start for server-side rendering and server functions.
- React 19 for the UI.
- Supabase for authentication and database services.
- Vite and Nitro for development and production builds.
- Tailwind CSS for styling.
- Vercel for hosting.

Read `README.md` for setup instructions.

## Project Structure

- `src/routes/`: File-based application routes.
- `src/components/`: Reusable UI and page components.
- `src/components/ui/`: Shared UI components.
- `src/lib/AuthContext.jsx`: Supabase authentication context.
- `src/lib/supabase.js`: Browser-side Supabase client.
- `src/lib/supabase.server.js`: Server-side Supabase admin client.
- `src/lib/server-fns.js`: Server functions and application data operations.
- `src/lib/security.server.js`: Server-side security, hashing, and rate limiting.
- `src/lib/auth-middleware.js`: Authentication middleware.
- `src/routes/__root.jsx`: Root document and application providers.
- `src/start.js`: TanStack Start middleware configuration.
- `vite.config.js`: Vite, TanStack Start, and Nitro configuration.

## Authentication

- Use Supabase Auth for login, logout, and session management.
- Use `useAuth()` from `src/lib/AuthContext.jsx` to access authentication state.
- Protect authenticated routes with the existing authentication gate.
- Never trust user IDs, roles, or permissions supplied by the browser.
- Verify access tokens on the server before performing protected operations.
- Use Supabase `app_metadata` for trusted user roles.
- Preserve safe `returnTo` redirect validation.
- Never expose service-role or secret keys to browser code.

## Database and Server Security

- Use Supabase for application data.
- Use Row Level Security (RLS) on database tables.
- Use the server-side Supabase admin client only in server-side modules.
- Validate all server function inputs.
- Sanitize user-submitted text.
- Apply rate limits to public submission endpoints.
- Keep ALTCHA verification enabled for public forms.
- Do not expose private database records or server credentials.
- Handle errors without revealing secrets or internal implementation details.

## Environment Variables

Browser-safe variables:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Server-only variables:
- `SUPABASE_SECRET_KEY`

Never commit `.env.local` or expose server secrets through `VITE_` variables.

Configure production environment variables in Vercel.

## Deployment

- Hosting platform: Vercel.
- Use Nitro with the TanStack Start Vite plugin.
- Preserve the existing Vite plugin configuration unless compatibility requires a change.
- Run `npm run build` before deployment.
- Test production builds before publishing changes.

## Development Guidelines

- Preserve the existing portfolio design and functionality.
- Keep changes focused and avoid unnecessary dependencies.
- Use JavaScript and JSX; do not introduce TypeScript unless explicitly requested.
- Reuse existing components and styles.
- Maintain responsive layouts for desktop and mobile.
- Keep accessibility and performance in mind.
- Do not remove image-handling components without checking their usage.
- Do not introduce Base44 SDK, Cloudflare, or Wrangler dependencies.

## Commands

Install dependencies:

```bash
npm install
```

Start development:

```bash
npm run dev
```

Run lint:

```bash
npm run lint
```

Build:

```bash
npm run build
```

Keep this file updated when the application architecture changes.
