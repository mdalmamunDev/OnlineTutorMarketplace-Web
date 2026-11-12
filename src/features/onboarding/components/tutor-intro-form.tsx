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
    isLoading,
    isSubmitting,
    uploadingKind,
    videoFileName,
    setField,
    handleImageChange,
    handleVideoChange,
    handleSubmit,
  } = useTutorIntroForm();

  const busy = isLoading || isSubmitting || uploadingKind !== null;
  const previewUrl = resolveUploadUrl(values.profileImage || null);

  return (
    <form noValidate onSubmit={handleSubmit}>
      <TutorOnboardingFrame
        activeStep={3}
        title="Become a Tutor"
        subtitle="Add your intro video and about section to continue."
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

          <div className="flex flex-col items-center gap-2">
            <label
              className={cn(
                "relative block size-28 cursor-pointer overflow-hidden rounded-full border border-border bg-surface-muted shadow-sm transition-opacity",
                "focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand-500",
                busy ? "pointer-events-none opacity-70" : "hover:opacity-95",
              )}
            >
              <span className="sr-only">Profile photo</span>
              <input
                id={FIELD_IDS.profileImage}
                name="profileImageFile"
                type="file"
                accept="image/*"
                disabled={busy}
                aria-describedby={describedBy(
                  FIELD_IDS.profileImage,
                  Boolean(errors.imageFile ?? errors.profileImage),
                  true,
                )}
                onChange={(event) => {
                  const file = event.target.files?.[0] ?? null;
                  void handleImageChange(file);
                }}
                className="sr-only"
              />
              {/* eslint-disable-next-line @next/next/no-img-element -- remote upload preview URL */}
              <img
                src={previewUrl}
                alt=""
                className="size-full object-cover"
              />
              <span className="absolute inset-x-0 bottom-0 bg-ink/55 py-1.5 text-center text-xs font-medium text-white">
                {uploadingKind === "image" ? "Uploading…" : "Change photo"}
              </span>
              {uploadingKind === "image" ? (
                <span className="absolute inset-0 flex items-center justify-center bg-surface/50">
                  <Spinner className="size-6" label="Uploading photo" />
                </span>
              ) : null}
            </label>
            {errors.imageFile || errors.profileImage ? (
              <p
                id={`${FIELD_IDS.profileImage}-error`}
                role="alert"
                className="text-center text-sm text-danger"
              >
                {errors.imageFile ?? errors.profileImage}
              </p>
            ) : (
              <p
                id={`${FIELD_IDS.profileImage}-hint`}
                className="text-center text-sm text-muted"
              >
                Optional — tap the photo to upload
              </p>
            )}
          </div>

          <FormField
            id={FIELD_IDS.name}
            label="Full name"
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
            label="About me"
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
