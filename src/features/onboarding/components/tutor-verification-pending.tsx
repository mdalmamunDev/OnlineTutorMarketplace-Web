import type { ReactNode } from "react";
import { VerificationPending } from "./verification-pending";

/** Tutor verification gate — shared UI with tutor-specific copy. */
export function TutorVerificationPending(): ReactNode {
  return (
    <VerificationPending
      variant="tutor"
      pageTitle="Become a Tutor"
      description="Your application has been submitted and is currently under review. We'll notify you once it's approved."
    />
  );
}
