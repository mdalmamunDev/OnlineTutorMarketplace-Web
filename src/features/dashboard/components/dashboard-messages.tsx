"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { FiArrowLeft, FiDownload, FiLink, FiPaperclip, FiSend } from "react-icons/fi";
import { ROUTES, type DashboardRole } from "@/config";
import { cn } from "@/lib/utils";
import { MESSAGE_CONVERSATIONS, type ChatMessage } from "../data/dashboard-messages";

interface DashboardMessagesProps {
  role: DashboardRole;
}

/** Shared, responsive messages inbox for every dashboard role. */
export function DashboardMessages({ role }: DashboardMessagesProps): ReactNode {
  const [activeId, setActiveId] = useState(MESSAGE_CONVERSATIONS[0].id);
  const [mobileThreadOpen, setMobileThreadOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [threads, setThreads] = useState<Record<string, ChatMessage[]>>(() =>
    Object.fromEntries(
      MESSAGE_CONVERSATIONS.map((conversation) => [conversation.id, [...conversation.messages]]),
    ) as Record<string, ChatMessage[]>,
  );

  const fileInputRef = useRef<HTMLInputElement>(null);
  const attachedUrlsRef = useRef<string[]>([]);

  // Local attachments are held in object URLs; release them on unmount.
  useEffect(() => {
    const attachedUrls = attachedUrlsRef.current;

    return () => {
      attachedUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const activeConversation =
    MESSAGE_CONVERSATIONS.find((conversation) => conversation.id === activeId) ?? MESSAGE_CONVERSATIONS[0];
  const messages = threads[activeConversation.id] ?? [];

  function selectConversation(id: string): void {
    setActiveId(id);
    setDraft("");
    setMobileThreadOpen(true);
  }

  function sendMessage(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const body = draft.trim();
    if (!body) return;

    const newMessage: ChatMessage = {
      id: `local-${Date.now()}`,
      kind: "text",
      sender: "outgoing",
      body,
      time: "Now",
    };

    setThreads((current) => ({
      ...current,
      [activeConversation.id]: [...(current[activeConversation.id] ?? []), newMessage],
    }));
    setDraft("");
  }

  /**
   * Adds the file chosen in the hidden picker to the active thread.
   *
   * The attachment is sent on selection (no message text required) and shown as
   * a chip that opens the file when clicked.
   */
  function handleAttachFile(event: ChangeEvent<HTMLInputElement>): void {
    const file = event.target.files?.[0];
    // Reset so picking the same file a second time still fires `change`.
    event.target.value = "";
    if (!file) return;

    const fileUrl = URL.createObjectURL(file);
    attachedUrlsRef.current.push(fileUrl);

    const newMessage: ChatMessage = {
      id: `local-file-${Date.now()}`,
      kind: "file",
      sender: "outgoing",
      fileName: file.name,
      fileSize: formatFileSize(file.size),
      fileUrl,
      time: "Now",
    };

    setThreads((current) => ({
      ...current,
      [activeConversation.id]: [...(current[activeConversation.id] ?? []), newMessage],
    }));
  }

  return (
    <section className="grid h-full min-h-0 grid-cols-1 overflow-hidden bg-surface lg:grid-cols-[21.25rem_minmax(0,1fr)]" aria-label={`${role} messages`}>
      <aside
        className={cn(
          "min-h-0 flex-col border-r border-border bg-page",
          mobileThreadOpen ? "hidden lg:flex" : "flex",
        )}
        aria-label="Conversations"
      >
        <div className="px-5 pt-8 pb-6 lg:px-5">
          <h1 className="font-display text-4xl font-bold tracking-tight text-ink">Messages</h1>
        </div>

        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-5 pb-6">
          {MESSAGE_CONVERSATIONS.map((conversation) => (
            <ConversationRow
              key={conversation.id}
              conversation={conversation}
              active={conversation.id === activeConversation.id}
              onSelect={() => selectConversation(conversation.id)}
            />
          ))}
        </div>
      </aside>

      <section
        className={cn("min-h-0 min-w-0 flex-col bg-surface", mobileThreadOpen ? "flex" : "hidden lg:flex")}
        aria-label={`Conversation with ${activeConversation.name}`}
      >
        <header className="flex h-20 shrink-0 items-center gap-4 border-b border-border px-4 sm:px-8">
          <button
            type="button"
            aria-label="Back to conversations"
            className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border text-ink lg:hidden"
            onClick={() => setMobileThreadOpen(false)}
          >
            <FiArrowLeft className="size-5" />
          </button>
          <Image
            src={activeConversation.avatar}
            alt=""
            width={40}
            height={40}
            style={{ objectPosition: activeConversation.avatarPosition }}
            className="size-10 rounded-full object-cover"
          />
          <div className="min-w-0">
            <h2 className="truncate font-display text-base font-bold text-ink">{activeConversation.name}</h2>
            <p className="truncate text-xs text-muted sm:text-sm">{activeConversation.subtitle}</p>
          </div>
          <span className="sr-only">{activeConversation.online ? "Online" : "Offline"}</span>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-8" role="log" aria-live="polite" aria-label="Messages">
          <div className="space-y-6">
            {messages.map((message) => <MessageItem key={message.id} message={message} />)}
          </div>
        </div>

        <form className="shrink-0 border-t border-border bg-page px-4 py-5 sm:px-8" onSubmit={sendMessage}>
          <div className="flex items-center gap-3">
            <div className="relative min-w-0 flex-1">
              <label htmlFor={`message-${activeConversation.id}`} className="sr-only">
                Message {activeConversation.name}
              </label>
              <input
                id={`message-${activeConversation.id}`}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Type a message..."
                className="h-12 w-full rounded-[20px] border border-border bg-surface pl-6 pr-14 text-sm text-ink placeholder:text-muted sm:text-base"
              />
              <button
                type="button"
                aria-label="Attach file"
                onClick={() => fileInputRef.current?.click()}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted transition-colors hover:text-brand-500"
              >
                <FiLink className="size-5" aria-hidden="true" />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                onChange={handleAttachFile}
              />
            </div>
            <button
              type="submit"
              disabled={!draft.trim()}
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-[20px] bg-brand-500 px-6 font-medium text-white transition-colors hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-50 sm:w-[72px] sm:px-0"
            >
              <span className="hidden sm:inline">Send</span>
              <FiSend className="size-4 sm:hidden" aria-hidden="true" />
              <span className="sr-only sm:hidden">Send message</span>
            </button>
          </div>
        </form>
      </section>
    </section>
  );
}

interface ConversationRowProps {
  conversation: (typeof MESSAGE_CONVERSATIONS)[number];
  active: boolean;
  onSelect: () => void;
}

function ConversationRow({ conversation, active, onSelect }: ConversationRowProps): ReactNode {
  return (
    <button
      type="button"
      aria-current={active ? "true" : undefined}
      onClick={onSelect}
      className={cn(
        "flex w-full items-center gap-4 rounded-feature p-4 text-left transition-colors",
        active ? "bg-brand-50" : "bg-surface hover:bg-surface-muted",
      )}
    >
      <span className="relative shrink-0">
        <Image
          src={conversation.avatar}
          alt=""
          width={40}
          height={40}
          style={{ objectPosition: conversation.avatarPosition }}
          className="size-10 rounded-full object-cover"
        />
        {conversation.online ? (
          <span className="absolute right-0 bottom-0 size-2.5 rounded-full border-2 border-surface bg-success" aria-label="Online" />
        ) : null}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-bold text-ink">{conversation.name}</span>
        <span className="mt-1 block truncate text-xs leading-relaxed text-muted">{conversation.preview}</span>
      </span>
      <span className="shrink-0 self-start pt-0.5 text-xs text-muted">{conversation.time}</span>
    </button>
  );
}

function MessageItem({ message }: { message: ChatMessage }): ReactNode {
  if (message.kind === "service") {
    return (
      <div className="flex w-full max-w-[25rem] items-center gap-5 rounded-card border border-brand-500 bg-surface px-4 py-3">
        <span className="min-w-0 flex-1">
          <strong className="block truncate text-sm text-ink">{message.title}</strong>
          <span className="mt-1 block text-xs text-muted">{message.detail}</span>
        </span>
        <Link
          href={ROUTES.tutors}
          className="inline-flex h-8 shrink-0 items-center justify-center rounded-full bg-brand-500 px-4 text-sm font-medium text-white transition-colors hover:bg-brand-600"
        >
          {message.actionLabel}
        </Link>
      </div>
    );
  }

  if (message.kind === "file") {
    const outgoing = message.sender === "outgoing";
    return (
      <div className={cn("flex flex-col", outgoing ? "items-end" : "items-start")}>
        <a
          href={message.fileUrl}
          target="_blank"
          rel="noreferrer"
          className={cn(
            "flex max-w-[22.5rem] items-center gap-3 rounded-card px-4 py-3 transition-opacity hover:opacity-90",
            outgoing
              ? "rounded-br-md bg-brand-500 text-white"
              : "rounded-bl-md border border-border bg-surface text-ink",
          )}
        >
          <span
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-tile",
              outgoing ? "bg-white/15 text-white" : "bg-brand-50 text-brand-600",
            )}
          >
            <FiPaperclip className="size-5" aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-medium">{message.fileName}</span>
            <span className={cn("mt-0.5 block text-xs", outgoing ? "text-white/70" : "text-muted")}>
              {message.fileSize}
            </span>
          </span>
          <FiDownload className="size-4 shrink-0" aria-hidden="true" />
        </a>
        {message.time ? <time className="mt-1.5 px-1 text-xs text-muted">{message.time}</time> : null}
      </div>
    );
  }

  const outgoing = message.sender === "outgoing";
  return (
    <div className={cn("flex flex-col", outgoing ? "items-end" : "items-start")}>
      <div
        className={cn(
          "max-w-[22.5rem] rounded-card px-5 py-3 text-sm leading-relaxed",
          outgoing ? "rounded-br-md bg-brand-500 text-white" : "rounded-bl-md border border-border bg-surface text-ink",
        )}
      >
        {message.body}
      </div>
      {message.time ? <time className="mt-1.5 px-1 text-xs text-muted">{message.time}</time> : null}
    </div>
  );
}

/** Human-readable size for an attachment chip, e.g. `"248 KB"`. */
function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;

  const units = ["KB", "MB", "GB", "TB"];
  let value = bytes / 1024;
  let unit = 0;

  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }

  return `${value >= 10 ? Math.round(value) : value.toFixed(1)} ${units[unit]}`;
}
