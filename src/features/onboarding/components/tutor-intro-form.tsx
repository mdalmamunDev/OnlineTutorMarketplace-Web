"use client";

import type { ReactNode } from "react";
import { AlertCircleIcon, PlayIcon } from "@/components/icons";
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
  const profileImagePath = values.profileImage.trim();
  const hasCustomPhoto =
    profileImagePath.length > 0 && !/^def\//i.test(profileImagePath);
  const previewUrl = resolveUploadUrl(profileImagePath || null);
  const videoPreviewUrl = values.introVideo.trim()
    ? resolveUploadUrl(values.introVideo, "")
    : null;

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
                {uploadingKind === "image"
                  ? "Uploading…"
                  : hasCustomPhoto
                    ? "Change photo"
                    : "Upload photo"}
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
                Tap the photo to upload
              </p>
            )}
          </div>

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

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-body">
              Intro Video
            </label>
            <div className="flex flex-col items-center gap-2">
              <input
                id={FIELD_IDS.videoFile}
                name="videoFile"
                type="file"
                accept="video/*"
                disabled={busy}
                aria-describedby={describedBy(
                  FIELD_IDS.videoFile,
                  Boolean(errors.videoFile ?? errors.introVideo),
                  true,
                )}
                onChange={(event) => {
                  const file = event.target.files?.[0] ?? null;
                  void handleVideoChange(file);
                }}
                className="sr-only"
              />
              {videoPreviewUrl ? (
                <div
                  className={cn(
                    "relative aspect-video w-full max-w-md overflow-hidden rounded-tile border border-border bg-surface-muted shadow-sm",
                    busy ? "opacity-70" : null,
                  )}
                >
                  <video
                    key={videoPreviewUrl}
                    src={videoPreviewUrl}
                    className="size-full bg-ink object-contain"
                    controls
                    playsInline
                    preload="metadata"
                  >
                    <track kind="captions" />
                  </video>
                  <label
                    htmlFor={FIELD_IDS.videoFile}
                    className={cn(
                      "absolute right-3 top-3 rounded-control bg-ink/75 px-3 py-1.5 text-xs font-medium text-white shadow-sm transition-opacity",
                      "cursor-pointer hover:bg-ink/90 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand-500",
                      busy ? "pointer-events-none opacity-70" : null,
                    )}
                  >
                    {uploadingKind === "video" ? "Uploading…" : "Change video"}
                  </label>
                  {uploadingKind === "video" ? (
                    <span className="absolute inset-0 flex items-center justify-center bg-surface/50">
                      <Spinner className="size-6" label="Uploading video" />
                    </span>
                  ) : null}
                </div>
              ) : (
                <label
                  htmlFor={FIELD_IDS.videoFile}
                  className={cn(
                    "relative block aspect-video w-full max-w-md cursor-pointer overflow-hidden rounded-tile border border-border bg-surface-muted shadow-sm transition-opacity",
                    "focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand-500",
                    busy ? "pointer-events-none opacity-70" : "hover:opacity-95",
                  )}
                >
                  <span className="sr-only">Intro video</span>
                  <span className="flex size-full flex-col items-center justify-center gap-2 text-muted">
                    <span className="flex size-14 items-center justify-center rounded-full bg-surface text-brand-600 shadow-sm">
                      <PlayIcon className="size-6" />
                    </span>
                    <span className="text-sm font-medium">Add intro video</span>
                  </span>
                  <span className="absolute inset-x-0 bottom-0 bg-ink/55 py-1.5 text-center text-xs font-medium text-white">
                    {uploadingKind === "video" ? "Uploading…" : "Upload video"}
                  </span>
                  {uploadingKind === "video" ? (
                    <span className="absolute inset-0 flex items-center justify-center bg-surface/50">
                      <Spinner className="size-6" label="Uploading video" />
                    </span>
                  ) : null}
                </label>
              )}
              {errors.videoFile || errors.introVideo ? (
                <p
                  id={`${FIELD_IDS.videoFile}-error`}
                  role="alert"
                  className="text-center text-sm text-danger"
                >
                  {errors.videoFile ?? errors.introVideo}
                </p>
              ) : (
                <p
                  id={`${FIELD_IDS.videoFile}-hint`}
                  className="text-center text-sm text-muted"
                >
                  {videoFileName && uploadingKind !== "video"
                    ? ``
                    : "Tap to upload a short video (max 40MB)"}
                </p>
              )}
            </div>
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
