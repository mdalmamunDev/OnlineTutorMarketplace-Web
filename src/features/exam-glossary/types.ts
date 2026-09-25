export interface GlossaryEntry {
  id: string;
  acronym: string;
  name: string;
  country: string;
  countryValue: string;
  flagSrc: string;
  level: string;
  summary: string;
  /** Countries where the examination is offered, in the order shown on the details page. */
  countries: readonly string[];
  description: string;
  subjects: readonly string[];
}

export interface GlossaryCountry {
  name: string;
  count: number;
  filter: string;
  /** Null indicates an international category, which uses a globe instead. */
  flagSrc: string | null;
}
