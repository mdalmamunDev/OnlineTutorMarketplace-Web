import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ROUTES } from "@/config";
import {
  SCHOOL_ADMISSION_INQUIRIES,
  SCHOOL_DASHBOARD_STATS,
  SCHOOL_ORGANIZATION,
  SCHOOL_TUTORING_SERVICES,
  type SchoolAdmissionInquiry,
  type SchoolTutoringServiceSummary,
} from "../data/school-dashboard";

/**
 * School / Test Center dashboard landing content.
 *
 * Implements `docs/design/school-dashboard/school-dashboard.svg`: the school
 * heading, 4 summary metric cards, the recent admission inquiries list with
 * "View All" link, and the tutoring services list.
 *
 * The shared dashboard shell already supplies the sidebar, top bar, and page
 * gutters.
 */
export function SchoolDashboard(): ReactNode {
  return (
    <div className="space-y-8">
      <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
        {SCHOOL_ORGANIZATION.name}
      </h1>

      <section aria-label="School summary" className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {SCHOOL_DASHBOARD_STATS.map((stat) => (
          <div
            key={stat.id}
            className="flex min-h-[6.5625rem] flex-col justify-center rounded-card border border-border bg-surface px-6 shadow-card"
          >
            <p className="font-display text-[2rem] leading-none font-bold tracking-tight text-ink">
              {stat.value}
            </p>
            <p className="mt-2.5 text-sm text-muted">{stat.label}</p>
          </div>
        ))}
      </section>

      <div className="grid gap-6 xl:grid-cols-2">
        <section aria-labelledby="school-inquiries-title">
          <div className="flex items-center justify-between gap-4">
            <h2
              id="school-inquiries-title"
              className="font-display text-lg font-bold text-ink"
            >
              Recent Admission Inquiries
            </h2>
            <Link
              href={ROUTES.dashboardSection("test-center", "admissions")}
              className="text-sm font-bold text-brand-600 transition-colors hover:text-brand-700"
            >
              View All
            </Link>
          </div>

          <ul className="mt-4 space-y-4">
            {SCHOOL_ADMISSION_INQUIRIES.map((inquiry) => (
              <InquiryRow key={inquiry.id} inquiry={inquiry} />
            ))}
          </ul>
        </section>

        <section aria-labelledby="school-services-title">
          <h2
            id="school-services-title"
            className="font-display text-lg font-bold text-ink"
          >
            Tutoring Services
          </h2>

          <ul className="mt-4 space-y-4">
            {SCHOOL_TUTORING_SERVICES.map((service) => (
              <ServiceRow key={service.id} service={service} />
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

function InquiryRow({ inquiry }: { inquiry: SchoolAdmissionInquiry }): ReactNode {
  return (
    <li className="flex min-h-[4.1875rem] flex-col justify-center gap-2 rounded-card border border-border bg-surface px-5 py-3.5 shadow-card sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6">
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <Image
          src={inquiry.avatar}
          alt={inquiry.avatarAlt}
          width={40}
          height={40}
          className="size-10 shrink-0 rounded-full bg-surface-muted object-cover"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-ink">{inquiry.name}</p>
          <p className="mt-1 text-xs text-muted">{inquiry.summary}</p>
        </div>
      </div>
      <p className="shrink-0 text-xs text-muted sm:self-center">{inquiry.received}</p>
    </li>
  );
}

function ServiceRow({ service }: { service: SchoolTutoringServiceSummary }): ReactNode {
  return (
    <li className="flex min-h-[4.1875rem] flex-col justify-center rounded-card border border-border bg-surface px-5 py-3.5 shadow-card sm:px-6">
      <p className="truncate text-sm font-semibold text-ink">{service.title}</p>
      <p className="mt-1 text-xs text-muted">
        {service.enrolled} {service.enrolled === 1 ? "student" : "students"} enrolled
      </p>
    </li>
  );
}
