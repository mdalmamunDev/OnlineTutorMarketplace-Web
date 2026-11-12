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
| State     | Redux Toolkit + redux-persist | Auth slice persisted to **localStorage** (`src/store`) |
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
│   ├── (dashboard)/     # Route group -> shared role-aware dashboard shell
│   │   └── dashboard/   # /dashboard/[role] and role sections
│   ├── (marketing)/     # Route group -> public chrome, no URL segment
│   │   ├── layout.tsx   # SiteHeader + <main> + SiteFooter
│   │   ├── page.tsx     # `/` - the landing page
│   │   └── ...          # 4 placeholder routes, see "Marketing pages"
│   ├── globals.css      # Tailwind entry + base layer
│   ├── layout.tsx       # Root layout: fonts, metadata, providers
│   └── not-found.tsx    # Global 404
├── components/          # Reusable UI that knows nothing about the domain
│   ├── icons/           # Inline SVG icon set
│   ├── layout/          # Page chrome (container, document, header, footer, placeholder)
│   └── ui/              # Design-system primitives (Button, TextInput, ...)
├── config/              # Environment, route map, app metadata, navigation
├── features/            # Domain logic, grouped by feature
│   ├── auth/            # components/ data/ hooks/ lib/ schemas/ services/ types.ts
│   └── home/            # Landing sections + static copy (data/, types.ts)
├── lib/                 # Framework-agnostic utilities (cn, date, http)
├── providers/           # Client provider composition point
├── store/               # Redux store (auth slice + localStorage persist)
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

Every path lives in `ROUTES` (`src/config/routes.ts`), and links reference those
constants rather than raw strings. `typedRoutes` is **not** enabled - `Url` is
`string | UrlObject` - so `npm run typecheck` will not catch a typo'd `href`;
keep new links on `ROUTES`.

## Marketing pages

Everything under `src/app/(marketing)` is a **static Server Component**: no
`"use client"`, no state, no data fetching, no auth. The marketing site ships no
client JavaScript - what looks interactive is native HTML (the hero search is a
plain `GET` form aimed at `/tutors`, the mobile menu is `<details>`).

- `/` is composed from `src/features/home` sections in `(marketing)/page.tsx`.
  The page owns the order; each section owns its own markup.
- **Marketplace screens are built.** `/tutors`, `/schools`, and `/test-centers`
  list marketplace providers; `/tutors/[slug]`, `/schools/[slug]`, and
  `/test-centers/[slug]` render their profiles. Each is composed from a
  `features/*` slice, so the route files stay thin. `/tutors` and
  `/test-centers` read `?q=` on the server, making search a plain GET form
  with no client JavaScript.
- `/exam-glossary` is composed from `src/features/exam-glossary`. It reads
  `?q=` and `?country=` on the server, so both search and country filtering
  remain native GET navigation with no client JavaScript.
- `/privacy`, `/terms`, and `/about` are long-form document pages composed from
  `features/legal` and `features/about` through
  `components/layout/document-page.tsx`. Their copy is static in each feature's
  `data/`, so a wording change is a data edit. `/privacy` transcribes
  `docs/privacy-policy.svg`; `/terms` and `/about` reuse that layout because no
  mockup exists for them yet.
- `/contact` is composed from `src/features/contact`, implementing
  `docs/contuct-us.svg`. It pairs a 4-field inquiry form with 3 direct contact
  channel cards (Email, Live Chat, Headquarters). Because there is no contact
  backend in this repo yet, the form uses progressive-enhancement `mailto:`
  action with `text/plain` encoding so the submission works without client JS.
- The remaining 3 routes (`tutor-resources`, `success-stories`, `partners`) are
  placeholders rendered by `components/layout/placeholder-page.tsx`. Their paths
  come from the mockup's header and footer, so the URLs are settled before the
  screens are designed.
- **Dead affordances.** Where the mockup shows a control whose behaviour is not
  designed yet - the hero's popular-search chips, the Student/Tutor switcher,
  the tutor card, the social marks - the element is non-interactive and marked
  `aria-hidden` with a `TODO` naming what it waits for, rather than a disabled
  button that looks broken.
- **Static copy** lives in `src/features/home/data/*.ts` as typed constants.
  Figures such as "4,500+ Verified Tutors" are mockup placeholders, not data.
- The design is `docs/design/home-landing.svg`. Only the 1440 px desktop comp
  exists, so narrow layouts are an adaptation of it, not a second design.
- The mockup spelled the brand `eduvеrse` (Cyrillic `е`) in the partner CTA and
  the footer; both read `OnTimeTutor` in code.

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

Built: `/` (the landing page), `/tutors`, `/schools`, `/test-centers`, and
`/exam-glossary` plus their profile routes, the document pages (`/privacy`,
`/terms`, `/about`), the 4 placeholder marketing routes, `/register`,
`/register/choose-role`, the role-aware dashboard shell, Student dashboard and My
Bookings screens, the Tutor dashboard and My Services screens, the Test Center /
School dashboard, the shared Messages inbox for all three roles, and the 404 page.

Deliberately **not** built - rather than faked, each was left out:

1. **Non-dashboard role-specific sections without approved code** - their other
   non-dashboard sections render reusable “Coming soon” placeholders until their
   designs are wired up.
2. **Auth guard** - re-add `src/proxy.ts` (Next 16's `middleware.ts`) together
   with a server-only env module for `AUTH_GUARD_ENABLED` and
   `SESSION_COOKIE_NAME`. Both were removed while they had no consumer.
3. **Real auth API** - set `NEXT_PUBLIC_AUTH_MOCK=false`; `authService` then calls
   `POST /auth/register` through `lib/http/api-client.ts`. The mock lives in
   `features/auth/services/auth.service.ts`.
4. **Tutor search data** - `/tutors` filters the static profiles in
   `features/tutors/data/tutors.ts` through `features/tutors/lib/search.ts`.
   Replace that helper with the search API when it exists; the page, the chips
   and the hero search already speak the `?q=&subject=` contract.
5. **Tests** - no runner is configured yet. `lib/utils`, `features/*/schemas` and
   `features/*/services` are written as pure functions specifically so they can
   be unit tested without a DOM.

## Verification

```bash
npm run verify   # typegen -> typecheck -> lint -> build
```

Run this before pushing. `npm run typegen` regenerates the typed-route
declarations that `PageProps<'/route'>` depends on.
