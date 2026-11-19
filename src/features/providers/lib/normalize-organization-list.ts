import { resolveUploadUrl } from "@/lib/media/upload-url";
import type {
  OrganizationApiType,
  OrganizationListItem,
  ProviderKind,
  ProviderProfile,
} from "../types";

const DEFAULT_MAP = "/images/test-centers/lagos-map.jpg";
const DEFAULT_CREST_SCHOOL = "/images/schools/school-1.png";
const DEFAULT_CREST_CENTER = "/images/test-centers/abc-school.jpg";
const DEFAULT_TONE = "from-[#efe6dd] via-[#f2d9c9] to-[#f4efe7]";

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

function isListItem(row: unknown): row is OrganizationListItem {
  if (typeof row !== "object" || row === null) return false;
  const value = row as Record<string, unknown>;
  return typeof value.userId === "number" && typeof value.user === "object" && value.user !== null;
}

/**
 * Maps one Backend `GET /organizations` row into the directory `ProviderProfile`.
 * `directoryKind` is the page being browsed (`school` vs `test-center`).
 */
export function normalizeOrganizationListItem(
  row: OrganizationListItem,
  directoryKind: ProviderKind,
): ProviderProfile {
  const user = row.user;
  const name = user.name?.trim() || (directoryKind === "school" ? "School" : "Test Center");
  const city = row.city?.trim() || "";
  const country = row.country?.trim() || "";
  const address = user.address?.trim() || [city, country].filter(Boolean).join(", ");
  const programTitles = Array.isArray(row.programTitles)
    ? [...new Set(row.programTitles.filter((title) => typeof title === "string" && title.trim()))]
    : [];
  const examNames = Array.isArray(row.examNames)
    ? [...new Set(row.examNames.filter((name) => typeof name === "string" && name.trim()))]
    : [];

  const offerings =
    directoryKind === "school"
      ? {
          title: "Programmes and Pathways",
          items: programTitles.length ? programTitles : examNames,
        }
      : {
          title: "Available Exams",
          items: examNames.length ? examNames : programTitles,
        };

  return {
    userId: row.userId,
    kind: directoryKind,
    organizationType: row.type,
    name,
    city,
    country,
    verified: user.verificationStatus === "verified",
    badge: badgeFor(row.type),
    address,
    phone: user.phone?.trim() || "",
    email: "",
    website: row.website?.trim() || "",
    description: row.description?.trim() || "",
    introVideo: null,
    admissionInfo: row.admissionInfo?.trim() || "",
    rating: asNumber(user.ratingAvg),
    reviewCount: asNumber(user.reviewCount),
    offerings,
    programs: [],
    tutoringServices: [],
    facilities: [],
    facts: [],
    hours: [],
    mapImage: DEFAULT_MAP,
    mapQuery: [name, address].filter(Boolean).join(", "),
    crestImage: resolveUploadUrl(
      user.profileImage,
      directoryKind === "school" ? DEFAULT_CREST_SCHOOL : DEFAULT_CREST_CENTER,
    ),
    tone: DEFAULT_TONE,
    reviews: [],
  };
}

export function normalizeOrganizationList(
  rows: unknown,
  directoryKind: ProviderKind,
): ProviderProfile[] {
  if (!Array.isArray(rows)) return [];
  return rows.filter(isListItem).map((row) => normalizeOrganizationListItem(row, directoryKind));
}
