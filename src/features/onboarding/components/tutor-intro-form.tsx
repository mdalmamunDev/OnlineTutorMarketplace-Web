"use client";

import type { ReactNode } from "react";
import { AlertCircleIcon } from "@/components/icons";
import {
  Button,
  describedBy,
  FormField,
  Spinner,
  TextInput,
} from "@/components/ui";
import { resolveUploadUrl } from "@/lib/media/upload-url";
import { cn } from "@/lib/utils";
import { useTutorIntroForm } from "../hooks/use-tutor-intro-form";
import { TutorOnboardingFrame } from "./tutor-onboarding-frame";

const FIELD_IDS = {
  profileImage: "tutor-intro-profile-image",
  name: "tutor-intro-name",
  about: "tutor-intro-about",
  introVideo: "tutor-intro-video-path",
  videoFile: "tutor-intro-video-file",
} as const;

/**
 * Tutor onboarding step 1 form: profile photo, name, about, intro video.
 */
export function TutorIntroForm(): ReactNode {
  const {
    values,
    errors,
    formError,
    isSubmitting,
    uploadingKind,
    videoFileName,
    setField,
    handleImageChange,
    handleVideoChange,
    handleSubmit,
  } = useTutorIntroForm();

  const busy = isSubmitting || uploadingKind !== null;
  const previewUrl = resolveUploadUrl(values.profileImage || null);

  return (
    <form noValidate onSubmit={handleSubmit}>
      <TutorOnboardingFrame
        activeStep={1}
        title="Introduce yourself"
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
          {formError ? <FormAlert message={formError} /> : null}

          <FormField
            id={FIELD_IDS.profileImage}
            label="Profile photo"
            hint="Optional — upload a clear photo students will see on your profile."
            error={errors.imageFile ?? errors.profileImage}
          >
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element -- remote upload preview URL */}
              <img
                src={previewUrl}
                alt=""
                className="size-16 shrink-0 rounded-full border border-border object-cover bg-surface-muted"
              />
              <div className="min-w-0 flex-1">
                <input
                  id={FIELD_IDS.profileImage}
                  name="profileImageFile"
                  type="file"
                  accept="image/*"
                  disabled={busy}
                  onChange={(event) => {
                    const file = event.target.files?.[0] ?? null;
                    void handleImageChange(file);
                  }}
                  className="block w-full text-sm text-muted file:mr-3 file:rounded-full file:border-0 file:bg-brand-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-brand-700"
                />
                {uploadingKind === "image" ? (
                  <p className="mt-2 flex items-center gap-2 text-sm text-muted">
                    <Spinner className="size-4" label="Uploading photo" />
                    Uploading photo…
                  </p>
                ) : null}
              </div>
            </div>
          </FormField>

          <FormField
            id={FIELD_IDS.name}
            label="Display name"
            hint="Optional — leave blank to keep your current name."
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
            label="About you"
            hint="Tell students what you teach and how you help."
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
              placeholder="I help students prepare for…"
            />
          </FormField>

          <FormField
            id={FIELD_IDS.videoFile}
            label="Intro video"
            hint="Upload a short video (max 40MB), or paste an existing uploads path below."
            error={errors.videoFile}
          >
            <input
              id={FIELD_IDS.videoFile}
              name="videoFile"
              type="file"
              accept="video/*"
              disabled={busy}
              onChange={(event) => {
                const file = event.target.files?.[0] ?? null;
                void handleVideoChange(file);
              }}
              className="block w-full text-sm text-muted file:mr-3 file:rounded-full file:border-0 file:bg-brand-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-brand-700"
            />
            {uploadingKind === "video" ? (
              <p className="mt-2 flex items-center gap-2 text-sm text-muted">
                <Spinner className="size-4" label="Uploading video" />
                Uploading video…
              </p>
            ) : null}
            {videoFileName && uploadingKind !== "video" ? (
              <p className="mt-2 text-sm text-body">Uploaded: {videoFileName}</p>
            ) : null}
          </FormField>

          <FormField id={FIELD_IDS.introVideo} label="Video path" error={errors.introVideo}>
            <TextInput
              id={FIELD_IDS.introVideo}
              name="introVideo"
              type="text"
              value={values.introVideo}
              invalid={Boolean(errors.introVideo)}
              describedById={describedBy(FIELD_IDS.introVideo, Boolean(errors.introVideo), false)}
              placeholder="uploads/…"
              onChange={(event) => setField("introVideo", event.target.value)}
            />
          </FormField>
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
