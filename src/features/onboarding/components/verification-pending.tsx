"use client";

import type { ReactNode } from "react";
import {
  VerificationStatusTemplate,
  type VerificationStatusVariant,
} from "./verification-status-template";

export interface VerificationPendingProps {
  variant: VerificationStatusVariant;
  description: string;
}

/** Pending-review verification hold screen. */
export function VerificationPending({
  variant,
  description,
}: VerificationPendingProps): ReactNode {
  return (
    <VerificationStatusTemplate
      variant={variant}
      iconToneClassName="bg-amber-500/14 text-amber-500"
      title="Application Submitted!"
      description={description}
      badgeToneClassName="bg-amber-500/12"
      badgeDotClassName="bg-amber-500"
      badgeLabelClassName="text-amber-500"
      badgeLabel="Pending Verification"
    />
  );
}
