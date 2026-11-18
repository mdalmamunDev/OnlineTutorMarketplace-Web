import type { Tutor } from "../types";

/**
 * The tutor search screen's state, mirroring the `/tutors?q=&subject=` URL
 * (`subject` is a subject id).
 */
export interface TutorSearch {
  /** Free-text query from the search field, e.g. "SAT". */
  query?: string;
  /** One subject chip id, matched against `Tutor.subjects[].id`. */
  subject?: string;
}

/** A subject chip and how many tutors sit behind it. */
export interface SubjectFacet {
  /** Backend subject id; used as `?subject=` in the tutors URL. */
  id: number;
  label: string;
  count: number;
}

/**
 * Reads a query parameter that Next may hand over as `string | string[]` when a
 * key is repeated in the URL. Only the first value is meaningful here.
 *
 * Returns `undefined` for missing or blank values so callers can treat "no
 * filter" and "an empty search box" the same way.
 */
export function readSearchParam(value: string | string[] | undefined): string | undefined {
  const first = Array.isArray(value) ? value[0] : value;
  const trimmed = first?.trim();

  return trimmed ? trimmed : undefined;
}

/** Everything a free-text query is matched against, lowercased. */
function searchableText(tutor: Tutor): string {
  return [
    tutor.name,
    ...tutor.subjects.map((subject) => subject.name),
    tutor.about,
    ...tutor.services.map((service) => service.title),
  ]
    .join(" ")
    .toLowerCase();
}

/** Escapes a query token so it can be embedded in a RegExp. */
function escapeForRegExp(token: string): string {
  return token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Matches a token on a word boundary, so "sat" finds the SAT subject but not
 * the "sat" buried inside "conversational". Prefixes still match, which is what
 * makes typing "mathem" in the search box find "Mathematics".
 */
function tokenMatches(text: string, token: string): boolean {
  return new RegExp(`\\b${escapeForRegExp(token)}`, "i").test(text);
}

/** True when the tutor matches both the free-text query and the subject chip. */
export function matchesTutor(tutor: Tutor, search: TutorSearch): boolean {
  const tokens = search.query?.toLowerCase().split(/\s+/).filter(Boolean) ?? [];

  if (tokens.length > 0) {
    const text = searchableText(tutor);

    if (!tokens.every((token) => tokenMatches(text, token))) {
      return false;
    }
  }

  const subjectId = search.subject ? Number(search.subject) : undefined;

  if (
    subjectId !== undefined &&
    !Number.isNaN(subjectId) &&
    !tutor.subjects.some((entry) => entry.id === subjectId)
  ) {
    return false;
  }

  return true;
}

/** The tutors to render for the current URL, in data order. */
export function searchTutors(tutors: readonly Tutor[], search: TutorSearch): Tutor[] {
  return tutors.filter((tutor) => matchesTutor(tutor, search));
}

/**
 * Subject chips for the filter row.
 *
 * Counts come from the tutors matching the free-text query, ignoring the
 * subject itself, so every chip stays reachable from every other chip (the
 * behaviour of a faceted search). Chips are derived from the data rather than
 * hard-coded, so a chip can never point at an empty subject.
 */
export function subjectFacets(tutors: readonly Tutor[], query?: string): SubjectFacet[] {
  const counts = new Map<number, { label: string; count: number }>();

  for (const tutor of tutors) {
    if (!matchesTutor(tutor, { query })) {
      continue;
    }

    for (const subject of tutor.subjects) {
      const existing = counts.get(subject.id);
      counts.set(subject.id, {
        label: subject.name,
        count: (existing?.count ?? 0) + 1,
      });
    }
  }

  return [...counts].map(([id, { label, count }]) => ({ id, label, count }));
}
