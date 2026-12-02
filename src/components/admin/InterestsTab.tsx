"use client";

import { ArrowDown, ArrowUp, Plus, Save, Trash2 } from "lucide-react";
import { useState } from "react";
import type { ResearchInterest } from "@/lib/types";
import { generateId } from "@/lib/utils";

export function InterestsTab({
  interests,
  onSave,
  onNotify,
}: {
  interests: ResearchInterest[];
  onSave: (items: ResearchInterest[]) => Promise<void>;
  onNotify: (msg: string) => void;
}) {
  const [items, setItems] = useState<ResearchInterest[]>(
    structuredClone(interests).sort((a, b) => a.sortOrder - b.sortOrder)
  );
  const [saving, setSaving] = useState(false);

  const move = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= items.length) return;
    const copy = [...items];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    setItems(copy.map((it, i) => ({ ...it, sortOrder: i })));
  };

  const addItem = () => {
    setItems([
      ...items,
      {
        id: generateId("ri"),
        title: "",
        description: "",
        sortOrder: items.length,
      },
    ]);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSave(items);
      onNotify("Research interests saved.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-medium text-[var(--ink)]">
            Core Research Interests
          </h2>
          <p className="text-xs text-[var(--ink-muted)]">
            Displayed as editable inquiry cards on the Home page.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={addItem}
            className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Interest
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

      <div className="space-y-4">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="space-y-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs text-[var(--ink-muted)]">
                #{idx + 1}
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
                  aria-label="Delete"
                  className="rounded border border-[var(--border)] p-1 text-[var(--ink-muted)] hover:border-[var(--burgundy)] hover:text-[var(--burgundy)]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <input
              type="text"
              value={item.title}
              onChange={(e) =>
                setItems(
                  items.map((x, i) =>
                    i === idx ? { ...x, title: e.target.value } : x
                  )
                )
              }
              placeholder="Research interest title"
              className="w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-serif text-base text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            />
            <textarea
              rows={2}
              value={item.description}
              onChange={(e) =>
                setItems(
                  items.map((x, i) =>
                    i === idx ? { ...x, description: e.target.value } : x
                  )
                )
              }
              placeholder="Short description..."
              className="w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
