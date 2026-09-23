import { publicEnv } from "@/config/env";
import { apiRequest } from "@/lib/http/api-client";
import type { ApiError, Result } from "@/types/common";
import type { RegisterAccountInput, RegisteredAccount } from "../types";

/**
 * Simulated backend latency so the pending state is actually visible.
 * Removed when `NEXT_PUBLIC_AUTH_MOCK=false`.
 */
const MOCK_LATENCY_MS = 700;

/** Emails "already registered" during this browser session. */
const mockRegisteredEmails = new Set<string>();

/**
 * In-memory stand-in for `POST /auth/register`.
 *
 * It exists so the sign-up screen can be built, reviewed and tested before the
 * API is available. Registering the same email twice in one session returns the
 * same 409 the real endpoint will, which keeps the error state exercised.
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
      role: input.role,
    },
  };
}

/** Real implementation, used as soon as `NEXT_PUBLIC_AUTH_MOCK=false`. */
async function registerAccountRequest(
  input: RegisterAccountInput,
): Promise<Result<RegisteredAccount>> {
  return apiRequest<RegisteredAccount>("/auth/register", { method: "POST", body: input });
}

/**
 * Auth API surface for the sign-up flow.
 *
 * Every method returns a `Result` instead of throwing, so components render
 * failures without try/catch.
 */
export const authService = {
  registerAccount(input: RegisterAccountInput): Promise<Result<RegisteredAccount>> {
    return publicEnv.authMockEnabled ? registerAccountMock(input) : registerAccountRequest(input);
  },
};
