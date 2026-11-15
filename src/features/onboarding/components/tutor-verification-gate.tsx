"use client";

import type { ReactNode } from "react";
import { useAuthSession } from "@/features/auth";
import { VerificationPending } from "./verification-pending";
import { VerificationRejected } from "./verification-rejected";

/** Tutor verification hold — picks pending or rejected screen from session. */
export function TutorVerificationGate(): ReactNode {
  const { session } = useAuthSession();

  if (session?.verificationStatus === "rejected") {
    return (
      <VerificationRejected
        variant="tutor"
        description="Your tutor application was not approved. You can’t access the tutor dashboard until an admin reviews and verifies your profile. If you believe this is a mistake, contact support."
      />
    );
  }

  return (
    <VerificationPending
      variant="tutor"
      description="Your application has been submitted and is currently under review. We'll notify you once it's approved."
    />
  );
}
