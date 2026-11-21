"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { FiPlus } from "react-icons/fi";
import { Button } from "@/components/ui";
import {
  asServiceMode,
  fetchMyTutorServices,
  updateTutorService,
  type ServiceStatus,
} from "@/features/tutor-services";
import { cn } from "@/lib/utils";
import {
  pricePerHourNumber,
  type TutorService,
  type TutorServiceStatus,
} from "../data/tutor-my-services";
import { TutorCreateServiceModal } from "./tutor-create-service-modal";

function Shimmer({ className }: { className?: string }): ReactNode {
  return <div className={cn("directory-shimmer rounded-md", className)} aria-hidden="true" />;
}

function ServiceRowSkeleton(): ReactNode {
  return (
    <li
      aria-hidden="true"
      className="flex min-h-[5.625rem] flex-col justify-between gap-4 rounded-card border border-border bg-surface px-5 py-4 shadow-card sm:flex-row sm:items-center sm:gap-5 sm:px-6 sm:py-5"
    >
      <div className="min-w-0 flex-1 space-y-2.5">
        <div className="flex flex-wrap items-center gap-3">
          <Shimmer className="h-5 w-48" />
          <Shimmer className="h-6 w-16 rounded-full" />
        </div>
        <Shimmer className="h-4 w-40" />
      </div>
      <div className="flex shrink-0 items-center gap-2.5">
        <Shimmer className="h-8 w-[4.75rem] rounded-full" />
        <Shimmer className="h-8 w-14 rounded-full" />
      </div>
    </li>
  );
}

function ServicesListSkeleton({ count = 3 }: { count?: number }): ReactNode {
  return (
    <ul className="mt-8 space-y-5" aria-busy="true" aria-label="Loading services">
      {Array.from({ length: count }, (_, index) => (
        <ServiceRowSkeleton key={index} />
      ))}
    </ul>
  );
}

/** Badge tints per status, reusing the booking-status tones. */
const STATUS_STYLES: Record<TutorServiceStatus, string> = {
  active: "bg-brand-50 text-brand-600",
  paused: "bg-surface-muted text-muted",
};

const STATUS_LABELS: Record<TutorServiceStatus, string> = {
  active: "Active",
  paused: "Paused",
};

/**
 * "My Services" screen — loads via `GET /tutor-services/mine` and
 * creates/edits through the shared tutor-services form + API.
 */
export function TutorMyServices(): ReactNode {
  const [services, setServices] = useState<readonly TutorService[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [statusError, setStatusError] = useState<string | null>(null);
  const [pendingStatusId, setPendingStatusId] = useState<number | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [editing, setEditing] = useState<TutorService | undefined>(undefined);

  const loadServices = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);

    const result = await fetchMyTutorServices();
    if (!result.ok) {
      setLoadError(result.error.message);
      setServices([]);
      setIsLoading(false);
      return;
    }

    setServices(
      result.data.map((service) => ({
        id: service.id,
        title: service.title,
        description: service.description?.trim() || "",
        mode: asServiceMode(service.mode),
        durationHours: service.durationHours,
        pricePerHour: pricePerHourNumber(service.pricePerHour),
        status: service.status,
      })),
    );
    setIsLoading(false);
  }, []);

  useEffect(() => {
    void loadServices();
  }, [loadServices]);

  function closeModal(): void {
    setCreateOpen(false);
    setEditing(undefined);
  }

  async function toggleStatus(service: TutorService): Promise<void> {
    const nextStatus: ServiceStatus = service.status === "active" ? "paused" : "active";
    setStatusError(null);
    setPendingStatusId(service.id);
    setServices((current) =>
      current.map((entry) =>
        entry.id === service.id ? { ...entry, status: nextStatus } : entry,
      ),
    );

    const result = await updateTutorService(service.id, { status: nextStatus });
    setPendingStatusId(null);

    if (!result.ok) {
      setServices((current) =>
        current.map((entry) =>
          entry.id === service.id ? { ...entry, status: service.status } : entry,
        ),
      );
      setStatusError(result.error.message);
    }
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

      {isLoading ? <ServicesListSkeleton /> : null}

      {loadError ? (
        <div className="mt-8 flex flex-col items-start gap-3">
          <p role="alert" className="text-sm text-danger">
            {loadError}
          </p>
          <Button variant="secondary" size="sm" onClick={() => void loadServices()}>
            Try again
          </Button>
        </div>
      ) : null}

      {statusError ? (
        <p role="alert" className="mt-4 text-sm text-danger">
          {statusError}
        </p>
      ) : null}

      {!isLoading && !loadError && services.length === 0 ? (
        <p className="mt-8 text-sm text-muted">
          You have not created any services yet. Create one to start getting bookings.
        </p>
      ) : null}

      {!isLoading && services.length > 0 ? (
        <ul className="mt-8 space-y-5">
          {services.map((service) => (
            <ServiceRow
              key={service.id}
              service={service}
              isToggling={pendingStatusId === service.id}
              onToggle={() => {
                void toggleStatus(service);
              }}
              onEdit={() => {
                setEditing(service);
                setCreateOpen(true);
              }}
            />
          ))}
        </ul>
      ) : null}

      <TutorCreateServiceModal
        key={editing?.id ?? "create"}
        open={createOpen}
        service={editing}
        onClose={closeModal}
        onSaved={() => {
          void loadServices();
        }}
      />
    </section>
  );
}

interface ServiceRowProps {
  service: TutorService;
  isToggling: boolean;
  onToggle: () => void;
  onEdit: () => void;
}

function ServiceRow({
  service,
  isToggling,
  onToggle,
  onEdit,
}: ServiceRowProps): ReactNode {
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
          ${service.pricePerHour}/hr · {service.durationHours}h ·{" "}
          {service.mode || "mode TBD"}
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        <Button
          variant="secondary"
          size="sm"
          disabled={isToggling}
          onClick={onToggle}
        >
          {service.status === "active" ? "Pause" : "Activate"}
        </Button>
        <Button variant="secondary" size="sm" onClick={onEdit}>
          Edit
        </Button>
      </div>
    </li>
  );
}
