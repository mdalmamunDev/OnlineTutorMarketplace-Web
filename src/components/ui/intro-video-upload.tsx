"use client";

import { useState, type ReactNode } from "react";
import { PlayIcon } from "@/components/icons";
import {
  ensureIntroVideoDuration,
  MAX_INTRO_VIDEO_SECONDS,
} from "@/lib/media/intro-video";
import { resolveUploadUrl } from "@/lib/media/upload-url";
import { cn } from "@/lib/utils";
import { describedBy } from "./form-field";
import { Spinner } from "./spinner";

export interface IntroVideoUploadProps {
  id: string;
  /** Backend upload path for the video. */
  value: string;
  error?: string;
  hint?: string;
  disabled?: boolean;
  uploading?: boolean;
  /** Optional display name after a successful pick. */
  fileName?: string | null;
  onFileChange: (file: File | null) => void;
  className?: string;
  /** Visible field label above the control. */
  label?: string;
  /** Max clip length in seconds (default 30). */
  maxDurationSeconds?: number;
}

/**
 * Aspect-video intro clip picker with preview, change overlay, and hint/error text.
 * Rejects files longer than `maxDurationSeconds` before calling `onFileChange`.
 */
export function IntroVideoUpload({
  id,
  value,
  error,
  hint,
  disabled = false,
  uploading = false,
  fileName = null,
  onFileChange,
  className,
  label = "Intro Video",
  maxDurationSeconds = MAX_INTRO_VIDEO_SECONDS,
}: IntroVideoUploadProps): ReactNode {
  const path = value.trim();
  const previewUrl = path ? resolveUploadUrl(path, "") : null;
  const [checkingDuration, setCheckingDuration] = useState(false);
  const [durationError, setDurationError] = useState<string | null>(null);
  const busy = disabled || uploading || checkingDuration;
  const displayError = durationError ?? error;
  const defaultHint = `Tap to upload a short video (max ${maxDurationSeconds}s, 40MB)`;
  const hintText = hint ?? defaultHint;
  const showHint = !(fileName && !uploading) && !displayError;
  const busyLabel = checkingDuration ? "Checking…" : "Uploading…";

  async function handlePick(file: File | null): Promise<void> {
    setDurationError(null);
    if (!file) {
      onFileChange(null);
      return;
    }

    setCheckingDuration(true);
    const check = await ensureIntroVideoDuration(file, maxDurationSeconds);
    setCheckingDuration(false);

    if (!check.ok) {
      setDurationError(check.error.message);
      return;
    }

    onFileChange(file);
  }

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label className="text-sm font-medium text-body">{label}</label>
      <div className="flex flex-col items-center gap-2">
        <input
          id={id}
          name={`${id}-file`}
          type="file"
          accept="video/*"
          disabled={busy}
          aria-describedby={describedBy(id, Boolean(displayError), Boolean(hintText))}
          onChange={(event) => {
            const file = event.target.files?.[0] ?? null;
            event.target.value = "";
            void handlePick(file);
          }}
          className="sr-only"
        />
        {previewUrl ? (
          <div
            className={cn(
              "relative aspect-video w-full max-w-md overflow-hidden rounded-tile border border-border bg-surface-muted shadow-sm",
              busy ? "opacity-70" : null,
            )}
          >
            <video
              key={previewUrl}
              src={previewUrl}
              className="size-full bg-ink object-contain"
              controls
              playsInline
              preload="metadata"
            >
              <track kind="captions" />
            </video>
            <label
              htmlFor={id}
              className={cn(
                "absolute right-3 top-3 rounded-control bg-ink/75 px-3 py-1.5 text-xs font-medium text-white shadow-sm transition-opacity",
                "cursor-pointer hover:bg-ink/90 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand-500",
                busy ? "pointer-events-none opacity-70" : null,
              )}
            >
              {uploading || checkingDuration ? busyLabel : "Change video"}
            </label>
            {uploading || checkingDuration ? (
              <span className="absolute inset-0 flex items-center justify-center bg-surface/50">
                <Spinner
                  className="size-6"
                  label={checkingDuration ? "Checking video length" : "Uploading video"}
                />
              </span>
            ) : null}
          </div>
        ) : (
          <label
            htmlFor={id}
            className={cn(
              "relative block aspect-video w-full max-w-md cursor-pointer overflow-hidden rounded-tile border border-border bg-surface-muted shadow-sm transition-opacity",
              "focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand-500",
              busy ? "pointer-events-none opacity-70" : "hover:opacity-95",
            )}
          >
            <span className="sr-only">{label}</span>
            <span className="flex size-full flex-col items-center justify-center gap-2 text-muted">
              <span className="flex size-14 items-center justify-center rounded-full bg-surface text-brand-600 shadow-sm">
                <PlayIcon className="size-6" />
              </span>
              <span className="text-sm font-medium">Add intro video</span>
            </span>
            <span className="absolute inset-x-0 bottom-0 bg-ink/55 py-1.5 text-center text-xs font-medium text-white">
              {uploading || checkingDuration ? busyLabel : "Upload video"}
            </span>
            {uploading || checkingDuration ? (
              <span className="absolute inset-0 flex items-center justify-center bg-surface/50">
                <Spinner
                  className="size-6"
                  label={checkingDuration ? "Checking video length" : "Uploading video"}
                />
              </span>
            ) : null}
          </label>
        )}
        {displayError ? (
          <p id={`${id}-error`} role="alert" className="text-center text-sm text-danger">
            {displayError}
          </p>
        ) : hintText && showHint ? (
          <p id={`${id}-hint`} className="text-center text-sm text-muted">
            {hintText}
          </p>
        ) : null}
      </div>
    </div>
  );
}
