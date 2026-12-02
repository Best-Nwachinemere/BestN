"use client";

import { ArrowUpRight, FileText, Link2 } from "lucide-react";
import { useMemo, useState } from "react";
import type { ResearchOutput } from "@/lib/types";
import { isValidUrl } from "@/lib/utils";

export function ResearchDirectory({ outputs }: { outputs: ResearchOutput[] }) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(() => {
    const set = new Set<string>();
    outputs.forEach((o) => {
      if (o.category) set.add(o.category);
    });
    return ["All", ...Array.from(set)];
  }, [outputs]);

  const filtered = useMemo(() => {
    const sorted = [...outputs].sort((a, b) => a.sortOrder - b.sortOrder);
    if (selectedCategory === "All") return sorted;
    return sorted.filter((o) => o.category === selectedCategory);
  }, [outputs, selectedCategory]);

  return (
    <div className="space-y-8">
      {categories.length > 2 && (
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "border-[var(--accent)] bg-[var(--accent)] text-white dark:text-[#111214]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      <div className="space-y-6">
        {filtered.map((item) => {
          const hasExternal = isValidUrl(item.externalUrl);
          const hasPdf =
            Boolean(item.pdfUrl) &&
            (isValidUrl(item.pdfUrl) || item.pdfUrl.startsWith("/"));

          return (
            <article
              key={item.id}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--border-strong)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
                  <span className="rounded bg-[var(--accent-soft)] px-2 py-0.5 font-medium text-[var(--accent)]">
                    {item.category}
                  </span>
                  {item.year && (
                    <span className="text-[var(--ink-muted)]">{item.year}</span>
                  )}
                </div>

                {(hasExternal || hasPdf) && (
                  <div className="flex items-center gap-2">
                    {hasExternal && (
                      <a
                        href={item.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] px-2.5 py-1 text-xs font-medium text-[var(--accent)] transition-colors hover:border-[var(--accent)]"
                      >
                        View Link
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {hasPdf && (
                      <a
                        href={item.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] px-2.5 py-1 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        PDF
                      </a>
                    )}
                  </div>
                )}
              </div>

              <h2 className="mt-3 font-serif text-2xl font-medium leading-snug text-[var(--ink)]">
                {item.title}
              </h2>

              {item.subtitle && (
                <p className="mt-1 text-sm font-medium text-[var(--ink-secondary)]">
                  {item.subtitle}
                </p>
              )}

              {item.roleNote && (
                <p className="mt-1.5 font-mono text-xs text-[var(--ink-muted)]">
                  {item.roleNote}
                </p>
              )}

              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {item.summary}
              </p>

              {/* Individual sub-items (e.g. LT2D Factsheets #9–#17+) */}
              {item.subItems && item.subItems.length > 0 && (
                <div className="mt-5 border-t border-[var(--border)] pt-4">
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                    Published &amp; Archived Outputs ({item.subItems.length})
                  </p>
                  <ul className="divide-y divide-[var(--border)] rounded-md border border-[var(--border)] bg-[var(--bg)]/60">
                    {item.subItems.map((sub) => {
                      const subHasLink =
                        isValidUrl(sub.url) || sub.url.startsWith("/");
                      return (
                        <li
                          key={sub.id}
                          className="flex flex-col gap-1.5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                        >
                          <div className="min-w-0">
                            <span className="font-mono text-xs font-medium text-[var(--accent)]">
                              {sub.label}
                            </span>
                            <span className="mx-2 text-[var(--border-strong)]">
                              —
                            </span>
                            <span className="text-sm text-[var(--ink)]">
                              {sub.title}
                            </span>
                          </div>
                          {subHasLink ? (
                            <a
                              href={sub.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-[var(--accent)] hover:underline"
                            >
                              <Link2 className="h-3.5 w-3.5" />
                              Open
                            </a>
                          ) : (
                            <span className="shrink-0 font-mono text-[11px] text-[var(--ink-muted)]">
                              Link forthcoming
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {item.tags && item.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
