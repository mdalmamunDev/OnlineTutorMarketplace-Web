import { resolveUploadUrl } from "@/lib/media/upload-url";
import type {
  OrganizationApiType,
  ProviderFact,
  ProviderHours,
  ProviderKind,
  ProviderProfile,
  ProviderProgram,
  ProviderReview,
  ProviderTutoringService,
} from "../types";

const DEFAULT_MAP = "/images/test-centers/lagos-map.jpg";
const DEFAULT_CREST_SCHOOL = "/images/schools/school-1.png";
const DEFAULT_CREST_CENTER = "/images/test-centers/abc-school.jpg";
const DEFAULT_TONE = "from-[#efe6dd] via-[#f2d9c9] to-[#f4efe7]";

/** Backend `OrganizationHour.weekday`: 0 = Sunday … 6 = Saturday. */
const WEEKDAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

function asNumber(value: string | number | null | undefined, fallback = 0): number {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim()) {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return fallback;
}

function badgeFor(type: OrganizationApiType | null | undefined): string {
  if (type === "both") return "School + Test Center";
  if (type === "center") return "Test Center";
  return "School";
}

function namedCatalog(rows: unknown): string[] {
  if (!Array.isArray(rows)) return [];
  return rows
    .map((row) => {
      if (typeof row !== "object" || row === null) return "";
      const name = (row as { name?: unknown }).name;
      return typeof name === "string" ? name.trim() : "";
    })
    .filter(Boolean);
}

function normalizePrograms(rows: unknown): ProviderProgram[] {
  if (!Array.isArray(rows)) return [];
  return rows
    .map((row) => {
      if (typeof row !== "object" || row === null) return null;
      const program = row as Record<string, unknown>;
      const label = typeof program.title === "string" ? program.title.trim() : "";
      if (!label) return null;
      return {
        label,
        description: typeof program.description === "string" ? program.description.trim() : "",
      } satisfies ProviderProgram;
    })
    .filter((row): row is ProviderProgram => row !== null);
}

function normalizeCenterExams(rows: unknown): ProviderProgram[] {
  if (!Array.isArray(rows)) return [];
  return rows
    .map((row) => {
      if (typeof row !== "object" || row === null) return null;
      // Detail payload already unwraps to exam objects via loadFullOrganization.
      const exam = row as Record<string, unknown>;
      const label = typeof exam.name === "string" ? exam.name.trim() : "";
      if (!label) return null;
      const code = typeof exam.code === "string" ? exam.code.trim() : "";
      return {
        label,
        description: code ? `Exam code: ${code}` : "",
      } satisfies ProviderProgram;
    })
    .filter((row): row is ProviderProgram => row !== null);
}

function normalizeTutoringServices(rows: unknown): ProviderTutoringService[] {
  if (!Array.isArray(rows)) return [];
  return rows
    .map((row) => {
      if (typeof row !== "object" || row === null) return null;
      const service = row as Record<string, unknown>;
      const title = typeof service.title === "string" ? service.title.trim() : "";
      if (!title) return null;
      const id = asNumber(service.id as string | number | null, NaN);
      return {
        ...(Number.isFinite(id) ? { id } : {}),
        title,
        enrolledCount: asNumber(service.enrolledCount as string | number | null),
      } satisfies ProviderTutoringService;
    })
    .filter((row): row is ProviderTutoringService => row !== null);
}

function normalizeHours(rows: unknown): ProviderHours[] {
  if (!Array.isArray(rows)) return [];

  const byWeekday = new Map<number, string>();
  for (const row of rows) {
    if (typeof row !== "object" || row === null) continue;
    const hour = row as Record<string, unknown>;
    const weekday = asNumber(hour.weekday as string | number | null, NaN);
    const hours = typeof hour.hours === "string" ? hour.hours.trim() : "";
    if (!Number.isInteger(weekday) || weekday < 0 || weekday > 6 || !hours) continue;
    byWeekday.set(weekday, hours);
  }

  // Monday-first strip (1..6, then 0).
  const order = [1, 2, 3, 4, 5, 6, 0];
  return order
    .filter((weekday) => byWeekday.has(weekday))
    .map((weekday) => ({
      day: WEEKDAY_NAMES[weekday],
      hours: byWeekday.get(weekday)!,
    }));
}

function normalizeReviews(rows: unknown): ProviderReview[] {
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
      } satisfies ProviderReview;
    })
    .filter((row): row is ProviderReview => row !== null);
}

function buildFacts(row: Record<string, unknown>, kind: ProviderKind): ProviderFact[] {
  const educationLevels = namedCatalog(row.educationLevels);
  const facts: ProviderFact[] = [];
  if (kind === "school" && educationLevels.length) {
    facts.push(["Education levels", educationLevels.join(", ")]);
  }
  const country = typeof row.country === "string" ? row.country.trim() : "";
  const city = typeof row.city === "string" ? row.city.trim() : "";
  if (city || country) {
    facts.push(["Location", [city, country].filter(Boolean).join(", ")]);
  }
  return facts;
}

function resolveDirectoryKind(
  apiType: OrganizationApiType | null | undefined,
  preferred?: ProviderKind,
): ProviderKind {
  if (preferred) return preferred;
  if (apiType === "center") return "test-center";
  return "school";
}

/** Maps Backend `GET /organizations/:id` (+ reviews) into `ProviderProfile`. */
export function normalizeOrganizationDetail(
  raw: unknown,
  reviews: unknown = [],
  preferredKind?: ProviderKind,
): ProviderProfile | null {
  if (typeof raw !== "object" || raw === null) return null;

  const row = raw as Record<string, unknown>;
  const user =
    typeof row.user === "object" && row.user !== null
      ? (row.user as Record<string, unknown>)
      : null;

  const userId = asNumber(row.userId as string | number | null, NaN);
  if (!Number.isFinite(userId)) return null;

  const apiType =
    typeof row.type === "string" ? (row.type as OrganizationApiType) : null;
  const kind = resolveDirectoryKind(apiType, preferredKind);

  const name =
    typeof user?.name === "string" && user.name.trim()
      ? user.name.trim()
      : kind === "school"
        ? "School"
        : "Test Center";
  const city = typeof row.city === "string" ? row.city.trim() : "";
  const country = typeof row.country === "string" ? row.country.trim() : "";
  const address =
    (typeof user?.address === "string" && user.address.trim()) ||
    [city, country].filter(Boolean).join(", ");

  const schoolPrograms = normalizePrograms(row.programs);
  const centerPrograms = normalizeCenterExams(row.centerExams);
  const programs = kind === "school" ? schoolPrograms : centerPrograms.length ? centerPrograms : schoolPrograms;
  const offeringItems = programs.map((program) => program.label);

  const introVideoRaw = typeof row.introVideo === "string" ? row.introVideo.trim() : "";

  return {
    userId,
    kind,
    organizationType: apiType,
    name,
    city,
    country,
    verified: user?.verificationStatus === "verified",
    badge: badgeFor(apiType),
    address,
    phone: typeof user?.phone === "string" ? user.phone.trim() : "",
    email: "",
    website: typeof row.website === "string" ? row.website.trim() : "",
    description: typeof row.description === "string" ? row.description.trim() : "",
    introVideo: introVideoRaw ? resolveUploadUrl(introVideoRaw) : null,
    admissionInfo: typeof row.admissionInfo === "string" ? row.admissionInfo.trim() : "",
    rating: asNumber(user?.ratingAvg as string | number | null),
    reviewCount: asNumber(user?.reviewCount as string | number | null),
    offerings: {
      title: kind === "school" ? "Programmes and Pathways" : "Available Exams",
      items: offeringItems,
    },
    programs,
    tutoringServices: normalizeTutoringServices(row.tutoringServices),
    facilities: namedCatalog(row.facilities),
    facts: buildFacts(row, kind),
    hours: normalizeHours(row.hours),
    mapImage: DEFAULT_MAP,
    mapQuery: [name, address].filter(Boolean).join(", "),
    crestImage: resolveUploadUrl(
      typeof user?.profileImage === "string" ? user.profileImage : null,
      kind === "school" ? DEFAULT_CREST_SCHOOL : DEFAULT_CREST_CENTER,
    ),
    tone: DEFAULT_TONE,
    reviews: normalizeReviews(reviews),
  };
}
