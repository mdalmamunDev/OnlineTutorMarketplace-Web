"use client";

import { useEffect, useState } from "react";
import { notFound, useParams } from "next/navigation";
import {
  fetchOrganizationById,
  ProviderDetails,
  type ProviderProfile,
} from "@/features/providers";

/**
 * Route: /test-centers/[id] — public center profile by organization user id.
 * Backed by `GET /api/v1/organizations/:id` (+ reviews).
 */
function parseOrganizationUserId(raw: string | string[] | undefined): number | null {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (!value) return null;
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export default function Page() {
  const params = useParams<{ id: string }>();
  const organizationUserId = parseOrganizationUserId(params.id);

  const [provider, setProvider] = useState<ProviderProfile | null>(null);
  /** Org id the current `provider` state belongs to. */
  const [loadedId, setLoadedId] = useState<number | null>(null);
  /** Org id that failed to load (404 / wrong type / error). */
  const [failedId, setFailedId] = useState<number | null>(null);

  const isLoading =
    organizationUserId !== null &&
    loadedId !== organizationUserId &&
    failedId !== organizationUserId;
  const isMissing =
    organizationUserId === null || failedId === organizationUserId;

  useEffect(() => {
    if (organizationUserId === null) {
      return;
    }

    let cancelled = false;

    void (async () => {
      const result = await fetchOrganizationById(organizationUserId, "test-center");
      if (cancelled) return;

      if (!result.ok || result.data.organizationType === "school") {
        setProvider(null);
        setLoadedId(null);
        setFailedId(organizationUserId);
        return;
      }

      setProvider(result.data);
      setLoadedId(organizationUserId);
      setFailedId(null);
      document.title = result.data.name;
    })();

    return () => {
      cancelled = true;
    };
  }, [organizationUserId]);

  if (isMissing) {
    notFound();
  }

  if (isLoading || !provider) {
    return (
      <p className="mx-auto mt-10 max-w-5xl px-4 text-[0.9375rem] text-muted">
        Loading test center profile…
      </p>
    );
  }

  return <ProviderDetails provider={provider} />;
}
