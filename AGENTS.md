<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# StudioSpace frontend

Next.js 16 App Router marketplace UI in a single npm package. Auth is real (better-auth + MongoDB); studios, categories, bookings and dashboard listings are still static placeholders.

## Commands

- `npm run dev`, `npm run build`, `npm run start` (npm + `package-lock.json`; no workspaces).
- `npm run lint` runs ESLint directly — `next lint` no longer exists. It currently fails on the vendored `src/components/ui/carousel.tsx` (`react-hooks/set-state-in-effect`); lint specific files with `npx eslint <paths>` unless you are fixing that component.
- No test script or test framework. On a fresh checkout, typecheck with `npx next typegen` then `npx tsc --noEmit`. `PageProps`/`LayoutProps` are generated globals and do not exist before typegen, `next dev`, or `next build`.

## Environment

- `.env*` is gitignored and there is no example file. `src/lib/auth.ts` reads `MONGODB_URI` (fallback `mongodb://127.0.0.1:27017/studio-space`), `BETTER_AUTH_SECRET`, and `BETTER_AUTH_URL` (fallback `http://localhost:3000`).
- Static pages and `npm run build` do not need MongoDB. Login/register do, and a missing `BETTER_AUTH_SECRET` logs a `BetterAuthError` during build.
- Dev trusts any localhost origin because `next dev` may fall back to 3001/3002; production trusts only `BETTER_AUTH_URL`. `nextCookies()` must stay the last better-auth plugin.

## Architecture

- Routes: `/`, `/explore`, `/how-it-works`, `/about`, `/login`, `/register`, `/add-studio`, `/dashboard/**`; the only route handler is `src/app/api/auth/[...all]/route.ts`.
- `/dashboard/**` and `/add-studio` are protected client-only by `AuthGuard` (`src/app/dashboard/layout.tsx`, `src/app/add-studio/layout.tsx`) using `authClient.useSession()`; it redirects to `/login`. Read it before adding server-side session checks.
- Public content comes from `src/lib/data.ts` (mock studios, categories, nav, footer); the add-studio form owns its category/amenity option lists. There are no listing/booking APIs, database models, or persistence yet; don't invent them.
- Imports use `@/*` → `src/*`.

## Auth boundaries

- Server: `auth` from `@/lib/auth` (it constructs a `MongoClient`).
- Client: `authClient` from `@/lib/auth-client` in `"use client"` files.
- Never import `@/lib/auth` into a client component.

## UI conventions

- Tailwind v4 with no `tailwind.config.*`; theme tokens live in `src/app/globals.css`. The Tailwind loader is configured in `next.config.ts` via `@tailwindcss/turbopack`.
- `src/components/ui/*` is shadcn `base-nova`, built on **Base UI** (`@base-ui/react`), not Radix. Expect `render` instead of `asChild` and `data-open`/`data-popup-open` instead of `data-state`; prefer `npx shadcn add <component>` over porting Radix examples.
- Use `import { cn } from "cn"` (the `cn` package). There is no `@/lib/utils`.
- The root layout mounts the Base UI `Toaster` from `src/components/ui/toast.tsx`; `react-hot-toast` and `react-toastify` are installed but unused. Reuse the existing toaster instead of adding another system.

## Next.js version quirks

- `next.config.ts` enables `cacheComponents`, `partialPrefetching`, and `reactCompiler`. Consult `node_modules/next/dist/docs/` before changing routes or data fetching; training data for this Next.js version is likely stale.
- Use the generated route prop types (`PageProps<"/dashboard">`, `LayoutProps<"/">`) without imports, and treat `params`/`searchParams` as Promises.
