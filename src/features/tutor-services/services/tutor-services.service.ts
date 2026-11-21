import { authApiRequest } from "@/features/auth";
import { cachedGet, clearClientGetCache } from "@/lib/http/client-get-cache";
import { store } from "@/store";
import { clearTutorProfile } from "@/store/tutor-profile-slice";
import type { Result } from "@/types/common";
import {
  SERVICE_STATUSES,
  type AvailabilitySlotInput,
  type ServiceMode,
  type ServiceStatus,
} from "../data/service-options";
import { asServiceMode, type TutorServiceFormPayload } from "../lib/service-form";

export type TutorServiceInput = TutorServiceFormPayload & {
  mode: ServiceMode;
  status?: ServiceStatus;
};

export type TutorServiceUpdateInput = Partial<TutorServiceInput>;

/** Row from `GET /tutor-services/mine`. */
export interface TutorServiceRecord {
  id: number;
  title: string;
  description: string | null;
  mode: ServiceMode | "";
  durationHours: number;
  pricePerHour: string | number;
  status: ServiceStatus;
}

const MY_SERVICES_CACHE_PREFIX = "tutor-services:";
const MY_SERVICES_CACHE_KEY = `${MY_SERVICES_CACHE_PREFIX}GET /tutor-services/mine`;

/** Drops Web client cache for `GET /tutor-services/mine`. */
export function clearMyTutorServicesClientCache(): void {
  clearClientGetCache(MY_SERVICES_CACHE_PREFIX);
}

function invalidateTutorServiceCaches(): void {
  clearMyTutorServicesClientCache();
  store.dispatch(clearTutorProfile());
}

function asServiceStatus(value: unknown): ServiceStatus {
  if (typeof value === "string" && (SERVICE_STATUSES as readonly string[]).includes(value)) {
    return value as ServiceStatus;
  }
  return "active";
}

function normalizeTutorService(row: unknown): TutorServiceRecord | null {
  if (typeof row !== "object" || row === null) {
    return null;
  }

  const item = row as Record<string, unknown>;
  if (
    typeof item.id !== "number" ||
    typeof item.title !== "string" ||
    typeof item.durationHours !== "number"
  ) {
    return null;
  }

  const price = item.pricePerHour;
  if (typeof price !== "string" && typeof price !== "number") {
    return null;
  }

  return {
    id: item.id,
    title: item.title,
    description: typeof item.description === "string" ? item.description : null,
    mode: asServiceMode(typeof item.mode === "string" ? item.mode : null),
    durationHours: item.durationHours,
    pricePerHour: price,
    status: asServiceStatus(item.status),
  };
}

/**
 * `GET /tutor-services/mine` — authenticated tutor's services (any status).
 * Cached in-memory; Backend may also serve from Redis (`extra.cached`).
 */
export function fetchMyTutorServices(): Promise<Result<TutorServiceRecord[]>> {
  return cachedGet(MY_SERVICES_CACHE_KEY, async () => {
    const result = await authApiRequest<unknown>("/tutor-services/mine", {
      method: "GET",
    });

    if (!result.ok) {
      return result;
    }

    if (!Array.isArray(result.data)) {
      return {
        ok: false,
        error: {
          status: 0,
          code: "invalid_response",
          message: "Tutor services response was empty.",
        },
      };
    }

    return {
      ok: true,
      data: result.data.flatMap((row) => {
        const parsed = normalizeTutorService(row);
        return parsed ? [parsed] : [];
      }),
    };
  });
}

/** `POST /tutor-services` — create a bookable tutor service. */
export async function createTutorService(
  input: TutorServiceInput,
): Promise<Result<unknown>> {
  const result = await authApiRequest("/tutor-services", {
    method: "POST",
    body: input,
  });
  if (result.ok) {
    invalidateTutorServiceCaches();
  }
  return result;
}

/** `PUT /tutor-services/:id` — update an existing service. */
export async function updateTutorService(
  serviceId: number,
  input: TutorServiceUpdateInput,
): Promise<Result<unknown>> {
  const result = await authApiRequest(`/tutor-services/${serviceId}`, {
    method: "PUT",
    body: input,
  });
  if (result.ok) {
    invalidateTutorServiceCaches();
  }
  return result;
}

/** `PUT /availability/mine` — replace weekly availability slots. */
export async function saveTutorAvailability(
  slots: AvailabilitySlotInput[],
): Promise<Result<unknown>> {
  const result = await authApiRequest("/availability/mine", {
    method: "PUT",
    body: { slots },
  });
  if (result.ok) {
    store.dispatch(clearTutorProfile());
  }
  return result;
}
