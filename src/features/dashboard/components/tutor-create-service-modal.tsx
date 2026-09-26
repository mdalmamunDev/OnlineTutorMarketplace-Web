"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Button, FormField, Modal, TextInput } from "@/components/ui";
import {
  EMPTY_TUTOR_SERVICE_DRAFT,
  type TutorService,
  type TutorServiceDraft,
} from "../data/tutor-my-services";

/** Control ids, so `FormField` can bind each label to the right control. */
const SERVICE_FIELD_IDS = {
  subjectName: "service-subject-name",
  subjectTime: "service-subject-time",
  price: "service-price",
  description: "service-description",
} as const;

/**
 * The comp rounds these controls to the tile radius and sizes the single-line
 * ones at 47px, rather than the 48px-plus control default the auth forms use.
 */
const SERVICE_INPUT_CLASS = "h-[2.9375rem] rounded-tile";

/**
 * Starting values for the form: an edit opens from the saved service, a create
 * opens empty. The caller remounts the dialog on every open (its `key`), so
 * this runs once per session of the form and no effect is needed to re-seed.
 */
function seedDraft(service?: TutorService): TutorServiceDraft {
  return service
    ? {
        subjectName: service.title,
        subjectTime: service.duration,
        price: String(service.pricePerHour),
        description: service.description,
      }
    : EMPTY_TUTOR_SERVICE_DRAFT;
}

interface TutorCreateServiceModalProps {
  open: boolean;
  /** Saved service being edited; undefined when creating a new one. */
  service?: TutorService;
  onClose: () => void;
  /** Hands the form values back; the caller adds or replaces the service. */
  onSubmit: (draft: TutorServiceDraft) => void;
}

/**
 * "Create Service" dialog.
 *
 * The design draws this as a full page (`my-services-create-modal.svg`), but
 * it is one short form hanging off the My Services list, so it is rendered as
 * the shared modal dialog - the same shape the Add Payment Method flow uses.
 */
export function TutorCreateServiceModal({
  open,
  service,
  onClose,
  onSubmit,
}: TutorCreateServiceModalProps): ReactNode {
  const [draft, setDraft] = useState<TutorServiceDraft>(() => seedDraft(service));

  function setField<Field extends keyof TutorServiceDraft>(
    field: Field,
    value: TutorServiceDraft[Field],
  ): void {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  /** Clears the draft, so form values never outlive the dialog. */
  function handleClose(): void {
    setDraft(EMPTY_TUTOR_SERVICE_DRAFT);
    onClose();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    /*
     * TODO: hand the draft to the services API once it exists. Until then the
     * caller keeps the list in local state, so the flow still works end to end
     * in the browser. The form is a real form regardless, so the browser's
     * native validation and autofill behave.
     */
    event.preventDefault();
    onSubmit(draft);
    handleClose();
  }

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={service ? "Edit Service" : "Create Service"}
      className="max-w-[40rem]"
    >
      <form className="grid gap-[1.125rem]" onSubmit={handleSubmit}>
        <FormField id={SERVICE_FIELD_IDS.subjectName} label="Subject Name">
          <TextInput
            id={SERVICE_FIELD_IDS.subjectName}
            name="subjectName"
            required
            placeholder="e.g. SAT Math Preparation"
            value={draft.subjectName}
            onChange={(event) => setField("subjectName", event.target.value)}
            className={SERVICE_INPUT_CLASS}
          />
        </FormField>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <FormField id={SERVICE_FIELD_IDS.subjectTime} label="Subject Time">
            <TextInput
              id={SERVICE_FIELD_IDS.subjectTime}
              name="subjectTime"
              placeholder="e.g. 60 min"
              value={draft.subjectTime}
              onChange={(event) => setField("subjectTime", event.target.value)}
              className={SERVICE_INPUT_CLASS}
            />
          </FormField>

          <FormField id={SERVICE_FIELD_IDS.price} label="Service Price">
            <TextInput
              id={SERVICE_FIELD_IDS.price}
              name="price"
              required
              inputMode="decimal"
              placeholder="e.g. $30"
              value={draft.price}
              onChange={(event) => setField("price", event.target.value)}
              className={SERVICE_INPUT_CLASS}
            />
          </FormField>
        </div>

        <FormField id={SERVICE_FIELD_IDS.description} label="Services Descriptions">
          <textarea
            id={SERVICE_FIELD_IDS.description}
            name="description"
            rows={3}
            placeholder="Tell us more..."
            value={draft.description}
            onChange={(event) => setField("description", event.target.value)}
            className="h-[6.1875rem] w-full resize-none rounded-tile border border-border bg-surface px-4 py-2 text-base text-ink transition-colors placeholder:text-muted/70 focus:border-brand-500"
          />
        </FormField>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* The comp fills Cancel with the pale peach wash rather than white. */}
          <Button
            variant="ghost"
            className="bg-brand-50"
            onClick={handleClose}
          >
            Cancel
          </Button>

          <Button type="submit" className="w-full">
            {service ? "Save Changes" : "Create Service"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}