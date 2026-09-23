import type { Metadata } from "next";
import { AuthCard, parseUserRole, RegisterForm } from "@/features/auth";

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
      // Plain text until the login page exists: typed routes reject links to
      // routes that have not been created yet.
      footer="Already have an account? Log in"
    >
      <RegisterForm initialRole={parseUserRole(params.role)} />
    </AuthCard>
  );
}
