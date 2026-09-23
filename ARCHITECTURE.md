# Architecture

`OnTimeTutor` web client - Next.js (App Router) + React + TypeScript + Tailwind CSS v4.

This document explains **where code goes**, so the project stays navigable as it
grows. Read it before adding a page, a component, or a new feature.

## Stack

| Concern   | Choice                        | Notes                                                |
| --------- | ----------------------------- | ---------------------------------------------------- |
| Framework | Next.js `16.3.6` (App Router) | Middleware is called **Proxy** in 16 (`src/proxy.ts`) |
| Runtime   | React `19.2.8`                | Server Components by default                          |
| Language  | TypeScript `5.9` (strict)     | Path alias `@/*` -> `src/*`                           |
| Styling   | Tailwind CSS `v4`             | Configured in CSS, not `tailwind.config.js`           |
| Linting   | ESLint `9` flat config        | `eslint-config-next` core-web-vitals + TypeScript     |
| Dev port  | **3004**                      | `npm run dev` passes `-p 3004`                        |

## Folder map

```
src/
├── app/                 # Routing ONLY. Thin files that compose features.
│   ├── (auth)/          # Route group -> shares the auth shell, no URL segment
│   │   ├── layout.tsx   # Centres content on the page background
│   │   └── register/    # /register and /register/choose-role
│   ├── globals.css      # Tailwind entry + base layer
│   ├── layout.tsx       # Root layout: fonts, metadata, providers
│   ├── not-found.tsx    # Global 404
│   └── page.tsx         # `/` -> temporary redirect into sign-up
├── components/          # Reusable UI that knows nothing about the domain
│   ├── icons/           # Inline SVG icon set
│   ├── layout/          # Page chrome (container, header, footer)
│   └── ui/              # Design-system primitives (Button, TextInput, ...)
├── config/              # Environment, route map, app metadata
├── features/            # Domain logic, grouped by feature
│   └── auth/            # components/ data/ hooks/ lib/ schemas/ services/ types.ts
├── lib/                 # Framework-agnostic utilities (cn, date, http)
├── providers/           # Client provider composition point
├── styles/              # Design tokens (theme.css)
└── types/               # Shared, feature-agnostic types
```

## The dependency rule

```
app/  --->  features/  --->  components/ + lib/ + types/
                     \--->  config/
```

- `app/` may import from `features/`, `components/`, `config/`, `lib/`.
- `features/*` may import from `components/`, `lib/`, `config/`, `types/`.
- `components/` and `lib/` must **never** import from `features/`.
- A feature must **never** import another feature's internals. If two features
  share code, promote it to `components/` or `lib/`.

Two files per feature are special:

- `features/<name>/index.ts` - the only thing route files import.
- `features/<name>/types.ts` - the feature's domain types.

## Adding a page

1. Add the path to `ROUTES` in `src/config/routes.ts`.
2. Create `src/app/<group>/<path>/page.tsx` that composes feature components.
3. Export `metadata` for the title/description.

Typed routes are on: `href` values that are not real routes fail
`npm run typecheck`, so a stale link is caught in CI rather than by a user.

## Adding a feature

Copy the `features/auth` layout:

| Folder        | Contains                                          |
| ------------- | ------------------------------------------------- |
| `components/` | Feature-specific UI                               |
| `data/`       | Static, typed content (options, copy)              |
| `hooks/`      | Stateful logic that the components consume         |
| `lib/`        | Pure helpers with no React dependency              |
| `schemas/`    | Validation + payload mapping (framework-agnostic)  |
| `services/`   | API access; returns `Result<T>`, never throws      |
| `types.ts`    | Domain types                                       |

## Styling

- Design tokens live in `src/styles/theme.css` and are exposed to Tailwind through
  `@theme`. Use `bg-brand-500`, `text-ink`, `rounded-card`, `font-display` - never
  raw hex values.
- `src/app/globals.css` holds only the base layer; component styling uses utilities.
- `cn()` (`@/lib/utils`) joins conditional class names.
- Dark mode is intentionally not implemented: the mockups are light-only. Add a
  `@custom-variant dark` plus a `prefers-color-scheme` block in `theme.css` if it
  ever becomes a requirement.

## Environment

| Variable                   | Scope  | Purpose                                     |
| -------------------------- | ------ | ------------------------------------------- |
| `NEXT_PUBLIC_APP_URL`      | client | Canonical origin (port 3004 in development)  |
| `PORT`                     | server | Port for `next dev` / `next start`           |
| `NEXT_PUBLIC_API_BASE_URL` | client | Backend base URL                             |
| `NEXT_PUBLIC_AUTH_MOCK`    | client | `false` switches auth to the real API        |

`src/config/env.ts` is client-safe. Any secret must live in a separate
server-only module (`src/config/server-env.ts` pattern) that only Server
Components, route handlers and `src/proxy.ts` import.

Never read env through a dynamic key (`process.env[key]`): Next.js inlines only
static `process.env.NEXT_PUBLIC_*` expressions in client bundles.

## Current state and next steps

Built: `/register`, `/register/choose-role`, and the 404 page.

Deliberately **not** built - rather than faked, each was left out:

1. **Home page** - `/` redirects to `/register`. Replace `src/app/page.tsx`.
2. **Login page** - the "Log in" line on the auth cards is plain text until
   `/login` exists; `ROUTES` has a commented slot for it.
3. **Dashboard** - where sign-up should land. `/register` shows an in-place
   success panel instead.
4. **Auth guard** - re-add `src/proxy.ts` (Next 16's `middleware.ts`) together
   with a server-only env module for `AUTH_GUARD_ENABLED` and
   `SESSION_COOKIE_NAME`. Both were removed while they had no consumer.
5. **Real auth API** - set `NEXT_PUBLIC_AUTH_MOCK=false`; `authService` then calls
   `POST /auth/register` through `lib/http/api-client.ts`. The mock lives in
   `features/auth/services/auth.service.ts`.
6. **Tests** - no runner is configured yet. `lib/utils`, `features/*/schemas` and
   `features/*/services` are written as pure functions specifically so they can
   be unit tested without a DOM.

## Verification

```bash
npm run verify   # typegen -> typecheck -> lint -> build
```

Run this before pushing. `npm run typegen` regenerates the typed-route
declarations that `PageProps<'/route'>` depends on.
