import { publicEnv } from "@/config/env";
import type { Result } from "@/types/common";

/** Max length for tutor / org intro clips (`NEXT_PUBLIC_INTRO_VIDEO_MAX_SECONDS`). */
export const MAX_INTRO_VIDEO_SECONDS = publicEnv.introVideoMaxSeconds;

/** Reads duration via a temporary `<video>` + object URL. */
export function readVideoDurationSeconds(file: File): Promise<number> {
  return new Promise((resolve, reject) => {
    if (typeof document === "undefined") {
      reject(new Error("Video duration can only be checked in the browser."));
      return;
    }

    const url = URL.createObjectURL(file);
    const video = document.createElement("video");
    video.preload = "metadata";
    video.muted = true;
    video.playsInline = true;

    const cleanup = () => {
      URL.revokeObjectURL(url);
      video.removeAttribute("src");
      video.load();
    };

    video.onloadedmetadata = () => {
      const duration = video.duration;
      cleanup();
      if (!Number.isFinite(duration) || duration <= 0) {
        reject(new Error("Could not read video duration."));
        return;
      }
      resolve(duration);
    };

    video.onerror = () => {
      cleanup();
      reject(new Error("Could not read this video."));
    };

    video.src = url;
  });
}

/** Rejects clips longer than `maxSeconds` (default {@link MAX_INTRO_VIDEO_SECONDS}). */
export async function ensureIntroVideoDuration(
  file: File,
  maxSeconds: number = MAX_INTRO_VIDEO_SECONDS,
): Promise<Result<void>> {
  try {
    const seconds = await readVideoDurationSeconds(file);
    if (seconds > maxSeconds) {
      return {
        ok: false,
        error: {
          status: 0,
          code: "video_too_long",
          message: `Intro video must be ${maxSeconds} seconds or shorter.`,
        },
      };
    }
    return { ok: true, data: undefined };
  } catch {
    return {
      ok: false,
      error: {
        status: 0,
        code: "video_unreadable",
        message: "Could not read this video. Try another file.",
      },
    };
  }
}
