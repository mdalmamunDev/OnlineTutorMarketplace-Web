import { authApiRequest, authService, getAccessToken } from "@/features/auth";
import { uploadFile } from "@/lib/http/upload-client";
import type { Result } from "@/types/common";

export interface TutorIntroInput {
  name?: string;
  about: string;
  introVideo: string;
}

export interface TutorProfileSnapshot {
  introSubmitted?: boolean;
  expertiseSubmitted?: boolean;
  firstServiceCreated?: boolean;
  about?: string | null;
  introVideo?: string | null;
}

/** `PUT /tutors/me/onboarding/intro` */
export async function saveTutorIntro(
  input: TutorIntroInput,
): Promise<Result<TutorProfileSnapshot>> {
  return authApiRequest<TutorProfileSnapshot>("/tutors/me/onboarding/intro", {
    method: "PUT",
    body: input,
  });
}

/** `POST /upload/video` → relative `uploads/…` path for `introVideo`. */
export async function uploadIntroVideo(file: File): Promise<Result<string>> {
  const result = await uploadFile({
    path: "/upload/video",
    file,
    accessToken: getAccessToken(),
    onUnauthorized: async () => {
      const refreshed = await authService.refreshSession();
      return refreshed.ok ? refreshed.data.accessToken : null;
    },
  });

  if (!result.ok) {
    return result;
  }

  return { ok: true, data: result.data.path };
}
