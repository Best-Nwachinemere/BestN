"use client";

import { ArrowUpRight, BookOpen, Clock, Search, SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Essay } from "@/lib/types";
import { estimateReadingTime, formatDate } from "@/lib/utils";

export function EssayDirectory({ essays }: { essays: Essay[] }) {
  const [search, setSearch] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("All");
  const [selectedTag, setSelectedTag] = useState("All");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");

  const topics = useMemo(() => {
    const set = new Set<string>();
    essays.forEach((e) => {
      if (e.topic) set.add(e.topic);
    });
    return ["All", ...Array.from(set).sort()];
  }, [essays]);

  const tags = useMemo(() => {
    const set = new Set<string>();
    essays.forEach((e) => e.tags.forEach((t) => set.add(t)));
    return ["All", ...Array.from(set).sort()];
  }, [essays]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return essays
      .filter((essay) => {
        if (selectedTopic !== "All" && essay.topic !== selectedTopic) return false;
        if (selectedTag !== "All" && !essay.tags.includes(selectedTag)) return false;
        if (!q) return true;
        const haystack = [
          essay.title,
          essay.subtitle,
          essay.excerpt,
          essay.topic,
          essay.tags.join(" "),
          essay.content,
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      })
      .sort((a, b) => {
        const da = new Date(a.publishedAt || a.updatedAt).getTime();
        const db = new Date(b.publishedAt || b.updatedAt).getTime();
        return sortOrder === "newest" ? db - da : da - db;
      });
  }, [essays, search, selectedTopic, selectedTag, sortOrder]);

  if (essays.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--surface)]/60 p-8 text-center">
        <BookOpen className="mx-auto h-6 w-6 text-[var(--ink-muted)]" />
        <h3 className="mt-3 font-serif text-xl font-medium text-[var(--ink)]">
          Editorial Notebook — Forthcoming Essays
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--ink-secondary)]">
          Essays and research commentary on AI governance, algorithmic recognition,
          and comparative digital regulation are currently in preparation.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/research"
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--border-strong)]"
          >
            Explore Active Research
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Filter Controls */}
      <div className="space-y-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search essays by keyword, concept, or tag..."
              aria-label="Search essays"
              className="w-full rounded-md border border-[var(--border)] bg-[var(--bg)] py-2 pl-9 pr-3 text-sm text-[var(--ink)] outline-none transition-colors focus:border-[var(--accent)]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {tags.length > 1 && (
              <div className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5">
                <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
                <select
                  value={selectedTag}
                  onChange={(e) => setSelectedTag(e.target.value)}
                  aria-label="Filter by tag"
                  className="bg-transparent text-xs text-[var(--ink)] outline-none"
                >
                  {tags.map((tag) => (
                    <option key={tag} value={tag}>
                      {tag === "All" ? "All Tags" : `#${tag}`}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as "newest" | "oldest")}
              aria-label="Sort essays by date"
              className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 text-xs text-[var(--ink)] outline-none"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </div>
        </div>

        {topics.length > 1 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {topics.map((topic) => {
              const active = selectedTopic === topic;
              return (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setSelectedTopic(topic)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                    active
                      ? "bg-[var(--accent)] text-white dark:text-[#111214]"
                      : "bg-[var(--surface-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
          <p className="text-sm text-[var(--ink-secondary)]">
            No essays match your current filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setSelectedTopic("All");
              setSelectedTag("All");
            }}
            className="mt-3 text-xs font-medium text-[var(--accent)] underline underline-offset-4"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {filtered.map((essay) => {
            const readMins = estimateReadingTime(essay.content);
            return (
              <article key={essay.id} className="group py-7 first:pt-6 last:pb-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                  <span className="font-medium text-[var(--accent)]">
                    {essay.topic}
                  </span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={essay.publishedAt || essay.updatedAt}>
                    {formatDate(essay.publishedAt || essay.updatedAt)}
                  </time>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {readMins} min read
                  </span>
                </div>

                <h3 className="mt-2 font-serif text-2xl font-medium leading-snug tracking-tight text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                  <Link href={`/essays/${essay.slug}`} className="block">
                    {essay.title}
                  </Link>
                </h3>

                {(essay.excerpt || essay.subtitle) && (
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {essay.excerpt || essay.subtitle}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {essay.tags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => setSelectedTag(tag)}
                        className="rounded border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>

                  <Link
                    href={`/essays/${essay.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] transition-opacity hover:opacity-80"
                  >
                    Read essay
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
