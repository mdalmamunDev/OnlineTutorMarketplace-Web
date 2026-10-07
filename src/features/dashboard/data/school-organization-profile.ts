/**
 * Organization profile behind the test-center dashboard's
 * "Organization Profile" screen, taken from
 * `docs/design/school-dashboard/organization-profile.svg`.
 */

export interface AvailableDayOption {
  /** Short glyph shown in the day picker (Mon-Sun). */
  shortLabel: string;
  /** Full day name, used for accessible labels. */
  label: string;
}

export interface SchoolOrganizationProfileData {
  organizationName: string;
  about: string;
  organizationType: string;
  exams: readonly string[];
  programs: readonly string[];
  /** Full day names (e.g. "Monday") the organization is available. */
  availableDays: readonly string[];
  address: string;
  contactWeb: string;
  contactEmail: string;
  contactPhone: string;
  facilities: readonly string[];
}

/** Raw values from the edit form, before they become a saved profile. */
export type SchoolOrganizationProfileDraft = {
  organizationName: string;
  about: string;
  organizationType: string;
  exams: readonly string[];
  programs: readonly string[];
  availableDays: readonly string[];
  address: string;
  contactWeb: string;
  contactEmail: string;
  contactPhone: string;
  facilities: readonly string[];
  /** Custom facility typed into the "add" box; not saved on its own. */
  customFacility: string;
};

export const ORGANIZATION_TYPE_OPTIONS: readonly string[] = [
  "School",
  "Test Center",
  "School + Test Center",
];

export const EXAM_OPTIONS: readonly string[] = [
  "STA Exam",
  "SAT/IELTS Prep Track Exam",
  "Math Exam",
  "GRE Exam",
  "GMAT Exam",
];

export const PROGRAM_OPTIONS: readonly string[] = [
  "K-12 General Curriculum",
  "IB Diploma Programme",
  "SAT / IELTS Prep Track",
];

export const AVAILABLE_DAY_OPTIONS: readonly AvailableDayOption[] = [
  { shortLabel: "M", label: "Monday" },
  { shortLabel: "T", label: "Tuesday" },
  { shortLabel: "W", label: "Wednesday" },
  { shortLabel: "T", label: "Thursday" },
  { shortLabel: "F", label: "Friday" },
  { shortLabel: "S", label: "Saturday" },
  { shortLabel: "S", label: "Sunday" },
];

export const FACILITY_OPTIONS: readonly string[] = [
  "Computer-based testing",
  "Paper-based testing",
  "Proctored rooms",
  "Quiet study area",
  "Parking",
  "Cafeteria",
  "Library",
];

export const DEFAULT_SCHOOL_ORGANIZATION_PROFILE: SchoolOrganizationProfileData = {
  organizationName: "ABC International School",
  about:
    "20+ years serving Lagos with a rigorous IB curriculum and dedicated exam-prep support.",
  organizationType: "School + Test Center",
  exams: ["STA Exam", "SAT/IELTS Prep Track Exam", "Math Exam"],
  programs: ["K-12 General Curriculum", "IB Diploma Programme", "SAT / IELTS Prep Track"],
  availableDays: ["Monday", "Wednesday", "Friday"],
  address: "14 Adeola Odeku Street, Victoria Island, Lagos, Nigeria",
  contactWeb: "https://aabcinternational.edu.ng ",
  contactEmail: "admissions@abcinternational.edu.ng",
  contactPhone: "+234 801 234 5678",
  facilities: [
    "Computer-based testing",
    "Paper-based testing",
    "Proctored rooms",
    "Quiet study area",
    "Parking",
  ],
};

/**
 * Seeds the edit form from the saved profile. The custom-facility box always
 * starts empty - it is an input buffer, never a saved value.
 */
export function organizationProfileDraftFrom(
  profile: SchoolOrganizationProfileData,
): SchoolOrganizationProfileDraft {
  return { ...profile, customFacility: "" };
}
