"use client";

import { useEffect, type ReactNode } from "react";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { persistor, store } from "./index";

/**
 * Clears the one-off localStorage keys used before Redux was introduced, so a
 * user who already signed in does not keep a stale parallel session.
 */
function clearLegacyAuthKeys(): void {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem("otm_access_token");
  window.localStorage.removeItem("otm_refresh_token");
  window.localStorage.removeItem("otm_auth_user");
}

function LegacyCleanup({ children }: { children: ReactNode }): ReactNode {
  useEffect(() => {
    clearLegacyAuthKeys();
  }, []);

  return children;
}

/** Redux + redux-persist gate — mirrors Admin's `Provider` → `PersistGate`. */
export function ReduxProvider({ children }: { children: ReactNode }): ReactNode {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <LegacyCleanup>{children}</LegacyCleanup>
      </PersistGate>
    </Provider>
  );
}
