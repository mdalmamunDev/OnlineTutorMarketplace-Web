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

type AccountLike = Pick<AuthUser, "roles" | "tutorProfile" | "organization"> | LoggedInAccount;

function tutorFlags(account: AccountLike): TutorOnboardingFlags | null {
  return account.tutorProfile ?? null;
}

function organizationFlags(account: AccountLike): OrganizationOnboardingFlags | null {
  return account.organization ?? null;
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
