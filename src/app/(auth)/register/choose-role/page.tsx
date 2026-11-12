import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard, RoleSelector } from "@/features/auth";
import { ROUTES } from "@/config";

export const metadata: Metadata = {
  title: "Choose your role",
  description:
    "Register as a student, tutor, school, test center, or a combined path that fits you.",
};

/**
 * Route: `/register/choose-role`
 *
 * Picking a path links to `/register?role=<roles>`, which is where the account
 * is actually created. No client JS is needed for this screen.
 */
export default function ChooseRolePage() {
  return (
    <AuthCard
      variant="wide"
      title="How do you want to use OnTimeTutor?"
      subtitle="Pick one path to start. Individual and organisation roles stay separate; you can combine within each group."
      footer={
        <>
          Already have an account? <Link href={ROUTES.login}>Log in</Link>
        </>
      }
    >
      <RoleSelector />
    </AuthCard>
  );
}
