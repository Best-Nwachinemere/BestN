import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { getSiteData } from "@/lib/store";
import { isValidUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach out to Best Nwachinemere for research collaborations, fellowship inquiries, speaking invitations, or editorial correspondence.",
};

export default async function ContactPage() {
  const data = await getSiteData();
  const { profile } = data;

  const heading = profile.contactHeading || "Get in Touch";
  const intro =
    profile.contactIntro ||
    "For research collaborations, fellowship or doctoral inquiries, speaking invitations, or editorial correspondence.";

  const externalLinks = [
    { label: "LinkedIn", href: profile.links.linkedin },
    { label: "GitHub", href: profile.links.github },
    { label: "Medium", href: profile.links.medium },
    { label: "Google Scholar / SSRN", href: profile.links.scholar },
    { label: "Facebook", href: profile.links.facebook },
  ].filter((l) => isValidUrl(l.href));

  return (
    <div className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
      <header className="border-b border-[var(--border)] pb-8">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--rose)]">
          Correspondence
        </p>
        <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-[var(--ink)]">
          {heading}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
          {intro}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--ink-muted)]">
          <span className="inline-flex items-center gap-1.5 font-mono">
            <MapPin className="h-3.5 w-3.5 text-[var(--rose)]" />
            {profile.location}
          </span>
          {profile.showPublicEmail && profile.links.email && (
            <a
              href={`mailto:${profile.links.email}`}
              className="inline-flex items-center gap-1.5 font-medium text-[var(--accent)] hover:underline"
            >
              <Mail className="h-3.5 w-3.5" />
              {profile.links.email}
            </a>
          )}
        </div>
      </header>

      {profile.contactFormEnabled && (
        <section className="pt-8">
          <ContactForm />
        </section>
      )}

      {externalLinks.length > 0 && (
        <section className="mt-10 border-t border-[var(--border)] pt-8">
          <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--ink-muted)]">
            Elsewhere
          </p>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {externalLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--ink)] transition-all hover:border-[var(--rose)] hover:text-[var(--accent)]"
              >
                {link.label}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
