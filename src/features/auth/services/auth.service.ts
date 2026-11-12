import { publicEnv } from "@/config/env";
import { apiRequest } from "@/lib/http/api-client";
import type { ApiError, Result } from "@/types/common";
import { normalizeAuthUser } from "../lib/normalize-auth-user";
import {
  clearAuthSession,
  getAccessToken,
  getRefreshToken,
  saveAuthSession,
  saveAuthTokens,
  saveAuthUser,
  toLoggedInAccount,
} from "../lib/session";
import type {
  AuthTokens,
  AuthUser,
  LoggedInAccount,
  LoginAccountInput,
  RegisterAccountInput,
  RegisteredAccount,
} from "../types";

/**
 * Simulated backend latency for the register mock only.
 * Sign-in / refresh always hit the real API.
 */
const MOCK_LATENCY_MS = 700;

/** Emails "already registered" during this browser session (register mock only). */
const mockRegisteredEmails = new Set<string>();

interface SignInApiData {
  accessToken: string;
  refreshToken: string;
  user: AuthUser;
}

/**
 * In-memory stand-in for sign-up while `/auth/sign-up` is not wired on the web
 * client yet. Sign-in does not use this.
 */
async function registerAccountMock(input: RegisterAccountInput): Promise<Result<RegisteredAccount>> {
  await new Promise((resolve) => {
    setTimeout(resolve, MOCK_LATENCY_MS);
  });

  const email = input.email.trim().toLowerCase();

  if (mockRegisteredEmails.has(email)) {
    const error: ApiError = {
      status: 409,
      code: "email_taken",
      message: "An account with this email already exists. Try logging in instead.",
      fieldErrors: { email: "This email is already registered." },
    };

    return { ok: false, error };
  }

  mockRegisteredEmails.add(email);

  return {
    ok: true,
    data: {
      accountId: `mock_${mockRegisteredEmails.size.toString(36)}`,
      email,
      roles: input.roles,
    },
  };
}

/** Placeholder until register is mapped onto `POST /auth/sign-up`. */
async function registerAccountRequest(
  input: RegisterAccountInput,
): Promise<Result<RegisteredAccount>> {
  return apiRequest<RegisteredAccount>("/auth/register", { method: "POST", body: input });
}

/** `POST /api/v1/auth/sign-in` → tokens + user; persists the session on success. */
async function loginAccountRequest(input: LoginAccountInput): Promise<Result<LoggedInAccount>> {
  const result = await apiRequest<SignInApiData>("/auth/sign-in", {
    method: "POST",
    body: { email: input.email, password: input.password },
  });

  if (!result.ok) {
    return result;
  }

  const tokens = {
    accessToken: result.data.accessToken,
    refreshToken: result.data.refreshToken,
  };
  const user = normalizeAuthUser(result.data.user);

  if (!user) {
    return {
      ok: false,
      error: {
        status: 500,
        code: "invalid_user_payload",
        message: "Login succeeded but the account payload was incomplete. Please try again.",
      },
    };
  }

  saveAuthSession(user, tokens);

  // Same as Admin: refresh from `/user/profile` so avatar / profile fields are current.
  const profile = await fetchProfileRequest(tokens.accessToken);
  if (profile.ok) {
    saveAuthUser(profile.data);
    return { ok: true, data: toLoggedInAccount(profile.data, tokens) };
  }

  return { ok: true, data: toLoggedInAccount(user, tokens) };
}

/** `GET /api/v1/user/profile` — full account row (includes `profileImage`). */
async function fetchProfileRequest(accessToken?: string | null): Promise<Result<AuthUser>> {
  const result = await apiRequest<unknown>("/user/profile", {
    method: "GET",
    accessToken: accessToken ?? getAccessToken(),
    // Stale access token → rotate once; if still unauthorized we clear below.
    onUnauthorized: async () => {
      const refreshed = await refreshSessionRequest();
      return refreshed.ok ? refreshed.data.accessToken : null;
    },
  });

  if (!result.ok) {
    // Same as Admin AuthProvider: dead/forbidden session → wipe tokens + user.
    if (result.error.status === 401 || result.error.status === 403) {
      clearAuthSession();
    }
    return result;
  }

  const user = normalizeAuthUser(result.data);
  if (!user) {
    return {
      ok: false,
      error: {
        status: 500,
        code: "invalid_user_payload",
        message: "Could not read your profile. Please try again.",
      },
    };
  }

  return { ok: true, data: user };
}

/**
 * `POST /api/v1/auth/refresh` — rotates the stored refresh token.
 * Clears the session when rotation fails so a dead token cannot linger.
 */
async function refreshSessionRequest(): Promise<Result<AuthTokens>> {
  const refreshToken = getRefreshToken();
  if (!refreshToken) {
    return {
      ok: false,
      error: {
        status: 401,
        code: "invalid_refresh_token",
        message: "Your session has expired. Please log in again.",
      },
    };
  }

  const result = await apiRequest<AuthTokens>("/auth/refresh", {
    method: "POST",
    body: { refreshToken },
  });

  if (!result.ok) {
    clearAuthSession();
    return result;
  }

  saveAuthTokens(result.data);
  return result;
}

/**
 * `POST /api/v1/auth/sign-out` — revokes the refresh token server-side.
 * Always clears local storage afterward, even if the network call fails.
 */
async function signOutRequest(): Promise<Result<void>> {
  const refreshToken = getRefreshToken();

  if (!refreshToken) {
    clearAuthSession();
    return { ok: true, data: undefined };
  }

  const result = await apiRequest<undefined>("/auth/sign-out", {
    method: "POST",
    body: { refreshToken },
  });

  clearAuthSession();
  return result.ok ? { ok: true, data: undefined } : result;
}

/**
 * Auth API surface for the sign-up and log-in flows.
 *
 * Every method returns a `Result` instead of throwing, so components render
 * failures without try/catch.
 */
export const authService = {
  registerAccount(input: RegisterAccountInput): Promise<Result<RegisteredAccount>> {
    return publicEnv.authMockEnabled ? registerAccountMock(input) : registerAccountRequest(input);
  },
  /** Always calls the real backend `POST /auth/sign-in`. */
  loginAccount(input: LoginAccountInput): Promise<Result<LoggedInAccount>> {
    return loginAccountRequest(input);
  },
  /**
   * Always calls the real backend `GET /user/profile` and updates Redux.
   * On `401` / `403` (after one refresh attempt) clears tokens + auth session.
   */
  async fetchProfile(): Promise<Result<AuthUser>> {
    const result = await fetchProfileRequest();
    if (result.ok) {
      saveAuthUser(result.data);
    }
    return result;
  },
  /** Always calls the real backend `POST /auth/refresh`. */
  refreshSession(): Promise<Result<AuthTokens>> {
    return refreshSessionRequest();
  },
  /** Always calls the real backend `POST /auth/sign-out`, then clears local tokens. */
  signOut(): Promise<Result<void>> {
    return signOutRequest();
  },
  clearSession(): void {
    clearAuthSession();
  },
};
