import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard, LoginForm } from "@/features/auth";
import { ROUTES } from "@/config";

export const metadata: Metadata = {
  title: "Welcome back",
  description: "Log in to message tutors, book sessions, and track your learning.",
};

/**
 * Route: `/login`
 *
 * Mirrors the vector mockup `docs/design/auth/login.svg`: brand lockup, title,
 * subtitle, email + password fields, the orange Log In action, and the footer
 * that sends new users to `/register/choose-role`.
 */
export default function LoginPage() {
  return (
    <AuthCard
      variant="form"
      title="Welcome back"
      subtitle="Log in to message tutors, book sessions, and track your learning."
      footer={
        <>
          Don&apos;t have an account? <Link href={ROUTES.chooseRole}>Sign up free</Link>
        </>
      }
    >
      <LoginForm />
    </AuthCard>
  );
}
