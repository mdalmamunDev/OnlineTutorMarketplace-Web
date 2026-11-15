"use client";

import type { ReactNode } from "react";
import { useAuthSession } from "@/features/auth";
import { VerificationPending } from "./verification-pending";
import { VerificationRejected } from "./verification-rejected";

/** Organization verification hold — picks pending or rejected screen from session. */
export function OrgVerificationGate(): ReactNode {
  const { session } = useAuthSession();

  if (session?.verificationStatus === "rejected") {
    return (
      <VerificationRejected
        variant="organization"
        description="Your organization application was not approved. You can’t access the organization dashboard until an admin reviews and verifies your profile. If you believe this is a mistake, contact support."
      />
    );
  }

  return (
    <VerificationPending
      variant="organization"
      description="Your organization profile has been submitted and is currently under review. We'll notify you once it's approved."
    />
  );
}
