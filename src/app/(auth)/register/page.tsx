import Link from "next/link";
import { AuthCard, findRoleOption, parseUserRoles, RegisterForm } from "@/features/auth";
import { ROUTES } from "@/config";

/**
 * Route: `/register`
 *
 * The optional `?role=` parameter carries the path chosen on
 * `/register/choose-role` into the form (`student`, `student,tutor`, …).
 */
export default async function RegisterPage({ searchParams }: PageProps<"/register">) {
  const params = await searchParams;
  const roles = parseUserRoles(params.role);
  const selectedPath = findRoleOption(roles);

  return (
    <AuthCard
      variant="form"
      title="Create your account"
      subtitle={selectedPath?.description}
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
