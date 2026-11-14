"use client";

import type { ReactNode } from "react";
import { AlertCircleIcon } from "@/components/icons";
import {
  Button,
  describedBy,
  DocumentUpload,
  FormField,
  IntroVideoUpload,
  ProfileImageUpload,
  Spinner,
  TextInput,
} from "@/components/ui";
import { cn } from "@/lib/utils";
import { useTutorIntroForm } from "../hooks/use-tutor-intro-form";
import { TutorOnboardingFrame } from "./tutor-onboarding-frame";

const FIELD_IDS = {
  profileImage: "tutor-intro-profile-image",
  name: "tutor-intro-name",
  about: "tutor-intro-about",
  videoFile: "tutor-intro-video-file",
  idDocument: "tutor-intro-id-document",
  teachingCertificate: "tutor-intro-teaching-certificate",
} as const;

/**
 * Tutor onboarding step 1 form: photo, name, about, intro video, verification docs.
 */
export function TutorIntroForm(): ReactNode {
  const {
    values,
    errors,
    formError,
    isLoading,
    isSubmitting,
    uploadingKind,
    videoFileName,
    idDocumentFileName,
    certificateFileName,
    setField,
    handleImageChange,
    handleVideoChange,
    handleIdDocumentChange,
    handleCertificateChange,
    handleSubmit,
  } = useTutorIntroForm();

  const busy = isLoading || isSubmitting || uploadingKind !== null;

  return (
    <form noValidate onSubmit={handleSubmit}>
      <TutorOnboardingFrame
        activeStep={3}
        title="Become a Tutor"
        footer={
          <Button type="submit" size="lg" className="w-full" disabled={busy}>
            {isSubmitting ? (
              <>
                <Spinner className="text-white" label="Saving intro" />
                Saving…
              </>
            ) : (
              "Continue"
            )}
          </Button>
        }
      >
        <div className="flex flex-col gap-5">
          {isLoading ? (
            <p className="flex items-center gap-2 text-sm text-muted">
              <Spinner className="size-4" label="Loading saved intro" />
              Loading your saved details…
            </p>
          ) : null}
          {formError ? <FormAlert message={formError} /> : null}

          <ProfileImageUpload
            id={FIELD_IDS.profileImage}
            value={values.profileImage}
            error={errors.imageFile ?? errors.profileImage}
            disabled={busy}
            uploading={uploadingKind === "image"}
            onFileChange={(file) => {
              void handleImageChange(file);
            }}
          />

          <FormField
            id={FIELD_IDS.name}
            label="Full Name"
            error={errors.name}
          >
            <TextInput
              id={FIELD_IDS.name}
              name="name"
              type="text"
              autoComplete="name"
              value={values.name}
              invalid={Boolean(errors.name)}
              describedById={describedBy(FIELD_IDS.name, Boolean(errors.name), true)}
              onChange={(event) => setField("name", event.target.value)}
            />
          </FormField>

          <FormField
            id={FIELD_IDS.about}
            label="About Me"
            error={errors.about}
          >
            <textarea
              id={FIELD_IDS.about}
              name="about"
              rows={5}
              value={values.about}
              aria-invalid={Boolean(errors.about) || undefined}
              aria-describedby={describedBy(FIELD_IDS.about, Boolean(errors.about), true)}
              onChange={(event) => setField("about", event.target.value)}
              className={cn(
                "w-full rounded-control border bg-surface px-4 py-3 text-base text-ink transition-colors",
                "placeholder:text-muted/70 focus:border-brand-500 disabled:cursor-not-allowed disabled:bg-surface-muted",
                errors.about ? "border-danger" : "border-border-strong",
              )}
              placeholder="Tell students what you teach and how you help..."
            />
          </FormField>

          <IntroVideoUpload
            id={FIELD_IDS.videoFile}
            value={values.introVideo}
            error={errors.videoFile ?? errors.introVideo}
            fileName={videoFileName}
            disabled={busy}
            uploading={uploadingKind === "video"}
            onFileChange={(file) => {
              void handleVideoChange(file);
            }}
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <DocumentUpload
              id={FIELD_IDS.idDocument}
              label="NID / ID Verification"
              value={values.idDocument}
              fileName={idDocumentFileName}
              error={errors.idDocumentFile ?? errors.idDocument}
              disabled={busy}
              uploading={uploadingKind === "idDocument"}
              onFileChange={(file) => {
                void handleIdDocumentChange(file);
              }}
            />

            <DocumentUpload
              id={FIELD_IDS.teachingCertificate}
              label="Teaching Certificate"
              value={values.teachingCertificate}
              fileName={certificateFileName}
              error={errors.certificateFile ?? errors.teachingCertificate}
              disabled={busy}
              uploading={uploadingKind === "teachingCertificate"}
              onFileChange={(file) => {
                void handleCertificateChange(file);
              }}
            />
          </div>
        </div>
      </TutorOnboardingFrame>
    </form>
  );
}

function FormAlert({ message }: { message: string }): ReactNode {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-control border border-danger/30 bg-danger-soft p-4 text-sm text-danger"
    >
      <AlertCircleIcon className="mt-0.5 size-5 shrink-0" />
      <p className="leading-relaxed">{message}</p>
    </div>
  );
}
