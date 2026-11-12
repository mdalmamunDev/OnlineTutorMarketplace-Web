import Link from "next/link";
import { redirect } from "next/navigation";
import { AuthCard, findRoleOption, parseUserRoles, RegisterForm } from "@/features/auth";
import { ROUTES } from "@/config";

/**
 * Route: `/register`
 *
 * Requires a valid `?role=` selection from `/register/choose-role`
 * (`student`, `student,tutor`, …). Bare `/register` is sent back to the picker.
 */
export default async function RegisterPage({ searchParams }: PageProps<"/register">) {
  const params = await searchParams;
  const roles = parseUserRoles(params.role);
  const selectedPath = findRoleOption(roles);

  if (!selectedPath) {
    redirect(ROUTES.chooseRole);
  }

  return (
    <AuthCard
      variant="form"
      title="Create your account"
      subtitle={selectedPath.description}
      footer={
        <>
          Already have an account? <Link href={ROUTES.login}>Log in</Link>
        </>
      }
    >
      <RegisterForm initialRoles={roles} />
    </AuthCard>
  );
}
