"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { AlertCircleIcon, CheckCircleIcon } from "@/components/icons";
import {
  Button,
  buttonStyles,
  describedBy,
  FormField,
  Spinner,
  TextInput,
} from "@/components/ui";
import { ROUTES } from "@/config";
import { loginDestination } from "../lib/redirect";
import { useLoginForm } from "../hooks/use-login-form";
import { LOGIN_FIELD_IDS } from "../schemas/login.schema";
import type { LoggedInAccount } from "../types";

/**
 * Log-in form - the interactive part of `/login`.
 *
 * Client Component: it owns form state, validation and submission. That logic
 * lives in `useLoginForm` so this file stays markup-focused.
 */
export function LoginForm(): ReactNode {
  const { values, errors, status, formError, account, isSubmitting, setField, blurField, handleSubmit } =
    useLoginForm();

  if (status === "success" && account) {
    return <LoginSuccess account={account} />;
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
      {formError ? <FormAlert message={formError} /> : null}

      <FormField id={LOGIN_FIELD_IDS.email} label="Email" error={errors.email}>
        <TextInput
          id={LOGIN_FIELD_IDS.email}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          value={values.email}
          invalid={Boolean(errors.email)}
          describedById={describedBy(LOGIN_FIELD_IDS.email, Boolean(errors.email), false)}
          onChange={(event) => setField("email", event.target.value)}
          onBlur={() => blurField("email")}
        />
      </FormField>

      <FormField id={LOGIN_FIELD_IDS.password} label="Password" error={errors.password}>
        <TextInput
          id={LOGIN_FIELD_IDS.password}
          name="password"
          type="password"
          autoComplete="current-password"
          value={values.password}
          invalid={Boolean(errors.password)}
          describedById={describedBy(LOGIN_FIELD_IDS.password, Boolean(errors.password), false)}
          onChange={(event) => setField("password", event.target.value)}
          onBlur={() => blurField("password")}
        />
      </FormField>

      <Button type="submit" size="lg" className="mt-1 w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Spinner className="text-white" label="Logging in" />
            Logging in...
          </>
        ) : (
          "Log In"
        )}
      </Button>
    </form>
  );
}

/* Local presentational helpers ******************************************** */

/**
 * Shown in place of the form once the credentials have been accepted.
 *
 * The form already redirects on success, so this is what the user sees for the
 * moment the navigation takes, and where they land if it does not.
 */
function LoginSuccess({ account }: { account: LoggedInAccount }): ReactNode {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <span className="flex size-12 items-center justify-center rounded-tile bg-success-soft text-success">
        <CheckCircleIcon className="size-6" />
      </span>

      <h2 className="font-display text-xl font-medium text-ink">Welcome back</h2>

      <p className="text-sm leading-relaxed text-muted">
        You are logged in as <span className="font-medium break-all text-body">{account.email}</span>.
        Taking you to your dashboard...
      </p>

      <Link href={loginDestination(account)} className={buttonStyles({ className: "w-full" })}>
        Go to dashboard
      </Link>

      {/* The redirect above is automatic; this is the explicit way out for anyone
          who would rather stay on the marketing site. */}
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
