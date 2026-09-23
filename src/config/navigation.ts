import type { UrlObject } from "url";
import { ROUTES } from "./routes";

/** A destination in the site chrome. */
export interface NavLink {
  label: string;
  href: string | UrlObject;
}

/**
 * The two conversion CTAs every marketing page repeats.
 *
 * The role slugs must stay in sync with `UserRole` in `features/auth`. They are
 * written as literals so `src/config` never depends on a feature slice.
 */
export const SIGNUP_CTA: Record<"tutor" | "school" | "testCenter", NavLink> = {
  tutor: {
    label: "Become a Tutor",
    href: { pathname: ROUTES.register, query: { role: "tutor" } },
  },
  school: {
    label: "Register Your School",
    href: { pathname: ROUTES.register, query: { role: "school" } },
  },
  /** `school` covers test centers: there is no separate role for them. */
  testCenter: {
    label: "Register Your Test Center",
    href: { pathname: ROUTES.register, query: { role: "school" } },
  },
};

/** Header navigation, transcribed from the landing page mockup. */
export const PRIMARY_NAV: readonly NavLink[] = [
  { label: "Find a Tutor", href: ROUTES.tutors },
  { label: "Exam Glossary", href: ROUTES.examGlossary },
  { label: "Find a School", href: ROUTES.schools },
  { label: "Find a Test Center", href: ROUTES.testCenters },
  { label: "How It Works", href: ROUTES.howItWorks },
  { label: "Become a Tutor", href: SIGNUP_CTA.tutor.href },
];

/**
 * Secondary action in the header.
 *
 * The mockup shows this as "Switch to Tutor" next to a signed-in avatar. There
 * are no accounts yet, so it points at the role picker instead of a profile.
 */
export const SWITCH_ROLE_LINK: NavLink = {
  label: "Switch to Tutor",
  href: ROUTES.chooseRole,
};

export interface FooterColumn {
  title: string;
  links: readonly NavLink[];
}

/** Footer link columns, transcribed from the landing page mockup. */
export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    title: "For Students",
    links: [
      { label: "Find a Tutor", href: ROUTES.tutors },
      { label: "Find a School", href: ROUTES.schools },
      { label: "Find a Test Center", href: ROUTES.testCenters },
      { label: "How It Works", href: ROUTES.howItWorks },
    ],
  },
  {
    title: "For Tutors",
    links: [
      { label: "Become a Tutor", href: SIGNUP_CTA.tutor.href },
      { label: "Tutor Resources", href: ROUTES.tutorResources },
      { label: "Success Stories", href: ROUTES.successStories },
    ],
  },
  {
    title: "For Organizations",
    links: [
      { label: "Register Your School", href: SIGNUP_CTA.school.href },
      { label: "Register Your Test Center", href: SIGNUP_CTA.testCenter.href },
      { label: "Partner With Us", href: ROUTES.partners },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: ROUTES.about },
      { label: "Contact", href: ROUTES.contact },
      { label: "Privacy Policy", href: ROUTES.privacy },
      { label: "Terms of Service", href: ROUTES.terms },
    ],
  },
];