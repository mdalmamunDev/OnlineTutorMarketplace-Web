export interface GlossaryEntry {
  id: string;
  acronym: string;
  name: string;
  country: string;
  countryValue: string;
  level: string;
  summary: string;
}

export interface GlossaryCountry {
  name: string;
  count: number;
  filter: string;
}
