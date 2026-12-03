import { ArrowLeft, ArrowUpRight, BookMarked, Clock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { isAuthenticated } from "@/lib/auth";
import { getSiteData } from "@/lib/store";
import { estimateReadingTime, formatDate, isValidUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://best-nwachinemere.netlify.app";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await getSiteData();
  const essay = data.essays.find((e) => e.slug === slug);
  if (!essay) return { title: "Essay Not Found" };
  const description = essay.excerpt || essay.subtitle || data.profile.shortBio;
  return {
    title: essay.title,
    description,
    keywords: [essay.topic, ...essay.tags, data.profile.name],
    alternates: {
      canonical: `/essays/${essay.slug}`,
    },
    openGraph: {
      type: "article",
      url: `${SITE_URL}/essays/${essay.slug}`,
      title: essay.title,
      description,
      publishedTime: essay.publishedAt || undefined,
      modifiedTime: essay.updatedAt,
      authors: [data.profile.name],
      tags: essay.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: essay.title,
      description,
    },
  };
}

export default async function EssayReaderPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [data, authed] = await Promise.all([getSiteData(), isAuthenticated()]);
  const essay = data.essays.find((e) => e.slug === slug);

  if (!essay || (essay.status !== "published" && !authed)) {
    notFound();
  }

  const readMins = estimateReadingTime(essay.content);

  // Build smart "Continue Reading" recommendations (same topic/tags first, then latest)
  const essayTagsLower = new Set(essay.tags.map((t) => t.toLowerCase()));
  const otherPublished = data.essays
    .filter((e) => e.status === "published" && e.id !== essay.id)
    .map((candidate) => {
      let score = 0;
      if (
        candidate.topic &&
        essay.topic &&
        candidate.topic.toLowerCase() === essay.topic.toLowerCase()
      ) {
        score += 3;
      }
      for (const tag of candidate.tags) {
        if (essayTagsLower.has(tag.toLowerCase())) score += 1;
      }
      const ts = new Date(candidate.publishedAt || candidate.updatedAt).getTime();
      return { essay: candidate, score, ts };
    })
    .sort((a, b) => b.score - a.score || b.ts - a.ts);

  const relatedEssays = otherPublished.slice(0, 3);
  const hasTopicMatch = relatedEssays.some((r) => r.score > 0);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: essay.title,
    description: essay.excerpt || essay.subtitle,
    datePublished: essay.publishedAt || essay.updatedAt,
    dateModified: essay.updatedAt,
    author: {
      "@type": "Person",
      name: data.profile.name,
      url: SITE_URL,
    },
    mainEntityOfPage: `${SITE_URL}/essays/${essay.slug}`,
    keywords: [essay.topic, ...essay.tags].join(", "),
  };

  return (
    <article className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <div className="mb-8 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Notebook
        </Link>

        {authed && (
          <Link
            href={`/admin?tab=essays&edit=${essay.id}`}
            className="font-mono text-xs text-[var(--accent)] hover:underline"
          >
            Edit in Dashboard
          </Link>
        )}
      </div>

      {essay.status === "draft" && (
        <div className="mb-6 rounded-md border border-[var(--burgundy)]/40 bg-[var(--burgundy)]/10 px-4 py-2.5 text-xs font-medium text-[var(--burgundy)]">
          Draft Preview — This essay is currently unpublished and visible only
          because you are signed in as the owner.
        </div>
      )}

      {/* Header */}
      <header className="border-b border-[var(--border)] pb-8">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-wider text-[var(--ink-muted)]">
          <span className="font-medium text-[var(--accent)]">{essay.topic}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={essay.publishedAt || essay.updatedAt}>
            {formatDate(essay.publishedAt || essay.updatedAt)}
          </time>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {readMins} min read
          </span>
        </div>

        <h1 className="mt-4 font-serif text-3xl font-medium leading-[1.18] tracking-tight text-[var(--ink)] sm:text-[2.5rem]">
          {essay.title}
        </h1>

        {essay.subtitle && (
          <p className="mt-4 font-serif text-lg leading-relaxed text-[var(--ink-secondary)]">
            {essay.subtitle}
          </p>
        )}

        {essay.originallyPublishedNote && (
          <p className="mt-4 text-xs italic text-[var(--ink-muted)]">
            {isValidUrl(essay.originallyPublishedUrl) ? (
              <a
                href={essay.originallyPublishedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent)]"
              >
                {essay.originallyPublishedNote}
                <ArrowUpRight className="h-3 w-3" />
              </a>
            ) : (
              essay.originallyPublishedNote
            )}
          </p>
        )}

        {essay.tags.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-1.5">
            {essay.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* Body */}
      <div className="py-10">
        <MarkdownRenderer content={essay.content} />
      </div>

      {/* Further Reading / Equip Yourself Shelf */}
      {essay.furtherReading && essay.furtherReading.length > 0 && (
        <section className="mt-6 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
          <div className="flex items-center gap-2">
            <BookMarked className="h-4 w-4 text-[var(--accent)]" />
            <h2 className="font-serif text-xl font-medium text-[var(--ink)]">
              Further Reading — Equip Yourself
            </h2>
          </div>
          <p className="mt-1 text-xs text-[var(--ink-muted)]">
            Selected books, papers, and references relevant to this essay.
          </p>

          <ul className="mt-5 divide-y divide-[var(--border)]">
            {essay.furtherReading.map((ref) => (
              <li key={ref.id} className="py-3.5 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="text-sm">
                    {isValidUrl(ref.url) ? (
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-serif text-base font-medium text-[var(--accent)] hover:underline"
                      >
                        {ref.title}
                      </a>
                    ) : (
                      <span className="font-serif text-base font-medium text-[var(--ink)]">
                        {ref.title}
                      </span>
                    )}
                    {ref.author && (
                      <span className="ml-2 text-xs text-[var(--ink-muted)]">
                        — {ref.author}
                      </span>
                    )}
                  </div>
                  {isValidUrl(ref.url) && (
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--accent)] hover:underline"
                    >
                      Source
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
                {ref.note && (
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {ref.note}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Continuous Reading — Related / More from the Notebook */}
      {relatedEssays.length > 0 && (
        <section className="mt-12 border-t border-[var(--border)] pt-10">
          <div className="flex items-baseline justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--rose)]">
                Continue Reading
              </p>
              <h2 className="mt-1 font-serif text-2xl font-medium text-[var(--ink)]">
                {hasTopicMatch ? "Related Essays & Notes" : "More from the Notebook"}
              </h2>
            </div>
            <Link
              href="/#notebook"
              className="text-xs font-medium text-[var(--accent)] hover:underline"
            >
              All essays →
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {relatedEssays.map(({ essay: next }) => (
              <Link
                key={next.id}
                href={`/essays/${next.slug}`}
                className="group flex flex-col justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 transition-all duration-200 hover:-translate-y-[1px] hover:border-[var(--rose)]/50 hover:shadow-sm"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                    <span className="font-medium text-[var(--accent)]">
                      {next.topic}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{estimateReadingTime(next.content)} min read</span>
                  </div>
                  <h3 className="mt-2 font-serif text-lg font-medium leading-snug text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                    {next.title}
                  </h3>
                  {(next.excerpt || next.subtitle) && (
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {next.excerpt || next.subtitle}
                    </p>
                  )}
                </div>

                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)]">
                  Read next
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
