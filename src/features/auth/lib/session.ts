import type { AuthTokens, AuthUser, LoggedInAccount } from "../types";

const ACCESS_TOKEN_KEY = "otm_access_token";
const REFRESH_TOKEN_KEY = "otm_refresh_token";
const USER_KEY = "otm_auth_user";

function canUseStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function readJson<T>(key: string): T | null {
  if (!canUseStorage()) {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return null;
    }

    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function writeJson(key: string, value: unknown): void {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.setItem(key, JSON.stringify(value));
}

/** Maps the API user + tokens into the domain shape the login UI uses. */
export function toLoggedInAccount(user: AuthUser, tokens: AuthTokens): LoggedInAccount {
  return {
    accountId: String(user.id),
    email: user.email,
    name: user.name,
    roles: user.roles,
    accessToken: tokens.accessToken,
    refreshToken: tokens.refreshToken,
  };
}

/** Persists tokens + user after a successful sign-in or token refresh. */
export function saveAuthSession(account: LoggedInAccount): void {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.setItem(ACCESS_TOKEN_KEY, account.accessToken);
  window.localStorage.setItem(REFRESH_TOKEN_KEY, account.refreshToken);
  writeJson(USER_KEY, {
    id: Number(account.accountId),
    name: account.name,
    email: account.email,
    roles: account.roles,
    emailVerified: true,
    status: "active",
  } satisfies AuthUser);
}

/** Updates only the JWT pair (used after `/auth/refresh`). */
export function saveAuthTokens(tokens: AuthTokens): void {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.setItem(ACCESS_TOKEN_KEY, tokens.accessToken);
  window.localStorage.setItem(REFRESH_TOKEN_KEY, tokens.refreshToken);
}

export function getAccessToken(): string | null {
  if (!canUseStorage()) {
    return null;
  }

  return window.localStorage.getItem(ACCESS_TOKEN_KEY);
}

export function getRefreshToken(): string | null {
  if (!canUseStorage()) {
    return null;
  }

  return window.localStorage.getItem(REFRESH_TOKEN_KEY);
}

export function getStoredAuthUser(): AuthUser | null {
  return readJson<AuthUser>(USER_KEY);
}

/** Rebuilds a `LoggedInAccount` from storage, or `null` when signed out. */
export function getAuthSession(): LoggedInAccount | null {
  const accessToken = getAccessToken();
  const refreshToken = getRefreshToken();
  const user = getStoredAuthUser();

  if (!accessToken || !refreshToken || !user) {
    return null;
  }

  return toLoggedInAccount(user, { accessToken, refreshToken });
}

/** Clears every auth key. Safe to call when already signed out. */
export function clearAuthSession(): void {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.removeItem(ACCESS_TOKEN_KEY);
  window.localStorage.removeItem(REFRESH_TOKEN_KEY);
  window.localStorage.removeItem(USER_KEY);
}
