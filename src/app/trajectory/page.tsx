import { ArrowRight, Compass, FileDown } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { getSiteData } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Trajectory & Career Plan",
  description:
    "Academic arc, core research questions, and near-to-long-term career plan in AI governance and computational discourse analysis.",
};

export default async function TrajectoryPage() {
  const data = await getSiteData();
  const { trajectory, profile } = data;
  const sortedPhases = [...trajectory.phases].sort(
    (a, b) => a.sortOrder - b.sortOrder
  );

  return (
    <div className="mx-auto max-w-4xl px-6 py-12 sm:py-16">
      <header className="border-b border-[var(--border)] pb-8">
        <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
          <Compass className="h-3.5 w-3.5" />
          <span>Academic Arc &amp; Career Plan</span>
        </div>
        <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-[var(--ink)]">
          Research Trajectory
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          {trajectory.introStatement}
        </p>
      </header>

      {/* North Star */}
      <section className="my-10 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] p-6 sm:p-8">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
          North Star
        </p>
        <blockquote className="mt-3 font-serif text-xl leading-relaxed text-[var(--ink)] sm:text-2xl">
          “{trajectory.northStar}”
        </blockquote>
      </section>

      {/* Core Research Questions */}
      {trajectory.coreQuestions && trajectory.coreQuestions.length > 0 && (
        <section className="border-b border-[var(--border)] pb-10">
          <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
            Guiding Inquiries
          </p>
          <h2 className="mt-1 font-serif text-2xl font-medium text-[var(--ink)]">
            Core Research Questions
          </h2>
          <ol className="mt-5 space-y-3">
            {trajectory.coreQuestions.map((q, idx) => (
              <li
                key={idx}
                className="flex gap-4 rounded-md border border-[var(--border)] bg-[var(--surface)] p-4"
              >
                <span className="font-mono text-xs font-medium text-[var(--accent)]">
                  0{idx + 1}
                </span>
                <p className="text-sm leading-relaxed text-[var(--ink)]">{q}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Phased Plan */}
      <section className="pt-10">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
          Roadmap
        </p>
        <h2 className="mt-1 font-serif text-2xl font-medium text-[var(--ink)]">
          Near-to-Long-Term Plan
        </h2>

        <div className="mt-6 space-y-6">
          {sortedPhases.map((phase) => (
            <div
              key={phase.id}
              className="relative rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6"
            >
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="rounded bg-[var(--accent-soft)] px-2.5 py-0.5 font-medium uppercase tracking-wider text-[var(--accent)]">
                  {phase.phaseLabel}
                </span>
                <span className="text-[var(--ink-muted)]">
                  {phase.timeframe}
                </span>
              </div>
              <h3 className="mt-3 font-serif text-2xl font-medium text-[var(--ink)]">
                {phase.title}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {phase.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Footer CTA for fellowship & PhD reviewers */}
      <section className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)]/70 p-6">
        <div>
          <p className="font-serif text-lg font-medium text-[var(--ink)]">
            Reviewing for a Fellowship or Doctoral Program?
          </p>
          <p className="mt-1 text-xs text-[var(--ink-secondary)]">
            Explore empirical research outputs or download the full curriculum
            vitae.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/research"
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--ink)] hover:border-[var(--border-strong)]"
          >
            Research &amp; Outputs
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          {profile.cvPdfUrl && (
            <a
              href={profile.cvPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-3.5 py-2 text-xs font-medium text-white hover:bg-[var(--accent-hover)] dark:text-[#111214]"
            >
              <FileDown className="h-3.5 w-3.5" />
              Download CV (PDF)
            </a>
          )}
        </div>
      </section>
    </div>
  );
}
