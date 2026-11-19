import type { ProviderKind, ProviderProfile } from "../types";
import { SCHOOLS } from "./schools";
import { TEST_CENTERS } from "./test-centers";

/**
 * Fixture organizations for local UI checks.
 * Live pages use `fetchOrganizations` / `fetchOrganizationById`.
 */
export const PROVIDERS: readonly ProviderProfile[] = [...SCHOOLS, ...TEST_CENTERS];

/** Looks a fixture provider up by organization user id. */
export function getProvider(organizationUserId: string | number): ProviderProfile | undefined {
  const id = Number(organizationUserId);
  if (!Number.isInteger(id) || id <= 0) return undefined;
  return PROVIDERS.find((provider) => provider.userId === id);
}

/** One directory's fixture records, in data order. */
export function getProviders(kind: ProviderKind): ProviderProfile[] {
  return PROVIDERS.filter((provider) => provider.kind === kind);
}

/** Fixture user ids (legacy helper name kept for existing imports). */
export function getProviderSlugs(kind: ProviderKind): string[] {
  return getProviders(kind).map((provider) => String(provider.userId));
}
