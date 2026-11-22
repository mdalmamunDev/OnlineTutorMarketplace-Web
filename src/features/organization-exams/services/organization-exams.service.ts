import { authApiRequest } from "@/features/auth";
import type { Result } from "@/types/common";

export interface OrganizationExam {
  id: number;
  title: string;
  description: string | null;
  createdAt?: string;
}

export interface OrganizationExamInput {
  title: string;
  description?: string | null;
}

function asExam(row: unknown): OrganizationExam | null {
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

/** `GET /organization-exams/mine` — center (or school+center) exams. */
export async function fetchMyOrganizationExams(): Promise<Result<OrganizationExam[]>> {
  const result = await authApiRequest<unknown>("/organization-exams/mine", { method: "GET" });
  if (!result.ok) return result;
  if (!Array.isArray(result.data)) {
    return {
      ok: false,
      error: { status: 0, code: "invalid_response", message: "Exams response was empty." },
    };
  }
  return {
    ok: true,
    data: result.data.flatMap((row) => {
      const parsed = asExam(row);
      return parsed ? [parsed] : [];
    }),
  };
}

/** `POST /organization-exams` */
export async function createOrganizationExam(
  input: OrganizationExamInput,
): Promise<Result<OrganizationExam>> {
  const result = await authApiRequest<unknown>("/organization-exams", {
    method: "POST",
    body: {
      title: input.title.trim(),
      description: input.description?.trim() || null,
    },
  });
  if (!result.ok) return result;
  const parsed = asExam(result.data);
  if (!parsed) {
    return {
      ok: false,
      error: { status: 0, code: "invalid_response", message: "Exam response was invalid." },
    };
  }
  return { ok: true, data: parsed };
}

/** `PUT /organization-exams/:id` */
export async function updateOrganizationExam(
  id: number,
  input: OrganizationExamInput,
): Promise<Result<OrganizationExam>> {
  const result = await authApiRequest<unknown>(`/organization-exams/${id}`, {
    method: "PUT",
    body: {
      title: input.title.trim(),
      description: input.description?.trim() || null,
    },
  });
  if (!result.ok) return result;
  const parsed = asExam(result.data);
  if (!parsed) {
    return {
      ok: false,
      error: { status: 0, code: "invalid_response", message: "Exam response was invalid." },
    };
  }
  return { ok: true, data: parsed };
}

/** `DELETE /organization-exams/:id` */
export async function deleteOrganizationExam(id: number): Promise<Result<void>> {
  const result = await authApiRequest<unknown>(`/organization-exams/${id}`, {
    method: "DELETE",
  });
  if (!result.ok) return result;
  return { ok: true, data: undefined };
}
