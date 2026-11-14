"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { AlertCircleIcon, CheckCircleIcon } from "@/components/icons";
import {
  Button,
  buttonStyles,
  CheckboxField,
  describedBy,
  FormField,
  Spinner,
  TextInput,
} from "@/components/ui";
import { ROUTES } from "@/config";
import { findRoleOption } from "../data/role-options";
import { registerDestination } from "../lib/redirect";
import { SIGNUP_RULES } from "@/lib/constants";
import { isoDateYearsAgo, todayIso } from "@/lib/utils";
import { useRegisterForm } from "../hooks/use-register-form";
import {
  REGISTER_FIELD_HINTS,
  REGISTER_FIELD_IDS,
  requiresDateOfBirth,
  requiresGuardianDetails,
} from "../schemas/register.schema";
import type { RegisteredAccount, UserRole } from "../types";

interface RegisterFormProps {
  /** Roles carried over from `/register/choose-role`, if the user picked a path. */
  initialRoles: UserRole[];
}

/**
 * Sign-up form - the interactive part of `/register`.
 *
 * Client Component: it owns form state, validation and submission. That logic
 * lives in `useRegisterForm` so this file stays markup-focused.
 */
export function RegisterForm({ initialRoles }: RegisterFormProps): ReactNode {
  const {
    values,
    errors,
    status,
    formError,
    account,
    isSubmitting,
    setField,
    blurField,
    handleSubmit,
  } = useRegisterForm(initialRoles);

  if (status === "success" && account) {
    return <RegisterSuccess account={account} />;
  }

  const passwordHint = REGISTER_FIELD_HINTS.password;
  const selectedPath = findRoleOption(values.roles);
  const needsDateOfBirth = requiresDateOfBirth(values.roles);
  const needsGuardian = requiresGuardianDetails(values.roles, values.dateOfBirth);

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
      {formError ? <FormAlert message={formError} /> : null}

      {selectedPath ? (
        <p className="rounded-control bg-brand-50 px-4 py-3 text-sm text-brand-800">
          {selectedPath.signUpAsText}
        </p>
      ) : null}

      <FormField id={REGISTER_FIELD_IDS.fullName} label="Full Name" error={errors.fullName}>
        <TextInput
          id={REGISTER_FIELD_IDS.fullName}
          name="fullName"
          type="text"
          autoComplete="name"
          value={values.fullName}
          invalid={Boolean(errors.fullName)}
          describedById={describedBy(REGISTER_FIELD_IDS.fullName, Boolean(errors.fullName), false)}
          onChange={(event) => setField("fullName", event.target.value)}
          onBlur={() => blurField("fullName")}
        />
      </FormField>

      {needsDateOfBirth ? (
        <FormField id={REGISTER_FIELD_IDS.dateOfBirth} label="Date Of Birth" error={errors.dateOfBirth}>
          <TextInput
            id={REGISTER_FIELD_IDS.dateOfBirth}
            name="dateOfBirth"
            type="date"
            autoComplete="bday"
            value={values.dateOfBirth}
            min={isoDateYearsAgo(SIGNUP_RULES.maxAge)}
            max={todayIso()}
            invalid={Boolean(errors.dateOfBirth)}
            describedById={describedBy(
              REGISTER_FIELD_IDS.dateOfBirth,
              Boolean(errors.dateOfBirth),
              false,
            )}
            onChange={(event) => setField("dateOfBirth", event.target.value)}
            onBlur={() => blurField("dateOfBirth")}
          />
        </FormField>
      ) : null}

      <FormField id={REGISTER_FIELD_IDS.email} label="Email" error={errors.email}>
        <TextInput
          id={REGISTER_FIELD_IDS.email}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          value={values.email}
          invalid={Boolean(errors.email)}
          describedById={describedBy(REGISTER_FIELD_IDS.email, Boolean(errors.email), false)}
          onChange={(event) => setField("email", event.target.value)}
          onBlur={() => blurField("email")}
        />
      </FormField>

      <FormField
        id={REGISTER_FIELD_IDS.password}
        label="Password"
        hint={passwordHint}
        error={errors.password}
      >
        <TextInput
          id={REGISTER_FIELD_IDS.password}
          name="password"
          type="password"
          autoComplete="new-password"
          value={values.password}
          invalid={Boolean(errors.password)}
          describedById={describedBy(
            REGISTER_FIELD_IDS.password,
            Boolean(errors.password),
            Boolean(passwordHint),
          )}
          onChange={(event) => setField("password", event.target.value)}
          onBlur={() => blurField("password")}
        />
      </FormField>

      {needsGuardian ? (
        <>
          <CheckboxField
            id={REGISTER_FIELD_IDS.guardianConsent}
            checked={values.guardianConsent}
            onCheckedChange={(checked) => setField("guardianConsent", checked)}
            error={errors.guardianConsent}
          >
            I confirm I have permission from my parent or legal guardian to use this platform.
          </CheckboxField>

          <FormField
            id={REGISTER_FIELD_IDS.parentFirstName}
            label="Parent / Guardian Full Name"
            error={errors.parentFirstName}
          >
            <TextInput
              id={REGISTER_FIELD_IDS.parentFirstName}
              name="parentFirstName"
              type="text"
              value={values.parentFirstName}
              invalid={Boolean(errors.parentFirstName)}
              describedById={describedBy(
                REGISTER_FIELD_IDS.parentFirstName,
                Boolean(errors.parentFirstName),
                false,
              )}
              onChange={(event) => setField("parentFirstName", event.target.value)}
              onBlur={() => blurField("parentFirstName")}
            />
          </FormField>
        </>
      ) : null}

      <Button type="submit" size="lg" className="mt-1 w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Spinner className="text-white" label="Creating your account" />
            Creating account...
          </>
        ) : (
          "Create Account"
        )}
      </Button>
    </form>
  );
}

/* Local presentational helpers ******************************************** */

/**
 * Shown in place of the form once the account exists.
 *
 * Sign-up emails an OTP next, so this panel points at `/verify-email` while
 * the automatic redirect is in flight.
 */
function RegisterSuccess({ account }: { account: RegisteredAccount }): ReactNode {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <span className="flex size-12 items-center justify-center rounded-tile bg-success-soft text-success">
        <CheckCircleIcon className="size-6" />
      </span>

      <h2 className="font-display text-xl font-medium text-ink">Check your email</h2>

      <p className="text-sm leading-relaxed text-muted">
        We created an account for{" "}
        <span className="font-medium break-all text-body">{account.email}</span> and sent a
        verification code. Enter it to finish signing up.
      </p>

      <Link
        href={registerDestination(account)}
        className={buttonStyles({ className: "w-full" })}
        prefetch={false}
      >
        Enter verification code
      </Link>

      <Link
        href={ROUTES.home}
        className="text-sm text-muted transition-colors hover:text-brand-600"
      >
        Back to home
      </Link>
    </div>
  );
}

/** Form-level failure (network or server), rendered above the fields. */
function FormAlert({ message }: { message: string }): ReactNode {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-control border border-danger/30 bg-danger-soft p-4 text-sm text-danger"
    >
      <AlertCircleIcon className="mt-0.5 size-5 shrink-0" />
      <p className="leading-relaxed">{message}</p>
    </div>
  );
}
