export interface GlossaryEntry {
  id: string;
  acronym: string;
  name: string;
  country: string;
  countryValue: string;
  flagSrc: string;
  level: string;
  summary: string;
}

export interface GlossaryCountry {
  name: string;
  count: number;
  filter: string;
  /** Null indicates an international category, which uses a globe instead. */
  flagSrc: string | null;
}
