import { resolveUploadUrl } from "@/lib/media/upload-url";
import type { Tutor, TutorListItem, TutorListSubject } from "../types";

function asNumber(value: string | number | null | undefined, fallback = 0): number {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim()) {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return fallback;
}

function subjectLine(subjects: TutorListSubject[]): string {
  if (subjects.length === 0) return "";
  return subjects
    .map((subject) => subject.name?.trim())
    .filter((name): name is string => Boolean(name))
    .join(", ");
}

function isTutorListItem(row: unknown): row is TutorListItem {
  if (typeof row !== "object" || row === null) return false;
  const value = row as Record<string, unknown>;
  return (
    typeof value.userId === "number" &&
    typeof value.name === "string" &&
    Array.isArray(value.subjects)
  );
}

/**
 * Maps one Backend `TutorListItem` into the `Tutor` shape used by result cards.
 * Detail-only fields stay empty until the profile endpoint is wired.
 */
export function normalizeTutorListItem(row: TutorListItem): Tutor {
  return {
    userId: row.userId,
    name: row.name.trim() || "Tutor",
    profileImage: resolveUploadUrl(row.profileImage, "/images/home/avatar-tutor.jpg"),
    introVideo: null,
    subjects: subjectLine(row.subjects),
    exams: "",
    rating: asNumber(row.ratingAvg),
    reviewCount: asNumber(row.reviewCount),
    verified: row.verificationStatus === "verified",
    modes: row.mode?.trim() || "",
    experience: "",
    about: row.about?.trim() || "",
    fromPricePerHour: asNumber(row.fromPricePerHour),
    responseTime: "",
    availability: [],
    services: [],
    reviews: [],
  };
}

export function normalizeTutorList(rows: unknown): Tutor[] {
  if (!Array.isArray(rows)) return [];

  return rows.filter(isTutorListItem).map(normalizeTutorListItem);
}
