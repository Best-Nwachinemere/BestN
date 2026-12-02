"use client";

import { ArrowDown, ArrowUp, Plus, Save, Trash2, Upload } from "lucide-react";
import { useState } from "react";
import type {
  ResearchCategory,
  ResearchOutput,
  SubOutputLink,
} from "@/lib/types";
import { generateId } from "@/lib/utils";

const CATEGORIES: ResearchCategory[] = [
  "Thesis",
  "Active Project",
  "Lab Factsheet",
  "Working Paper",
  "Policy Brief",
  "Research Commentary",
  "Public Scholarship",
  "Presentation",
];

export function ResearchTab({
  outputs,
  onSave,
  onNotify,
}: {
  outputs: ResearchOutput[];
  onSave: (items: ResearchOutput[]) => Promise<void>;
  onNotify: (msg: string) => void;
}) {
  const [items, setItems] = useState<ResearchOutput[]>(
    structuredClone(outputs).sort((a, b) => a.sortOrder - b.sortOrder)
  );
  const [saving, setSaving] = useState(false);

  const updateItem = (idx: number, patch: Partial<ResearchOutput>) => {
    setItems(items.map((it, i) => (i === idx ? { ...it, ...patch } : it)));
  };

  const move = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= items.length) return;
    const copy = [...items];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    setItems(copy.map((it, i) => ({ ...it, sortOrder: i })));
  };

  const addItem = () => {
    setItems([
      {
        id: generateId("ro"),
        title: "",
        subtitle: "",
        category: "Working Paper",
        year: "2026",
        summary: "",
        roleNote: "",
        externalUrl: "",
        pdfUrl: "",
        tags: [],
        subItems: [],
        sortOrder: 0,
      },
      ...items,
    ]);
  };

  const addSubItem = (idx: number) => {
    const target = items[idx];
    const nextSub: SubOutputLink = {
      id: generateId("sub"),
      label: `Factsheet #${target.subItems.length + 10}`,
      title: "",
      url: "",
    };
    updateItem(idx, { subItems: [...target.subItems, nextSub] });
  };

  const updateSubItem = (
    itemIdx: number,
    subIdx: number,
    patch: Partial<SubOutputLink>
  ) => {
    const target = items[itemIdx];
    const subItems = target.subItems.map((s, i) =>
      i === subIdx ? { ...s, ...patch } : s
    );
    updateItem(itemIdx, { subItems });
  };

  const removeSubItem = (itemIdx: number, subIdx: number) => {
    const target = items[itemIdx];
    updateItem(itemIdx, {
      subItems: target.subItems.filter((_, i) => i !== subIdx),
    });
  };

  const handlePdfUpload = async (
    idx: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "media");
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        onNotify(data.error || "PDF upload failed.");
      } else {
        updateItem(idx, { pdfUrl: data.url });
        onNotify("PDF uploaded. Click Save Changes to persist.");
      }
    } catch {
      onNotify("PDF upload failed.");
    } finally {
      e.target.value = "";
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSave(items);
      onNotify("Research & Outputs saved.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-medium text-[var(--ink)]">
            Research &amp; Selected Outputs
          </h2>
          <p className="text-xs text-[var(--ink-muted)]">
            Manage thesis projects, LT2D factsheets (with individual links),
            working papers, policy briefs, and public scholarship.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={addItem}
            className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Output
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-4 py-2 text-xs font-medium text-white hover:bg-[var(--accent-hover)] disabled:opacity-60 dark:text-[#111214]"
          >
            <Save className="h-3.5 w-3.5" />
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>

      <div className="space-y-5">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="space-y-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
              <span className="font-mono text-xs text-[var(--accent)]">
                Output #{idx + 1} · {item.category}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => move(idx, -1)}
                  disabled={idx === 0}
                  aria-label="Move up"
                  className="rounded border border-[var(--border)] p-1 text-[var(--ink-secondary)] disabled:opacity-30"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => move(idx, 1)}
                  disabled={idx === items.length - 1}
                  aria-label="Move down"
                  className="rounded border border-[var(--border)] p-1 text-[var(--ink-secondary)] disabled:opacity-30"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setItems(items.filter((_, i) => i !== idx))}
                  aria-label="Delete output"
                  className="rounded border border-[var(--border)] p-1 text-[var(--ink-muted)] hover:border-[var(--burgundy)] hover:text-[var(--burgundy)]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  Title
                </label>
                <input
                  type="text"
                  value={item.title}
                  onChange={(e) => updateItem(idx, { title: e.target.value })}
                  className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 font-serif text-base text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  Category
                </label>
                <select
                  value={item.category}
                  onChange={(e) =>
                    updateItem(idx, {
                      category: e.target.value as ResearchCategory,
                    })
                  }
                  className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  Date / Period
                </label>
                <input
                  type="text"
                  value={item.year}
                  onChange={(e) => updateItem(idx, { year: e.target.value })}
                  placeholder="e.g. Oct–Dec 2026"
                  className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  Subtitle
                </label>
                <input
                  type="text"
                  value={item.subtitle}
                  onChange={(e) =>
                    updateItem(idx, { subtitle: e.target.value })
                  }
                  className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  Institution / Credit Note
                </label>
                <input
                  type="text"
                  value={item.roleNote}
                  onChange={(e) =>
                    updateItem(idx, { roleNote: e.target.value })
                  }
                  placeholder="e.g. Credited contributor · Laboratoire LT2D"
                  className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  Summary
                </label>
                <textarea
                  rows={3}
                  value={item.summary}
                  onChange={(e) => updateItem(idx, { summary: e.target.value })}
                  className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  External URL (Optional)
                </label>
                <input
                  type="url"
                  value={item.externalUrl}
                  onChange={(e) =>
                    updateItem(idx, { externalUrl: e.target.value })
                  }
                  placeholder="https://theconversation.com/..."
                  className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  PDF Link or Upload (Optional)
                </label>
                <div className="mt-1 flex gap-2">
                  <input
                    type="text"
                    value={item.pdfUrl}
                    onChange={(e) =>
                      updateItem(idx, { pdfUrl: e.target.value })
                    }
                    placeholder="https://... or upload PDF"
                    className="flex-1 rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                  />
                  <label className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 text-xs text-[var(--ink)] hover:border-[var(--accent)]">
                    <Upload className="h-3.5 w-3.5" />
                    PDF
                    <input
                      type="file"
                      accept="application/pdf"
                      onChange={(e) => handlePdfUpload(idx, e)}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  Tags (comma-separated)
                </label>
                <input
                  type="text"
                  value={item.tags.join(", ")}
                  onChange={(e) =>
                    updateItem(idx, {
                      tags: e.target.value
                        .split(",")
                        .map((t) => t.trim())
                        .filter(Boolean),
                    })
                  }
                  className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                />
              </div>
            </div>

            {/* Individual Series Links / Factsheets */}
            <div className="border-t border-[var(--border)] pt-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  Series / Individual Factsheet Links ({item.subItems.length})
                </span>
                <button
                  type="button"
                  onClick={() => addSubItem(idx)}
                  className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-2.5 py-1 text-[11px] font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Plus className="h-3 w-3" />
                  Add Sub-Item / Factsheet
                </button>
              </div>

              {item.subItems.length > 0 && (
                <div className="mt-3 space-y-2">
                  {item.subItems.map((sub, subIdx) => (
                    <div
                      key={sub.id}
                      className="grid gap-2 rounded border border-[var(--border)] bg-[var(--bg)] p-2.5 sm:grid-cols-[150px_1fr_1fr_auto]"
                    >
                      <input
                        type="text"
                        value={sub.label}
                        onChange={(e) =>
                          updateSubItem(idx, subIdx, { label: e.target.value })
                        }
                        placeholder="Factsheet #17"
                        className="rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-1 font-mono text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                      />
                      <input
                        type="text"
                        value={sub.title}
                        onChange={(e) =>
                          updateSubItem(idx, subIdx, { title: e.target.value })
                        }
                        placeholder="Factsheet title & finding"
                        className="rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-1 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                      />
                      <input
                        type="url"
                        value={sub.url}
                        onChange={(e) =>
                          updateSubItem(idx, subIdx, { url: e.target.value })
                        }
                        placeholder="https://... (attach link)"
                        className="rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-1 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                      />
                      <button
                        type="button"
                        onClick={() => removeSubItem(idx, subIdx)}
                        aria-label="Remove sub-item"
                        className="rounded border border-[var(--border)] px-2 text-[var(--ink-muted)] hover:border-[var(--burgundy)] hover:text-[var(--burgundy)]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
