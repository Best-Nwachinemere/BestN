import type { Metadata } from "next";
import { ResearchDirectory } from "@/components/ResearchDirectory";
import { getSiteData } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Research & Outputs",
  description:
    "Active research projects, LT2D laboratory factsheets, working papers, policy briefs, and public scholarship.",
};

export default async function ResearchPage() {
  const data = await getSiteData();

  return (
    <div className="mx-auto max-w-4xl px-6 py-12 sm:py-16">
      <header className="border-b border-[var(--border)] pb-8">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
          Research Archive
        </p>
        <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-[var(--ink)]">
          Research &amp; Selected Outputs
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          Active thesis research, empirical laboratory factsheets at Laboratoire
          LT2D (CY Cergy Paris Université), working papers, policy commentary,
          and public scholarship.
        </p>
      </header>

      <div className="pt-8">
        <ResearchDirectory outputs={data.researchOutputs} />
      </div>
    </div>
  );
}
