/** Shared tutor service create/edit form + API used by onboarding and dashboard. */

export { TutorServiceFields } from "./components/tutor-service-fields";
export type { TutorServiceFieldsProps } from "./components/tutor-service-fields";

export {
  SERVICE_MODES,
  SERVICE_MODE_OPTIONS,
  SERVICE_STATUSES,
  WEEKDAYS,
  WEEKDAY_OPTIONS,
} from "./data/service-options";
export type {
  AvailabilitySlotInput,
  ServiceMode,
  ServiceStatus,
  Weekday,
} from "./data/service-options";

export { useTutorServiceFormState } from "./hooks/use-tutor-service-form-state";
export type {
  UseTutorServiceFormStateOptions,
  UseTutorServiceFormStateResult,
} from "./hooks/use-tutor-service-form-state";

export {
  asServiceMode,
  daysFromAvailability,
  emptyDays,
  emptyTutorServiceFormValues,
  toAvailabilitySlots,
  toHhMm,
  toTutorServicePayload,
  validateTutorServiceForm,
  valuesFromService,
} from "./lib/service-form";
export type {
  DayAvailability,
  TutorServiceFormErrors,
  TutorServiceFormPayload,
  TutorServiceFormValues,
} from "./lib/service-form";

export {
  clearMyTutorServicesClientCache,
  createTutorService,
  fetchMyTutorServices,
  saveTutorAvailability,
  updateTutorService,
} from "./services/tutor-services.service";
export type {
  TutorServiceInput,
  TutorServiceRecord,
  TutorServiceUpdateInput,
} from "./services/tutor-services.service";
