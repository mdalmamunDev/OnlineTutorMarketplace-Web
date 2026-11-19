/**
 * Route map - the single source of truth for every URL in the app.
 *
 * Always navigate with `ROUTES.*` instead of string literals so a path change
 * is a one-line edit. Route groups such as `(auth)` do not appear in URLs.
 *
 * Add a route here in the same change that adds its `page.tsx`.
 */
export const DASHBOARD_ROLES = ["student", "tutor", "test-center"] as const;
export type DashboardRole = (typeof DASHBOARD_ROLES)[number];

export const ROUTES = {
  home: "/",
  /** In-page anchor. The leading slash keeps it valid from any route. */
  howItWorks: "/#how-it-works",

  /* Accounts - route group `(auth)` */
  register: "/register",
  chooseRole: "/register/choose-role",
  login: "/login",
  verifyEmail: "/verify-email",

  /* Onboarding - route group `(onboarding)` */
  onboardingTutorIntro: "/onboarding/tutor/intro",
  onboardingTutorExpertise: "/onboarding/tutor/expertise",
  onboardingTutorService: "/onboarding/tutor/first-service",
  onboardingTutorVerification: "/onboarding/tutor/verification",
  onboardingOrgDetails: "/onboarding/organization/details",
  onboardingOrgPrograms: "/onboarding/organization/programs",
  onboardingOrgVerification: "/onboarding/organization/verification",

  /* Dashboards - route group `(dashboard)` */
  dashboardLanding: "/dashboard",
  dashboard: (role: DashboardRole) => `/dashboard/${role}`,
  dashboardSection: (role: DashboardRole, section: string) => `/dashboard/${role}/${section}`,

  /* Marketplace */
  tutors: "/tutors",
  tutorDetails: (tutorUserId: number | string) => `/tutors/${tutorUserId}`,
  schools: "/schools",
  schoolDetails: (organizationUserId: number | string) => `/schools/${organizationUserId}`,
  testCenters: "/test-centers",
  testCenterDetails: (organizationUserId: number | string) =>
    `/test-centers/${organizationUserId}`,
  examGlossary: "/exam-glossary",
  examGlossaryDetails: (slug: string) => `/exam-glossary/${slug}`,

  /* Marketing */
  tutorResources: "/tutor-resources",
  successStories: "/success-stories",
  partners: "/partners",
  about: "/about",
  contact: "/contact",
  privacy: "/privacy",
  terms: "/terms",
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];