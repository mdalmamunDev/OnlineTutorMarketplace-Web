/**
 * Program card shape for the test-center Programs screen.
 * Live data comes from `GET /organization-programs/mine`.
 */

export interface SchoolProgram {
  id: number;
  title: string;
  /** One-line description shown under the title. */
  description: string;
}
