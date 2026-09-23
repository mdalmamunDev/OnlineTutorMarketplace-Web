import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard, parseUserRole, RegisterForm } from "@/features/auth";
import { ROUTES } from "@/config";

export const metadata: Metadata = {
  title: "Create your account",
  description: "Sign up to search tutors, message them, and book sessions.",
};

/**
 * Route: `/register`
 *
 * The optional `?role=` parameter carries the choice made on
 * `/register/choose-role` into the form.
 */
export default async function RegisterPage({ searchParams }: PageProps<"/register">) {
  const params = await searchParams;

  return (
    <AuthCard
      variant="form"
      title="Create your account"
      subtitle="Sign up to search tutors, message them, and book sessions."
      footer={
        <>
          Already have an account? <Link href={ROUTES.login}>Log in</Link>
        </>
      }
    >
      <RegisterForm initialRole={parseUserRole(params.role)} />
    </AuthCard>
  );
}
