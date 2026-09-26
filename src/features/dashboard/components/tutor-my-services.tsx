"use client";

import { useState, type ReactNode } from "react";
import { FiPlus } from "react-icons/fi";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";
import {
  TUTOR_SERVICES,
  type TutorService,
  type TutorServiceDraft,
  type TutorServiceStatus,
} from "../data/tutor-my-services";
import { TutorCreateServiceModal } from "./tutor-create-service-modal";

/** Badge tints per status, reusing the booking-status tones. */
const STATUS_STYLES: Record<TutorServiceStatus, string> = {
  active: "bg-brand-50 text-brand-600",
  paused: "bg-surface-muted text-muted",
};

const STATUS_LABELS: Record<TutorServiceStatus, string> = {
  active: "Active",
  paused: "Paused",
};

/** Reads the price box back into a whole-dollar rate, ignoring decoration. */
function parseServicePrice(price: string): number {
  const parsed = Number(price.replace(/[^0-9.]/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
}

function serviceFromDraft(draft: TutorServiceDraft, existing?: TutorService): TutorService {
  return {
    id: existing?.id ?? `service-${Date.now()}`,
    title: draft.subjectName.trim(),
    duration: draft.subjectTime.trim(),
    pricePerHour: parseServicePrice(draft.price),
    description: draft.description.trim(),
    bookings: existing?.bookings ?? 0,
    status: existing?.status ?? "active",
  };
}

/**
 * "My Services" screen, implemented from
 * `docs/design/tutor-dashboard/my-services.svg`.
 *
 * The shared dashboard shell already supplies the sidebar, top bar, and page
 * gutters; the create form lives in a dialog built from
 * `docs/design/tutor-dashboard/my-services-create-modal.svg`.
 */
export function TutorMyServices(): ReactNode {
  const [services, setServices] = useState<readonly TutorService[]>(TUTOR_SERVICES);
  const [createOpen, setCreateOpen] = useState(false);
  /** Set while the dialog edits a saved service; undefined means creating. */
  const [editing, setEditing] = useState<TutorService | undefined>(undefined);

  function closeModal(): void {
    setCreateOpen(false);
    setEditing(undefined);
  }

  function handleSubmit(draft: TutorServiceDraft): void {
    /*
     * TODO: persist through the services API. Until that lands the list is
     * local state, so a created service appears immediately but does not
     * survive a reload. The dialog dismisses itself once submitted.
     */
    const service = serviceFromDraft(draft, editing);

    setServices((current) =>
      editing
        ? current.map((entry) => (entry.id === editing.id ? service : entry))
        : [service, ...current],
    );
  }

  function toggleStatus(id: string): void {
    setServices((current) =>
      current.map((entry) =>
        entry.id === id
          ? { ...entry, status: entry.status === "active" ? "paused" : "active" }
          : entry,
      ),
    );
  }

  return (
    <section aria-labelledby="tutor-services-title">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1
          id="tutor-services-title"
          className="font-display text-5xl font-bold tracking-tight text-ink"
        >
          My Services
        </h1>

        <Button
          onClick={() => setCreateOpen(true)}
          className="h-[2.6875rem] shrink-0 px-7 text-[0.9375rem]"
        >
          <FiPlus className="size-4" aria-hidden="true" />
          Create Service
        </Button>
      </div>

      <ul className="mt-8 space-y-5">
        {services.map((service) => (
          <ServiceRow
            key={service.id}
            service={service}
            onToggle={() => toggleStatus(service.id)}
            onEdit={() => {
              setEditing(service);
              setCreateOpen(true);
            }}
          />
        ))}
      </ul>

      {/*
        The key remounts the dialog whenever it flips between creating and
        editing, so the form re-seeds its draft from `service` and never shows
        values left over from the previous session.
      */}
      <TutorCreateServiceModal
        key={editing?.id ?? "create"}
        open={createOpen}
        service={editing}
        onClose={closeModal}
        onSubmit={handleSubmit}
      />
    </section>
  );
}

interface ServiceRowProps {
  service: TutorService;
  /** Flips the service between active and paused. */
  onToggle: () => void;
  onEdit: () => void;
}

function ServiceRow({ service, onToggle, onEdit }: ServiceRowProps): ReactNode {
  return (
    <li className="flex min-h-[5.625rem] flex-col justify-between gap-4 rounded-card border border-border bg-surface px-5 py-4 shadow-card sm:flex-row sm:items-center sm:gap-5 sm:px-6 sm:py-5">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-base font-semibold text-ink">{service.title}</h2>
          <span
            className={cn(
              "inline-flex h-6 shrink-0 items-center rounded-full px-2.5 text-xs font-semibold",
              STATUS_STYLES[service.status],
            )}
          >
            {STATUS_LABELS[service.status]}
          </span>
        </div>
        <p className="mt-1.5 text-sm text-muted">
          ${service.pricePerHour}/hr · {service.bookings} bookings
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        <Button variant="secondary" size="sm" onClick={onToggle}>
          {service.status === "active" ? "Pause" : "Activate"}
        </Button>
        <Button variant="secondary" size="sm" onClick={onEdit}>
          Edit
        </Button>
      </div>
    </li>
  );
}