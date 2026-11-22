"use client";

import {
  useCallback,
  useEffect,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { FiPlus } from "react-icons/fi";
import { Button, FormField, Modal, Spinner, TextInput } from "@/components/ui";
import { useAuthSession } from "@/features/auth";
import {
  createOrganizationProgram,
  deleteOrganizationProgram,
  fetchMyOrganizationPrograms,
  updateOrganizationProgram,
} from "@/features/organization-programs";
import { cn } from "@/lib/utils";
import type { SchoolProgram } from "../data/school-programs";

function Shimmer({ className }: { className?: string }): ReactNode {
  return <div className={cn("directory-shimmer rounded-md", className)} aria-hidden="true" />;
}

/** Programs list — school role (or school+center) via `/organization-programs`. */
export function SchoolPrograms(): ReactNode {
  const { isReady, session } = useAuthSession();
  const canManage = session?.roles.includes("school") === true;

  const [programs, setPrograms] = useState<readonly SchoolProgram[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [openModal, setOpenModal] = useState(false);
  const [editing, setEditing] = useState<SchoolProgram | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const loadPrograms = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);
    const result = await fetchMyOrganizationPrograms();
    if (!result.ok) {
      setLoadError(result.error.message);
      setPrograms([]);
      setIsLoading(false);
      return;
    }
    setPrograms(
      result.data.map((row) => ({
        id: row.id,
        title: row.title,
        description: row.description?.trim() || "",
      })),
    );
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!isReady) return;
    if (!canManage) {
      setIsLoading(false);
      setPrograms([]);
      setLoadError(null);
      return;
    }
    void loadPrograms();
  }, [isReady, canManage, loadPrograms]);

  function openCreate(): void {
    setEditing(null);
    setTitle("");
    setDescription("");
    setFormError(null);
    setOpenModal(true);
  }

  function openEdit(program: SchoolProgram): void {
    setEditing(program);
    setTitle(program.title);
    setDescription(program.description);
    setFormError(null);
    setOpenModal(true);
  }

  function handleClose(): void {
    if (isSaving) return;
    setOpenModal(false);
    setEditing(null);
    setFormError(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setFormError(null);
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setFormError("Title is required.");
      return;
    }

    setIsSaving(true);
    const payload = {
      title: trimmedTitle,
      description: description.trim() || null,
    };
    const result = editing
      ? await updateOrganizationProgram(editing.id, payload)
      : await createOrganizationProgram(payload);
    setIsSaving(false);

    if (!result.ok) {
      setFormError(result.error.message);
      return;
    }

    setOpenModal(false);
    setEditing(null);
    await loadPrograms();
  }

  async function handleDelete(program: SchoolProgram): Promise<void> {
    setDeletingId(program.id);
    const result = await deleteOrganizationProgram(program.id);
    setDeletingId(null);
    if (!result.ok) {
      setLoadError(result.error.message);
      return;
    }
    await loadPrograms();
  }

  if (isReady && !canManage) {
    return (
      <section aria-labelledby="school-programs-title">
        <h1
          id="school-programs-title"
          className="font-display text-5xl font-bold tracking-tight text-ink"
        >
          Programs
        </h1>
        <p className="mt-8 rounded-card border border-border bg-surface px-5 py-8 text-sm text-muted shadow-card">
          Programs are available for school accounts. Sign in with a school role (or school +
          center) to manage them.
        </p>
      </section>
    );
  }

  return (
    <section aria-labelledby="school-programs-title">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1
          id="school-programs-title"
          className="font-display text-5xl font-bold tracking-tight text-ink"
        >
          Programs
        </h1>

        <Button
          type="button"
          onClick={openCreate}
          className="h-[2.6875rem] shrink-0 px-7 text-[0.9375rem]"
        >
          <FiPlus className="size-4" aria-hidden="true" />
          Add Program
        </Button>
      </div>

      {isLoading ? (
        <ul className="mt-8 space-y-5" aria-busy="true" aria-label="Loading programs">
          {[0, 1, 2].map((key) => (
            <li
              key={key}
              className="flex min-h-[5.625rem] items-center gap-5 rounded-card border border-border bg-surface px-5 py-4 shadow-card sm:px-6"
            >
              <div className="min-w-0 flex-1 space-y-2">
                <Shimmer className="h-5 w-48" />
                <Shimmer className="h-4 w-72" />
              </div>
              <Shimmer className="h-8 w-16 rounded-full" />
            </li>
          ))}
        </ul>
      ) : null}

      {!isLoading && loadError ? (
        <div className="mt-8 flex flex-col items-start gap-3">
          <p role="alert" className="text-sm text-danger">
            {loadError}
          </p>
          <Button type="button" variant="secondary" size="sm" onClick={() => void loadPrograms()}>
            Try again
          </Button>
        </div>
      ) : null}

      {!isLoading && !loadError && programs.length === 0 ? (
        <p className="mt-8 text-sm text-muted">
          No programs yet. Add one to show offerings on your school profile.
        </p>
      ) : null}

      {!isLoading && !loadError && programs.length > 0 ? (
        <ul className="mt-8 space-y-5">
          {programs.map((program) => (
            <ProgramRow
              key={program.id}
              program={program}
              isDeleting={deletingId === program.id}
              onEdit={() => openEdit(program)}
              onDelete={() => void handleDelete(program)}
            />
          ))}
        </ul>
      ) : null}

      <Modal
        open={openModal}
        onClose={handleClose}
        title={editing ? "Edit Program" : "Add Program"}
        className="max-w-[32.4375rem]"
      >
        <form
          className="mt-6 grid gap-[1.125rem]"
          onSubmit={(event) => void handleSubmit(event)}
        >
          <FormField id="modalTitle" label="Title" error={formError && !title.trim() ? formError : undefined}>
            <TextInput
              id="modalTitle"
              name="title"
              required
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Enter the title of the program here"
              disabled={isSaving}
            />
          </FormField>

          <FormField id="modalDescription" label="Description">
            <TextInput
              id="modalDescription"
              name="description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Enter description of the Program"
              disabled={isSaving}
            />
          </FormField>

          {formError && title.trim() ? (
            <p role="alert" className="text-sm text-danger">
              {formError}
            </p>
          ) : null}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Button
              type="button"
              variant="secondary"
              className="w-full"
              onClick={handleClose}
              disabled={isSaving}
            >
              Cancel
            </Button>
            <Button type="submit" className="w-full" disabled={isSaving}>
              {isSaving ? (
                <>
                  <Spinner className="size-4" />
                  Saving…
                </>
              ) : (
                "Save"
              )}
            </Button>
          </div>
        </form>
      </Modal>
    </section>
  );
}

function ProgramRow({
  program,
  isDeleting,
  onEdit,
  onDelete,
}: {
  program: SchoolProgram;
  isDeleting: boolean;
  onEdit: () => void;
  onDelete: () => void;
}): ReactNode {
  return (
    <li className="flex min-h-[5.625rem] flex-col justify-between gap-4 rounded-card border border-border bg-surface px-5 py-4 shadow-card sm:flex-row sm:items-center sm:gap-5 sm:px-6 sm:py-5">
      <div className="min-w-0">
        <h2 className="truncate text-base font-semibold text-ink">{program.title}</h2>
        {program.description ? (
          <p className="mt-1.5 text-sm text-muted">{program.description}</p>
        ) : null}
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <Button type="button" variant="secondary" size="sm" onClick={onEdit} disabled={isDeleting}>
          Edit
        </Button>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={onDelete}
          disabled={isDeleting}
        >
          {isDeleting ? "Deleting…" : "Delete"}
        </Button>
      </div>
    </li>
  );
}
