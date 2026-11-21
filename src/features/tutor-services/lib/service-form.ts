import {
  SERVICE_MODES,
  WEEKDAYS,
  type AvailabilitySlotInput,
  type ServiceMode,
  type Weekday,
} from "../data/service-options";

export interface DayAvailability {
  enabled: boolean;
  startTime: string;
  endTime: string;
}

export interface TutorServiceFormValues {
  title: string;
  description: string;
  mode: ServiceMode | "";
  durationHours: string;
  pricePerHour: string;
  days: Record<Weekday, DayAvailability>;
}

export type TutorServiceFormErrors = Partial<
  Record<"title" | "mode" | "durationHours" | "pricePerHour" | "days", string>
>;

export interface TutorServiceFormPayload {
  title: string;
  description?: string;
  mode: ServiceMode;
  durationHours: number;
  pricePerHour: string;
}

const DEFAULT_DAY: DayAvailability = {
  enabled: false,
  startTime: "09:00",
  endTime: "17:00",
};

export function emptyDays(): Record<Weekday, DayAvailability> {
  return {
    mon: { ...DEFAULT_DAY },
    tue: { ...DEFAULT_DAY },
    wed: { ...DEFAULT_DAY },
    thu: { ...DEFAULT_DAY },
    fri: { ...DEFAULT_DAY },
    sat: { ...DEFAULT_DAY },
    sun: { ...DEFAULT_DAY },
  };
}

export function emptyTutorServiceFormValues(): TutorServiceFormValues {
  return {
    title: "",
    description: "",
    mode: "",
    durationHours: "1",
    pricePerHour: "",
    days: emptyDays(),
  };
}

export function toHhMm(value: string): string {
  return value.slice(0, 5);
}

export function asServiceMode(value: string | null | undefined): ServiceMode | "" {
  if (value && (SERVICE_MODES as readonly string[]).includes(value)) {
    return value as ServiceMode;
  }
  return "";
}

export function daysFromAvailability(
  slots: { weekday: string; startTime: string; endTime: string }[],
): Record<Weekday, DayAvailability> {
  const days = emptyDays();
  for (const slot of slots) {
    if (!(WEEKDAYS as readonly string[]).includes(slot.weekday)) {
      continue;
    }
    const day = slot.weekday as Weekday;
    days[day] = {
      enabled: true,
      startTime: toHhMm(slot.startTime),
      endTime: toHhMm(slot.endTime),
    };
  }
  return days;
}

export function validateTutorServiceForm(
  values: TutorServiceFormValues,
  options: { requireAvailability?: boolean } = {},
): TutorServiceFormErrors {
  const errors: TutorServiceFormErrors = {};

  if (!values.title.trim()) {
    errors.title = "Please enter a service title.";
  } else if (values.title.trim().length > 150) {
    errors.title = "Use no more than 150 characters.";
  }

  if (!values.mode || !(SERVICE_MODES as readonly string[]).includes(values.mode)) {
    errors.mode = "Please choose a teaching mode.";
  }

  const duration = Number(values.durationHours);
  if (!values.durationHours.trim() || !Number.isInteger(duration) || duration < 1 || duration > 24) {
    errors.durationHours = "Duration must be a whole number from 1 to 24 hours.";
  }

  const price = Number(values.pricePerHour);
  if (!values.pricePerHour.trim() || Number.isNaN(price) || price < 0.01) {
    errors.pricePerHour = "Enter a price of at least 0.01.";
  }

  const enabledDays = WEEKDAYS.filter((day) => values.days[day].enabled);
  if (options.requireAvailability && enabledDays.length === 0) {
    errors.days = "Turn on at least one available day.";
  }

  for (const day of enabledDays) {
    const { startTime, endTime } = values.days[day];
    if (!/^\d{2}:\d{2}$/.test(startTime) || !/^\d{2}:\d{2}$/.test(endTime)) {
      errors.days = "Use HH:MM times for each available day.";
      break;
    }
    if (startTime >= endTime) {
      errors.days = "End time must be after start time on each available day.";
      break;
    }
  }

  return errors;
}

export function toAvailabilitySlots(values: TutorServiceFormValues): AvailabilitySlotInput[] {
  return WEEKDAYS.flatMap((day) => {
    const slot = values.days[day];
    if (!slot.enabled) {
      return [];
    }
    return [{ weekday: day, startTime: slot.startTime, endTime: slot.endTime }];
  });
}

export function toTutorServicePayload(values: TutorServiceFormValues): TutorServiceFormPayload {
  return {
    title: values.title.trim(),
    mode: values.mode as ServiceMode,
    durationHours: Number(values.durationHours),
    pricePerHour: Number(values.pricePerHour).toFixed(2),
    ...(values.description.trim() ? { description: values.description.trim() } : {}),
  };
}

export function valuesFromService(input: {
  title: string;
  description?: string | null;
  mode?: string | null;
  durationHours?: number | null;
  pricePerHour?: string | number | null;
  availability?: { weekday: string; startTime: string; endTime: string }[];
}): TutorServiceFormValues {
  return {
    title: input.title,
    description: input.description?.trim() || "",
    mode: asServiceMode(input.mode),
    durationHours: String(input.durationHours || 1),
    pricePerHour: String(input.pricePerHour ?? ""),
    days: daysFromAvailability(input.availability ?? []),
  };
}
