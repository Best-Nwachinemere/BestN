"use client";

import { Plus, Save, Trash2 } from "lucide-react";
import { useState } from "react";
import type { CvData } from "@/lib/types";
import { generateId } from "@/lib/utils";

export function CvTab({
  cv,
  onSave,
  onNotify,
}: {
  cv: CvData;
  onSave: (cv: CvData) => Promise<void>;
  onNotify: (msg: string) => void;
}) {
  const [draft, setDraft] = useState<CvData>(structuredClone(cv));
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSave(draft);
      onNotify("CV sections saved.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-medium text-[var(--ink)]">
            CV Web Sections
          </h2>
          <p className="text-xs text-[var(--ink-muted)]">
            Edit your structured web CV. Upload or replace your downloadable CV
            PDF in the Profile &amp; Assets tab.
          </p>
        </div>
        <button
          type="button"
          disabled={saving}
          onClick={handleSave}
          className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-4 py-2 text-xs font-medium text-white hover:bg-[var(--accent-hover)] disabled:opacity-60 dark:text-[#111214]"
        >
          <Save className="h-3.5 w-3.5" />
          {saving ? "Saving..." : "Save CV"}
        </button>
      </div>

      {/* Education */}
      <section className="space-y-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-lg font-medium text-[var(--ink)]">
            Education
          </h3>
          <button
            type="button"
            onClick={() =>
              setDraft({
                ...draft,
                education: [
                  ...draft.education,
                  {
                    id: generateId("edu"),
                    degree: "",
                    institution: "",
                    period: "",
                    notes: "",
                    sortOrder: draft.education.length,
                  },
                ],
              })
            }
            className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-2.5 py-1 text-xs text-[var(--ink)] hover:border-[var(--accent)]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Education
          </button>
        </div>

        <div className="space-y-3">
          {draft.education.map((edu, idx) => (
            <div
              key={edu.id}
              className="grid gap-2.5 rounded-md border border-[var(--border)] bg-[var(--bg)] p-3.5 sm:grid-cols-2"
            >
              <input
                type="text"
                value={edu.degree}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    education: draft.education.map((x, i) =>
                      i === idx ? { ...x, degree: e.target.value } : x
                    ),
                  })
                }
                placeholder="Degree / Program"
                className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              />
              <input
                type="text"
                value={edu.institution}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    education: draft.education.map((x, i) =>
                      i === idx ? { ...x, institution: e.target.value } : x
                    ),
                  })
                }
                placeholder="Institution"
                className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              />
              <input
                type="text"
                value={edu.period}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    education: draft.education.map((x, i) =>
                      i === idx ? { ...x, period: e.target.value } : x
                    ),
                  })
                }
                placeholder="Period (e.g. 2025–2027)"
                className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 font-mono text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  value={edu.notes}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      education: draft.education.map((x, i) =>
                        i === idx ? { ...x, notes: e.target.value } : x
                      ),
                    })
                  }
                  placeholder="Optional note or thesis"
                  className="flex-1 rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                />
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      education: draft.education.filter((_, i) => i !== idx),
                    })
                  }
                  aria-label="Delete education"
                  className="rounded border border-[var(--border)] px-2 text-[var(--ink-muted)] hover:border-[var(--burgundy)] hover:text-[var(--burgundy)]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="space-y-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-lg font-medium text-[var(--ink)]">
            Research &amp; Leadership Experience
          </h3>
          <button
            type="button"
            onClick={() =>
              setDraft({
                ...draft,
                experience: [
                  ...draft.experience,
                  {
                    id: generateId("exp"),
                    role: "",
                    organization: "",
                    period: "",
                    description: "",
                    sortOrder: draft.experience.length,
                  },
                ],
              })
            }
            className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-2.5 py-1 text-xs text-[var(--ink)] hover:border-[var(--accent)]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Experience
          </button>
        </div>

        <div className="space-y-3">
          {draft.experience.map((exp, idx) => (
            <div
              key={exp.id}
              className="space-y-2.5 rounded-md border border-[var(--border)] bg-[var(--bg)] p-3.5"
            >
              <div className="grid gap-2.5 sm:grid-cols-3">
                <input
                  type="text"
                  value={exp.role}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      experience: draft.experience.map((x, i) =>
                        i === idx ? { ...x, role: e.target.value } : x
                      ),
                    })
                  }
                  placeholder="Role"
                  className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                />
                <input
                  type="text"
                  value={exp.organization}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      experience: draft.experience.map((x, i) =>
                        i === idx ? { ...x, organization: e.target.value } : x
                      ),
                    })
                  }
                  placeholder="Organization"
                  className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={exp.period}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        experience: draft.experience.map((x, i) =>
                          i === idx ? { ...x, period: e.target.value } : x
                        ),
                      })
                    }
                    placeholder="Period"
                    className="flex-1 rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 font-mono text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        experience: draft.experience.filter(
                          (_, i) => i !== idx
                        ),
                      })
                    }
                    aria-label="Delete experience"
                    className="rounded border border-[var(--border)] px-2 text-[var(--ink-muted)] hover:border-[var(--burgundy)] hover:text-[var(--burgundy)]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <textarea
                rows={3}
                value={exp.description}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    experience: draft.experience.map((x, i) =>
                      i === idx ? { ...x, description: e.target.value } : x
                    ),
                  })
                }
                placeholder="Summary of responsibilities and outputs..."
                className="w-full rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Methods & Technical Toolkit */}
      <section className="space-y-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-lg font-medium text-[var(--ink)]">
            Methods &amp; Technical Toolkit
          </h3>
          <button
            type="button"
            onClick={() =>
              setDraft({
                ...draft,
                methods: [
                  ...draft.methods,
                  {
                    id: generateId("meth"),
                    category: "",
                    items: [],
                    sortOrder: draft.methods.length,
                  },
                ],
              })
            }
            className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-2.5 py-1 text-xs text-[var(--ink)] hover:border-[var(--accent)]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Group
          </button>
        </div>

        <div className="space-y-3">
          {draft.methods.map((group, idx) => (
            <div
              key={group.id}
              className="space-y-2 rounded-md border border-[var(--border)] bg-[var(--bg)] p-3.5"
            >
              <div className="flex gap-2">
                <input
                  type="text"
                  value={group.category}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      methods: draft.methods.map((x, i) =>
                        i === idx ? { ...x, category: e.target.value } : x
                      ),
                    })
                  }
                  placeholder="Category name"
                  className="flex-1 rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-sm font-medium text-[var(--ink)] outline-none focus:border-[var(--accent)]"
                />
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      methods: draft.methods.filter((_, i) => i !== idx),
                    })
                  }
                  aria-label="Delete method group"
                  className="rounded border border-[var(--border)] px-2 text-[var(--ink-muted)] hover:border-[var(--burgundy)] hover:text-[var(--burgundy)]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <input
                type="text"
                value={group.items.join(", ")}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    methods: draft.methods.map((x, i) =>
                      i === idx
                        ? {
                            ...x,
                            items: e.target.value
                              .split(",")
                              .map((s) => s.trim())
                              .filter(Boolean),
                          }
                        : x
                    ),
                  })
                }
                placeholder="Comma-separated methods & tools"
                className="w-full rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Languages */}
      <section className="space-y-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-lg font-medium text-[var(--ink)]">
            Languages
          </h3>
          <button
            type="button"
            onClick={() =>
              setDraft({
                ...draft,
                languages: [
                  ...draft.languages,
                  {
                    id: generateId("lang"),
                    language: "",
                    proficiency: "",
                    sortOrder: draft.languages.length,
                  },
                ],
              })
            }
            className="inline-flex items-center gap-1 rounded border border-[var(--border)] px-2.5 py-1 text-xs text-[var(--ink)] hover:border-[var(--accent)]"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Language
          </button>
        </div>

        <div className="space-y-2.5">
          {draft.languages.map((lang, idx) => (
            <div key={lang.id} className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
              <input
                type="text"
                value={lang.language}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    languages: draft.languages.map((x, i) =>
                      i === idx ? { ...x, language: e.target.value } : x
                    ),
                  })
                }
                placeholder="Language"
                className="rounded border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              />
              <input
                type="text"
                value={lang.proficiency}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    languages: draft.languages.map((x, i) =>
                      i === idx ? { ...x, proficiency: e.target.value } : x
                    ),
                  })
                }
                placeholder="Proficiency"
                className="rounded border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              />
              <button
                type="button"
                onClick={() =>
                  setDraft({
                    ...draft,
                    languages: draft.languages.filter((_, i) => i !== idx),
                  })
                }
                aria-label="Delete language"
                className="rounded border border-[var(--border)] px-2 text-[var(--ink-muted)] hover:border-[var(--burgundy)] hover:text-[var(--burgundy)]"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
