import Link from "next/link";
import type { SiteProfile } from "@/lib/types";
import { isValidUrl } from "@/lib/utils";

export function SiteFooter({ profile }: { profile: SiteProfile }) {
  const externalLinks = [
    { label: "LinkedIn", href: profile.links.linkedin },
    { label: "GitHub", href: profile.links.github },
    { label: "Medium", href: profile.links.medium },
    { label: "Google Scholar / SSRN", href: profile.links.scholar },
    { label: "Facebook", href: profile.links.facebook },
  ].filter((item) => isValidUrl(item.href));

  return (
    <footer className="mt-20 border-t border-[var(--border)] bg-[var(--surface-subtle)]/50">
      <div className="mx-auto max-w-4xl px-6 py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1.5">
            <p className="font-serif text-base font-medium text-[var(--ink)]">
              {profile.name}
            </p>
            <p className="text-xs text-[var(--ink-muted)]">{profile.location}</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--ink-secondary)]">
            {externalLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[var(--accent)]"
              >
                {link.label}
              </a>
            ))}
            {profile.showPublicEmail && profile.links.email && (
              <a
                href={`mailto:${profile.links.email}`}
                className="transition-colors hover:text-[var(--accent)]"
              >
                Email
              </a>
            )}
            {profile.contactFormEnabled && (
              <Link
                href="/contact"
                className="transition-colors hover:text-[var(--accent)]"
              >
                Contact
              </Link>
            )}
          </div>
        </div>

        <div className="mt-8 border-t border-[var(--border)] pt-5 text-xs text-[var(--ink-muted)]">
          <p>
            <Link
              href="/admin"
              aria-label="Admin"
              tabIndex={-1}
              className="cursor-default text-inherit no-underline"
            >
              ©
            </Link>{" "}
            {new Date().getFullYear()} {profile.name}. Academic &amp; Editorial
            Archive.
          </p>
        </div>
      </div>
    </footer>
  );
}
