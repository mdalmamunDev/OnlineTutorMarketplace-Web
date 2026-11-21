"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { AlertCircleIcon } from "@/components/icons";
import { Button, Modal, Spinner } from "@/components/ui";
import {
  createTutorService,
  toTutorServicePayload,
  TutorServiceFields,
  updateTutorService,
  useTutorServiceFormState,
  valuesFromService,
} from "@/features/tutor-services";
import type { TutorService } from "../data/tutor-my-services";

interface TutorCreateServiceModalProps {
  open: boolean;
  /** Saved service being edited; undefined when creating a new one. */
  service?: TutorService;
  onClose: () => void;
  /** Called after a successful create/update so the list can refresh. */
  onSaved: () => void;
}

/**
 * Create/edit service dialog — same fields and API as onboarding.
 */
export function TutorCreateServiceModal({
  open,
  service,
  onClose,
  onSaved,
}: TutorCreateServiceModalProps): ReactNode {
  const form = useTutorServiceFormState({
    initialValues: service
      ? valuesFromService({
          title: service.title,
          description: service.description,
          mode: service.mode,
          durationHours: service.durationHours,
          pricePerHour: service.pricePerHour,
        })
      : undefined,
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleClose(): void {
    if (isSubmitting) {
      return;
    }
    setFormError(null);
    onClose();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    setFormError(null);

    if (!form.validate()) {
      setFormError("Please fix the highlighted fields and try again.");
      return;
    }

    setIsSubmitting(true);
    const payload = toTutorServicePayload(form.values);
    const result = service
      ? await updateTutorService(service.id, payload)
      : await createTutorService(payload);

    setIsSubmitting(false);

    if (!result.ok) {
      setFormError(result.error.message);
      return;
    }

    onSaved();
    onClose();
  }

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={service ? "Edit Service" : "Create Service"}
      className="max-w-[40rem]"
    >
      <form className="grid gap-[1.125rem]" noValidate onSubmit={handleSubmit}>
        {formError ? (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-control border border-danger/30 bg-danger-soft p-4 text-sm text-danger"
          >
            <AlertCircleIcon className="mt-0.5 size-5 shrink-0" />
            <p className="leading-relaxed">{formError}</p>
          </div>
        ) : null}

        <TutorServiceFields
          idPrefix="dashboard-"
          compact
          showAvailability={false}
          values={form.values}
          errors={form.errors}
          setField={form.setField}
          toggleDay={form.toggleDay}
          setDayTime={form.setDayTime}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Button
            type="button"
            variant="ghost"
            className="bg-brand-50"
            disabled={isSubmitting}
            onClick={handleClose}
          >
            Cancel
          </Button>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Spinner className="text-white" label="Saving service" />
                Saving…
              </>
            ) : service ? (
              "Save Changes"
            ) : (
              "Create Service"
            )}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
