/**
 * Organization profile rows behind the test-center dashboard's
 * "Organization Profile" screen, taken from
 * `docs/design/school-dashboard/organization-profile.svg`.
 */

export interface SchoolOrganizationProfileField {
  id: string;
  /** Muted caption shown above the value. */
  label: string;
  /** Display value for the field. */
  value: string;
}

export const SCHOOL_ORGANIZATION_PROFILE_FIELDS: readonly SchoolOrganizationProfileField[] = [
  {
    id: "organization-name",
    label: "Organization Name",
    value: "ABC International School",
  },
  {
    id: "description",
    label: "Description",
    value: "20+ years serving Lagos with a rigorous IB curriculum and dedicated exam-prep support.",
  },
  {
    id: "address",
    label: "Address",
    value: "14 Adeola Odeku Street, Victoria Island, Lagos, Nigeria",
  },
  {
    id: "contact",
    label: "Contact",
    value: "admissions@abcinternational.edu.ng · +234 801 234 5678",
  },
  {
    id: "organization-type",
    label: "Organization Type",
    value: "School + Test Center",
  },
];
