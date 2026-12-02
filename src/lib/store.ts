import fs from "node:fs/promises";
import path from "node:path";
import { INITIAL_SEED_DATA } from "./seed";
import { getSupabaseAdmin, isSupabaseConfigured } from "./supabase";
import type {
  ContactMessage,
  CvData,
  Essay,
  ResearchInterest,
  ResearchOutput,
  SiteDatabase,
  SiteProfile,
  TrajectoryData,
} from "./types";

const LOCAL_DB_PATH = path.join(process.cwd(), "data", "db.json");
const LOCAL_UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");
const SUPABASE_BUCKET = "site-assets";

async function readLocalDb(): Promise<SiteDatabase> {
  try {
    const raw = await fs.readFile(LOCAL_DB_PATH, "utf-8");
    const parsed = JSON.parse(raw) as Partial<SiteDatabase>;
    return {
      profile: {
        ...INITIAL_SEED_DATA.profile,
        ...(parsed.profile ?? {}),
        links: {
          ...INITIAL_SEED_DATA.profile.links,
          ...(parsed.profile?.links ?? {}),
        },
      },
      researchInterests: parsed.researchInterests ?? INITIAL_SEED_DATA.researchInterests,
      researchOutputs: parsed.researchOutputs ?? INITIAL_SEED_DATA.researchOutputs,
      trajectory: parsed.trajectory ?? INITIAL_SEED_DATA.trajectory,
      cv: parsed.cv ?? INITIAL_SEED_DATA.cv,
      essays: parsed.essays ?? INITIAL_SEED_DATA.essays,
      messages: parsed.messages ?? INITIAL_SEED_DATA.messages,
    };
  } catch {
    await writeLocalDb(INITIAL_SEED_DATA);
    return structuredClone(INITIAL_SEED_DATA);
  }
}

async function writeLocalDb(db: SiteDatabase): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_DB_PATH), { recursive: true });
  await fs.writeFile(LOCAL_DB_PATH, JSON.stringify(db, null, 2), "utf-8");
}

async function readSupabaseSection<T>(key: string, fallback: T): Promise<T> {
  const supabase = getSupabaseAdmin();
  if (!supabase) return fallback;

  const { data, error } = await supabase
    .from("site_sections")
    .select("content")
    .eq("key", key)
    .maybeSingle();

  if (error) {
    console.error(`[supabase] Error reading section ${key}:`, error.message);
    return fallback;
  }

  if (!data) {
    await supabase
      .from("site_sections")
      .upsert({ key, content: fallback, updated_at: new Date().toISOString() });
    return fallback;
  }

  return data.content as T;
}

async function writeSupabaseSection<T>(key: string, content: T): Promise<void> {
  const supabase = getSupabaseAdmin();
  if (!supabase) return;

  const { error } = await supabase
    .from("site_sections")
    .upsert({ key, content, updated_at: new Date().toISOString() });

  if (error) {
    throw new Error(`Failed to save ${key} to Supabase: ${error.message}`);
  }
}

export async function getSiteData(): Promise<SiteDatabase> {
  if (!isSupabaseConfigured()) {
    return readLocalDb();
  }

  const supabase = getSupabaseAdmin()!;
  const [profile, researchInterests, researchOutputs, trajectory, cv] =
    await Promise.all([
      readSupabaseSection<SiteProfile>("profile", INITIAL_SEED_DATA.profile),
      readSupabaseSection<ResearchInterest[]>(
        "researchInterests",
        INITIAL_SEED_DATA.researchInterests
      ),
      readSupabaseSection<ResearchOutput[]>(
        "researchOutputs",
        INITIAL_SEED_DATA.researchOutputs
      ),
      readSupabaseSection<TrajectoryData>(
        "trajectory",
        INITIAL_SEED_DATA.trajectory
      ),
      readSupabaseSection<CvData>("cv", INITIAL_SEED_DATA.cv),
    ]);

  const { data: essayRows, error: essayErr } = await supabase
    .from("essays")
    .select("*")
    .order("updated_at", { ascending: false });

  let essays: Essay[] = [];
  if (essayErr) {
    console.error("[supabase] Error loading essays:", essayErr.message);
    essays = INITIAL_SEED_DATA.essays;
  } else if (!essayRows || essayRows.length === 0) {
    const { data: seededFlag } = await supabase
      .from("site_sections")
      .select("content")
      .eq("key", "_essaysSeeded")
      .maybeSingle();
    if (!seededFlag) {
      for (const essay of INITIAL_SEED_DATA.essays) {
        await saveEssay(essay);
      }
      await writeSupabaseSection("_essaysSeeded", true);
      essays = INITIAL_SEED_DATA.essays;
    }
  } else {
    essays = essayRows.map((row) => ({
      id: row.id,
      slug: row.slug,
      title: row.title,
      subtitle: row.subtitle ?? "",
      excerpt: row.excerpt ?? "",
      content: row.content ?? "",
      topic: row.topic ?? "AI Governance",
      tags: Array.isArray(row.tags) ? row.tags : [],
      status: row.status === "published" ? "published" : "draft",
      publishedAt: row.published_at ?? null,
      updatedAt: row.updated_at ?? new Date().toISOString(),
      originallyPublishedNote: row.originally_published_note ?? "",
      originallyPublishedUrl: row.originally_published_url ?? "",
      furtherReading: Array.isArray(row.further_reading) ? row.further_reading : [],
    }));
  }

  const { data: msgRows } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false });

  const messages: ContactMessage[] = (msgRows ?? []).map((row) => ({
    id: row.id,
    name: row.name,
    email: row.email,
    organization: row.organization ?? "",
    subject: row.subject ?? "",
    message: row.message,
    createdAt: row.created_at,
    read: Boolean(row.read),
  }));

  return {
    profile,
    researchInterests,
    researchOutputs,
    trajectory,
    cv,
    essays,
    messages,
  };
}

export async function saveProfile(profile: SiteProfile): Promise<SiteProfile> {
  if (!isSupabaseConfigured()) {
    const db = await readLocalDb();
    db.profile = profile;
    await writeLocalDb(db);
    return profile;
  }
  await writeSupabaseSection("profile", profile);
  return profile;
}

export async function saveResearchInterests(
  items: ResearchInterest[]
): Promise<ResearchInterest[]> {
  const ordered = items.map((item, idx) => ({ ...item, sortOrder: idx }));
  if (!isSupabaseConfigured()) {
    const db = await readLocalDb();
    db.researchInterests = ordered;
    await writeLocalDb(db);
    return ordered;
  }
  await writeSupabaseSection("researchInterests", ordered);
  return ordered;
}

export async function saveResearchOutputs(
  items: ResearchOutput[]
): Promise<ResearchOutput[]> {
  const ordered = items.map((item, idx) => ({ ...item, sortOrder: idx }));
  if (!isSupabaseConfigured()) {
    const db = await readLocalDb();
    db.researchOutputs = ordered;
    await writeLocalDb(db);
    return ordered;
  }
  await writeSupabaseSection("researchOutputs", ordered);
  return ordered;
}

export async function saveTrajectory(
  trajectory: TrajectoryData
): Promise<TrajectoryData> {
  const normalized: TrajectoryData = {
    ...trajectory,
    phases: trajectory.phases.map((p, idx) => ({ ...p, sortOrder: idx })),
  };
  if (!isSupabaseConfigured()) {
    const db = await readLocalDb();
    db.trajectory = normalized;
    await writeLocalDb(db);
    return normalized;
  }
  await writeSupabaseSection("trajectory", normalized);
  return normalized;
}

export async function saveCv(cv: CvData): Promise<CvData> {
  const normalized: CvData = {
    education: cv.education.map((e, i) => ({ ...e, sortOrder: i })),
    experience: cv.experience.map((e, i) => ({ ...e, sortOrder: i })),
    methods: cv.methods.map((m, i) => ({ ...m, sortOrder: i })),
    languages: cv.languages.map((l, i) => ({ ...l, sortOrder: i })),
  };
  if (!isSupabaseConfigured()) {
    const db = await readLocalDb();
    db.cv = normalized;
    await writeLocalDb(db);
    return normalized;
  }
  await writeSupabaseSection("cv", normalized);
  return normalized;
}

export async function saveEssay(essay: Essay): Promise<Essay> {
  const now = new Date().toISOString();
  const normalized: Essay = {
    ...essay,
    updatedAt: now,
    publishedAt:
      essay.status === "published" ? essay.publishedAt || now : essay.publishedAt,
  };

  if (!isSupabaseConfigured()) {
    const db = await readLocalDb();
    const idx = db.essays.findIndex((e) => e.id === normalized.id);
    if (idx >= 0) {
      db.essays[idx] = normalized;
    } else {
      db.essays.unshift(normalized);
    }
    await writeLocalDb(db);
    return normalized;
  }

  const supabase = getSupabaseAdmin()!;
  const { error } = await supabase.from("essays").upsert({
    id: normalized.id,
    slug: normalized.slug,
    title: normalized.title,
    subtitle: normalized.subtitle,
    excerpt: normalized.excerpt,
    content: normalized.content,
    topic: normalized.topic,
    tags: normalized.tags,
    status: normalized.status,
    published_at: normalized.publishedAt,
    updated_at: normalized.updatedAt,
    originally_published_note: normalized.originallyPublishedNote,
    originally_published_url: normalized.originallyPublishedUrl,
    further_reading: normalized.furtherReading,
  });

  if (error) {
    throw new Error(`Failed to save essay: ${error.message}`);
  }
  return normalized;
}

export async function deleteEssay(id: string): Promise<void> {
  if (!isSupabaseConfigured()) {
    const db = await readLocalDb();
    db.essays = db.essays.filter((e) => e.id !== id);
    await writeLocalDb(db);
    return;
  }

  const supabase = getSupabaseAdmin()!;
  const { error } = await supabase.from("essays").delete().eq("id", id);
  if (error) {
    throw new Error(`Failed to delete essay: ${error.message}`);
  }
}

export async function addContactMessage(
  msg: ContactMessage
): Promise<ContactMessage> {
  if (!isSupabaseConfigured()) {
    const db = await readLocalDb();
    db.messages.unshift(msg);
    await writeLocalDb(db);
    return msg;
  }

  const supabase = getSupabaseAdmin()!;
  const { error } = await supabase.from("contact_messages").insert({
    id: msg.id,
    name: msg.name,
    email: msg.email,
    organization: msg.organization,
    subject: msg.subject,
    message: msg.message,
    created_at: msg.createdAt,
    read: msg.read,
  });

  if (error) {
    throw new Error(`Failed to store message: ${error.message}`);
  }
  return msg;
}

export async function markMessageRead(id: string, read: boolean): Promise<void> {
  if (!isSupabaseConfigured()) {
    const db = await readLocalDb();
    const target = db.messages.find((m) => m.id === id);
    if (target) {
      target.read = read;
      await writeLocalDb(db);
    }
    return;
  }

  const supabase = getSupabaseAdmin()!;
  await supabase.from("contact_messages").update({ read }).eq("id", id);
}

export async function deleteContactMessage(id: string): Promise<void> {
  if (!isSupabaseConfigured()) {
    const db = await readLocalDb();
    db.messages = db.messages.filter((m) => m.id !== id);
    await writeLocalDb(db);
    return;
  }

  const supabase = getSupabaseAdmin()!;
  await supabase.from("contact_messages").delete().eq("id", id);
}

export async function uploadAsset(
  buffer: Buffer,
  filename: string,
  contentType: string,
  folder: "profile" | "cv" | "media"
): Promise<string> {
  const safeName = filename
    .toLowerCase()
    .replace(/[^a-z0-9.\-_]/g, "-")
    .replace(/-+/g, "-");
  const uniqueName = `${Date.now()}-${safeName}`;
  const objectPath = `${folder}/${uniqueName}`;

  if (!isSupabaseConfigured()) {
    const targetDir = path.join(LOCAL_UPLOADS_DIR, folder);
    await fs.mkdir(targetDir, { recursive: true });
    await fs.writeFile(path.join(targetDir, uniqueName), buffer);
    return `/uploads/${objectPath}`;
  }

  const supabase = getSupabaseAdmin()!;
  const { error } = await supabase.storage
    .from(SUPABASE_BUCKET)
    .upload(objectPath, buffer, {
      contentType,
      upsert: true,
    });

  if (error) {
    throw new Error(`Supabase Storage upload failed: ${error.message}`);
  }

  const { data } = supabase.storage
    .from(SUPABASE_BUCKET)
    .getPublicUrl(objectPath);

  return data.publicUrl;
}
