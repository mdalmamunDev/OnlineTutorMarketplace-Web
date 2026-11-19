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
  const [status, setStatus] = useState<"loading" | "ready" | "missing">(
    organizationUserId ? "loading" : "missing",
  );

  useEffect(() => {
    if (!organizationUserId) {
      setStatus("missing");
      setProvider(null);
      return;
    }

    let cancelled = false;
    setStatus("loading");
    setProvider(null);

    void (async () => {
      const result = await fetchOrganizationById(organizationUserId, "test-center");
      if (cancelled) return;

      if (!result.ok || result.data.organizationType === "school") {
        setProvider(null);
        setStatus("missing");
        return;
      }

      setProvider(result.data);
      setStatus("ready");
      document.title = result.data.name;
    })();

    return () => {
      cancelled = true;
    };
  }, [organizationUserId]);

  if (status === "missing") {
    notFound();
  }

  if (status === "loading" || !provider) {
    return (
      <p className="mx-auto mt-10 max-w-5xl px-4 text-[0.9375rem] text-muted">
        Loading test center profile…
      </p>
    );
  }

  return <ProviderDetails provider={provider} />;
}
