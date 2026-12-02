"use client";

import { Check, Inbox, Mail, Trash2 } from "lucide-react";
import type { ContactMessage } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export function InboxTab({
  messages,
  onChange,
  onNotify,
}: {
  messages: ContactMessage[];
  onChange: (messages: ContactMessage[]) => void;
  onNotify: (msg: string) => void;
}) {
  const toggleRead = async (msg: ContactMessage) => {
    const nextRead = !msg.read;
    const res = await fetch("/api/admin/messages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: msg.id, read: nextRead }),
    });
    if (res.ok) {
      onChange(
        messages.map((m) => (m.id === msg.id ? { ...m, read: nextRead } : m))
      );
    }
  };

  const remove = async (id: string) => {
    if (!window.confirm("Delete this message?")) return;
    const res = await fetch(`/api/admin/messages?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      onChange(messages.filter((m) => m.id !== id));
      onNotify("Message deleted.");
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-serif text-2xl font-medium text-[var(--ink)]">
          Contact Inbox
        </h2>
        <p className="text-xs text-[var(--ink-muted)]">
          Messages submitted via the spam-protected contact form on your site.
        </p>
      </div>

      {messages.length === 0 ? (
        <div className="rounded-lg border border-dashed border-[var(--border-strong)] p-10 text-center">
          <Inbox className="mx-auto h-6 w-6 text-[var(--ink-muted)]" />
          <p className="mt-2 text-sm text-[var(--ink-secondary)]">
            No messages yet.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`rounded-lg border p-5 ${
                msg.read
                  ? "border-[var(--border)] bg-[var(--surface)]"
                  : "border-[var(--accent)]/50 bg-[var(--accent-soft)]/30"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-serif text-lg font-medium text-[var(--ink)]">
                      {msg.subject || "General Correspondence"}
                    </h3>
                    {!msg.read && (
                      <span className="rounded bg-[var(--accent)] px-1.5 py-0.5 font-mono text-[10px] uppercase text-white dark:text-[#111214]">
                        New
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                    <strong>{msg.name}</strong> ({msg.email})
                    {msg.organization ? ` · ${msg.organization}` : ""} ·{" "}
                    {formatDate(msg.createdAt)}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={`mailto:${msg.email}?subject=${encodeURIComponent(
                      `Re: ${msg.subject || "Your note"}`
                    )}`}
                    className="inline-flex items-center gap-1 rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs font-medium text-[var(--accent)] hover:border-[var(--accent)]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Reply
                  </a>
                  <button
                    type="button"
                    onClick={() => toggleRead(msg)}
                    className="inline-flex items-center gap-1 rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                  >
                    <Check className="h-3.5 w-3.5" />
                    {msg.read ? "Mark Unread" : "Mark Read"}
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(msg.id)}
                    aria-label="Delete message"
                    className="rounded border border-[var(--border)] bg-[var(--surface)] p-1 text-[var(--ink-muted)] hover:border-[var(--burgundy)] hover:text-[var(--burgundy)]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-[var(--ink)]">
                {msg.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
