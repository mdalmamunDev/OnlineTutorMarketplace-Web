import { USER_ROLES, type UserRole } from "../types";

/** Narrows an unknown value (e.g. a query parameter) to a `UserRole`. */
export function isUserRole(value: unknown): value is UserRole {
  return typeof value === "string" && (USER_ROLES as readonly string[]).includes(value);
}

/**
 * Reads a role from a query parameter.
 *
 * `searchParams` values are `string | string[] | undefined`, so the repeated
 * form (`?role=a&role=b`) is handled by taking the first value. Unknown values
 * resolve to `null` instead of throwing: a bad URL should never crash a page.
 */
export function parseUserRole(value: string | string[] | undefined): UserRole | null {
  const candidate = Array.isArray(value) ? value[0] : value;

  return isUserRole(candidate) ? candidate : null;
}
