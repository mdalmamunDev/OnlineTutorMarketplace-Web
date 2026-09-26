"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { FiPlus, FiTrash2 } from "react-icons/fi";
import { SurfaceCard } from "@/components/ui";
import type { DashboardRole } from "@/config";
import { cn } from "@/lib/utils";
import { DashboardAddPaymentMethodModal } from "./dashboard-add-payment-method-modal";
import {
  DASHBOARD_NOTIFICATIONS,
  DASHBOARD_PAYMENT_METHODS,
  DASHBOARD_PROFILE_DETAILS,
  type DashboardNotification,
} from "../data/dashboard-profile";

/**
 * Profile & Settings page.
 *
 * Shared by every dashboard role - the supplied design combines the profile
 * summary, payment methods and notification preferences into one screen.
 */
export function DashboardProfile({ role }: { role: DashboardRole }): ReactNode {
  const profile = DASHBOARD_PROFILE_DETAILS[role];
  const [notifications, setNotifications] = useState<readonly DashboardNotification[]>(DASHBOARD_NOTIFICATIONS);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);

  function toggleNotification(id: string): void {
    setNotifications((current) =>
      current.map((item) => (item.id === id ? { ...item, enabled: !item.enabled } : item)),
    );
  }

  return (
    <section aria-labelledby="dashboard-profile-title">
      <h1 id="dashboard-profile-title" className="font-display text-5xl font-bold tracking-tight text-ink">
        Profile &amp; Settings
      </h1>

      <div className="mt-8 grid gap-6">
        <SurfaceCard className="px-7 py-6">
          <h2 className="text-base text-body">Profile</h2>

          <div className="mt-4 flex flex-wrap items-center gap-4">
            <Image
              src={profile.avatar}
              alt={profile.avatarAlt}
              width={72}
              height={72}
              className="size-[4.5rem] shrink-0 rounded-full object-cover"
            />

            <div className="min-w-0 flex-1">
              <p className="truncate text-base text-ink">{profile.name}</p>
              <p className="mt-1 text-sm text-muted">{profile.email}</p>
            </div>

            {/*
              The edit form is not built yet, so this control has no handler -
              it exists to match the design and to host that flow later.
            */}
            <button
              type="button"
              className="inline-flex h-9 shrink-0 items-center justify-center rounded-full border border-border bg-surface px-5 text-sm text-ink transition-colors hover:bg-surface-muted"
            >
              Edit Profile
            </button>
          </div>
        </SurfaceCard>

        <SurfaceCard className="px-7 py-6">
          <h2 className="text-base text-body">Payment Methods</h2>

          <ul className="mt-3 grid gap-3">
            {DASHBOARD_PAYMENT_METHODS.map((method) => (
              <li key={method.id} className="flex items-center gap-3">
                <div className="flex min-h-[2.625rem] flex-1 items-center gap-3 rounded-tile border border-border bg-surface px-4">
                  <span
                    aria-hidden="true"
                    className="flex size-4 shrink-0 items-center justify-center rounded-[0.125rem] bg-ink text-[0.5rem] font-bold leading-none text-white"
                  >
                    {method.brand}
                  </span>
                  <span className="text-sm text-ink">{method.maskedNumber}</span>
                </div>

                {/*
                  Saved cards live on the billing service, so removal is wired up
                  when that endpoint exists.
                */}
                <button
                  type="button"
                  aria-label={`Remove ${method.maskedNumber}`}
                  className="flex size-9 shrink-0 items-center justify-center rounded-full text-brand-500 transition-colors hover:bg-brand-50"
                >
                  <FiTrash2 className="size-5" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>

          {/* Adding a card is a dialog, so this page stays where it is. */}
          <button
            type="button"
            onClick={() => setPaymentModalOpen(true)}
            className="mt-4 inline-flex h-10 items-center gap-2 rounded-tile border border-border bg-surface px-4 text-sm text-ink transition-colors hover:bg-surface-muted"
          >
            <FiPlus className="size-4" aria-hidden="true" />
            Add Payment Method
          </button>

          <DashboardAddPaymentMethodModal
            open={paymentModalOpen}
            onClose={() => setPaymentModalOpen(false)}
          />
        </SurfaceCard>

        <SurfaceCard className="px-7 py-6">
          <h2 className="text-base text-body">Notifications</h2>

          <div className="mt-2">
            {notifications.map((notification) => (
              <NotificationToggle
                key={notification.id}
                notification={notification}
                onToggle={() => toggleNotification(notification.id)}
              />
            ))}
          </div>
        </SurfaceCard>
      </div>
    </section>
  );
}

interface NotificationToggleProps {
  notification: DashboardNotification;
  onToggle: () => void;
}

function NotificationToggle({ notification, onToggle }: NotificationToggleProps): ReactNode {
  return (
    <div className="flex items-center justify-between gap-4 py-2">
      <span className="text-sm text-ink">{notification.label}</span>

      <button
        type="button"
        role="switch"
        aria-checked={notification.enabled}
        aria-label={notification.label}
        onClick={onToggle}
        className={cn(
          "relative h-5 w-9 shrink-0 rounded-full transition-colors",
          notification.enabled ? "bg-brand-500" : "bg-border-strong",
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "absolute top-0.5 size-4 rounded-full bg-white transition-[left]",
            notification.enabled ? "left-[1.125rem]" : "left-0.5",
          )}
        />
      </button>
    </div>
  );
}
