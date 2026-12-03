"use client";

import {
  ArrowLeft,
  Bold,
  BookMarked,
  Clock,
  Eye,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link as LinkIcon,
  List,
  PenLine,
  Plus,
  Quote,
  Save,
  Send,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import type { Essay, FurtherReadingItem } from "@/lib/types";
import {
  estimateReadingTime,
  formatDate,
  generateId,
  slugify,
} from "@/lib/utils";

const TOPIC_SUGGESTIONS = [
  "AI Governance",
  "Affective AI",
  "Comparative Governance",
  "Political Philosophy",
  "Computational Discourse",
  "Digital Policy",
  "Stories & Reflections",
];

function createBlankEssay(): Essay {
  return {
    id: generateId("essay"),
    slug: "",
    title: "",
    subtitle: "",
    excerpt: "",
    content: "",
    topic: "AI Governance",
    tags: [],
    status: "draft",
    publishedAt: null,
    updatedAt: new Date().toISOString(),
    originallyPublishedNote: "",
    originallyPublishedUrl: "",
    furtherReading: [],
  };
}

export function EssaysTab({
  essays,
  onChange,
  onNotify,
}: {
  essays: Essay[];
  onChange: (essays: Essay[]) => void;
  onNotify: (msg: string) => void;
}) {
  const [editing, setEditing] = useState<Essay | null>(null);
  const [tagsInput, setTagsInput] = useState("");
  const [previewMode, setPreviewMode] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [linkPopoverOpen, setLinkPopoverOpen] = useState(false);
  const [linkLabel, setLinkLabel] = useState("");
  const [linkUrl, setLinkUrl] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const openEditor = (essay: Essay) => {
    setEditing(structuredClone(essay));
    setTagsInput(essay.tags.join(", "));
    setPreviewMode(false);
  };

  const insertAtCursor = (before: string, after = "", placeholder = "") => {
    if (!editing) return;
    const el = textareaRef.current;
    if (!el) {
      setEditing({
        ...editing,
        content: `${editing.content}\n${before}${placeholder}${after}`,
      });
      return;
    }
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = editing.content.slice(start, end) || placeholder;
    const next =
      editing.content.slice(0, start) +
      before +
      selected +
      after +
      editing.content.slice(end);
    setEditing({ ...editing, content: next });
    setTimeout(() => {
      el.focus();
      el.setSelectionRange(
        start + before.length,
        start + before.length + selected.length
      );
    }, 0);
  };

  const handleMediaUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    setUploadingMedia(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "media");
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        onNotify(data.error || "Upload failed");
      } else {
        const caption = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
        const snippet =
          file.type === "application/pdf"
            ? `[${caption} (PDF)](${data.url})`
            : `\n![${caption}](${data.url})\n`;
        insertAtCursor(snippet);
        onNotify("Media uploaded and embedded in essay.");
      }
    } catch {
      onNotify("Upload failed.");
    } finally {
      setUploadingMedia(false);
      e.target.value = "";
    }
  };

  const handleSave = async (targetStatus: "draft" | "published") => {
    if (!editing) return;
    if (!editing.title.trim()) {
      onNotify("Please add a title before saving.");
      return;
    }

    setSaving(true);
    try {
      const parsedTags = tagsInput
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

      const payload: Essay = {
        ...editing,
        slug: editing.slug.trim() || slugify(editing.title),
        tags: parsedTags,
        status: targetStatus,
      };

      const res = await fetch("/api/admin/essays", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { essay?: Essay; error?: string };
      if (!res.ok || !data.essay) {
        onNotify(data.error || "Failed to save essay.");
      } else {
        const saved = data.essay;
        const exists = essays.some((x) => x.id === saved.id);
        const nextList = exists
          ? essays.map((x) => (x.id === saved.id ? saved : x))
          : [saved, ...essays];
        onChange(nextList);
        setEditing(saved);
        onNotify(
          targetStatus === "published"
            ? "Essay published live."
            : "Draft saved."
        );
      }
    } catch {
      onNotify("Network error while saving essay.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this essay permanently?")) return;
    try {
      const res = await fetch(`/api/admin/essays?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        onChange(essays.filter((e) => e.id !== id));
        if (editing?.id === id) setEditing(null);
        onNotify("Essay deleted.");
      }
    } catch {
      onNotify("Failed to delete essay.");
    }
  };

  const addFurtherReading = () => {
    if (!editing) return;
    const item: FurtherReadingItem = {
      id: generateId("fr"),
      title: "",
      author: "",
      url: "",
      note: "",
    };
    setEditing({
      ...editing,
      furtherReading: [...editing.furtherReading, item],
    });
  };

  const updateFurtherReading = (
    idx: number,
    patch: Partial<FurtherReadingItem>
  ) => {
    if (!editing) return;
    const list = editing.furtherReading.map((item, i) =>
      i === idx ? { ...item, ...patch } : item
    );
    setEditing({ ...editing, furtherReading: list });
  };

  const removeFurtherReading = (idx: number) => {
    if (!editing) return;
    setEditing({
      ...editing,
      furtherReading: editing.furtherReading.filter((_, i) => i !== idx),
    });
  };

  const openLinkPopover = () => {
    const el = textareaRef.current;
    if (el && editing) {
      const sel = editing.content.slice(el.selectionStart, el.selectionEnd);
      if (sel) setLinkLabel(sel);
    }
    setLinkPopoverOpen(true);
  };

  const handleEditorKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const mod = e.metaKey || e.ctrlKey;
    if (!mod) return;
    const key = e.key.toLowerCase();

    if (key === "b") {
      e.preventDefault();
      insertAtCursor("**", "**", "bold text");
    } else if (key === "i") {
      e.preventDefault();
      insertAtCursor("*", "*", "italic text");
    } else if (key === "k") {
      e.preventDefault();
      openLinkPopover();
    } else if (key === "s") {
      e.preventDefault();
      void handleSave(editing?.status === "published" ? "published" : "draft");
    } else if (e.shiftKey && (key === "2" || key === "@")) {
      e.preventDefault();
      insertAtCursor("\n## ", "\n", "Section Heading");
    } else if (e.shiftKey && (key === "3" || key === "#")) {
      e.preventDefault();
      insertAtCursor("\n### ", "\n", "Subheading");
    }
  };

  // Distraction-Free Notebook Editor View
  if (editing) {
    const readMins = estimateReadingTime(editing.content);
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
          <button
            type="button"
            onClick={() => setEditing(null)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Posts
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-[var(--ink-muted)]">
              {readMins} min read ·{" "}
              {editing.status === "published" ? "Published" : "Draft"}
            </span>
            <button
              type="button"
              onClick={() => setPreviewMode((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] hover:border-[var(--border-strong)]"
            >
              <Eye className="h-3.5 w-3.5" />
              {previewMode ? "Back to Editor" : "Preview"}
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave("draft")}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)] disabled:opacity-60"
            >
              <Save className="h-3.5 w-3.5" />
              {editing.status === "published" ? "Unpublish to Draft" : "Save Draft"}
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => handleSave("published")}
              className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[var(--accent-hover)] disabled:opacity-60 dark:text-[#111214]"
            >
              <Send className="h-3.5 w-3.5" />
              {editing.status === "published" ? "Update Live" : "Publish"}
            </button>
          </div>
        </div>

        {/* Metadata Panel */}
        <div className="grid gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="block text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
              Title
            </label>
            <input
              type="text"
              value={editing.title}
              onChange={(e) => {
                const title = e.target.value;
                setEditing({
                  ...editing,
                  title,
                  slug: editing.slug ? editing.slug : slugify(title),
                });
              }}
              placeholder="Essay headline..."
              className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-serif text-xl text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
              Subtitle / Deck
            </label>
            <input
              type="text"
              value={editing.subtitle}
              onChange={(e) =>
                setEditing({ ...editing, subtitle: e.target.value })
              }
              placeholder="One-sentence framing subtitle..."
              className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
              Topic
            </label>
            <input
              type="text"
              list="topic-suggestions"
              value={editing.topic}
              onChange={(e) =>
                setEditing({ ...editing, topic: e.target.value })
              }
              placeholder="e.g. AI Governance"
              className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            />
            <datalist id="topic-suggestions">
              {TOPIC_SUGGESTIONS.map((t) => (
                <option key={t} value={t} />
              ))}
            </datalist>
          </div>

          <div>
            <label className="block text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
              Tags (comma-separated)
            </label>
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="Voice AI, Post-Deployment Audits, Framing"
              className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
              URL Slug
            </label>
            <input
              type="text"
              value={editing.slug}
              onChange={(e) =>
                setEditing({ ...editing, slug: slugify(e.target.value) })
              }
              placeholder="auto-generated-from-title"
              className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-mono text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
              Short Excerpt (Home Feed)
            </label>
            <input
              type="text"
              value={editing.excerpt}
              onChange={(e) =>
                setEditing({ ...editing, excerpt: e.target.value })
              }
              placeholder="Concise summary for the Notebook list..."
              className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
              Originally Published Note (Optional)
            </label>
            <input
              type="text"
              value={editing.originallyPublishedNote}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  originallyPublishedNote: e.target.value,
                })
              }
              placeholder="e.g. Originally published on Medium"
              className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
              Originally Published URL (Optional)
            </label>
            <input
              type="url"
              value={editing.originallyPublishedUrl}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  originallyPublishedUrl: e.target.value,
                })
              }
              placeholder="https://..."
              className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            />
          </div>
        </div>

        {/* Distraction-Free Notebook Writing Container */}
        <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface-subtle)]/70 px-3 py-2">
            <div className="flex flex-wrap items-center gap-1">
              <button
                type="button"
                title="Heading 2 (⌘⇧2)"
                onClick={() => insertAtCursor("\n## ", "\n", "Section Heading")}
                className="rounded p-1.5 text-[var(--ink-secondary)] hover:bg-[var(--surface)] hover:text-[var(--ink)]"
              >
                <Heading2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                title="Heading 3 (⌘⇧3)"
                onClick={() => insertAtCursor("\n### ", "\n", "Subheading")}
                className="rounded p-1.5 text-[var(--ink-secondary)] hover:bg-[var(--surface)] hover:text-[var(--ink)]"
              >
                <Heading3 className="h-4 w-4" />
              </button>
              <button
                type="button"
                title="Bold (⌘B)"
                onClick={() => insertAtCursor("**", "**", "bold text")}
                className="rounded p-1.5 text-[var(--ink-secondary)] hover:bg-[var(--surface)] hover:text-[var(--ink)]"
              >
                <Bold className="h-4 w-4" />
              </button>
              <button
                type="button"
                title="Italic (⌘I)"
                onClick={() => insertAtCursor("*", "*", "italic text")}
                className="rounded p-1.5 text-[var(--ink-secondary)] hover:bg-[var(--surface)] hover:text-[var(--ink)]"
              >
                <Italic className="h-4 w-4" />
              </button>
              <button
                type="button"
                title="Blockquote"
                onClick={() => insertAtCursor("\n> ", "\n", "Key quote...")}
                className="rounded p-1.5 text-[var(--ink-secondary)] hover:bg-[var(--surface)] hover:text-[var(--ink)]"
              >
                <Quote className="h-4 w-4" />
              </button>
              <button
                type="button"
                title="Bullet List"
                onClick={() => insertAtCursor("\n- ", "\n", "List item")}
                className="rounded p-1.5 text-[var(--ink-secondary)] hover:bg-[var(--surface)] hover:text-[var(--ink)]"
              >
                <List className="h-4 w-4" />
              </button>
              <button
                type="button"
                title="Insert Link (⌘K)"
                onClick={() => {
                  if (linkPopoverOpen) {
                    setLinkPopoverOpen(false);
                  } else {
                    openLinkPopover();
                  }
                }}
                className={`inline-flex items-center gap-1 rounded px-2 py-1.5 text-xs ${
                  linkPopoverOpen
                    ? "bg-[var(--accent)] text-white dark:text-[#111214]"
                    : "text-[var(--ink-secondary)] hover:bg-[var(--surface)] hover:text-[var(--ink)]"
                }`}
              >
                <LinkIcon className="h-4 w-4" />
                <span className="hidden sm:inline">Link</span>
              </button>
            </div>

            <div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*,application/pdf"
                onChange={handleMediaUpload}
                className="hidden"
              />
              <button
                type="button"
                disabled={uploadingMedia}
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs font-medium text-[var(--accent)] hover:border-[var(--accent)] disabled:opacity-60"
              >
                <ImagePlus className="h-3.5 w-3.5" />
                {uploadingMedia ? "Uploading..." : "Upload & Embed Image / PDF"}
              </button>
            </div>
          </div>

          {linkPopoverOpen && (
            <div className="flex flex-wrap items-center gap-2 border-b border-[var(--border)] bg-[var(--bg)] px-3 py-2.5">
              <input
                type="text"
                value={linkLabel}
                onChange={(e) => setLinkLabel(e.target.value)}
                placeholder="Link text (e.g. EU AI Act)"
                className="min-w-[160px] flex-1 rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              />
              <input
                type="url"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                placeholder="https://example.com"
                className="min-w-[200px] flex-1 rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              />
              <button
                type="button"
                onClick={() => {
                  const rawUrl = linkUrl.trim();
                  if (!rawUrl) return;
                  const finalUrl = /^https?:\/\//i.test(rawUrl)
                    ? rawUrl
                    : `https://${rawUrl}`;
                  const label = linkLabel.trim() || rawUrl;
                  insertAtCursor(`[${label}](${finalUrl})`);
                  setLinkLabel("");
                  setLinkUrl("");
                  setLinkPopoverOpen(false);
                }}
                className="rounded bg-[var(--accent)] px-3 py-1.5 text-xs font-medium text-white hover:bg-[var(--accent-hover)] dark:text-[#111214]"
              >
                Insert Link
              </button>
              <button
                type="button"
                onClick={() => setLinkPopoverOpen(false)}
                className="rounded border border-[var(--border)] px-2.5 py-1.5 text-xs text-[var(--ink-secondary)] hover:text-[var(--ink)]"
              >
                Cancel
              </button>
            </div>
          )}

          {previewMode ? (
            <div className="min-h-[360px] p-6 sm:p-8">
              <MarkdownRenderer
                content={
                  editing.content || "*Start writing to preview your essay...*"
                }
              />
            </div>
          ) : (
            <textarea
              ref={textareaRef}
              rows={18}
              value={editing.content}
              onKeyDown={handleEditorKeyDown}
              onChange={(e) =>
                setEditing({ ...editing, content: e.target.value })
              }
              placeholder="Write cleanly here... Shortcuts: ⌘B Bold, ⌘I Italic, ⌘K Link, ⌘⇧2 Heading, ⌘S Save. Use ## for section headings and > for pull quotes."
              className="w-full resize-y bg-[var(--surface)] p-6 font-serif text-base leading-relaxed text-[var(--ink)] outline-none"
            />
          )}
        </div>

        {/* Further Reading / Equip Yourself Builder */}
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <BookMarked className="h-4 w-4 text-[var(--accent)]" />
              <div>
                <h3 className="font-serif text-lg font-medium text-[var(--ink)]">
                  Further Reading / Equip Yourself (Optional)
                </h3>
                <p className="text-xs text-[var(--ink-muted)]">
                  Attach curated books, papers, or reports to appear at the
                  bottom of this essay.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={addFurtherReading}
              className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Reference
            </button>
          </div>

          {editing.furtherReading.length > 0 && (
            <div className="mt-4 space-y-3">
              {editing.furtherReading.map((ref, idx) => (
                <div
                  key={ref.id}
                  className="grid gap-3 rounded-md border border-[var(--border)] bg-[var(--bg)] p-3.5 sm:grid-cols-2"
                >
                  <input
                    type="text"
                    value={ref.title}
                    onChange={(e) =>
                      updateFurtherReading(idx, { title: e.target.value })
                    }
                    placeholder="Book or paper title"
                    className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                  />
                  <input
                    type="text"
                    value={ref.author}
                    onChange={(e) =>
                      updateFurtherReading(idx, { author: e.target.value })
                    }
                    placeholder="Author(s)"
                    className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                  />
                  <input
                    type="url"
                    value={ref.url}
                    onChange={(e) =>
                      updateFurtherReading(idx, { url: e.target.value })
                    }
                    placeholder="Optional URL (https://...)"
                    className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                  />
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={ref.note}
                      onChange={(e) =>
                        updateFurtherReading(idx, { note: e.target.value })
                      }
                      placeholder="One-line note on why it matters"
                      className="flex-1 rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                    />
                    <button
                      type="button"
                      onClick={() => removeFurtherReading(idx)}
                      aria-label="Remove reference"
                      className="rounded border border-[var(--border)] px-2 text-[var(--ink-muted)] hover:border-[var(--burgundy)] hover:text-[var(--burgundy)]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Posts & Drafts List View
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-medium text-[var(--ink)]">
            Editorial Notebook
          </h2>
          <p className="text-xs text-[var(--ink-muted)]">
            Draft, edit, publish, or unpublish essays and research notes.
          </p>
        </div>
        <button
          type="button"
          onClick={() => openEditor(createBlankEssay())}
          className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-4 py-2 text-xs font-medium text-white hover:bg-[var(--accent-hover)] dark:text-[#111214]"
        >
          <Plus className="h-3.5 w-3.5" />
          New Post
        </button>
      </div>

      {essays.length === 0 ? (
        <div className="rounded-lg border border-dashed border-[var(--border-strong)] p-8 text-center text-sm text-[var(--ink-secondary)]">
          No essays yet. Click “New Post” to start writing.
        </div>
      ) : (
        <div className="divide-y divide-[var(--border)] rounded-lg border border-[var(--border)] bg-[var(--surface)]">
          {essays.map((essay) => (
            <div
              key={essay.id}
              className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
                  <span
                    className={`rounded px-2 py-0.5 font-medium ${
                      essay.status === "published"
                        ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "bg-[var(--surface-subtle)] text-[var(--ink-muted)]"
                    }`}
                  >
                    {essay.status}
                  </span>
                  <span className="text-[var(--ink-muted)]">{essay.topic}</span>
                  <span className="text-[var(--ink-muted)]">·</span>
                  <span className="inline-flex items-center gap-1 text-[var(--ink-muted)]">
                    <Clock className="h-3 w-3" />
                    {estimateReadingTime(essay.content)} min
                  </span>
                  <span className="text-[var(--ink-muted)]">·</span>
                  <span className="text-[var(--ink-muted)]">
                    {formatDate(essay.publishedAt || essay.updatedAt)}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-medium text-[var(--ink)]">
                  {essay.title || "Untitled Essay"}
                </h3>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <Link
                  href={`/essays/${essay.slug}`}
                  target="_blank"
                  className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] px-2.5 py-1.5 text-xs text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                >
                  <Eye className="h-3.5 w-3.5" />
                  View
                </Link>
                <button
                  type="button"
                  onClick={() => openEditor(essay)}
                  className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <PenLine className="h-3.5 w-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(essay.id)}
                  aria-label="Delete essay"
                  className="inline-flex items-center rounded-md border border-[var(--border)] p-1.5 text-[var(--ink-muted)] hover:border-[var(--burgundy)] hover:text-[var(--burgundy)]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
