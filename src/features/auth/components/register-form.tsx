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
import { isUserRole } from "../lib/role";
import { registerDestination } from "../lib/redirect";
import { SIGNUP_RULES } from "@/lib/constants";
import { isoDateYearsAgo, todayIso } from "@/lib/utils";
import { getRoleOption } from "../data/role-options";
import { useRegisterForm } from "../hooks/use-register-form";
import { REGISTER_FIELD_HINTS, REGISTER_FIELD_IDS, requiresParentDetails } from "../schemas/register.schema";
import type { RegisteredAccount, UserRole } from "../types";

interface RegisterFormProps {
  /** Role carried over from `/register/choose-role`, if the user picked one. */
  initialRole: UserRole | null;
}

/**
 * Sign-up form - the interactive part of `/register`.
 *
 * Client Component: it owns form state, validation and submission. That logic
 * lives in `useRegisterForm` so this file stays markup-focused.
 */
export function RegisterForm({ initialRole }: RegisterFormProps): ReactNode {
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
  } = useRegisterForm(initialRole);

  if (status === "success" && account) {
    return <RegisterSuccess account={account} />;
  }

  const passwordHint = REGISTER_FIELD_HINTS.password;

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
      {formError ? <FormAlert message={formError} /> : null}

      {values.role ? (
        <p className="rounded-control bg-brand-50 px-4 py-3 text-sm text-brand-800">
          Signing up as <span className="font-medium">{getRoleOption(values.role).title}</span>.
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

      {requiresParentDetails(values.role) ? (
        <fieldset className="mt-1">
          {/* `autoComplete` is off deliberately: a browser that sees two bare
              name inputs here would happily overwrite them with the student's
              own name. */}
          <legend className="text-sm font-medium text-body">Parent / Guardian</legend>
          <p className="mt-1 text-sm text-muted">
            We contact your parent or guardian about this account.
          </p>
        </fieldset>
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

      <CheckboxField
        id={REGISTER_FIELD_IDS.guardianConsent}
        checked={values.guardianConsent}
        onCheckedChange={(checked) => setField("guardianConsent", checked)}
        error={errors.guardianConsent}
      >
        I confirm I have permission from my parent or legal guardian to use this platform.
      </CheckboxField>


      <div className="mt-5 flex flex-col gap-5">
        <FormField
          id={REGISTER_FIELD_IDS.parentFirstName}
          label="Parent / Guardian First Name"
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

        <FormField
          id={REGISTER_FIELD_IDS.parentLastName}
          label="Parent / Guardian Last Name"
          error={errors.parentLastName}
        >
          <TextInput
            id={REGISTER_FIELD_IDS.parentLastName}
            name="parentLastName"
            type="text"
            value={values.parentLastName}
            invalid={Boolean(errors.parentLastName)}
            describedById={describedBy(
              REGISTER_FIELD_IDS.parentLastName,
              Boolean(errors.parentLastName),
              false,
            )}
            onChange={(event) => setField("parentLastName", event.target.value)}
            onBlur={() => blurField("parentLastName")}
          />
        </FormField>
      </div>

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
 * The form already redirects on success, so this is what the user sees for the
 * moment the navigation takes, and where they land if it does not. The action
 * mirrors the same destination, so it reads correctly either way.
 */
function RegisterSuccess({ account }: { account: RegisteredAccount }): ReactNode {
  const needsRole = !isUserRole(account.role);

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <span className="flex size-12 items-center justify-center rounded-tile bg-success-soft text-success">
        <CheckCircleIcon className="size-6" />
      </span>

      <h2 className="font-display text-xl font-medium text-ink">Account created</h2>

      <p className="text-sm leading-relaxed text-muted">
        Your account for <span className="font-medium break-all text-body">{account.email}</span> is
        ready.{" "}
        {needsRole ? "Choose how you want to use OnTimeTutor." : "Taking you to your dashboard..."}
      </p>

      <Link
        href={registerDestination(account)}
        className={buttonStyles({ className: "w-full" })}
        prefetch={false}
      >
        {needsRole ? "Choose your role" : "Go to dashboard"}
      </Link>

      {/* The redirect is automatic; this is the explicit way out for anyone who
          would rather stay on the marketing site. */}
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
