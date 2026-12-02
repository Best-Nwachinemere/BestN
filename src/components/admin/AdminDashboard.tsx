"use client";

import {
  BookOpen,
  Compass,
  FileText,
  FlaskConical,
  Inbox,
  Layers,
  LogOut,
  User,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { SiteDatabase } from "@/lib/types";
import { CvTab } from "./CvTab";
import { EssaysTab } from "./EssaysTab";
import { InboxTab } from "./InboxTab";
import { InterestsTab } from "./InterestsTab";
import { ProfileTab } from "./ProfileTab";
import { ResearchTab } from "./ResearchTab";
import { TrajectoryTab } from "./TrajectoryTab";

type TabKey =
  | "essays"
  | "profile"
  | "interests"
  | "research"
  | "trajectory"
  | "cv"
  | "inbox";

export function AdminDashboard({
  initialData,
  storageMode,
  ownerEmail,
}: {
  initialData: SiteDatabase;
  storageMode: "supabase" | "local";
  ownerEmail: string;
}) {
  const router = useRouter();
  const [data, setData] = useState<SiteDatabase>(initialData);
  const [activeTab, setActiveTab] = useState<TabKey>("essays");
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  const saveSection = async <K extends keyof SiteDatabase>(
    section: K,
    value: SiteDatabase[K]
  ) => {
    const res = await fetch("/api/admin/section", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ section, data: value }),
    });
    if (!res.ok) {
      const err = (await res.json()) as { error?: string };
      notify(err.error || "Failed to save changes.");
      throw new Error(err.error || "Failed");
    }
    setData((prev) => ({ ...prev, [section]: value }));
    router.refresh();
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.refresh();
  };

  const unreadCount = data.messages.filter((m) => !m.read).length;

  const tabs: { key: TabKey; label: string; icon: React.ReactNode; badge?: number }[] = [
    {
      key: "essays",
      label: "Essays & Drafts",
      icon: <BookOpen className="h-3.5 w-3.5" />,
      badge: data.essays.length,
    },
    {
      key: "profile",
      label: "Profile & Assets",
      icon: <User className="h-3.5 w-3.5" />,
    },
    {
      key: "interests",
      label: "Interests",
      icon: <Layers className="h-3.5 w-3.5" />,
    },
    {
      key: "research",
      label: "Research & Outputs",
      icon: <FlaskConical className="h-3.5 w-3.5" />,
    },
    {
      key: "trajectory",
      label: "Trajectory",
      icon: <Compass className="h-3.5 w-3.5" />,
    },
    {
      key: "cv",
      label: "CV Sections",
      icon: <FileText className="h-3.5 w-3.5" />,
    },
    {
      key: "inbox",
      label: "Inbox",
      icon: <Inbox className="h-3.5 w-3.5" />,
      badge: unreadCount > 0 ? unreadCount : undefined,
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
            Private Owner Dashboard ·{" "}
            {storageMode === "supabase" ? "Supabase Live" : "Local Persistence"}
          </p>
          <h1 className="mt-1 font-serif text-3xl font-medium text-[var(--ink)]">
            Site Control Center
          </h1>
          <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
            Signed in as {ownerEmail}
          </p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </button>
      </div>

      {/* Status Toast */}
      {toast && (
        <div
          role="status"
          className="mt-4 rounded-md border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-4 py-2.5 text-xs font-medium text-[var(--accent)]"
        >
          {toast}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="mt-6 flex flex-wrap gap-1.5 border-b border-[var(--border)] pb-4">
        {tabs.map((tab) => {
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-xs font-medium transition-colors ${
                active
                  ? "bg-[var(--accent)] text-white dark:text-[#111214]"
                  : "border border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:text-[var(--ink)]"
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span
                  className={`rounded-full px-1.5 py-0.2 font-mono text-[10px] ${
                    active
                      ? "bg-white/20 text-white dark:bg-black/20 dark:text-[#111214]"
                      : "bg-[var(--surface-subtle)] text-[var(--ink-muted)]"
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Active Tab Content */}
      <div className="pt-8">
        {activeTab === "essays" && (
          <EssaysTab
            essays={data.essays}
            onChange={(essays) => setData((prev) => ({ ...prev, essays }))}
            onNotify={notify}
          />
        )}
        {activeTab === "profile" && (
          <ProfileTab
            profile={data.profile}
            onSave={(profile) => saveSection("profile", profile)}
            onNotify={notify}
          />
        )}
        {activeTab === "interests" && (
          <InterestsTab
            interests={data.researchInterests}
            onSave={(items) => saveSection("researchInterests", items)}
            onNotify={notify}
          />
        )}
        {activeTab === "research" && (
          <ResearchTab
            outputs={data.researchOutputs}
            onSave={(items) => saveSection("researchOutputs", items)}
            onNotify={notify}
          />
        )}
        {activeTab === "trajectory" && (
          <TrajectoryTab
            trajectory={data.trajectory}
            onSave={(t) => saveSection("trajectory", t)}
            onNotify={notify}
          />
        )}
        {activeTab === "cv" && (
          <CvTab
            cv={data.cv}
            onSave={(cv) => saveSection("cv", cv)}
            onNotify={notify}
          />
        )}
        {activeTab === "inbox" && (
          <InboxTab
            messages={data.messages}
            onChange={(messages) => setData((prev) => ({ ...prev, messages }))}
            onNotify={notify}
          />
        )}
      </div>
    </div>
  );
}
