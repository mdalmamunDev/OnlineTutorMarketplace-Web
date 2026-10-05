"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Button, describedBy, FormField, Modal, TextInput } from "@/components/ui";
import {
  EMPTY_PROFILE_DRAFT,
  profileDraftFrom,
  type DashboardProfileDetails,
  type DashboardProfileDraft,
} from "../data/dashboard-profile";

/** Control ids, so `FormField` can bind each label to the right input. */
const PROFILE_FIELD_IDS = {
  firstName: "profile-first-name",
  lastName: "profile-last-name",
  email: "profile-email",
  currentPassword: "profile-current-password",
  newPassword: "profile-new-password",
  confirmPassword: "profile-confirm-password",
} as const;

/**
 * The comp rounds these controls to the tile radius and sizes them at 47px,
 * rather than the 48px-plus control default the auth forms use.
 */
const PROFILE_INPUT_CLASS = "h-[2.9375rem] rounded-tile";

interface EditProfileModalProps {
  open: boolean;
  onClose: () => void;
  /** The saved profile the form opens from. */
  profile: DashboardProfileDetails;
  /** Hands the form values back; the caller stores the ones it can display. */
  onSubmit: (draft: DashboardProfileDraft) => void;
}

/**
 * "Edit Profile Info" dialog, from `docs/design/edit-profile-modal.svg`.
 *
 * The comp lays the form out as two columns - who you are on the left, your
 * password on the right - with the actions under the right column. It is a
 * dialog rather than a screen of its own because it is one short step hanging
 * off the Profile card, the same way Add Payment Method works.
 *
 * The draft is seeded once when the dialog mounts, so the caller remounts it
 * (its `key`) whenever the saved profile changes - otherwise reopening would
 * show the values left over from the previous session.
 */
export function DashboardEditProfileModal({
  open,
  onClose,
  profile,
  onSubmit,
}: EditProfileModalProps): ReactNode {
  const [draft, setDraft] = useState<DashboardProfileDraft>(() => profileDraftFrom(profile));
  const [confirmError, setConfirmError] = useState<string | undefined>(undefined);

  function setField<Field extends keyof DashboardProfileDraft>(
    field: Field,
    value: DashboardProfileDraft[Field],
  ): void {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  /** Clears the draft, so typed values never outlive the dialog. */
  function handleClose(): void {
    setDraft(EMPTY_PROFILE_DRAFT);
    setConfirmError(undefined);
    onClose();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    /*
     * TODO: PATCH the account service once it exists. Until then the caller keeps
     * the profile in local state, so an edit shows up immediately but does not
     * survive a reload. The form is a real form, so the browser's autofill and
     * password managers behave.
     *
     * Leaving both password boxes empty means "keep my current password", which
     * is why they are not `required`.
     */
    event.preventDefault();

    /* The comp draws no error state, so this is the one rule enforced here. */
    if (draft.newPassword !== draft.confirmPassword) {
      setConfirmError("Passwords do not match.");
      return;
    }

    onSubmit(draft);
    handleClose();
  }

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Edit Profile Info"
      className="max-w-[63rem]"
    >
      <form className="grid gap-[1.125rem]" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
          <div className="grid content-start gap-5">
            <FormField id={PROFILE_FIELD_IDS.firstName} label="First Name">
              <TextInput
                id={PROFILE_FIELD_IDS.firstName}
                name="firstName"
                required
                autoComplete="given-name"
                placeholder="John Doe"
                value={draft.firstName}
                onChange={(event) => setField("firstName", event.target.value)}
                className={PROFILE_INPUT_CLASS}
              />
            </FormField>

            <FormField id={PROFILE_FIELD_IDS.lastName} label="Last Name">
              <TextInput
                id={PROFILE_FIELD_IDS.lastName}
                name="lastName"
                autoComplete="family-name"
                placeholder="Doe"
                value={draft.lastName}
                onChange={(event) => setField("lastName", event.target.value)}
                className={PROFILE_INPUT_CLASS}
              />
            </FormField>

            <FormField id={PROFILE_FIELD_IDS.email} label="Email">
              <TextInput
                id={PROFILE_FIELD_IDS.email}
                name="email"
                type="email"
                inputMode="email"
                required
                autoComplete="email"
                placeholder="name@email.com"
                value={draft.email}
                onChange={(event) => setField("email", event.target.value)}
                className={PROFILE_INPUT_CLASS}
              />
            </FormField>
          </div>

          <div className="grid content-start gap-5">
            <FormField id={PROFILE_FIELD_IDS.currentPassword} label="Current Password">
              <TextInput
                id={PROFILE_FIELD_IDS.currentPassword}
                name="currentPassword"
                type="password"
                autoComplete="current-password"
                value={draft.currentPassword}
                onChange={(event) => setField("currentPassword", event.target.value)}
                className={PROFILE_INPUT_CLASS}
              />
            </FormField>

            <FormField id={PROFILE_FIELD_IDS.newPassword} label="New Password">
              <TextInput
                id={PROFILE_FIELD_IDS.newPassword}
                name="newPassword"
                type="password"
                autoComplete="new-password"
                value={draft.newPassword}
                onChange={(event) => setField("newPassword", event.target.value)}
                className={PROFILE_INPUT_CLASS}
              />
            </FormField>

            <FormField
              id={PROFILE_FIELD_IDS.confirmPassword}
              label="Confirm Password"
              error={confirmError}
            >
              <TextInput
                id={PROFILE_FIELD_IDS.confirmPassword}
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                value={draft.confirmPassword}
                invalid={Boolean(confirmError)}
                describedById={describedBy(
                  PROFILE_FIELD_IDS.confirmPassword,
                  Boolean(confirmError),
                  false,
                )}
                onChange={(event) => {
                  setField("confirmPassword", event.target.value);
                  setConfirmError(undefined);
                }}
                className={PROFILE_INPUT_CLASS}
              />
            </FormField>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Button variant="secondary" className="w-full sm:w-auto" onClick={handleClose}>
            Cancel
          </Button>

          <Button type="submit" className="w-full sm:w-auto">
            Save Change
          </Button>
        </div>
      </form>
    </Modal>
  );
}