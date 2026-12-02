import { NextResponse } from "next/server";
import { authenticateOwner } from "@/lib/auth";

const failedAttempts = new Map<string, number[]>();
const WINDOW_MS = 1000 * 60 * 15; // 15 minutes
const MAX_FAILED = 8;

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    const now = Date.now();
    const recent = (failedAttempts.get(ip) ?? []).filter(
      (ts) => now - ts < WINDOW_MS
    );

    if (recent.length >= MAX_FAILED) {
      return NextResponse.json(
        { error: "Too many sign-in attempts. Please wait 15 minutes." },
        { status: 429 }
      );
    }

    const body = (await request.json()) as { email?: string; password?: string };
    const email = body.email ?? "";
    const password = body.password ?? "";

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    const result = await authenticateOwner(email, password);
    if (!result.ok) {
      failedAttempts.set(ip, [...recent, now]);
      return NextResponse.json({ error: result.error }, { status: 401 });
    }

    failedAttempts.delete(ip);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
