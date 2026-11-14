"use client";

import { useAppSelector } from "@/store/hooks";
import type { LoggedInAccount } from "../types";

export interface UseAuthSessionResult {
  session: LoggedInAccount | null;
  /** `false` until redux-persist has rehydrated and auth is marked ready. */
  isReady: boolean;
  isLoggedIn: boolean;
}

/**
 * Reads the auth session from Redux (persisted to localStorage).
 *
 * While `auth.isLoading` is true the UI should treat the session as unknown so
 * marketing chrome does not flash the wrong CTA during rehydration.
 */
export function useAuthSession(): UseAuthSessionResult {
  const user = useAppSelector((state) => state.auth.user);
  const token = useAppSelector((state) => state.auth.token);
  const refreshToken = useAppSelector((state) => state.auth.refreshToken);
  const isLoading = useAppSelector((state) => state.auth.isLoading);

  const session: LoggedInAccount | null =
    user && token && refreshToken
      ? {
          accountId: String(user.id),
          email: user.email,
          name: user.name,
          roles: user.roles,
          profileImage: user.profileImage,
          emailVerified: user.emailVerified,
          verificationStatus: user.verificationStatus ?? null,
          tutorProfile: user.tutorProfile ?? null,
          organization: user.organization ?? null,
          accessToken: token,
          refreshToken,
        }
      : null;

  return {
    session,
    isReady: !isLoading,
    isLoggedIn: session !== null,
  };
}
