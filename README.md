# OnTimeTutor - Web

Online tutor marketplace web client. Next.js App Router, React, TypeScript,
Tailwind CSS v4.

## Requirements

- Node.js >= 20.9 (developed on 24.x)
- npm 11+

## Getting started

```bash
npm install
cp .env.example .env.local   # Windows: copy .env.example .env.local
npm run dev
```

Open **http://localhost:3004**.

The dev server is pinned to port 3004 in `package.json` (`next dev -p 3004`) and
mirrored by `PORT` in `.env.local`, so it is never ambiguous.

## Scripts

| Command             | What it does                                              |
| ------------------- | --------------------------------------------------------- |
| `npm run dev`       | Dev server on port 3004 with HMR                           |
| `npm run build`     | Production build                                           |
| `npm run start`     | Serve the production build on port 3004                    |
| `npm run lint`      | ESLint (Next core-web-vitals + TypeScript)                 |
| `npm run typecheck` | `tsc --noEmit`                                             |
| `npm run typegen`   | Regenerate typed-route declarations                        |
| `npm run verify`    | typegen -> typecheck -> lint -> build (run before pushing)  |

## Screens

| Route                     | Description                                                  |
| ------------------------- | ------------------------------------------------------------ |
| `/`                       | Marketing landing page (static): hero + search, stats, how it works, categories, partner CTA. |
| `/register`               | "Create your account" form. Accepts `?role=` to preselect a role. |
| `/register/choose-role`   | "How do you want to use OnTimeTutor?" role chooser.          |
| `/dashboard/student`      | Student dashboard shell with the approved dashboard design.  |
| `/dashboard/student/bookings` | Student booking history with Upcoming, Past, and Cancelled filters. |
| `/dashboard/<role>/messages` | Shared responsive Messages inbox for Student, Tutor, and Test Center / School roles. |
| `/dashboard/tutor`        | Tutor dashboard shell; dashboard content is coming soon.    |
| `/dashboard/test-center`  | Test Center / School dashboard, implemented from `docs/design/school-dashboard/school-dashboard.svg`. |
| `/dashboard/test-center/profile` | Organization Profile screen with one card per profile field, implemented from `docs/design/school-dashboard/organization-profile.svg`. |
| `/dashboard/test-center/admissions` | Admissions inbox with New / Responded / All tabs, implemented from `docs/design/school-dashboard/admissions.svg`. |
| `/dashboard/test-center/programs` | Programs list with Add Program, implemented from `docs/design/school-dashboard/programs.svg`. |
| `/dashboard/test-center/analytics` | Analytics with three headline metric cards and a six-month profile views bar chart, implemented from `docs/design/school-dashboard/analytics.svg`. |
| `/dashboard/<role>/<section>` | Other role-specific dashboard sections remain “Coming soon” placeholders. |
| `/tutors`, `/schools`, `/test-centers` | Working marketplace directories. Filtering uses `?q=` / `?subject=`. |
| `/exam-glossary`          | Working exam directory. Search uses `?q=`; country cards use `?country=`. |
| `/privacy`                | Privacy Policy, transcribed from `docs/privacy-policy.svg`.  |
| `/contact`                | Get in Touch form and direct channels, transcribed from `docs/contuct-us.svg`. |
| `/about`, `/terms`        | Long-form company and legal pages. No mockups yet: the privacy comp's document layout over draft copy. |
| `/tutor-resources`, `/success-stories`, `/partners` | Marketing placeholders - the URLs are settled, the screens are not designed yet. |
| any unmatched URL         | 404 page                                                     |

The designs these screens implement are in `docs/` and `docs/design/`.

## Project layout

Short version:

- `src/app` - routing only (route groups: `(auth)`, `(dashboard)`, `(marketing)`).
- `src/features/dashboard` - role-aware dashboard shell, navigation, Student dashboard and bookings, shared Messages inbox, and placeholders.
- `src/features/auth` - the sign-up domain: components, validation, API service.
- `src/features/home` - the landing page: static sections plus their copy in
  `data/`.
- `src/features/contact` - Get in Touch form and channel cards (`docs/contuct-us.svg`).
- `src/features/legal` - the Privacy Policy and Terms of Service copy.
- `src/features/about` - the About Us copy.
- `src/components/ui` - design-system primitives.
- `src/config` - routes, environment, app metadata.
- `src/styles/theme.css` - design tokens.

Full detail, including the dependency rules and how to add a page or a feature,
is in **[ARCHITECTURE.md](./ARCHITECTURE.md)**.

## Notes for the next developer

- **The marketing site is static.** Everything under `src/app/(marketing)` is a
  Server Component with no data fetching: the hero search is a plain `GET` form
  aimed at `/tutors`, so the query string is the contract with the future search
  API. No client JavaScript is shipped for these pages.
- **Copy change:** the landing mockup spelled the brand `eduv╨╡rse` (Cyrillic
  `╨╡`) in the partner CTA and the footer; both read `OnTimeTutor` here.
- **Long-form pages share one layout.** `/privacy`, `/terms`, and `/about` are
  `components/layout/document-page.tsx` over typed copy, so a wording change is a
  data edit in `features/legal/data/*` or `features/about/data/about.ts`. The
  `/privacy` copy is the approved mockup; `/terms` and `/about` have no design
  yet and their copy still needs sign-off.
- **Placeholders are deliberate.** The 3 non-landing marketing routes without
  approved designs (`tutor-resources`, `success-stories`, `partners`)
  render `PlaceholderPage`. They exist because the header and footer navigation is
  real.
- **Copy change:** the contact mockup brands the product `eduverse` and lists
  `support@eduverse.com`; both read `OnTimeTutor` and the support address in
  `appConfig` here.
- **Copy change:** the privacy mockup brands the product `eduverse` and signs off
  with `privacy@eduverse.com`; both read `OnTimeTutor` and the address in
  `appConfig` here.
- **Auth is mocked.** `NEXT_PUBLIC_AUTH_MOCK=true` makes
  `features/auth/services/auth.service.ts` resolve in memory, including a
  duplicate-email failure. Set it to `false` to hit `NEXT_PUBLIC_API_BASE_URL`.
- **Copy change:** the mockup's role screen was titled
  "How do you want to use eduvsrse?" - treated as a typo for the product name.
- **Guardian consent** is required for every sign-up, matching the mockup. When
  an age threshold is agreed, gate it on `calculateAge(values.dateOfBirth)`
  (`features/auth/schemas/register.schema.ts`).
- **Brand logo** was extracted from the mockups into
  `public/images/brand/ontimetutor-logo.png`. It has a white background and no
  transparency - supply a transparent version before putting it on a dark
  surface.

