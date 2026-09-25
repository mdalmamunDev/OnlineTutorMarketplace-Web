import type { DashboardRole } from "@/config";
import type { IconType } from "react-icons";

/** One link in a role-specific dashboard sidebar. */
export interface DashboardNavItem {
  label: string;
  /** URL-safe segment used below the role dashboard URL. */
  slug: string;
  icon: IconType;
  href: string;
}

/** Presentation data shared by the dashboard shell and switcher. */
export interface DashboardRoleDetails {
  label: string;
  avatar: string;
  description: string;
}

export type DashboardRoleConfig = Record<
  DashboardRole,
  {
    details: DashboardRoleDetails;
    navigation: readonly DashboardNavItem[];
  }
>;
