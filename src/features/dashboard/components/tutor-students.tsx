import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { buttonStyles } from "@/components/ui";
import { ROUTES } from "@/config";
import { TUTOR_STUDENTS, type TutorStudent } from "../data/tutor-students";

/**
 * "My Students" screen, implemented from
 * `docs/design/tutor-dashboard/students.svg`.
 *
 * The shared dashboard shell already supplies the sidebar, top bar, and page
 * gutters; each row links out to Messages so the mock action does something
 * useful until a per-student conversation flow exists.
 */
export function TutorStudents(): ReactNode {
  return (
    <section aria-labelledby="tutor-students-title">
      <h1
        id="tutor-students-title"
        className="font-display text-5xl font-bold tracking-tight text-ink"
      >
        My Students
      </h1>

      <ul className="mt-8 space-y-6">
        {TUTOR_STUDENTS.map((student) => (
          <StudentRow key={student.id} student={student} />
        ))}
      </ul>
    </section>
  );
}

function StudentRow({ student }: { student: TutorStudent }): ReactNode {
  return (
    <li className="flex min-h-[4.9375rem] flex-col justify-between gap-4 rounded-card border border-border bg-surface px-6 py-4 shadow-card sm:flex-row sm:items-center sm:gap-5">
      <div className="flex min-w-0 items-center gap-4">
        <Image
          src={student.avatar}
          alt={student.avatarAlt}
          width={44}
          height={44}
          className="size-11 shrink-0 rounded-full bg-surface-muted object-cover"
        />
        <div className="min-w-0">
          <p className="truncate text-base font-semibold text-ink">
            {student.name} — {student.service}
          </p>
          <p className="mt-1 text-sm text-muted">
            {student.sessionsCompleted}{" "}
            {student.sessionsCompleted === 1 ? "session" : "sessions"} completed
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-5">
        <p className="text-sm text-muted">
          {student.nextSession ? `Next: ${student.nextSession}` : "No upcoming session"}
        </p>
        <Link
          href={ROUTES.dashboardSection("tutor", "messages")}
          className={buttonStyles({ variant: "secondary", size: "sm" })}
        >
          Message
        </Link>
      </div>
    </li>
  );
}
