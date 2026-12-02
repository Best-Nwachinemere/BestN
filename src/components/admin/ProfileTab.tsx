"use client";

import {
  FileText,
  Save,
  Trash2,
  Upload,
} from "lucide-react";
import { useState } from "react";
import type { SiteProfile } from "@/lib/types";
import { getInitials } from "@/lib/utils";

export function ProfileTab({
  profile,
  onSave,
  onNotify,
}: {
  profile: SiteProfile;
  onSave: (profile: SiteProfile) => Promise<void>;
  onNotify: (msg: string) => void;
}) {
  const [draft, setDraft] = useState<SiteProfile>(structuredClone(profile));
  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [uploadingCv, setUploadingCv] = useState(false);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPhoto(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "profile");
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        onNotify(data.error || "Photo upload failed.");
      } else {
        const updated = { ...draft, profilePhotoUrl: data.url };
        setDraft(updated);
        await onSave(updated);
        onNotify("Profile picture uploaded and saved.");
      }
    } catch {
      onNotify("Photo upload failed.");
    } finally {
      setUploadingPhoto(false);
      e.target.value = "";
    }
  };

  const handleCvUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingCv(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "cv");
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        onNotify(data.error || "CV upload failed.");
      } else {
        const monthYear = new Intl.DateTimeFormat("en-GB", {
          month: "long",
          year: "numeric",
        }).format(new Date());
        const updated = {
          ...draft,
          cvPdfUrl: data.url,
          cvUpdatedLabel: `Updated ${monthYear}`,
        };
        setDraft(updated);
        await onSave(updated);
        onNotify("CV PDF uploaded and linked live on the site.");
      }
    } catch {
      onNotify("CV upload failed.");
    } finally {
      setUploadingCv(false);
      e.target.value = "";
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave(draft);
      onNotify("Profile & external links saved.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-medium text-[var(--ink)]">
            Profile, Assets &amp; Links
          </h2>
          <p className="text-xs text-[var(--ink-muted)]">
            Upload your portrait and CV PDF, and edit your bio and social links.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-4 py-2 text-xs font-medium text-white hover:bg-[var(--accent-hover)] disabled:opacity-60 dark:text-[#111214]"
        >
          <Save className="h-3.5 w-3.5" />
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      {/* Asset Upload Boxes */}
      <div className="grid gap-5 sm:grid-cols-2">
        {/* Profile Picture Upload Box */}
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            Profile Picture Upload Box
          </p>
          <div className="mt-4 flex items-center gap-4">
            {draft.profilePhotoUrl ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={draft.profilePhotoUrl}
                alt={draft.name}
                className="h-16 w-16 rounded-full border border-[var(--border-strong)] object-cover"
              />
            ) : (
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-subtle)] font-serif text-lg font-medium text-[var(--accent)]">
                {getInitials(draft.name)}
              </div>
            )}

            <div className="space-y-2">
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]">
                <Upload className="h-3.5 w-3.5" />
                {uploadingPhoto ? "Uploading..." : "Upload / Replace Photo"}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/avif"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>

              {draft.profilePhotoUrl && (
                <button
                  type="button"
                  onClick={async () => {
                    const updated = { ...draft, profilePhotoUrl: null };
                    setDraft(updated);
                    await onSave(updated);
                    onNotify("Reverted to initials placeholder.");
                  }}
                  className="flex items-center gap-1 text-[11px] text-[var(--ink-muted)] hover:text-[var(--burgundy)]"
                >
                  <Trash2 className="h-3 w-3" />
                  Remove photo (use initials)
                </button>
              )}
            </div>
          </div>
        </div>

        {/* CV PDF Upload Box */}
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
            CV PDF Upload Box
          </p>
          <div className="mt-4 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]">
                <Upload className="h-3.5 w-3.5" />
                {uploadingCv ? "Uploading PDF..." : "Upload / Replace CV PDF"}
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={handleCvUpload}
                  className="hidden"
                />
              </label>

              {draft.cvPdfUrl && (
                <a
                  href={draft.cvPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] hover:underline"
                >
                  <FileText className="h-3.5 w-3.5" />
                  View Current PDF
                </a>
              )}
            </div>

            <div>
              <label className="block text-[11px] text-[var(--ink-muted)]">
                CV Version Label
              </label>
              <input
                type="text"
                value={draft.cvUpdatedLabel}
                onChange={(e) =>
                  setDraft({ ...draft, cvUpdatedLabel: e.target.value })
                }
                placeholder="e.g. Updated December 2026"
                className="mt-1 w-full rounded border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 text-xs text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Identity & Bio */}
      <div className="space-y-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
        <h3 className="font-serif text-lg font-medium text-[var(--ink)]">
          Identity &amp; Positioning
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
              Full Name
            </label>
            <input
              type="text"
              value={draft.name}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
              Location
            </label>
            <input
              type="text"
              value={draft.location}
              onChange={(e) => setDraft({ ...draft, location: e.target.value })}
              className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
              Headline
            </label>
            <input
              type="text"
              value={draft.headline}
              onChange={(e) => setDraft({ ...draft, headline: e.target.value })}
              className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
              Short Bio (Home &amp; CV)
            </label>
            <textarea
              rows={4}
              value={draft.shortBio}
              onChange={(e) => setDraft({ ...draft, shortBio: e.target.value })}
              className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm leading-relaxed text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            />
          </div>
        </div>
      </div>

      {/* Editable External Links Box */}
      <div className="space-y-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
        <div>
          <h3 className="font-serif text-lg font-medium text-[var(--ink)]">
            External Links &amp; Contact Settings
          </h3>
          <p className="text-xs text-[var(--ink-muted)]">
            Any link left blank is automatically hidden from the public site.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
              LinkedIn URL
            </label>
            <input
              type="url"
              value={draft.links.linkedin}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  links: { ...draft.links, linkedin: e.target.value },
                })
              }
              placeholder="https://www.linkedin.com/in/..."
              className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
              GitHub URL
            </label>
            <input
              type="url"
              value={draft.links.github}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  links: { ...draft.links, github: e.target.value },
                })
              }
              placeholder="https://github.com/..."
              className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
              Medium URL
            </label>
            <input
              type="url"
              value={draft.links.medium}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  links: { ...draft.links, medium: e.target.value },
                })
              }
              placeholder="Leave blank to hide"
              className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
              Google Scholar / SSRN URL
            </label>
            <input
              type="url"
              value={draft.links.scholar}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  links: { ...draft.links, scholar: e.target.value },
                })
              }
              placeholder="Leave blank to hide"
              className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
              Facebook URL
            </label>
            <input
              type="url"
              value={draft.links.facebook}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  links: { ...draft.links, facebook: e.target.value },
                })
              }
              placeholder="Leave blank to hide"
              className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
              Email Address (Private unless toggled below)
            </label>
            <input
              type="email"
              value={draft.links.email}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  links: { ...draft.links, email: e.target.value },
                })
              }
              className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
            />
          </div>
        </div>

        <div className="space-y-4 border-t border-[var(--border)] pt-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
                Contact Page Heading
              </label>
              <input
                type="text"
                value={draft.contactHeading ?? "Get in Touch"}
                onChange={(e) =>
                  setDraft({ ...draft, contactHeading: e.target.value })
                }
                placeholder="Get in Touch"
                className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
                Contact Intro Note
              </label>
              <input
                type="text"
                value={
                  draft.contactIntro ??
                  "For research collaborations, fellowship or doctoral inquiries, speaking invitations, or editorial correspondence."
                }
                onChange={(e) =>
                  setDraft({ ...draft, contactIntro: e.target.value })
                }
                className="mt-1 w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-sm text-[var(--ink)] outline-none focus:border-[var(--accent)]"
              />
            </div>
          </div>

          <div className="space-y-2.5">
            <label className="flex items-center gap-2.5 text-sm text-[var(--ink)]">
              <input
                type="checkbox"
                checked={draft.contactFormEnabled}
                onChange={(e) =>
                  setDraft({ ...draft, contactFormEnabled: e.target.checked })
                }
                className="h-4 w-4 accent-[var(--accent)]"
              />
              <span>
                Enable Contact Form on the site (messages delivered to your
                Dashboard Inbox)
              </span>
            </label>

            <label className="flex items-center gap-2.5 text-sm text-[var(--ink)]">
              <input
                type="checkbox"
                checked={draft.showPublicEmail}
                onChange={(e) =>
                  setDraft({ ...draft, showPublicEmail: e.target.checked })
                }
                className="h-4 w-4 accent-[var(--accent)]"
              />
              <span>Display email link publicly (off by default)</span>
            </label>
          </div>
        </div>
      </div>
    </form>
  );
}
