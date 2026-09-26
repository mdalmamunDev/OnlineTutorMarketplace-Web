import Image from "next/image";
import Link from "next/link";
import { FiCalendar, FiClock, FiPlay, FiStar } from "react-icons/fi";
import { buttonStyles } from "@/components/ui";
import { ROUTES } from "@/config";
import { ActivityCard, ContinueLearningButton, SummaryCard } from "./student-dashboard-parts";

const courses = [
  { title: "Mathematics", detail: "Algebra & Functions", progress: 78, color: "bg-brand-500" },
  { title: "English Language", detail: "Comprehension & writing", progress: 54, color: "bg-amber-500" },
  { title: "Biology", detail: "Cell biology", progress: 32, color: "bg-success" },
] as const;

export function StudentDashboardContent() {
  return (
    <div className="space-y-7">
      <section className="relative overflow-hidden rounded-feature bg-brand-950 px-6 py-8 text-white sm:px-10 sm:py-10">
        <div className="relative z-10 max-w-xl">
          <p className="text-sm font-bold tracking-[0.12em] text-brand-300 uppercase">Student dashboard</p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">Welcome back, Alex!</h1>
          <p className="mt-3 max-w-lg leading-relaxed text-white/75">Keep learning, track your progress, and make the most of your next session.</p>
          <Link href={ROUTES.dashboardSection("student", "my-learning")} className={buttonStyles({ className: "mt-7" })}>
            Continue learning <FiPlay className="size-4" />
          </Link>
        </div>
        <div className="absolute -right-12 -bottom-20 size-64 rounded-full border-[2.5rem] border-brand-800/50" />
        <div className="absolute right-28 -bottom-28 size-48 rounded-full border-[1.5rem] border-amber-400/20" />
      </section>

      <section className="grid gap-5 md:grid-cols-3">
        <SummaryCard label="Courses in progress" value="3" detail="Keep it up!" tone="brand" />
        <SummaryCard label="Hours learned" value="24.5" detail="This month" tone="amber" />
        <SummaryCard label="Current streak" value="7 days" detail="Personal best" tone="green" />
      </section>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(20rem,0.65fr)]">
        <LearningCard />
        <UpcomingSession />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <ActivityCard title="Recent activity" items={["Completed Algebra practice", "Joined SAT study group", "Booked a session with Sarah"]} />
        <ActivityCard title="Your goals" items={["Finish Algebra & Functions", "Practice 3 times this week", "Reach 80% in Biology"]} />
      </section>
    </div>
  );
}

function LearningCard() {
  return (
    <div className="rounded-card border border-border bg-surface p-6 shadow-card sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div><p className="text-sm font-bold tracking-[0.1em] text-brand-600 uppercase">My learning</p><h2 className="mt-2 font-display text-2xl font-bold text-ink">Continue where you left off</h2></div>
        <Link href={ROUTES.dashboardSection("student", "my-learning")} className="text-sm font-bold text-brand-600 hover:text-brand-700">View all</Link>
      </div>
      <div className="mt-7 space-y-6">
        {courses.map((course) => (
          <div key={course.title}>
            <div className="flex items-end justify-between gap-4"><div><p className="font-bold text-ink">{course.title}</p><p className="mt-1 text-sm text-muted">{course.detail}</p></div><span className="text-sm font-bold text-ink">{course.progress}%</span></div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-border"><div className={`h-full rounded-full ${course.color}`} style={{ width: `${course.progress}%` }} /></div>
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-3"><ContinueLearningButton /><Link href={ROUTES.tutors} className={buttonStyles({ variant: "secondary", size: "md" })}>Find a tutor</Link></div>
    </div>
  );
}

function UpcomingSession() {
  return (
    <div className="rounded-card border border-border bg-surface p-6 shadow-card sm:p-7">
      <div className="flex items-start justify-between gap-4"><div><p className="text-sm font-bold tracking-[0.1em] text-brand-600 uppercase">Next up</p><h2 className="mt-2 font-display text-2xl font-bold text-ink">Upcoming session</h2></div><span className="flex size-10 items-center justify-center rounded-full bg-brand-50 text-brand-600"><FiCalendar className="size-5" /></span></div>
      <div className="mt-7 rounded-tile bg-surface-muted p-4"><p className="text-sm font-bold text-brand-600">SAT Mathematics</p><p className="mt-1 font-display text-xl font-bold text-ink">Algebra &amp; Functions</p><div className="mt-4 flex items-center gap-2 text-sm text-muted"><FiClock className="size-4" /><span>Today, 4:00 PM – 5:00 PM</span></div></div>
      <div className="mt-5 flex items-center gap-3"><Image src="/images/home/avatar-tutor.jpg" alt="" width={44} height={44} className="size-11 rounded-full object-cover" /><div><p className="font-bold text-ink">Sarah Williams</p><p className="text-sm text-muted">Your SAT tutor</p></div><span className="ml-auto flex items-center gap-1 text-sm font-bold text-ink"><FiStar className="size-4 fill-amber-400 text-amber-400" /> 4.9</span></div>
      <Link href={ROUTES.dashboardSection("student", "bookings")} className={buttonStyles({ variant: "outline", size: "md", className: "mt-6 w-full" })}>View bookings</Link>
    </div>
  );
}
