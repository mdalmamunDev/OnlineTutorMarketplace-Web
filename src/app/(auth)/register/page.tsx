import Link from "next/link";
import { AuthCard, parseUserRole, RegisterForm, UserRole } from "@/features/auth";
import { ROUTES } from "@/config";


/**
 * Route: `/register`
 *
 * The optional `?role=` parameter carries the choice made on
 * `/register/choose-role` into the form.
 */
export default async function RegisterPage({ searchParams }: PageProps<"/register">) {
  const params = await searchParams;

  function getSubtitle(role: UserRole) {
    if (role === 'student')
      return "Sign up to search for tutors, send messages, and book sessions.";
    if (role === 'tutor')
      return "Sign up to sell subject/lesson, receive messages, and get booking.";
    if (role === 'school')
      return "Sign up to get visibility, sell Exams/lesson, recruit students, and get booking.";
  }

  return (
    <AuthCard
      variant="form"
      title="Create your account"
      subtitle={ getSubtitle(params.role as UserRole) }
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
