import type { AuthUser } from "../types";

/**
 * Maps a backend user payload into the shape we keep in Redux.
 *
 * Accepts either camelCase (`profileImage`) or snake_case (`profile_image`) so a
 * serializer change cannot silently drop the avatar path.
 */
export function normalizeAuthUser(raw: unknown): AuthUser | null {
  if (typeof raw !== "object" || raw === null) {
    return null;
  }

  const user = raw as Record<string, unknown>;
  const id = user.id;
  const email = user.email;
  const name = user.name;

  if (typeof id !== "number" && typeof id !== "string") {
    return null;
  }

  if (typeof email !== "string" || typeof name !== "string") {
    return null;
  }

  const roles = Array.isArray(user.roles)
    ? user.roles.filter((role): role is string => typeof role === "string")
    : typeof user.role === "string"
      ? [user.role]
      : [];

  const profileImage =
    (typeof user.profileImage === "string" && user.profileImage) ||
    (typeof user.profile_image === "string" && user.profile_image) ||
    null;

  return {
    id: Number(id),
    name,
    email,
    roles,
    emailVerified: Boolean(user.emailVerified ?? user.email_verified),
    status: typeof user.status === "string" ? user.status : "active",
    profileImage,
  };
}
