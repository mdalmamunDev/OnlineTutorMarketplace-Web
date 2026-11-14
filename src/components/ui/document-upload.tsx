"use client";

import { useState, type ReactNode } from "react";
import { resolveUploadUrl } from "@/lib/media/upload-url";
import { cn } from "@/lib/utils";
import { describedBy } from "./form-field";
import { Spinner } from "./spinner";

const DEFAULT_MAX_SIZE_MB = 5;

export interface DocumentUploadProps {
  id: string;
  /** Backend upload path. */
  value: string;
  label: string;
  error?: string;
  hint?: string;
  disabled?: boolean;
  uploading?: boolean;
  /** Optional display name after a successful pick. */
  fileName?: string | null;
  onFileChange: (file: File | null) => void;
  className?: string;
  /**
   * Accepts images + common document types (`POST /upload/file`).
   * Override when a narrower set is needed.
   */
  accept?: string;
  /** Reject files larger than this (default 5). */
  maxSizeMb?: number;
}

function isImagePath(path: string): boolean {
  return /\.(jpe?g|png|webp|gif)$/i.test(path);
}

/**
 * Reusable document picker for PDF / image uploads (NID, certificates, etc.).
 */
export function DocumentUpload({
  id,
  value,
  label,
  error,
  hint,
  disabled = false,
  uploading = false,
  fileName = null,
  onFileChange,
  className,
  accept = "image/*,.pdf,.doc,.docx",
  maxSizeMb = DEFAULT_MAX_SIZE_MB,
}: DocumentUploadProps): ReactNode {
  const [sizeError, setSizeError] = useState<string | null>(null);
  const path = value.trim();
  const previewUrl = path && isImagePath(path) ? resolveUploadUrl(path) : null;
  const busy = disabled || uploading;
  const displayName =
    fileName?.trim() ||
    (path ? path.split("/").pop() : null) ||
    null;
  const resolvedHint = hint ?? `PDF or image, max ${maxSizeMb}MB`;
  const shownError = error || sizeError;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-sm font-medium text-body">
        {label}
      </label>

      <input
        id={id}
        name={`${id}-file`}
        type="file"
        accept={accept}
        disabled={busy}
        aria-describedby={describedBy(id, Boolean(shownError), Boolean(resolvedHint))}
        onChange={(event) => {
          const file = event.target.files?.[0] ?? null;
          event.target.value = "";

          if (!file) {
            setSizeError(null);
            onFileChange(null);
            return;
          }

          const maxBytes = maxSizeMb * 1024 * 1024;
          if (file.size > maxBytes) {
            setSizeError(`File must be ${maxSizeMb}MB or smaller.`);
            return;
          }

          setSizeError(null);
          onFileChange(file);
        }}
        className="sr-only"
      />

      {path ? (
        <div
          className={cn(
            "relative flex w-full items-center gap-3 overflow-hidden rounded-tile border border-border bg-surface-muted px-4 py-3 shadow-sm",
            busy ? "opacity-70" : null,
          )}
        >
          {previewUrl ? (
            // eslint-disable-next-line @next/next/no-img-element -- remote upload preview URL
            <img
              src={previewUrl}
              alt=""
              className="size-12 shrink-0 rounded-control object-cover"
            />
          ) : (
            <span
              aria-hidden
              className="flex size-12 shrink-0 items-center justify-center rounded-control bg-surface text-brand-600"
            >
              <FileGlyph />
            </span>
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-ink">
              {displayName ?? "Uploaded document"}
            </p>
            <p className="text-xs text-muted">Ready to submit</p>
          </div>
          <label
            htmlFor={id}
            className={cn(
              "shrink-0 cursor-pointer rounded-control bg-ink/80 px-3 py-1.5 text-xs font-medium text-white transition-opacity",
              "hover:bg-ink focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand-500",
              busy ? "pointer-events-none opacity-70" : null,
            )}
          >
            {uploading ? "Uploading…" : "Change"}
          </label>
          {uploading ? (
            <span className="absolute inset-0 flex items-center justify-center bg-surface/50">
              <Spinner className="size-6" label="Uploading document" />
            </span>
          ) : null}
        </div>
      ) : (
        <label
          htmlFor={id}
          className={cn(
            "relative flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-tile border border-dashed border-border-strong bg-surface-muted px-4 py-8 text-center shadow-sm transition-opacity",
            "focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand-500",
            busy ? "pointer-events-none opacity-70" : "hover:opacity-95",
          )}
        >
          <span className="flex size-12 items-center justify-center rounded-full bg-surface text-brand-600 shadow-sm">
            <FileGlyph />
          </span>
          <span className="text-sm font-medium text-ink">
            {uploading ? "Uploading…" : "Upload document"}
          </span>
          <span className="text-xs text-muted">Tap to choose a file</span>
          {uploading ? (
            <span className="absolute inset-0 flex items-center justify-center bg-surface/50">
              <Spinner className="size-6" label="Uploading document" />
            </span>
          ) : null}
        </label>
      )}

      {shownError ? (
        <p id={`${id}-error`} role="alert" className="text-sm text-danger">
          {shownError}
        </p>
      ) : resolvedHint ? (
        <p id={`${id}-hint`} className="text-sm text-muted">
          {resolvedHint}
        </p>
      ) : null}
    </div>
  );
}

function FileGlyph(): ReactNode {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className="size-6">
      <path
        d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-6Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M14 2v6h6"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  );
}
