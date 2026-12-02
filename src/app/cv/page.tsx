import { ArrowUpRight, FileDown, Mail, MapPin } from "lucide-react";
import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { getSiteData } from "@/lib/store";
import { isValidUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About & CV",
  description:
    "Curriculum Vitae, education, research experience, technical methods, and contact information for Best Nwachinemere.",
};

export default async function CvPage() {
  const data = await getSiteData();
  const { profile, cv } = data;

  const education = [...cv.education].sort((a, b) => a.sortOrder - b.sortOrder);
  const experience = [...cv.experience].sort(
    (a, b) => a.sortOrder - b.sortOrder
  );
  const methods = [...cv.methods].sort((a, b) => a.sortOrder - b.sortOrder);
  const languages = [...cv.languages].sort((a, b) => a.sortOrder - b.sortOrder);

  const externalLinks = [
    { label: "LinkedIn", href: profile.links.linkedin },
    { label: "GitHub", href: profile.links.github },
    { label: "Medium", href: profile.links.medium },
    { label: "Google Scholar / SSRN", href: profile.links.scholar },
    { label: "Facebook", href: profile.links.facebook },
  ].filter((l) => isValidUrl(l.href));

  return (
    <div className="mx-auto max-w-4xl px-6 py-12 sm:py-16">
      {/* Header */}
      <header className="flex flex-col justify-between gap-6 border-b border-[var(--border)] pb-8 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
            Curriculum Vitae
          </p>
          <h1 className="font-serif text-4xl font-medium tracking-tight text-[var(--ink)]">
            {profile.name}
          </h1>
          <p className="text-sm font-medium text-[var(--accent)]">
            {profile.headline}
          </p>
          <p className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)]">
            <MapPin className="h-3.5 w-3.5" />
            {profile.location}
          </p>
        </div>

        {profile.cvPdfUrl && (
          <div className="flex flex-col items-start gap-1.5 sm:items-end">
            <a
              href={profile.cvPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[var(--accent-hover)] dark:text-[#111214]"
            >
              <FileDown className="h-4 w-4" />
              View / Download CV (PDF)
            </a>
            {profile.cvUpdatedLabel && (
              <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                {profile.cvUpdatedLabel}
              </span>
            )}
          </div>
        )}
      </header>

      {/* Bio */}
      <section className="border-b border-[var(--border)] py-8">
        <p className="max-w-3xl text-[15px] leading-relaxed text-[var(--ink-secondary)]">
          {profile.shortBio}
        </p>

        {externalLinks.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {externalLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                {link.label}
                <ArrowUpRight className="h-3 w-3" />
              </a>
            ))}
          </div>
        )}
      </section>

      {/* Education */}
      <section className="border-b border-[var(--border)] py-10">
        <h2 className="font-serif text-2xl font-medium text-[var(--ink)]">
          Education
        </h2>
        <div className="mt-6 space-y-5">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="grid gap-1 sm:grid-cols-[140px_1fr] sm:gap-6"
            >
              <div className="font-mono text-xs text-[var(--ink-muted)] sm:pt-1">
                {edu.period}
              </div>
              <div>
                <h3 className="font-serif text-lg font-medium text-[var(--ink)]">
                  {edu.degree}
                </h3>
                <p className="text-sm font-medium text-[var(--accent)]">
                  {edu.institution}
                </p>
                {edu.notes && (
                  <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {edu.notes}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="border-b border-[var(--border)] py-10">
        <h2 className="font-serif text-2xl font-medium text-[var(--ink)]">
          Research &amp; Leadership Experience
        </h2>
        <div className="mt-6 space-y-7">
          {experience.map((exp) => (
            <div
              key={exp.id}
              className="grid gap-1 sm:grid-cols-[140px_1fr] sm:gap-6"
            >
              <div className="font-mono text-xs text-[var(--ink-muted)] sm:pt-1">
                {exp.period}
              </div>
              <div>
                <h3 className="font-serif text-lg font-medium text-[var(--ink)]">
                  {exp.role}
                </h3>
                <p className="text-sm font-medium text-[var(--accent)]">
                  {exp.organization}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Methods & Technical Toolkit */}
      <section className="border-b border-[var(--border)] py-10">
        <h2 className="font-serif text-2xl font-medium text-[var(--ink)]">
          Methods &amp; Technical Toolkit
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {methods.map((group) => (
            <div
              key={group.id}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5"
            >
              <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
                {group.category}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item, idx) => (
                  <li
                    key={idx}
                    className="rounded border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 text-xs text-[var(--ink)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Languages */}
      <section className="border-b border-[var(--border)] py-10">
        <h2 className="font-serif text-2xl font-medium text-[var(--ink)]">
          Languages
        </h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {languages.map((lang) => (
            <div
              key={lang.id}
              className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm"
            >
              <span className="font-medium text-[var(--ink)]">
                {lang.language}
              </span>
              <span className="mx-2 text-[var(--border-strong)]">·</span>
              <span className="text-[var(--ink-secondary)]">
                {lang.proficiency}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section (Spam-protected form) */}
      {profile.contactFormEnabled && (
        <section id="contact" className="pt-10">
          <div className="mb-5">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
              Correspondence
            </p>
            <h2 className="mt-1 font-serif text-2xl font-medium text-[var(--ink)]">
              {profile.contactHeading || "Get in Touch"}
            </h2>
            <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
              {profile.contactIntro ||
                "For research collaborations, fellowship or doctoral inquiries, speaking invitations, or editorial correspondence."}
            </p>
            {profile.showPublicEmail && profile.links.email && (
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-[var(--ink-muted)]">
                <Mail className="h-3.5 w-3.5" />
                Direct email:{" "}
                <a
                  href={`mailto:${profile.links.email}`}
                  className="text-[var(--accent)] hover:underline"
                >
                  {profile.links.email}
                </a>
              </p>
            )}
          </div>
          <ContactForm />
        </section>
      )}
    </div>
  );
}
