"use client";

import { useCallback, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { AsyncStatus } from "@/types/common";
import { authService } from "../services/auth.service";
import { registerDestination } from "../lib/redirect";
import {
  EMPTY_REGISTER_FORM,
  toRegisterAccountInput,
} from "../schemas/register.payload";
import {
  hasErrors,
  VALIDATABLE_FIELDS,
  validateRegisterField,
  validateRegisterForm,
  type ValidatableField,
} from "../schemas/register.schema";
import type {
  RegisterFormErrors,
  RegisterFormValues,
  RegisteredAccount,
  UserRole,
} from "../types";

export interface UseRegisterFormResult {
  values: RegisterFormValues;
  errors: RegisterFormErrors;
  status: AsyncStatus;
  /** Message for the form-level alert (network or server failure). */
  formError: string | null;
  /** Populated once the account has been created. */
  account: RegisteredAccount | null;
  isSubmitting: boolean;
  setField: <K extends keyof RegisterFormValues>(field: K, value: RegisterFormValues[K]) => void;
  blurField: (field: ValidatableField) => void;
  handleSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
}

/**
 * Narrows the API's `fieldErrors` (arbitrary keys) onto our known form fields,
 * so a renamed field can never silently shadow a form error.
 */
/** Maps Backend field names onto the register form keys. */
const API_FIELD_ALIASES: Record<string, ValidatableField> = {
  name: "fullName",
  parentName: "parentFirstName",
};

function toFormErrors(fieldErrors: Record<string, string> | undefined): RegisterFormErrors {
  const errors: RegisterFormErrors = {};

  if (!fieldErrors) {
    return errors;
  }

  for (const [key, message] of Object.entries(fieldErrors)) {
    if (!message) {
      continue;
    }

    const aliased = API_FIELD_ALIASES[key];
    if (aliased) {
      errors[aliased] = message;
      continue;
    }

    if ((VALIDATABLE_FIELDS as readonly string[]).includes(key)) {
      errors[key as ValidatableField] = message;
    }
  }

  return errors;
}

/**
 * Owns every piece of sign-up form state: values, validation, submission.
 *
 * Keeping it in a hook means the JSX stays declarative and the same logic can
 * be reused by the future login form.
 */
export function useRegisterForm(initialRoles: UserRole[]): UseRegisterFormResult {
  const router = useRouter();
  const [values, setValues] = useState<RegisterFormValues>({
    ...EMPTY_REGISTER_FORM,
    roles: initialRoles,
  });
  const [errors, setErrors] = useState<RegisterFormErrors>({});
  const [status, setStatus] = useState<AsyncStatus>("idle");
  const [formError, setFormError] = useState<string | null>(null);
  const [account, setAccount] = useState<RegisteredAccount | null>(null);

  const setField = useCallback(
    <K extends keyof RegisterFormValues>(field: K, value: RegisterFormValues[K]) => {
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
    (field: ValidatableField) => {
      setErrors((current) => ({ ...current, [field]: validateRegisterField(field, values) }));
    },
    [values],
  );

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      const nextErrors = validateRegisterForm(values);
      setErrors(nextErrors);

      if (hasErrors(nextErrors)) {
        setStatus("error");
        setFormError("Please fix the highlighted fields and try again.");
        return;
      }

      setStatus("pending");
      setFormError(null);

      const result = await authService.registerAccount(toRegisterAccountInput(values));

      if (!result.ok) {
        setStatus("error");
        setFormError(result.error.message);
        setErrors((current) => ({ ...current, ...toFormErrors(result.error.fieldErrors) }));
        return;
      }

      setAccount(result.data);
      setStatus("success");

      // `replace`, not `push`: Back should not return to a form that has already
      // been submitted. The success panel stays mounted as the fallback link
      // while the client-side navigation is in flight.
      router.replace(registerDestination(result.data));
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
