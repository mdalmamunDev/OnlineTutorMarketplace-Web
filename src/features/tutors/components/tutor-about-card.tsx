import type { ReactNode } from "react";
import type { Tutor } from "../types";

interface TutorAboutCardProps {
  tutor: Tutor;
}

/** "About Me" card: optional intro video plus the tutor's free-text introduction. */
export function TutorAboutCard({ tutor }: TutorAboutCardProps): ReactNode {
  return (
    <section className="rounded-feature border border-border bg-surface shadow-card">

      {tutor.introVideo ? (
        <div className="relative mb-3">
          <p className="pointer-events-none absolute top-6 left-6 z-10 text-sm font-semibold text-white drop-shadow">
            Intro Video
          </p>
          <video
            className="aspect-video w-full rounded-t-tile bg-ink/5 object-cover"
            src={tutor.introVideo}
            controls
            preload="metadata"
            playsInline
          >
            Your browser does not support the video tag.
          </video>
        </div>
      ) : null}

      <div className="p-6">
        {/* <h2 className="text-base leading-5 font-bold text-ink">About Me</h2> */}
        {tutor.about ? (
          <>
            <h2 className="text-base leading-5 font-bold text-ink">About Me</h2>
            <p className="mt-4 text-[0.9375rem] leading-5 text-muted">{tutor.about}</p>
          </>
        ) : null}
      </div>
    </section>
  );
}
