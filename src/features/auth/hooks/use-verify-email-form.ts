"use client";

import { useCallback, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { AsyncStatus } from "@/types/common";
import { verifiedDestination } from "../lib/redirect";
import { authService } from "../services/auth.service";
import { hasErrors } from "../schemas/register.schema";
import {
  EMPTY_VERIFY_EMAIL_FORM,
  toVerifyEmailInput,
} from "../schemas/verify-email.payload";
import {
  validateVerifyEmailField,
  validateVerifyEmailForm,
  VERIFY_EMAIL_VALIDATABLE_FIELDS,
  type VerifyEmailValidatableField,
} from "../schemas/verify-email.schema";
import type {
  LoggedInAccount,
  VerifyEmailFormErrors,
  VerifyEmailFormValues,
} from "../types";

export interface UseVerifyEmailFormResult {
  values: VerifyEmailFormValues;
  errors: VerifyEmailFormErrors;
  status: AsyncStatus;
  formError: string | null;
  resendStatus: AsyncStatus;
  resendMessage: string | null;
  account: LoggedInAccount | null;
  isSubmitting: boolean;
  isResending: boolean;
  setField: <K extends keyof VerifyEmailFormValues>(
    field: K,
    value: VerifyEmailFormValues[K],
  ) => void;
  blurField: (field: VerifyEmailValidatableField) => void;
  handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
  handleResend: () => Promise<void>;
}

function toFormErrors(fieldErrors: Record<string, string> | undefined): VerifyEmailFormErrors {
  const errors: VerifyEmailFormErrors = {};

  if (!fieldErrors) {
    return errors;
  }

  for (const field of VERIFY_EMAIL_VALIDATABLE_FIELDS) {
    const message = fieldErrors[field];
    if (message) {
      errors[field] = message;
    }
  }

  return errors;
}

/**
 * Owns verify-email form state: code entry, resend, and session persistence
 * after `POST /auth/verify-email`.
 */
export function useVerifyEmailForm(initialEmail: string): UseVerifyEmailFormResult {
  const router = useRouter();
  const [values, setValues] = useState<VerifyEmailFormValues>({
    ...EMPTY_VERIFY_EMAIL_FORM,
    email: initialEmail,
  });
  const [errors, setErrors] = useState<VerifyEmailFormErrors>({});
  const [status, setStatus] = useState<AsyncStatus>("idle");
  const [formError, setFormError] = useState<string | null>(null);
  const [resendStatus, setResendStatus] = useState<AsyncStatus>("idle");
  const [resendMessage, setResendMessage] = useState<string | null>(null);
  const [account, setAccount] = useState<LoggedInAccount | null>(null);

  const setField = useCallback(
    <K extends keyof VerifyEmailFormValues>(field: K, value: VerifyEmailFormValues[K]) => {
      setValues((current) => ({ ...current, [field]: value }));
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
    (field: VerifyEmailValidatableField) => {
      setErrors((current) => ({
        ...current,
        [field]: validateVerifyEmailField(field, values),
      }));
    },
    [values],
  );

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      const nextErrors = validateVerifyEmailForm(values);
      setErrors(nextErrors);

      if (hasErrors(nextErrors)) {
        setStatus("error");
        setFormError("Please fix the highlighted fields and try again.");
        return;
      }

      setStatus("pending");
      setFormError(null);

      const result = await authService.verifyEmail(toVerifyEmailInput(values));

      if (!result.ok) {
        setStatus("error");
        setFormError(result.error.message);
        setErrors((current) => ({ ...current, ...toFormErrors(result.error.fieldErrors) }));
        return;
      }

      setAccount(result.data);
      setStatus("success");
      router.replace(verifiedDestination(result.data));
    },
    [router, values],
  );

  const handleResend = useCallback(async () => {
    const emailError = validateVerifyEmailField("email", values);
    if (emailError) {
      setErrors((current) => ({ ...current, email: emailError }));
      setResendMessage(null);
      setResendStatus("error");
      return;
    }

    setResendStatus("pending");
    setResendMessage(null);

    const result = await authService.resendOtp({
      email: values.email.trim().toLowerCase(),
      purpose: "email_verify",
    });

    if (!result.ok) {
      setResendStatus("error");
      setResendMessage(result.error.message);
      return;
    }

    setResendStatus("success");
    setResendMessage("If the account exists, a code has been sent to the email address.");
  }, [values]);

  return {
    values,
    errors,
    status,
    formError,
    resendStatus,
    resendMessage,
    account,
    isSubmitting: status === "pending",
    isResending: resendStatus === "pending",
    setField,
    blurField,
    handleSubmit,
    handleResend,
  };
}
