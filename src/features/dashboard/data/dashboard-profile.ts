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
