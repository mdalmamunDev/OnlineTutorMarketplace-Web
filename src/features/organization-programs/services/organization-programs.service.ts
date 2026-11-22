import { authApiRequest } from "@/features/auth";
import type { Result } from "@/types/common";

export interface OrganizationProgram {
  id: number;
  title: string;
  description: string | null;
  createdAt?: string;
}

export interface OrganizationProgramInput {
  title: string;
  description?: string | null;
}

function asProgram(row: unknown): OrganizationProgram | null {
  if (typeof row !== "object" || row === null) return null;
  const value = row as Record<string, unknown>;
  const id = typeof value.id === "number" ? value.id : Number(value.id);
  const title = typeof value.title === "string" ? value.title.trim() : "";
  if (!Number.isFinite(id) || id <= 0 || !title) return null;
  return {
    id,
    title,
    description: typeof value.description === "string" ? value.description : null,
    createdAt: typeof value.createdAt === "string" ? value.createdAt : undefined,
  };
}

/** `GET /organization-programs/mine` — school (or school+center) programs. */
export async function fetchMyOrganizationPrograms(): Promise<Result<OrganizationProgram[]>> {
  const result = await authApiRequest<unknown>("/organization-programs/mine", { method: "GET" });
  if (!result.ok) return result;
  if (!Array.isArray(result.data)) {
    return {
      ok: false,
      error: { status: 0, code: "invalid_response", message: "Programs response was empty." },
    };
  }
  return {
    ok: true,
    data: result.data.flatMap((row) => {
      const parsed = asProgram(row);
      return parsed ? [parsed] : [];
    }),
  };
}

/** `POST /organization-programs` */
export async function createOrganizationProgram(
  input: OrganizationProgramInput,
): Promise<Result<OrganizationProgram>> {
  const result = await authApiRequest<unknown>("/organization-programs", {
    method: "POST",
    body: {
      title: input.title.trim(),
      description: input.description?.trim() || null,
    },
  });
  if (!result.ok) return result;
  const parsed = asProgram(result.data);
  if (!parsed) {
    return {
      ok: false,
      error: { status: 0, code: "invalid_response", message: "Program response was invalid." },
    };
  }
  return { ok: true, data: parsed };
}

/** `PUT /organization-programs/:id` */
export async function updateOrganizationProgram(
  id: number,
  input: OrganizationProgramInput,
): Promise<Result<OrganizationProgram>> {
  const result = await authApiRequest<unknown>(`/organization-programs/${id}`, {
    method: "PUT",
    body: {
      title: input.title.trim(),
      description: input.description?.trim() || null,
    },
  });
  if (!result.ok) return result;
  const parsed = asProgram(result.data);
  if (!parsed) {
    return {
      ok: false,
      error: { status: 0, code: "invalid_response", message: "Program response was invalid." },
    };
  }
  return { ok: true, data: parsed };
}

/** `DELETE /organization-programs/:id` */
export async function deleteOrganizationProgram(id: number): Promise<Result<void>> {
  const result = await authApiRequest<unknown>(`/organization-programs/${id}`, {
    method: "DELETE",
  });
  if (!result.ok) return result;
  return { ok: true, data: undefined };
}
