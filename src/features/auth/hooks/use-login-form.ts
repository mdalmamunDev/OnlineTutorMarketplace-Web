"use client";

import { useCallback, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { Route } from "next";
import { ROUTES } from "@/config";
import type { AsyncStatus } from "@/types/common";
import { authService } from "../services/auth.service";
import { needsOnboarding } from "../lib/onboarding";
import { loginDestination, postAuthDestination, safeNextPath } from "../lib/redirect";
import { EMPTY_LOGIN_FORM, toLoginAccountInput } from "../schemas/login.payload";
import {
  LOGIN_VALIDATABLE_FIELDS,
  validateLoginField,
  validateLoginForm,
  type LoginValidatableField,
} from "../schemas/login.schema";
import { hasErrors } from "../schemas/register.schema";
import type { LoggedInAccount, LoginFormErrors, LoginFormValues } from "../types";

export interface UseLoginFormResult {
  values: LoginFormValues;
  errors: LoginFormErrors;
  status: AsyncStatus;
  /** Message for the form-level alert (network or server failure). */
  formError: string | null;
  /** Populated once the credentials have been accepted. */
  account: LoggedInAccount | null;
  isSubmitting: boolean;
  setField: <K extends keyof LoginFormValues>(field: K, value: LoginFormValues[K]) => void;
  blurField: (field: LoginValidatableField) => void;
  handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
}

/**
 * Narrows the API's `fieldErrors` (arbitrary keys) onto our known form fields,
 * so a renamed field can never silently shadow a form error.
 */
function toFormErrors(fieldErrors: Record<string, string> | undefined): LoginFormErrors {
  const errors: LoginFormErrors = {};

  if (!fieldErrors) {
    return errors;
  }

  for (const field of LOGIN_VALIDATABLE_FIELDS) {
    const message = fieldErrors[field];

    if (message) {
      errors[field] = message;
    }
  }

  return errors;
}

/**
 * Owns every piece of log-in form state: values, validation, submission.
 *
 * Mirrors `useRegisterForm` so the two auth forms stay symmetrical; the JSX
 * stays declarative while this hook owns the state machine.
 */
export function useLoginForm(): UseLoginFormResult {
  const router = useRouter();
  const [values, setValues] = useState<LoginFormValues>({ ...EMPTY_LOGIN_FORM });
  const [errors, setErrors] = useState<LoginFormErrors>({});
  const [status, setStatus] = useState<AsyncStatus>("idle");
  const [formError, setFormError] = useState<string | null>(null);
  const [account, setAccount] = useState<LoggedInAccount | null>(null);

  const setField = useCallback(
    <K extends keyof LoginFormValues>(field: K, value: LoginFormValues[K]) => {
      setValues((current) => ({ ...current, [field]: value }));
      // Clear a field's error as soon as the user edits it; blur re-validates.
      setErrors((current) => {
        if (!current[field]) {
          return current;
        }

        const next = { ...current };
        delete next[field];
        return next;
      });
      setFormError(null);
    },
    [],
  );

  const blurField = useCallback(
    (field: LoginValidatableField) => {
      setErrors((current) => ({ ...current, [field]: validateLoginField(field, values) }));
    },
    [values],
  );

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      const nextErrors = validateLoginForm(values);
      setErrors(nextErrors);

      if (hasErrors(nextErrors)) {
        setStatus("error");
        setFormError("Please fix the highlighted fields and try again.");
        return;
      }

      setStatus("pending");
      setFormError(null);

      const payload = toLoginAccountInput(values);
      const result = await authService.loginAccount(payload);

      if (!result.ok) {
        if (result.error.code === "EMAIL_NOT_VERIFIED") {
          // Backend already emailed a fresh OTP on this failure.
          const params = new URLSearchParams({ email: payload.email.trim().toLowerCase() });
          router.replace(`${ROUTES.verifyEmail}?${params.toString()}` as Route);
          return;
        }

        setStatus("error");
        setFormError(result.error.message);
        setErrors((current) => ({ ...current, ...toFormErrors(result.error.fieldErrors) }));
        return;
      }

      setAccount(result.data);
      setStatus("success");

      // `replace`, not `push`: Back should not return to a form that has already
      // been submitted. Incomplete tutor/org profiles always win over `?next=`.
      const required = postAuthDestination(result.data);
      if (needsOnboarding(result.data)) {
        router.replace(required);
        return;
      }

      const nextFromQuery =
        typeof window !== "undefined"
          ? new URLSearchParams(window.location.search).get("next")
          : null;
      const nextPath = safeNextPath(nextFromQuery);
      router.replace(nextPath ?? loginDestination(result.data));
    },
    [router, values],
  );

  return {
    values,
    errors,
    status,
    formError,
    account,
    isSubmitting: status === "pending",
    setField,
    blurField,
    handleSubmit,
  };
}
