import Image from "next/image";
import Link from "next/link";
import { Button, buttonStyles } from "@/components/ui";
import { ROUTES } from "@/config";
import { FaRegUser } from "react-icons/fa";
import { RiStarFill } from "react-icons/ri";

const courses = [
  { title: "Mathematics", detail: "Algebra & Functions", progress: 78, color: "bg-brand-500" },
  { title: "English Language", detail: "Comprehension & writing", progress: 54, color: "bg-amber-500" },
  { title: "Biology", detail: "Cell biology", progress: 32, color: "bg-success" },
] as const;

export function StudentDashboardContent() {
  return (
    <div className="space-y-7">
      <section>
        <div className="flex w-full items-center gap-2 rounded-2xl border border-border bg-white py-1 pl-6 pr-2">
          <input
            type="text"
            placeholder="What do you want to learn today?"
            className="h-full flex-1 bg-transparent text-base text-gray-400 placeholder-gray-400 outline-none"
          />
          <Button className="rounded-lg" size="md">Search</Button>
        </div>
      </section>
      <section className="flex justify-between items-center rounded-feature bg-brand-950 px-6 py-8 text-white sm:px-6 sm:py-5">
        <div>
          <p className="text-sm text-brand-400">Upcoming Session</p>
          <h1 className="mt-1 font-display font-bold tracking-tight sm:text-lg">SAT Math Prep with Sarah Williams</h1>
          <p className="mt-1 text-white/55">Today · 5:00 PM – 6:00 PM · Online</p>

        </div>
        <Link href={ROUTES.dashboardSection("student", "my-learning")} className={buttonStyles({ className: "" })}>
          Join Class
        </Link>
      </section>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">

        <div>
          <h2 className="mb-4 text-lg font-semibold">Continue Learning</h2>
          <div className="rounded-2xl border border-gray-200 bg-white p-5">
            <h3 className="text-xl font-semibold">SAT Prep Course</h3>
            <div className="mt-4">
              <div
                role="progressbar"
                aria-valuenow={80}
                aria-valuemin={0}
                aria-valuemax={100}
                className="h-2 w-full overflow-hidden rounded-full bg-gray-200"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-brand-400 to-brand-500 transition-all duration-700 ease-out"
                  style={{ width: `${80}%` }}
                />
              </div>
            </div>
            <p className="mt-3 text-sm text-gray-400">27 / 35 lessons</p>
            <button className="mt-4 rounded-full border border-brand-500 bg-white px-5 py-1.5 text-sm font-medium text-brand-500 transition hover:bg-brand-500 hover:text-white">
              Continue
            </button>
          </div>
        </div>

        <div>
          <h2 className="mb-4 text-lg font-semibold">Recommended Tutors</h2>
          <div className="space-y-4">
            {
              [1, 2].map(item => (
                <div key={item} className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-500/[0.18]">
                    <FaRegUser />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">Sarah Williams</p>
                    <p className="text-sm text-gray-400 flex items-center gap-1"><RiStarFill className="text-amber-500" /> 4.9 · SAT Math</p>
                  </div>
                  <p className="font-semibold">$28/hr</p>
                </div>
              ))
            }
          </div>
        </div>

      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-gray-800">Popular Subjects & Exams</h2>
        <div className="flex flex-wrap gap-3">
          {
            ["Math", "SAT", "Chemistry", "LSAT", "Calculus", "Computer Science"].map((item, index) => (
              <button key={index} className="rounded-full border border-gray-200 bg-white px-6 py-2.5 text-sm font-medium text-gray-800 transition hover:border-gray-00 hover:text-gray-00">{item}</button>
            ))
          }
        </div>
      </section>
    </div>
  );
}
