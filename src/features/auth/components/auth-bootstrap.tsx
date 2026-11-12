"use client";

import { useEffect, type ReactNode } from "react";
import { setAuthReady } from "@/store/auth-slice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { authService } from "../services/auth.service";

/**
 * After persist rehydrates a token, refresh the user from `GET /user/profile`
 * (same pattern as Admin's AuthProvider). Keeps `profileImage` current.
 */
export function AuthBootstrap({ children }: { children: ReactNode }): ReactNode {
  const dispatch = useAppDispatch();
  const token = useAppSelector((state) => state.auth.token);

  useEffect(() => {
    let cancelled = false;

    async function bootstrap(): Promise<void> {
      if (!token) {
        dispatch(setAuthReady());
        return;
      }

      await authService.fetchProfile({ force: true });
      if (!cancelled) {
        dispatch(setAuthReady());
      }
    }

    void bootstrap();

    return () => {
      cancelled = true;
    };
  }, [token, dispatch]);

  return children;
}
