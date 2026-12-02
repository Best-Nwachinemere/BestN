"use client";

import { Mail, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

const NAV_ITEMS = [
  { href: "/", label: "Notebook" },
  { href: "/research", label: "Research" },
  { href: "/trajectory", label: "Trajectory" },
  { href: "/cv", label: "About & CV" },
];

export function SiteHeader({ name }: { name: string }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" || pathname.startsWith("/essays");
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-sm">
      {/* Subtle Parisian editorial top hairline */}
      <div
        aria-hidden="true"
        className="h-[2.5px] w-full"
        style={{
          background:
            "linear-gradient(90deg, var(--accent) 0%, var(--rose) 65%, var(--accent) 100%)",
        }}
      />

      <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="font-serif text-lg font-medium tracking-tight text-[var(--ink)] transition-opacity hover:opacity-80"
        >
          {name}
        </Link>

        <div className="flex items-center gap-5">
          <nav className="hidden items-center gap-6 md:flex" aria-label="Main">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm transition-colors ${
                    active
                      ? "font-medium text-[var(--ink)] underline decoration-[var(--rose)] decoration-2 underline-offset-[6px]"
                      : "text-[var(--ink-secondary)] hover:text-[var(--ink)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <Link
              href="/contact"
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                isActive("/contact")
                  ? "border-[var(--rose)] bg-[var(--rose)] text-white dark:text-[#111214]"
                  : "border-[var(--rose)]/45 bg-[var(--rose-soft)]/70 text-[var(--rose)] hover:border-[var(--rose)] hover:bg-[var(--rose)] hover:text-white dark:hover:text-[#111214]"
              }`}
            >
              <Mail className="h-3.5 w-3.5" />
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-[var(--border)] bg-[var(--surface)] px-6 py-4 md:hidden"
          aria-label="Mobile"
        >
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`py-1 text-sm ${
                  isActive(item.href)
                    ? "font-medium text-[var(--accent)]"
                    : "text-[var(--ink-secondary)]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-full border border-[var(--rose)]/50 bg-[var(--rose-soft)] px-4 py-1.5 text-xs font-medium text-[var(--rose)]"
            >
              <Mail className="h-3.5 w-3.5" />
              Contact
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
