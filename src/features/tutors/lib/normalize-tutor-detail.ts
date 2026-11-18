import { resolveUploadUrl } from "@/lib/media/upload-url";
import type { AvailabilityDay, Tutor, TutorReview, TutorService } from "../types";

const MODE_LABELS: Record<string, string> = {
  online: "Online",
  "in-person": "In-person",
  both: "Online + In-person",
};

const EXPERIENCE_LABELS: Record<string, string> = {
  "0-1": "0-1 yrs experience",
  "1-3": "1-3 yrs experience",
  "3-5": "3-5 yrs experience",
  "5-10": "5-10 yrs experience",
  "10+": "10+ yrs experience",
};

const WEEKDAYS = [
  { key: "mon", short: "M", name: "Monday" },
  { key: "tue", short: "T", name: "Tuesday" },
  { key: "wed", short: "W", name: "Wednesday" },
  { key: "thu", short: "T", name: "Thursday" },
  { key: "fri", short: "F", name: "Friday" },
  { key: "sat", short: "S", name: "Saturday" },
  { key: "sun", short: "S", name: "Sunday" },
] as const;

function asNumber(value: string | number | null | undefined, fallback = 0): number {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim()) {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return fallback;
}

function namedLine(rows: unknown): string {
  if (!Array.isArray(rows)) return "";
  return rows
    .map((row) => {
      if (typeof row !== "object" || row === null) return "";
      const name = (row as { name?: unknown }).name;
      return typeof name === "string" ? name.trim() : "";
    })
    .filter(Boolean)
    .join(", ");
}

function formatClock(value: unknown): string {
  if (typeof value !== "string") return "";
  // Backend sends "HH:MM:SS" — show "HH:MM".
  const match = value.trim().match(/^(\d{1,2}:\d{2})(?::\d{2})?$/);
  return match?.[1] ?? value.trim();
}

function normalizeAvailability(slots: unknown): AvailabilityDay[] {
  const hoursByDay = new Map<string, string[]>();

  if (Array.isArray(slots)) {
    for (const slot of slots) {
      if (typeof slot !== "object" || slot === null) continue;
      const row = slot as Record<string, unknown>;
      const weekday = typeof row.weekday === "string" ? row.weekday.toLowerCase() : "";
      if (!weekday) continue;

      const start = formatClock(row.startTime);
      const end = formatClock(row.endTime);
      const label = start && end ? `${start}–${end}` : "";
      const existing = hoursByDay.get(weekday) ?? [];
      if (label && !existing.includes(label)) existing.push(label);
      hoursByDay.set(weekday, existing);
    }
  }

  return WEEKDAYS.map((day) => {
    const hours = hoursByDay.get(day.key) ?? [];
    return {
      short: day.short,
      name: day.name,
      available: hoursByDay.has(day.key),
      hours: hours.join(", "),
    };
  });
}

function normalizeServices(services: unknown): TutorService[] {
  if (!Array.isArray(services)) return [];

  return services
    .map((row) => {
      if (typeof row !== "object" || row === null) return null;
      const service = row as Record<string, unknown>;
      const title = typeof service.title === "string" ? service.title.trim() : "";
      if (!title) return null;
      const mode = typeof service.mode === "string" ? service.mode : "";
      const id = asNumber(service.id as string | number | null, NaN);
      return {
        ...(Number.isFinite(id) ? { id } : {}),
        title,
        summary: typeof service.description === "string" ? service.description.trim() : "",
        mode: MODE_LABELS[mode] ?? mode,
        durationHours: asNumber(service.durationHours as string | number | null),
        pricePerHour: asNumber(service.pricePerHour as string | number | null),
      } satisfies TutorService;
    })
    .filter((service): service is TutorService => service !== null);
}

export function normalizeTutorReviews(rows: unknown): TutorReview[] {
  if (!Array.isArray(rows)) return [];

  return rows
    .map((row) => {
      if (typeof row !== "object" || row === null) return null;
      const review = row as Record<string, unknown>;
      const author =
        typeof review.author === "object" && review.author !== null
          ? (review.author as { name?: unknown }).name
          : undefined;
      const body = typeof review.body === "string" ? review.body.trim() : "";
      const rating = asNumber(review.rating as string | number | null);
      if (rating < 1) return null;
      return {
        author: typeof author === "string" && author.trim() ? author.trim() : "Student",
        rating,
        body,
      } satisfies TutorReview;
    })
    .filter((review): review is TutorReview => review !== null);
}

/** Maps Backend `GET /tutors/:id` (+ optional reviews) into the profile `Tutor` shape. */
export function normalizeTutorDetail(raw: unknown, reviews: unknown = []): Tutor | null {
  if (typeof raw !== "object" || raw === null) return null;

  const row = raw as Record<string, unknown>;
  const user =
    typeof row.user === "object" && row.user !== null
      ? (row.user as Record<string, unknown>)
      : null;

  const userId = asNumber(row.userId as string | number | null, NaN);
  if (!Number.isFinite(userId)) return null;

  const mode = typeof row.mode === "string" ? row.mode : "both";
  const experience = typeof row.experience === "string" ? row.experience : "";
  const introVideoRaw = typeof row.introVideo === "string" ? row.introVideo.trim() : "";

  return {
    userId,
    name: typeof user?.name === "string" && user.name.trim() ? user.name.trim() : "Tutor",
    profileImage: resolveUploadUrl(
      typeof user?.profileImage === "string" ? user.profileImage : null,
      "/images/home/avatar-tutor.jpg",
    ),
    introVideo: introVideoRaw ? resolveUploadUrl(introVideoRaw) : null,
    subjects: namedLine(row.subjects),
    exams: namedLine(row.exams),
    rating: asNumber(user?.ratingAvg as string | number | null),
    reviewCount: asNumber(user?.reviewCount as string | number | null),
    verified: user?.verificationStatus === "verified",
    modes: MODE_LABELS[mode] ?? mode,
    experience: EXPERIENCE_LABELS[experience] || (experience ? `${experience} experience` : ""),
    about: typeof row.about === "string" ? row.about.trim() : "",
    fromPricePerHour: asNumber(row.fromPricePerHour as string | number | null),
    responseTime:
      typeof row.responseTime === "string" && row.responseTime.trim()
        ? row.responseTime.trim()
        : "a few hours",
    availability: normalizeAvailability(row.availability),
    services: normalizeServices(row.services),
    reviews: normalizeTutorReviews(reviews),
  };
}
