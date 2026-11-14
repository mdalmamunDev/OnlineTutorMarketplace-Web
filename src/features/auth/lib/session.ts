import { store } from "@/store";
import { logout, setLogin, setTokens, setUser } from "@/store/auth-slice";
import { normalizeAuthUser } from "./normalize-auth-user";
import type { AuthTokens, AuthUser, LoggedInAccount } from "../types";

/** Maps the API user + tokens into the domain shape the login UI uses. */
export function toLoggedInAccount(user: AuthUser, tokens: AuthTokens): LoggedInAccount {
  return {
    accountId: String(user.id),
    email: user.email,
    name: user.name,
    roles: user.roles,
    profileImage: user.profileImage ?? null,
    emailVerified: user.emailVerified,
    verificationStatus: user.verificationStatus ?? null,
    tutorProfile: user.tutorProfile ?? null,
    organization: user.organization ?? null,
    accessToken: tokens.accessToken,
    refreshToken: tokens.refreshToken,
  };
}

/** Writes the API user + tokens into the Redux auth slice (localStorage via persist). */
export function saveAuthSession(rawUser: unknown, tokens: AuthTokens): void {
  const user = normalizeAuthUser(rawUser);
  if (!user) {
    return;
  }

  store.dispatch(
    setLogin({
      user,
      token: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    }),
  );
}

/** Replaces the stored user (e.g. after `GET /user/profile`). */
export function saveAuthUser(rawUser: unknown): void {
  const user = normalizeAuthUser(rawUser);
  store.dispatch(setUser({ user }));
}

/** Updates only the JWT pair after `/auth/refresh`. */
export function saveAuthTokens(tokens: AuthTokens): void {
  store.dispatch(
    setTokens({
      token: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    }),
  );
}

export function getAccessToken(): string | null {
  return store.getState().auth.token;
}

export function getRefreshToken(): string | null {
  return store.getState().auth.refreshToken;
}

export function getStoredAuthUser(): AuthUser | null {
  return store.getState().auth.user;
}

/** Rebuilds a `LoggedInAccount` from the Redux store, or `null` when signed out. */
export function getAuthSession(): LoggedInAccount | null {
  const { token, refreshToken, user } = store.getState().auth;

  if (!token || !refreshToken || !user) {
    return null;
  }

  return toLoggedInAccount(user, { accessToken: token, refreshToken });
}

/** Clears auth state in Redux (and therefore in persisted localStorage). */
export function clearAuthSession(): void {
  store.dispatch(logout());
}
