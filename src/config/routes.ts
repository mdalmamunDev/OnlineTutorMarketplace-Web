/**
 * Route map - the single source of truth for every URL in the app.
 *
 * Always navigate with `ROUTES.*` instead of string literals so a path change
 * is a one-line edit. Route groups such as `(auth)` do not appear in URLs.
 */
export const ROUTES = {
  home: "/",
  register: "/register",
  chooseRole: "/register/choose-role",
  /**
   * Add a route here in the same change that adds its `page.tsx`.
   * Typed routes reject `href` values that are not real routes, so a stale
   * entry surfaces as a TypeScript error rather than a 404 in production.
   *
   * Next up (pages not built yet): login, dashboard.
   */
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];

