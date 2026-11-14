import type {
  AuthUser,
  OrganizationOnboardingFlags,
  TutorOnboardingFlags,
} from "../types";

function readBoolean(value: unknown): boolean {
  return value === true;
}

function normalizeTutorProfile(raw: unknown): TutorOnboardingFlags | null {
  if (typeof raw !== "object" || raw === null) {
    return null;
  }

  const profile = raw as Record<string, unknown>;

  return {
    introSubmitted: readBoolean(profile.introSubmitted ?? profile.intro_submitted),
    expertiseSubmitted: readBoolean(profile.expertiseSubmitted ?? profile.expertise_submitted),
    firstServiceCreated: readBoolean(
      profile.firstServiceCreated ?? profile.first_service_created,
    ),
  };
}

function normalizeOrganization(raw: unknown): OrganizationOnboardingFlags | null {
  if (typeof raw !== "object" || raw === null) {
    return null;
  }

  const org = raw as Record<string, unknown>;

  return {
    detailsSubmitted: readBoolean(org.detailsSubmitted ?? org.details_submitted),
    programSubmitted: readBoolean(org.programSubmitted ?? org.program_submitted),
  };
}

/**
 * Maps a backend user payload into the shape we keep in Redux.
 *
 * Accepts either camelCase (`profileImage`) or snake_case (`profile_image`) so a
 * serializer change cannot silently drop the avatar path. Nested role profiles
 * from `GET /user/profile` keep the onboarding flags used for post-auth routing.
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

  const verificationStatusRaw = user.verificationStatus ?? user.verification_status;
  const verificationStatus =
    typeof verificationStatusRaw === "string" ? verificationStatusRaw : null;

  return {
    id: Number(id),
    name,
    email,
    roles,
    emailVerified: Boolean(user.emailVerified ?? user.email_verified),
    status: typeof user.status === "string" ? user.status : "active",
    verificationStatus,
    profileImage,
    tutorProfile: normalizeTutorProfile(user.tutorProfile ?? user.tutor_profile),
    organization: normalizeOrganization(user.organization),
  };
}
