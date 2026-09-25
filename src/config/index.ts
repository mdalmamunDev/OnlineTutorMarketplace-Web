/**
 * Public barrel for the configuration layer.
 *
 * Client Components may import from here (it re-exports only public env).
 * Server-only values are intentionally NOT re-exported: import them from
 * `@/config/server-env` so a Client Component never pulls them in by accident.
 */
export { appConfig, type AppConfig } from "./app.config";
export { publicEnv, type PublicEnv } from "./env";
export {
  FOOTER_COLUMNS,
  PRIMARY_NAV,
  SIGNUP_CTA,
  SWITCH_ROLE_LINK,
  type FooterColumn,
  type NavLink,
} from "./navigation";
export {
  DASHBOARD_ROLES,
  ROUTES,
  type AppRoute,
  type DashboardRole,
} from "./routes";