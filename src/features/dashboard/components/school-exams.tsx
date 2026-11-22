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
  createOrganizationExam,
  deleteOrganizationExam,
  fetchMyOrganizationExams,
  updateOrganizationExam,
  type OrganizationExam,
} from "@/features/organization-exams";
import { cn } from "@/lib/utils";

function Shimmer({ className }: { className?: string }): ReactNode {
  return <div className={cn("directory-shimmer rounded-md", className)} aria-hidden="true" />;
}

/** Exams list — center role (or school+center) via `/organization-exams`. */
export function SchoolExams(): ReactNode {
  const { isReady, session } = useAuthSession();
  const canManage = session?.roles.includes("center") === true;

  const [exams, setExams] = useState<readonly OrganizationExam[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [openModal, setOpenModal] = useState(false);
  const [editing, setEditing] = useState<OrganizationExam | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const loadExams = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);
    const result = await fetchMyOrganizationExams();
    if (!result.ok) {
      setLoadError(result.error.message);
      setExams([]);
      setIsLoading(false);
      return;
    }
    setExams(result.data);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!isReady) return;
    if (!canManage) {
      setIsLoading(false);
      setExams([]);
      setLoadError(null);
      return;
    }
    void loadExams();
  }, [isReady, canManage, loadExams]);

  function openCreate(): void {
    setEditing(null);
    setTitle("");
    setDescription("");
    setFormError(null);
    setOpenModal(true);
  }

  function openEdit(exam: OrganizationExam): void {
    setEditing(exam);
    setTitle(exam.title);
    setDescription(exam.description?.trim() || "");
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
      ? await updateOrganizationExam(editing.id, payload)
      : await createOrganizationExam(payload);
    setIsSaving(false);

    if (!result.ok) {
      setFormError(result.error.message);
      return;
    }

    setOpenModal(false);
    setEditing(null);
    await loadExams();
  }

  async function handleDelete(exam: OrganizationExam): Promise<void> {
    setDeletingId(exam.id);
    const result = await deleteOrganizationExam(exam.id);
    setDeletingId(null);
    if (!result.ok) {
      setLoadError(result.error.message);
      return;
    }
    await loadExams();
  }

  if (isReady && !canManage) {
    return (
      <section aria-labelledby="school-exams-title">
        <h1
          id="school-exams-title"
          className="font-display text-5xl font-bold tracking-tight text-ink"
        >
          Exams
        </h1>
        <p className="mt-8 rounded-card border border-border bg-surface px-5 py-8 text-sm text-muted shadow-card">
          Exams are available for test-center accounts. Sign in with a center role (or school +
          center) to manage them.
        </p>
      </section>
    );
  }

  return (
    <section aria-labelledby="school-exams-title">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1
          id="school-exams-title"
          className="font-display text-5xl font-bold tracking-tight text-ink"
        >
          Exams
        </h1>

        <Button
          type="button"
          onClick={openCreate}
          className="h-[2.6875rem] shrink-0 px-7 text-[0.9375rem]"
        >
          <FiPlus className="size-4" aria-hidden="true" />
          Add Exam
        </Button>
      </div>

      {isLoading ? (
        <ul className="mt-8 space-y-5" aria-busy="true" aria-label="Loading exams">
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
          <Button type="button" variant="secondary" size="sm" onClick={() => void loadExams()}>
            Try again
          </Button>
        </div>
      ) : null}

      {!isLoading && !loadError && exams.length === 0 ? (
        <p className="mt-8 text-sm text-muted">
          No exams yet. Add one to show offerings on your test-center profile.
        </p>
      ) : null}

      {!isLoading && !loadError && exams.length > 0 ? (
        <ul className="mt-8 space-y-5">
          {exams.map((exam) => (
            <ExamRow
              key={exam.id}
              exam={exam}
              isDeleting={deletingId === exam.id}
              onEdit={() => openEdit(exam)}
              onDelete={() => void handleDelete(exam)}
            />
          ))}
        </ul>
      ) : null}

      <Modal
        open={openModal}
        onClose={handleClose}
        title={editing ? "Edit Exam" : "Add Exam"}
        className="max-w-[32.4375rem]"
      >
        <form
          className="mt-6 grid gap-[1.125rem]"
          onSubmit={(event) => void handleSubmit(event)}
        >
          <FormField id="examModalTitle" label="Title">
            <TextInput
              id="examModalTitle"
              name="title"
              required
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Enter title of the exam"
              disabled={isSaving}
            />
          </FormField>

          <FormField id="examModalDescription" label="Description">
            <TextInput
              id="examModalDescription"
              name="description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Enter description of the exam"
              disabled={isSaving}
            />
          </FormField>

          {formError ? (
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

function ExamRow({
  exam,
  isDeleting,
  onEdit,
  onDelete,
}: {
  exam: OrganizationExam;
  isDeleting: boolean;
  onEdit: () => void;
  onDelete: () => void;
}): ReactNode {
  return (
    <li className="flex min-h-[5.625rem] flex-col justify-between gap-4 rounded-card border border-border bg-surface px-5 py-4 shadow-card sm:flex-row sm:items-center sm:gap-5 sm:px-6 sm:py-5">
      <div className="min-w-0">
        <h2 className="truncate text-base font-semibold text-ink">{exam.title}</h2>
        {exam.description ? (
          <p className="mt-1.5 text-sm text-muted">{exam.description}</p>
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
