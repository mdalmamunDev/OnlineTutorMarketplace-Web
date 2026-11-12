import { findRoleOption } from "../data/role-options";
import { USER_ROLES, type UserRole } from "../types";

/** Narrows an unknown value (e.g. a query segment) to a `UserRole`. */
export function isUserRole(value: unknown): value is UserRole {
  return typeof value === "string" && (USER_ROLES as readonly string[]).includes(value);
}

/** Stable order matching `USER_ROLES`, with duplicates removed. */
export function normalizeUserRoles(roles: readonly UserRole[]): UserRole[] {
  return USER_ROLES.filter((role) => roles.includes(role));
}

/** True when the set is one of the six allowed signup paths. */
export function isValidRoleSelection(roles: readonly UserRole[]): boolean {
  return findRoleOption(normalizeUserRoles(roles)) !== null;
}

/** Serializes roles for `?role=` (`student`, `student,tutor`, …). */
export function serializeUserRoles(roles: readonly UserRole[]): string {
  return normalizeUserRoles(roles).join(",");
}

/**
 * Reads roles from a `?role=` query parameter.
 *
 * Accepts a single role (`student`), a comma-separated combo (`student,tutor`),
 * or a repeated param list. Unknown or disallowed combinations resolve to `[]`
 * instead of throwing: a bad URL should never crash a page.
 */
export function parseUserRoles(value: string | string[] | undefined): UserRole[] {
  const rawParts = Array.isArray(value)
    ? value.flatMap((entry) => entry.split(","))
    : typeof value === "string"
      ? value.split(",")
      : [];

  const roles = normalizeUserRoles(
    rawParts.map((part) => part.trim()).filter(isUserRole),
  );

  return isValidRoleSelection(roles) ? roles : [];
}

/**
 * @deprecated Prefer `parseUserRoles`. Kept for any single-role call sites.
 * Returns the first role of a valid selection, or `null`.
 */
export function parseUserRole(value: string | string[] | undefined): UserRole | null {
  return parseUserRoles(value)[0] ?? null;
}
