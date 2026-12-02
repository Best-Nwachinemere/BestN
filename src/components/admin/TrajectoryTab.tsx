"use client";

import { ArrowDown, ArrowUp, Plus, Save, Trash2 } from "lucide-react";
import { useState } from "react";
import type { TrajectoryData, TrajectoryPhase } from "@/lib/types";
import { generateId } from "@/lib/utils";

export function TrajectoryTab({
  trajectory,
  onSave,
  onNotify,
}: {
  trajectory: TrajectoryData;
  onSave: (t: TrajectoryData) => Promise<void>;
  onNotify: (msg: string) => void;
}) {
  const [draft, setDraft] = useState<TrajectoryData>(
    structuredClone({
      ...trajectory,
      phases: [...trajectory.phases].sort((a, b) => a.sortOrder - b.sortOrder),
    })
  );
  const [saving, setSaving] = useState(false);

  const updatePhase = (idx: number, patch: Partial<TrajectoryPhase>) => {
    setDraft({
      ...draft,
      phases: draft.phases.map((p, i) => (i === idx ? { ...p, ...patch } : p)),
    });
  };

  const movePhase = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= draft.phases.length) return;
    const copy = [...draft.phases];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    setDraft({
      ...draft,
      phases: copy.map((p, i) => ({ ...p, sortOrder: i })),
    });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSave(draft);
      onNotify("Trajectory & career plan saved.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-medium text-[var(--ink)]">
            Trajectory &amp; Career Plan
          </h2>
          <p className="text-xs text-[var(--ink-muted)]">
            Directly linkable at <code className="font-mono">/trajectory</code>{" "}
            for fellowship and PhD applications.
          </p>
        </div>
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

      {/* North Star & Intro */}
      <div className="space-y-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
        <div>
          <label className="block text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            North Star Statement
          </label>
          <textarea
            rows={3}
            value={draft.northStar}
            onChange={(e) => setDraft({ ...draft, northStar: e.target.value })}
            className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 font-serif text-base text-[var(--ink)] outline-none focus:border-[var(--accent)]"
          />
        </div>

        <div>
          <label className="block text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            Introductory Positioning Paragraph
          </label>
          <textarea
            rows={3}
            value={draft.introStatement}
            onChange={(e) =>
              setDraft({ ...draft, introStatement: e.target.value })
            }
            className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
          />
        </div>
      </div>

      {/* Core Research Questions */}
      <div className="space-y-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-serif text-lg font-medium text-[var(--ink)]">
            Core Research Questions
          </h3>
          <button
            type="button"
            onClick={() =>
              setDraft({
                ...draft,
                coreQuestions: [...draft.coreQuestions, ""],
              })
            }
            className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-2.5 py-1 text-xs text-[var(--ink)] hover:border-[var(--accent)]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Question
          </button>
        </div>

        <div className="space-y-2.5">
          {draft.coreQuestions.map((q, idx) => (
            <div key={idx} className="flex gap-2">
              <input
                type="text"
                value={q}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    coreQuestions: draft.coreQuestions.map((x, i) =>
                      i === idx ? e.target.value : x
                    ),
                  })
                }
                className="flex-1 rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              />
              <button
                type="button"
                onClick={() =>
                  setDraft({
                    ...draft,
                    coreQuestions: draft.coreQuestions.filter(
                      (_, i) => i !== idx
                    ),
                  })
                }
                aria-label="Remove question"
                className="rounded border border-[var(--border)] px-2 text-[var(--ink-muted)] hover:border-[var(--burgundy)] hover:text-[var(--burgundy)]"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Phases */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-xl font-medium text-[var(--ink)]">
            Career Phases
          </h3>
          <button
            type="button"
            onClick={() =>
              setDraft({
                ...draft,
                phases: [
                  ...draft.phases,
                  {
                    id: generateId("tp"),
                    phaseLabel: `Phase ${draft.phases.length + 1}`,
                    timeframe: "",
                    title: "",
                    bullets: [""],
                    sortOrder: draft.phases.length,
                  },
                ],
              })
            }
            className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Phase
          </button>
        </div>

        {draft.phases.map((phase, idx) => (
          <div
            key={phase.id}
            className="space-y-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs text-[var(--accent)]">
                {phase.phaseLabel || `Phase ${idx + 1}`}
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => movePhase(idx, -1)}
                  disabled={idx === 0}
                  aria-label="Move phase up"
                  className="rounded border border-[var(--border)] p-1 text-[var(--ink-secondary)] disabled:opacity-30"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => movePhase(idx, 1)}
                  disabled={idx === draft.phases.length - 1}
                  aria-label="Move phase down"
                  className="rounded border border-[var(--border)] p-1 text-[var(--ink-secondary)] disabled:opacity-30"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      phases: draft.phases.filter((_, i) => i !== idx),
                    })
                  }
                  aria-label="Delete phase"
                  className="rounded border border-[var(--border)] p-1 text-[var(--ink-muted)] hover:border-[var(--burgundy)] hover:text-[var(--burgundy)]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <input
                type="text"
                value={phase.phaseLabel}
                onChange={(e) =>
                  updatePhase(idx, { phaseLabel: e.target.value })
                }
                placeholder="Phase 1"
                className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 font-mono text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              />
              <input
                type="text"
                value={phase.timeframe}
                onChange={(e) =>
                  updatePhase(idx, { timeframe: e.target.value })
                }
                placeholder="e.g. Present to Mid-2027"
                className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              />
              <input
                type="text"
                value={phase.title}
                onChange={(e) => updatePhase(idx, { title: e.target.value })}
                placeholder="Phase title"
                className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                Key Milestones (one per line)
              </label>
              <textarea
                rows={4}
                value={phase.bullets.join("\n")}
                onChange={(e) =>
                  updatePhase(idx, {
                    bullets: e.target.value.split("\n"),
                  })
                }
                className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
