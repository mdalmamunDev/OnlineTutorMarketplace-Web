import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { buttonStyles } from "@/components/ui";
import { ROUTES } from "@/config";
import {
  ACTIVE_TUTORING_COURSES,
  PURCHASED_COURSES,
  type ActiveTutoringCourse,
  type PurchasedCourse,
} from "../data/student-my-learning";

const COURSE_IMAGE = "/images/dashboard-my-learning.jpg";

/** My Learning page for the student dashboard, based on the supplied design. */
export function StudentMyLearning(): ReactNode {
  return (
    <section aria-labelledby="my-learning-title">
      <h1
        id="my-learning-title"
        className="font-display text-5xl font-bold tracking-tight text-ink"
      >
        My Learning
      </h1>

      <section className="mt-8" aria-labelledby="active-tutoring-title">
        <h2 id="active-tutoring-title" className="text-base text-body">
          Active Tutoring
        </h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:mt-[1.875rem]">
          {ACTIVE_TUTORING_COURSES.map((course) => (
            <ActiveTutoringCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      <section className="mt-8 lg:mt-6" aria-labelledby="purchased-courses-title">
        <h2 id="purchased-courses-title" className="text-base text-body">
          Purchased Courses
        </h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:mt-7">
          {PURCHASED_COURSES.map((course) => (
            <PurchasedCourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>
    </section>
  );
}

interface ActiveTutoringCardProps {
  course: ActiveTutoringCourse;
}

function ActiveTutoringCard({ course }: ActiveTutoringCardProps): ReactNode {
  return (
    <article className="flex min-h-[8.125rem] flex-col justify-center rounded-card border border-border bg-surface px-5 py-5 shadow-card sm:px-6">
      <h3 className="text-sm text-ink sm:text-base">{course.title}</h3>
      <p className="mt-1.5 text-sm text-muted">with {course.tutor}</p>
      <div
        className="mt-2.5 h-2 overflow-hidden rounded-full bg-border"
        role="progressbar"
        aria-label={`${course.title} progress`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={course.progress}
      >
        <div className="h-full rounded-full bg-brand-500" style={{ width: `${course.progress}%` }} />
      </div>
      <p className="mt-2 text-sm text-muted">{course.progress}% through planned sessions</p>
    </article>
  );
}

interface PurchasedCourseCardProps {
  course: PurchasedCourse;
}

function PurchasedCourseCard({ course }: PurchasedCourseCardProps): ReactNode {
  return (
    <article className="overflow-hidden rounded-card border border-border bg-surface shadow-card">
      <div className="relative h-28 overflow-hidden sm:h-[7.5rem]">
        <Image
          src={COURSE_IMAGE}
          alt="Mathematics instructor in front of a chalkboard"
          fill
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover object-center"
        />
      </div>
      <div className="px-4 pt-4 pb-3 sm:px-5">
        <h3 className="text-sm leading-5 text-ink">{course.title}</h3>
        <p className="mt-1 text-sm leading-4 text-muted">
          {course.lessons} lessons · {course.completedLessons} completed
        </p>
        <Link
          href={ROUTES.dashboardSection("student", "bookings")}
          className={buttonStyles({
            variant: "outline",
            size: "sm",
            className: "mt-1.5 h-8 px-4 text-xs",
          })}
        >
          Resume
        </Link>
      </div>
    </article>
  );
}
