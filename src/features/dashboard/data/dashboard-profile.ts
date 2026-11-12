import type { DashboardRole } from "@/config";

export interface DashboardProfileDetails {
  name: string;
  email: string;
  avatar: string;
  avatarAlt: string;
}

export interface DashboardPaymentMethod {
  id: string;
  /** Card scheme, used for the small brand tile. */
  brand: string;
  /** Masked digits, already formatted for display. */
  maskedNumber: string;
}

export interface DashboardNotification {
  id: string;
  label: string;
  /** The preference the account starts with. */
  enabled: boolean;
}

export const DASHBOARD_PROFILE_DETAILS: Record<DashboardRole, DashboardProfileDetails> = {
  student: {
    name: "John Doe",
    email: "john.doe@email.com",
    avatar: "/images/home/avatar-student.jpg",
    avatarAlt: "John Doe",
  },
  tutor: {
    name: "Jane Cooper",
    email: "jane.cooper@email.com",
    avatar: "/images/home/avatar-tutor.jpg",
    avatarAlt: "Jane Cooper",
  },
  "test-center": {
    name: "ABC International",
    email: "centre@abcinternational.com",
    avatar: "/images/home/avatar-student.jpg",
    avatarAlt: "ABC International",
  },
};

/** Values the Edit Profile dialog collects, before they become a saved profile. */
export interface DashboardProfileDraft {
  /** "First Name" input. */
  firstName: string;
  /** "Last Name" input. */
  lastName: string;
  /** ISO `YYYY-MM-DD` from the date-of-birth control. */
  dateOfBirth: string;
  /** "Email" input. */
  email: string;
  /** "Current Password" input, required only when changing the password. */
  currentPassword: string;
  /** "New Password" input. Left empty to keep the current password. */
  newPassword: string;
  /** "Confirm Password" input. */
  confirmPassword: string;
}

export const EMPTY_PROFILE_DRAFT: DashboardProfileDraft = {
  firstName: "",
  lastName: "",
  dateOfBirth: "",
  email: "",
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

/**
 * Seeds the dialog from the saved profile.
 *
 * The comp edits the name as two boxes while the profile stores it as one
 * display name, so the split happens here: everything after the first word is
 * the last name, which round-trips names like "ABC International" intact.
 * Passwords always start empty - they are never read back out of a profile.
 */
export function profileDraftFrom(profile: DashboardProfileDetails): DashboardProfileDraft {
  const [firstName = "", ...rest] = profile.name.trim().split(/\s+/);

  return {
    ...EMPTY_PROFILE_DRAFT,
    firstName,
    lastName: rest.join(" "),
    email: profile.email,
  };
}

export const DASHBOARD_PAYMENT_METHODS: readonly DashboardPaymentMethod[] = [
  {
    id: "visa-4242",
    brand: "V",
    maskedNumber: "Visa ···· 4242",
  },
];

export const DASHBOARD_NOTIFICATIONS: readonly DashboardNotification[] = [
  { id: "booking-updates", label: "Booking updates", enabled: true },
  { id: "messages", label: "Messages", enabled: true },
  { id: "promotions", label: "Promotions & offers", enabled: false },
];
