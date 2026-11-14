"use client";

import type { ReactNode } from "react";
import { resolveUploadUrl } from "@/lib/media/upload-url";
import { cn } from "@/lib/utils";
import { describedBy } from "./form-field";
import { Spinner } from "./spinner";

export interface ProfileImageUploadProps {
  id: string;
  /** Backend upload path (or empty / default `def/…` path). */
  value: string;
  error?: string;
  hint?: string;
  disabled?: boolean;
  uploading?: boolean;
  onFileChange: (file: File | null) => void;
  className?: string;
  /** Accessible name for the control. */
  label?: string;
}

/**
 * Circular profile / org photo picker with upload overlay and hint/error text.
 */
export function ProfileImageUpload({
  id,
  value,
  error,
  hint = "Tap the photo to upload",
  disabled = false,
  uploading = false,
  onFileChange,
  className,
  label = "Profile photo",
}: ProfileImageUploadProps): ReactNode {
  const path = value.trim();
  const hasCustomPhoto = path.length > 0 && !/^def\//i.test(path);
  const previewUrl = resolveUploadUrl(path || null);
  const busy = disabled || uploading;

  return (
    <div className={cn("flex flex-col items-center gap-2", className)}>
      <label
        className={cn(
          "relative block size-28 cursor-pointer overflow-hidden rounded-full border border-border bg-surface-muted shadow-sm transition-opacity",
          "focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand-500",
          busy ? "pointer-events-none opacity-70" : "hover:opacity-95",
        )}
      >
        <span className="sr-only">{label}</span>
        <input
          id={id}
          name={`${id}-file`}
          type="file"
          accept="image/*"
          disabled={busy}
          aria-describedby={describedBy(id, Boolean(error), Boolean(hint))}
          onChange={(event) => {
            const file = event.target.files?.[0] ?? null;
            onFileChange(file);
            event.target.value = "";
          }}
          className="sr-only"
        />
        {/* eslint-disable-next-line @next/next/no-img-element -- remote upload preview URL */}
        <img src={previewUrl} alt="" className="size-full object-cover" />
        <span className="absolute inset-x-0 bottom-0 bg-ink/55 py-1.5 text-center text-xs font-medium text-white">
          {uploading ? "Uploading…" : hasCustomPhoto ? "Change photo" : "Upload photo"}
        </span>
        {uploading ? (
          <span className="absolute inset-0 flex items-center justify-center bg-surface/50">
            <Spinner className="size-6" label="Uploading photo" />
          </span>
        ) : null}
      </label>
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-center text-sm text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-center text-sm text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
