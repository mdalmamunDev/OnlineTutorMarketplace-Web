import type { ComponentType } from "react";

/** One direct contact channel rendered in the side rail. */
export interface ContactChannel {
  title: string;
  detail: string;
  /** When present, the card value becomes an interactive link. */
  href?: string;
  Icon: ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;
}
