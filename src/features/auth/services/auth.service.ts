import { publicEnv } from "@/config/env";
import { apiRequest } from "@/lib/http/api-client";
import type { ApiError, Result } from "@/types/common";
import { normalizeAuthUser } from "../lib/normalize-auth-user";
import { isUserRole, normalizeUserRoles } from "../lib/role";
import { store } from "@/store";
import {
  clearAuthSession,
  getAccessToken,
  getRefreshToken,
  getStoredAuthUser,
  saveAuthSession,
  saveAuthTokens,
  saveAuthUser,
  toLoggedInAccount,
} from "../lib/session";
import { toSignUpApiBody } from "../schemas/register.payload";
import type {
  AuthTokens,
  AuthUser,
  LoggedInAccount,
  LoginAccountInput,
  RegisterAccountInput,
  RegisteredAccount,
  ResendOtpInput,
  UserRole,
  VerifyEmailInput,
} from "../types";

/**
 * Simulated backend latency for the register mock only.
 * Sign-in / verify / refresh always hit the real API.
 */
const MOCK_LATENCY_MS = 700;

/** Emails "already registered" during this browser session (register mock only). */
const mockRegisteredEmails = new Set<string>();

interface SignInApiData {
  accessToken: string;
  refreshToken: string;
  user: unknown;
}

interface SignUpApiData {
  user: unknown;
}

function toRegisteredAccount(user: AuthUser): RegisteredAccount {
  const roles = normalizeUserRoles(user.roles.filter(isUserRole));

  return {
    accountId: String(user.id),
    email: user.email,
    name: user.name,
    roles: roles as UserRole[],
    emailVerified: user.emailVerified,
  };
}

function withEmailConflict(error: ApiError): ApiError {
  if (error.status !== 409) {
    return error;
  }

  return {
    ...error,
    fieldErrors: {
      ...error.fieldErrors,
      email: error.fieldErrors?.email ?? error.message,
    },
  };
}

/**
 * In-memory stand-in for sign-up when `NEXT_PUBLIC_AUTH_MOCK=true`.
 * Sign-in / verify do not use this.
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
      message: "Email is already registered",
      fieldErrors: { email: "Email is already registered" },
    };

    return { ok: false, error };
  }

  mockRegisteredEmails.add(email);

  return {
    ok: true,
    data: {
      accountId: `mock_${mockRegisteredEmails.size.toString(36)}`,
      email,
      name: input.fullName.trim(),
      roles: input.roles,
      emailVerified: false,
    },
  };
}

/** `POST /api/v1/auth/sign-up` → public user (unverified; no tokens). */
async function registerAccountRequest(
  input: RegisterAccountInput,
): Promise<Result<RegisteredAccount>> {
  const result = await apiRequest<SignUpApiData>("/auth/sign-up", {
    method: "POST",
    body: toSignUpApiBody(input),
  });

  if (!result.ok) {
    return { ok: false, error: withEmailConflict(result.error) };
  }

  const user = normalizeAuthUser(result.data.user);
  if (!user) {
    return {
      ok: false,
      error: {
        status: 500,
        code: "invalid_user_payload",
        message: "Account created but the response was incomplete. Please try logging in.",
      },
    };
  }

  return { ok: true, data: toRegisteredAccount(user) };
}

/** Persist tokens + user the same way for sign-in and verify-email. */
async function persistSessionFromAuthData(
  data: SignInApiData,
): Promise<Result<LoggedInAccount>> {
  const tokens = {
    accessToken: data.accessToken,
    refreshToken: data.refreshToken,
  };
  const user = normalizeAuthUser(data.user);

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

  const profile = await fetchProfileRequest(tokens.accessToken);
  if (profile.ok) {
    saveAuthUser(profile.data);
    return { ok: true, data: toLoggedInAccount(profile.data, tokens) };
  }

  return { ok: true, data: toLoggedInAccount(user, tokens) };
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

  return persistSessionFromAuthData(result.data);
}

/** `POST /api/v1/auth/verify-email` → tokens + user; persists the session on success. */
async function verifyEmailRequest(input: VerifyEmailInput): Promise<Result<LoggedInAccount>> {
  const result = await apiRequest<SignInApiData>("/auth/verify-email", {
    method: "POST",
    body: {
      email: input.email.trim().toLowerCase(),
      code: input.code.trim(),
    },
  });

  if (!result.ok) {
    return result;
  }

  return persistSessionFromAuthData(result.data);
}

/** `POST /api/v1/auth/resend-otp` — generic success even when the account is unknown. */
async function resendOtpRequest(input: ResendOtpInput): Promise<Result<undefined>> {
  return apiRequest<undefined>("/auth/resend-otp", {
    method: "POST",
    body: {
      email: input.email.trim().toLowerCase(),
      purpose: input.purpose,
    },
  });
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
  /** Always calls the real backend `POST /auth/verify-email`. */
  verifyEmail(input: VerifyEmailInput): Promise<Result<LoggedInAccount>> {
    return verifyEmailRequest(input);
  },
  /** Always calls the real backend `POST /auth/resend-otp`. */
  resendOtp(input: ResendOtpInput): Promise<Result<undefined>> {
    return resendOtpRequest(input);
  },
  /**
   * `GET /user/profile` — serves from Redux `auth.user` when warm unless `force`.
   * Backend may also serve from Redis (`extra.cached`). On `401` / `403`
   * (after one refresh attempt) clears tokens + auth session.
   */
  async fetchProfile(options: { force?: boolean } = {}): Promise<Result<AuthUser>> {
    if (!options.force) {
      const cached = getStoredAuthUser();
      const token = store.getState().auth.token;
      if (cached && token) {
        return { ok: true, data: cached };
      }
    }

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
