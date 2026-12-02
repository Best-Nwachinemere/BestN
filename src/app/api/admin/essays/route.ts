import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { deleteEssay, getSiteData, saveEssay } from "@/lib/store";
import type { Essay } from "@/lib/types";
import { generateId, slugify } from "@/lib/utils";

export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<Essay>;
    const title = (body.title || "Untitled Essay").trim();
    const id = body.id || generateId("essay");

    const db = await getSiteData();
    let slug = slugify(body.slug || title) || id;

    // Ensure unique slug among other essays
    const conflict = db.essays.find((e) => e.slug === slug && e.id !== id);
    if (conflict) {
      slug = `${slug}-${Date.now().toString(36).slice(-4)}`;
    }

    const existing = db.essays.find((e) => e.id === id);
    const status = body.status === "published" ? "published" : "draft";

    const essay: Essay = {
      id,
      slug,
      title,
      subtitle: (body.subtitle ?? "").trim(),
      excerpt: (body.excerpt ?? "").trim(),
      content: body.content ?? "",
      topic: (body.topic ?? "AI Governance").trim() || "AI Governance",
      tags: Array.isArray(body.tags)
        ? body.tags.map((t) => t.trim()).filter(Boolean)
        : [],
      status,
      publishedAt:
        status === "published"
          ? body.publishedAt || existing?.publishedAt || new Date().toISOString()
          : existing?.publishedAt ?? null,
      updatedAt: new Date().toISOString(),
      originallyPublishedNote: (body.originallyPublishedNote ?? "").trim(),
      originallyPublishedUrl: (body.originallyPublishedUrl ?? "").trim(),
      furtherReading: Array.isArray(body.furtherReading)
        ? body.furtherReading
        : [],
    };

    const saved = await saveEssay(essay);
    revalidatePath("/");
    revalidatePath(`/essays/${saved.slug}`);

    return NextResponse.json({ essay: saved });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save essay" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing essay id" }, { status: 400 });
  }

  try {
    await deleteEssay(id);
    revalidatePath("/");
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to delete essay" },
      { status: 500 }
    );
  }
}
