# Agent Notes

Keep context small. Read only the files relevant to the requested change.

## Project

- Next.js `16.2.11` App Router with React `19`.
- Supabase auth uses `@supabase/ssr`.
- Tailwind CSS v4 is imported from `src/app/globals.css`.

## Next.js 16 Rule

This is not older Next.js. Before changing Next-specific APIs, read the matching local doc in `node_modules/next/dist/docs/`, not the internet.

Common docs:

- Proxy: `node_modules/next/dist/docs/01-app/01-getting-started/16-proxy.md`
- Auth guide: `node_modules/next/dist/docs/01-app/02-guides/authentication.md`
- Route handlers: `node_modules/next/dist/docs/01-app/01-getting-started/15-route-handlers.md`
- Server actions/forms: `node_modules/next/dist/docs/01-app/01-getting-started/07-mutating-data.md`

## Auth Map

- `proxy.ts`: refreshes Supabase session cookies and protects app routes.
- `src/lib/supabase/server.ts`: server Supabase client using Next cookies.
- `src/lib/supabase/client.ts`: browser Supabase client.
- `src/lib/auth/redirect.ts`: shared safe redirect path helper.
- `src/app/(auth)/actions.ts`: login, register, logout server actions.
- `src/app/(auth)/login/page.tsx`: login page.
- `src/app/(auth)/register/page.tsx`: register page.
- `src/app/auth/callback/route.ts`: Supabase email/OAuth callback.
- `src/components/auth-form.tsx`: shared client auth form.
- `src/app/page.tsx`: protected home page.

## Auth Constraints

- Do not inline new redirect validation. Use `getSafeRedirectPath`.
- Preserve the `next` query param across login/register/callback.
- Supabase failures that say `fetch failed` usually mean `.env.local` has placeholder or unreachable Supabase values.
- `.env.local` needs `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

## Commands

- Lint: `npm.cmd run lint`
- Build: `npm.cmd run build`
- Dev: `npm.cmd run dev`

## Working Rules

- Use `rg`/`rg --files` before broad file reads.
- Avoid reading all `node_modules`; open only the specific docs above when needed.
- Preserve existing uncommitted user changes.
- Use `apply_patch` for edits.
