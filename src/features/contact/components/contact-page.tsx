import type { ReactNode } from "react";
import { Container } from "@/components/layout";
import { appConfig } from "@/config";
import { CONTACT_CHANNELS } from "../data/contact";

/**
 * `/contact` - Get in Touch (matches `docs/contuct-us.svg`).
 *
 * Form submits to `mailto:${appConfig.supportEmail}` with `text/plain` so the
 * button is functional without client JS or a backend.
 * TODO: point `action` at `POST /contact` once the backend exists.
 */
export function ContactPage(): ReactNode {
  return (
    <div className="flex flex-1 flex-col bg-white">
      <Container size="landing">
        <div className="pt-16 pb-24">
          <header className="text-center">
            <h1 className="font-display text-[2.75rem] leading-none font-bold text-ink">
              Get in Touch
            </h1>
            <p className="mt-5 text-lg leading-6 text-muted">
              {"Questions about " + appConfig.name + "? We're happy to help."}
            </p>
          </header>

          <div className="mt-11 grid gap-10 lg:grid-cols-[minmax(0,1fr)_19.9375rem] lg:gap-[2.5625rem]">
            <ContactForm />
            <ContactChannels />
          </div>
        </div>
      </Container>
    </div>
  );
}

function ContactForm(): ReactNode {
  return (
    <div className="rounded-[1.25rem] border border-border bg-white px-8 pt-6 pb-7">
      <form
        action={`mailto:${appConfig.supportEmail}`}
        method="post"
        encType="text/plain"
        className="space-y-4"
      >
        <div className="grid gap-x-[1.0625rem] gap-y-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-fullName"
              className="mb-2 block text-sm leading-5 font-semibold text-ink"
            >
              Full Name
            </label>
            <input
              id="contact-fullName"
              name="fullName"
              type="text"
              required
              placeholder="Your name"
              className="h-[2.9375rem] w-full rounded-tile border border-border bg-white px-4 text-base text-ink placeholder:text-muted focus:border-brand-500 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-2 block text-sm leading-5 font-semibold text-ink"
            >
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              placeholder="you@email.com"
              className="h-[2.9375rem] w-full rounded-tile border border-border bg-white px-4 text-base text-ink placeholder:text-muted focus:border-brand-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="mb-2 block text-sm leading-5 font-semibold text-ink"
          >
            Subject
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            placeholder="How can we help?"
            className="h-[2.9375rem] w-full rounded-tile border border-border bg-white px-4 text-base text-ink placeholder:text-muted focus:border-brand-500 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-2 block text-sm leading-5 font-semibold text-ink"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={3}
            placeholder="Tell us more..."
            className="h-[6.1875rem] w-full resize-none rounded-tile border border-border bg-white px-4 py-2 text-base text-ink placeholder:text-muted focus:border-brand-500 focus:outline-none"
          />
        </div>

        <div className="pt-0.5">
          <button
            type="submit"
            className="flex h-[2.9375rem] w-full items-center justify-center rounded-full bg-brand-500 text-sm font-semibold text-white transition-colors hover:bg-brand-600 active:bg-brand-700"
          >
            Send Message
          </button>
        </div>
      </form>
    </div>
  );
}

function ContactChannels(): ReactNode {
  return (
    <aside aria-label="Direct contact channels" className="flex flex-col gap-[1.3125rem]">
      {CONTACT_CHANNELS.map(({ title, detail, href, Icon }) => {
        const body = (
          <div className="min-w-0">
            <p className="text-sm leading-5 font-semibold text-ink">{title}</p>
            <p className="text-sm leading-5 text-muted">{detail}</p>
          </div>
        );

        const inner = (
          <>
            <div className="flex size-[1.125rem] shrink-0 items-center justify-center text-ink">
              <Icon className="size-[1.125rem]" aria-hidden="true" />
            </div>
            {body}
          </>
        );

        return href ? (
          <a
            key={title}
            href={href}
            className="flex h-[4.6875rem] items-center gap-3.5 rounded-card border border-border bg-white px-5 transition-colors hover:border-border-strong"
          >
            {inner}
          </a>
        ) : (
          <div
            key={title}
            className="flex h-[4.6875rem] items-center gap-3.5 rounded-card border border-border bg-white px-5"
          >
            {inner}
          </div>
        );
      })}
    </aside>
  );
}
