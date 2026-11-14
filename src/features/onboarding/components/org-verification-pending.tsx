import type { ReactNode } from "react";
import { VerificationPending } from "./verification-pending";

/** Organization verification gate — shared UI with org-specific copy. */
export function OrgVerificationPending(): ReactNode {
  return (
    <VerificationPending
      variant="organization"
      description="Your organization profile has been submitted and is currently under review. We'll notify you once it's approved."
    />
  );
}
