import type { Route } from "next";
import { ROUTES } from "@/config";
import type {
  AuthUser,
  LoggedInAccount,
  OrganizationOnboardingFlags,
  TutorOnboardingFlags,
} from "../types";

/** Ordered tutor onboarding steps driven by Backend `TutorProfile` flags. */
export type TutorOnboardingStep = "intro" | "expertise" | "first-service";

/** Ordered organisation onboarding steps driven by Backend `Organization` flags. */
export type OrganizationOnboardingStep = "details" | "programs";

export type OnboardingStep =
  | { kind: "tutor"; step: TutorOnboardingStep }
  | { kind: "organization"; step: OrganizationOnboardingStep };

/**
 * Full mockup stepper ids 1–6.
 * 1–2 are shared (register / email), 3–6 are tutor complete-profile.
 */
export type TutorStepperStepId = 1 | 2 | 3 | 4 | 5 | 6;

/** Tutor steps that have routes today (verification is reserved). */
export type TutorRoutableStepId = 3 | 4 | 5;

type AccountLike = Pick<AuthUser, "roles" | "tutorProfile" | "organization"> | LoggedInAccount;

const TUTOR_STEP_ROUTES: Record<TutorRoutableStepId, Route> = {
  3: ROUTES.onboardingTutorIntro,
  4: ROUTES.onboardingTutorExpertise,
  5: ROUTES.onboardingTutorService,
};

function tutorFlags(account: AccountLike): TutorOnboardingFlags | null {
  return account.tutorProfile ?? null;
}

function organizationFlags(account: AccountLike): OrganizationOnboardingFlags | null {
  return account.organization ?? null;
}

/** Maps a tutor onboarding pathname onto the mockup step id (3–5). */
export function tutorStepIdFromPath(
  pathname: string | null | undefined,
): TutorRoutableStepId | null {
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
  return null;
}

/**
 * Furthest tutor step the account may open.
 * Completed steps stay reachable so the user can go back via the stepper.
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
  return 5;
}

/** Route for a clickable tutor stepper tab (shared + verification have no back-nav). */
export function tutorStepRoute(stepId: TutorStepperStepId): Route | null {
  if (stepId === 1 || stepId === 2 || stepId === 6) {
    return null;
  }
  return TUTOR_STEP_ROUTES[stepId];
}

/**
 * Next incomplete onboarding step for tutors / schools / centers.
 *
 * Students have no onboarding gate. Mixed student+tutor accounts still finish
 * tutor steps before the dashboard. School/center share one organisation row.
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
  }

  if (roles.includes("school") || roles.includes("center")) {
    const org = organizationFlags(account);
    if (!org?.detailsSubmitted) {
      return { kind: "organization", step: "details" };
    }
    if (!org.programSubmitted) {
      return { kind: "organization", step: "programs" };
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
    return ROUTES.onboardingTutorService;
  }

  if (step.step === "details") {
    return ROUTES.onboardingOrgDetails;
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
    pathname === ROUTES.onboardingOrgDetails ||
    pathname === ROUTES.onboardingOrgPrograms ||
    pathname.startsWith("/onboarding/")
  );
}

/** True when the account still owes tutor / organisation onboarding. */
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

  const tutorStep = tutorStepIdFromPath(pathname);
  if (tutorStep !== null) {
    return account.roles.includes("tutor") && tutorStep <= maxReachableTutorStep(account);
  }

  const required = nextOnboardingStep(account);
  return required !== null && onboardingRoute(required) === pathname;
}
