"use client";

import type { ReactNode } from "react";
import {
  VerificationStatusTemplate,
  type VerificationStatusVariant,
} from "./verification-status-template";

export interface VerificationRejectedProps {
  variant: VerificationStatusVariant;
  description: string;
}

/** Rejected verification hold screen. */
export function VerificationRejected({
  variant,
  description,
}: VerificationRejectedProps): ReactNode {
  return (
    <VerificationStatusTemplate
      variant={variant}
      iconToneClassName="bg-danger/14 text-danger"
      title="Application Not Approved"
      description={description}
      badgeToneClassName="bg-danger/12"
      badgeDotClassName="bg-danger"
      badgeLabelClassName="text-danger"
      badgeLabel="Verification Rejected"
    />
  );
}
