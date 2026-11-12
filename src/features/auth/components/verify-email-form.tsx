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
import { verifiedDestination } from "../lib/redirect";
import { useVerifyEmailForm } from "../hooks/use-verify-email-form";
import { VERIFY_EMAIL_FIELD_IDS } from "../schemas/verify-email.schema";
import type { LoggedInAccount } from "../types";

interface VerifyEmailFormProps {
  /** Prefills from `/verify-email?email=` after sign-up. */
  initialEmail: string;
}

/**
 * Email OTP form for `POST /auth/verify-email`.
 *
 * On success the session is persisted and the user is sent to their dashboard.
 */
export function VerifyEmailForm({ initialEmail }: VerifyEmailFormProps): ReactNode {
  const {
    values,
    errors,
    status,
    formError,
    resendMessage,
    account,
    isSubmitting,
    isResending,
    setField,
    blurField,
    handleSubmit,
    handleResend,
  } = useVerifyEmailForm(initialEmail);

  if (status === "success" && account) {
    return <VerifyEmailSuccess account={account} />;
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
      {formError ? <FormAlert message={formError} /> : null}

      <FormField id={VERIFY_EMAIL_FIELD_IDS.email} label="Email" error={errors.email}>
        <TextInput
          id={VERIFY_EMAIL_FIELD_IDS.email}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          value={values.email}
          invalid={Boolean(errors.email)}
          describedById={describedBy(VERIFY_EMAIL_FIELD_IDS.email, Boolean(errors.email), false)}
          onChange={(event) => setField("email", event.target.value)}
          onBlur={() => blurField("email")}
        />
      </FormField>

      <FormField
        id={VERIFY_EMAIL_FIELD_IDS.code}
        label="Verification code"
        error={errors.code}
      >
        <TextInput
          id={VERIFY_EMAIL_FIELD_IDS.code}
          name="code"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          value={values.code}
          invalid={Boolean(errors.code)}
          describedById={describedBy(VERIFY_EMAIL_FIELD_IDS.code, Boolean(errors.code), false)}
          onChange={(event) => setField("code", event.target.value)}
          onBlur={() => blurField("code")}
        />
      </FormField>

      <Button type="submit" size="lg" className="mt-1 w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Spinner className="text-white" label="Verifying email" />
            Verifying...
          </>
        ) : (
          "Verify email"
        )}
      </Button>

      <div className="flex flex-col items-center gap-2 text-center text-sm">
        <button
          type="button"
          onClick={() => {
            void handleResend();
          }}
          disabled={isResending || isSubmitting}
          className="font-medium text-brand-600 transition-colors hover:text-brand-700 disabled:opacity-60"
        >
          {isResending ? "Sending a new code..." : "Resend code"}
        </button>

        {resendMessage ? <p className="text-muted">{resendMessage}</p> : null}
      </div>
    </form>
  );
}

function VerifyEmailSuccess({ account }: { account: LoggedInAccount }): ReactNode {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <span className="flex size-12 items-center justify-center rounded-tile bg-success-soft text-success">
        <CheckCircleIcon className="size-6" />
      </span>

      <h2 className="font-display text-xl font-medium text-ink">Email verified</h2>

      <p className="text-sm leading-relaxed text-muted">
        You are signed in as <span className="font-medium break-all text-body">{account.email}</span>.
        Taking you to your dashboard...
      </p>

      <Link
        href={verifiedDestination(account)}
        className={buttonStyles({ className: "w-full" })}
        prefetch={false}
      >
        Go to dashboard
      </Link>
    </div>
  );
}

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
