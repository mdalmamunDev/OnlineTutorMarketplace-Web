import type { Route } from "next";
import { ROUTES } from "@/config";
import type {
  AuthUser,
  LoggedInAccount,
  OrganizationOnboardingFlags,
  TutorOnboardingFlags,
} from "../types";

/** Ordered tutor onboarding steps driven by Backend `TutorProfile` flags. */
export type TutorOnboardingStep = "intro" | "expertise" | "first-service" | "verification";

/** Ordered organization onboarding steps driven by Backend `Organization` flags. */
export type OrganizationOnboardingStep = "details" | "programs" | "verification";

export type OnboardingStep =
  | { kind: "tutor"; step: TutorOnboardingStep }
  | { kind: "organization"; step: OrganizationOnboardingStep };

/**
 * Full mockup stepper ids 1–6.
 * 1–2 are shared (register / email), 3–6 are tutor complete-profile.
 */
export type TutorStepperStepId = 1 | 2 | 3 | 4 | 5 | 6;

/** Tutor steps that have back-nav routes (register / email stay non-linked). */
export type TutorRoutableStepId = 3 | 4 | 5 | 6;

/**
 * Full mockup stepper ids 1–5.
 * 1–2 are shared (register / email), 3–5 are organization complete-profile.
 */
export type OrgStepperStepId = 1 | 2 | 3 | 4 | 5;

/** Organization steps that have back-nav routes (register / email stay non-linked). */
export type OrgRoutableStepId = 3 | 4 | 5;

type AccountLike = Pick<
  AuthUser,
  "roles" | "tutorProfile" | "organization" | "verificationStatus"
> | LoggedInAccount;

const TUTOR_STEP_ROUTES: Record<TutorRoutableStepId, Route> = {
  3: ROUTES.onboardingTutorIntro,
  4: ROUTES.onboardingTutorExpertise,
  5: ROUTES.onboardingTutorService,
  6: ROUTES.onboardingTutorVerification,
};

const ORG_STEP_ROUTES: Record<OrgRoutableStepId, Route> = {
  3: ROUTES.onboardingOrgDetails,
  4: ROUTES.onboardingOrgPrograms,
  5: ROUTES.onboardingOrgVerification,
};

function tutorFlags(account: AccountLike): TutorOnboardingFlags | null {
  return account.tutorProfile ?? null;
}

function organizationFlags(account: AccountLike): OrganizationOnboardingFlags | null {
  return account.organization ?? null;
}

/** Hold on the verification screen for both pending review and admin rejection. */
function needsVerificationHold(account: AccountLike): boolean {
  const status = account.verificationStatus;
  return status === "pending" || status === "rejected";
}

function isOrganizationRole(account: AccountLike): boolean {
  return account.roles.includes("school") || account.roles.includes("center");
}

/** Maps a tutor onboarding pathname onto the mockup step id (3–6). */
export function tutorStepIdFromPath(
  pathname: string | null | undefined,
): TutorStepperStepId | null {
  if (!pathname) {
    return null;
  }
  if (pathname === ROUTES.onboardingTutorIntro) {
    return 3;
  }
  if (pathname === ROUTES.onboardingTutorExpertise) {
    return 4;
  }
  if (pathname === ROUTES.onboardingTutorService) {
    return 5;
  }
  if (pathname === ROUTES.onboardingTutorVerification) {
    return 6;
  }
  return null;
}

/** Maps an organization onboarding pathname onto the mockup step id (3–5). */
export function orgStepIdFromPath(
  pathname: string | null | undefined,
): OrgStepperStepId | null {
  if (!pathname) {
    return null;
  }
  if (pathname === ROUTES.onboardingOrgDetails) {
    return 3;
  }
  if (pathname === ROUTES.onboardingOrgPrograms) {
    return 4;
  }
  if (pathname === ROUTES.onboardingOrgVerification) {
    return 5;
  }
  return null;
}

/**
 * Furthest tutor step unlocked for progress + stepper links.
 * After first service is created, step 6 (verification) is reachable.
 */
export function maxReachableTutorStep(account: AccountLike): TutorRoutableStepId {
  if (!account.roles.includes("tutor")) {
    return 3;
  }

  const tutor = tutorFlags(account);
  if (!tutor?.introSubmitted) {
    return 3;
  }
  if (!tutor.expertiseSubmitted) {
    return 4;
  }
  if (!tutor.firstServiceCreated) {
    return 5;
  }
  return 6;
}

/**
 * Furthest organization step unlocked for progress + stepper links.
 * After programs are submitted, step 5 (verification) is reachable.
 */
export function maxReachableOrgStep(account: AccountLike): OrgRoutableStepId {
  if (!isOrganizationRole(account)) {
    return 3;
  }

  const org = organizationFlags(account);
  if (!org?.detailsSubmitted) {
    return 3;
  }
  if (!org.programSubmitted) {
    return 4;
  }
  return 5;
}

/** Route for a clickable tutor stepper tab (register / email stay non-linked). */
export function tutorStepRoute(stepId: TutorStepperStepId): Route | null {
  if (stepId === 1 || stepId === 2) {
    return null;
  }
  return TUTOR_STEP_ROUTES[stepId];
}

/** Route for a clickable organization stepper tab (register / email stay non-linked). */
export function orgStepRoute(stepId: OrgStepperStepId): Route | null {
  if (stepId === 1 || stepId === 2) {
    return null;
  }
  return ORG_STEP_ROUTES[stepId];
}

/**
 * Next incomplete onboarding step for tutors / schools / centers.
 *
 * Students have no onboarding gate. Mixed student+tutor accounts still finish
 * tutor steps before the dashboard. School/center share one organization row.
 *
 * Verification is not a form step: after profile steps complete, a `pending`
 * or `rejected` `verificationStatus` keeps the account on the verification screen.
 */
export function nextOnboardingStep(account: AccountLike): OnboardingStep | null {
  const roles = account.roles;

  if (roles.includes("tutor")) {
    const tutor = tutorFlags(account);
    if (!tutor?.introSubmitted) {
      return { kind: "tutor", step: "intro" };
    }
    if (!tutor.expertiseSubmitted) {
      return { kind: "tutor", step: "expertise" };
    }
    if (!tutor.firstServiceCreated) {
      return { kind: "tutor", step: "first-service" };
    }
    if (needsVerificationHold(account)) {
      return { kind: "tutor", step: "verification" };
    }
  }

  if (isOrganizationRole(account)) {
    const org = organizationFlags(account);
    if (!org?.detailsSubmitted) {
      return { kind: "organization", step: "details" };
    }
    if (!org.programSubmitted) {
      return { kind: "organization", step: "programs" };
    }
    if (needsVerificationHold(account)) {
      return { kind: "organization", step: "verification" };
    }
  }

  return null;
}

/** Maps an onboarding step onto its route. */
export function onboardingRoute(step: OnboardingStep): Route {
  if (step.kind === "tutor") {
    if (step.step === "intro") {
      return ROUTES.onboardingTutorIntro;
    }
    if (step.step === "expertise") {
      return ROUTES.onboardingTutorExpertise;
    }
    if (step.step === "verification") {
      return ROUTES.onboardingTutorVerification;
    }
    return ROUTES.onboardingTutorService;
  }

  if (step.step === "details") {
    return ROUTES.onboardingOrgDetails;
  }
  if (step.step === "verification") {
    return ROUTES.onboardingOrgVerification;
  }

  return ROUTES.onboardingOrgPrograms;
}

/** True when `pathname` is one of the complete-profile onboarding screens. */
export function isOnboardingPath(pathname: string | null | undefined): boolean {
  if (!pathname) {
    return false;
  }

  return (
    pathname === ROUTES.onboardingTutorIntro ||
    pathname === ROUTES.onboardingTutorExpertise ||
    pathname === ROUTES.onboardingTutorService ||
    pathname === ROUTES.onboardingTutorVerification ||
    pathname === ROUTES.onboardingOrgDetails ||
    pathname === ROUTES.onboardingOrgPrograms ||
    pathname === ROUTES.onboardingOrgVerification ||
    pathname.startsWith("/onboarding/")
  );
}

/** True when the account still owes tutor / organization onboarding. */
export function needsOnboarding(account: AccountLike): boolean {
  return nextOnboardingStep(account) !== null;
}

/** True when this onboarding URL is allowed for the account’s progress. */
export function isAllowedOnboardingPath(
  pathname: string | null | undefined,
  account: AccountLike,
): boolean {
  if (!pathname) {
    return false;
  }

  if (pathname === ROUTES.onboardingTutorVerification) {
    return (
      account.roles.includes("tutor") &&
      Boolean(tutorFlags(account)?.firstServiceCreated) &&
      needsVerificationHold(account)
    );
  }

  if (pathname === ROUTES.onboardingOrgVerification) {
    return (
      isOrganizationRole(account) &&
      Boolean(organizationFlags(account)?.programSubmitted) &&
      needsVerificationHold(account)
    );
  }

  const tutorStep = tutorStepIdFromPath(pathname);
  if (tutorStep !== null && tutorStep <= 5) {
    return (
      account.roles.includes("tutor") &&
      tutorStep <= maxReachableTutorStep(account)
    );
  }

  const orgStep = orgStepIdFromPath(pathname);
  if (orgStep !== null && orgStep <= 4) {
    return isOrganizationRole(account) && orgStep <= maxReachableOrgStep(account);
  }

  const required = nextOnboardingStep(account);
  return required !== null && onboardingRoute(required) === pathname;
}
