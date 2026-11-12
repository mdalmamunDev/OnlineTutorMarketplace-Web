import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard, VerifyEmailForm } from "@/features/auth";
import { ROUTES } from "@/config";

export const metadata: Metadata = {
  title: "Verify your email",
  description: "Enter the code we sent to finish creating your OnTimeTutor account.",
};

/**
 * Route: `/verify-email`
 *
 * Prefills `?email=` from the post-register redirect. Completing verification
 * issues tokens via `POST /auth/verify-email` and signs the user in.
 */
export default async function VerifyEmailPage({
  searchParams,
}: PageProps<"/verify-email">) {
  const params = await searchParams;
  const emailParam = params.email;
  const initialEmail = typeof emailParam === "string" ? emailParam : "";

  return (
    <AuthCard
      variant="form"
      title="Verify your email"
      subtitle="Enter the code we sent to your inbox to activate your account."
      footer={
        <>
          Already verified? <Link href={ROUTES.login}>Log in</Link>
        </>
      }
    >
      <VerifyEmailForm initialEmail={initialEmail} />
    </AuthCard>
  );
}
