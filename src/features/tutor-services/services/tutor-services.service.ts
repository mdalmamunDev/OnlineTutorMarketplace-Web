import { authApiRequest } from "@/features/auth";
import { store } from "@/store";
import { clearTutorProfile } from "@/store/tutor-profile-slice";
import type { Result } from "@/types/common";
import type { AvailabilitySlotInput, ServiceMode } from "../data/service-options";
import type { TutorServiceFormPayload } from "../lib/service-form";

export type TutorServiceInput = TutorServiceFormPayload & {
  mode: ServiceMode;
};

function invalidateMyTutorProfileCache(): void {
  store.dispatch(clearTutorProfile());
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
    invalidateMyTutorProfileCache();
  }
  return result;
}

/** `PUT /tutor-services/:id` — update an existing service. */
export async function updateTutorService(
  serviceId: number,
  input: TutorServiceInput,
): Promise<Result<unknown>> {
  const result = await authApiRequest(`/tutor-services/${serviceId}`, {
    method: "PUT",
    body: input,
  });
  if (result.ok) {
    invalidateMyTutorProfileCache();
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
    invalidateMyTutorProfileCache();
  }
  return result;
}
