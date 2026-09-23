import type { Metadata } from "next";
import { AuthCard, RoleSelector } from "@/features/auth";

export const metadata: Metadata = {
  title: "Choose your role",
  description: "Choose the role that fits you. You can always add another role later.",
};

/**
 * Route: `/register/choose-role`
 *
 * Picking a role links to `/register?role=<id>`, which is where the account is
 * actually created. No client JS is needed for this screen.
 */
export default function ChooseRolePage() {
  return (
    <AuthCard
      variant="wide"
      title="How do you want to use OnTimeTutor?"
      subtitle="Choose the role that fits you. You can always add another role later."
      footer="Already have an account? Log in"
    >
      <RoleSelector />
    </AuthCard>
  );
}
