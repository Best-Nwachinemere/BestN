import {
  ArrowRight,
  Compass,
  FileDown,
  FlaskConical,
  Mail,
  MapPin,
} from "lucide-react";
import Link from "next/link";
import { EssayDirectory } from "@/components/EssayDirectory";
import { getSiteData } from "@/lib/store";
import { getInitials, isValidUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://best-nwachinemere.netlify.app";

export default async function HomePage() {
  const data = await getSiteData();
  const { profile, researchInterests, essays } = data;
  const publishedEssays = essays.filter((e) => e.status === "published");
  const sortedInterests = [...researchInterests].sort(
    (a, b) => a.sortOrder - b.sortOrder
  );

  const sameAs = [
    profile.links.linkedin,
    profile.links.github,
    profile.links.medium,
    profile.links.scholar,
    profile.links.facebook,
  ].filter(isValidUrl);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: SITE_URL,
    jobTitle: "AI Governance & Empirical Discourse Researcher",
    description: profile.shortBio,
    affiliation: {
      "@type": "Organization",
      name: "CY Cergy Paris Université — Laboratoire LT2D",
    },
    ...(profile.profilePhotoUrl
      ? {
          image: profile.profilePhotoUrl.startsWith("http")
            ? profile.profilePhotoUrl
            : `${SITE_URL}${profile.profilePhotoUrl}`,
        }
      : {}),
    sameAs,
  };

  return (
    <div className="mx-auto max-w-4xl px-6 py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      {/* Editorial Hero */}
      <section className="border-b border-[var(--border)] pb-12">
        <div className="flex flex-col gap-7 sm:flex-row sm:items-start">
          {/* Profile Photo or Crisp Editorial Initials */}
          <div className="shrink-0">
            {profile.profilePhotoUrl ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={profile.profilePhotoUrl}
                alt={profile.name}
                className="h-24 w-24 rounded-full border border-[var(--border-strong)] object-cover ring-2 ring-[var(--rose)]/25 ring-offset-4 ring-offset-[var(--bg)] sm:h-28 sm:w-28"
              />
            ) : (
              <div
                aria-label={`${profile.name} portrait placeholder`}
                className="flex h-24 w-24 items-center justify-center rounded-full border border-[var(--rose)]/35 bg-[var(--rose-soft)]/50 font-serif text-2xl font-medium tracking-wide text-[var(--accent)] ring-2 ring-[var(--rose)]/15 ring-offset-4 ring-offset-[var(--bg)] sm:h-28 sm:w-28"
              >
                {getInitials(profile.name)}
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1 space-y-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)]">
                <MapPin className="h-3.5 w-3.5" />
                <span>{profile.location}</span>
              </div>
              <h1 className="font-serif text-4xl font-medium tracking-tight text-[var(--ink)] sm:text-[2.75rem] sm:leading-[1.12]">
                {profile.name}
              </h1>
              <p className="text-base font-medium leading-snug text-[var(--accent)]">
                {profile.headline}
              </p>
            </div>

            <p className="max-w-2xl text-[15px] leading-relaxed text-[var(--ink-secondary)]">
              {profile.shortBio}
            </p>

            {/* Quick Navigation Actions */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <a
                href="#notebook"
                className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)] dark:text-[#111214]"
              >
                Read Essays &amp; Notes
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <Link
                href="/trajectory"
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--border-strong)]"
              >
                <Compass className="h-3.5 w-3.5 text-[var(--accent)]" />
                Career Trajectory
              </Link>
              <Link
                href="/research"
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--border-strong)]"
              >
                <FlaskConical className="h-3.5 w-3.5 text-[var(--accent)]" />
                Research Archive
              </Link>
              {profile.cvPdfUrl && (
                <a
                  href={profile.cvPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--border-strong)]"
                >
                  <FileDown className="h-3.5 w-3.5 text-[var(--accent)]" />
                  CV (PDF)
                </a>
              )}
              {profile.contactFormEnabled && (
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--rose)]/45 bg-[var(--rose-soft)]/70 px-3.5 py-2 text-xs font-medium text-[var(--rose)] transition-colors hover:border-[var(--rose)] hover:bg-[var(--rose)] hover:text-white dark:hover:text-[#111214]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Contact
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Notebook / Essays (Front and Center) */}
      <section id="notebook" className="border-b border-[var(--border)] py-12">
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--rose)]">
              Editorial Notebook
            </p>
            <h2 className="mt-1 font-serif text-2xl font-medium text-[var(--ink)]">
              Essays, Commentary &amp; Research Notes
            </h2>
          </div>
          {publishedEssays.length > 0 && (
            <span className="font-mono text-xs text-[var(--ink-muted)]">
              {publishedEssays.length}{" "}
              {publishedEssays.length === 1 ? "entry" : "entries"}
            </span>
          )}
        </div>

        <EssayDirectory essays={publishedEssays} />
      </section>

      {/* Core Research Interests (Compact, Below Notebook) */}
      {sortedInterests.length > 0 && (
        <section className="pt-10">
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
                Research Agenda
              </p>
              <h2 className="mt-1 font-serif text-xl font-medium text-[var(--ink)]">
                Core Areas of Inquiry
              </h2>
            </div>
            <Link
              href="/research"
              className="text-xs font-medium text-[var(--accent)] hover:underline"
            >
              View outputs →
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {sortedInterests.map((interest, idx) => (
              <div
                key={interest.id}
                className={`rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 transition-all duration-200 hover:-translate-y-[1px] hover:border-[var(--rose)]/45 hover:shadow-sm ${
                  sortedInterests.length % 2 === 1 &&
                  idx === sortedInterests.length - 1
                    ? "sm:col-span-2"
                    : ""
                }`}
              >
                <div className="mb-1.5 flex items-center gap-2">
                  <span className="font-mono text-[10px] tracking-widest text-[var(--rose)]">
                    0{idx + 1}
                  </span>
                  <span className="h-px flex-1 bg-[var(--border)]" />
                </div>
                <h3 className="font-serif text-base font-medium leading-snug text-[var(--ink)]">
                  {interest.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {interest.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
