"use client";

import type { ReactNode } from "react";
import { useAuthSession } from "@/features/auth";
import { IoAlertCircleOutline } from "react-icons/io5";

/**
 * Warns signed-in non-students that tutor browsing is for student accounts.
 * Guests see nothing (marketing browse stays open); students with extra roles pass.
 */
export function StudentRoleWarning(): ReactNode {
  const { isReady, isLoggedIn, session } = useAuthSession();

  if (!isReady || !isLoggedIn || !session) {
    return null;
  }

  if (session.roles.includes("student")) {
    return null;
  }

  return (
    <div
      role="alert"
      className="mb-6 flex items-start gap-3 rounded-control border border-amber-300 bg-amber-50 p-2 text-sm text-amber-700"
    >
      <IoAlertCircleOutline className="mt-0.5 size-5 shrink-0" />
      <p className="leading-relaxed">
        You are not a student, so you cannot browse this page but cannot take any actions.
      </p>
    </div>
  );
}
