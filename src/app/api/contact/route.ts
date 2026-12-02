import { NextResponse } from "next/server";
import { addContactMessage } from "@/lib/store";
import { generateId } from "@/lib/utils";

const recentSubmissions = new Map<string, number[]>();
const WINDOW_MS = 1000 * 60 * 15; // 15 minutes
const MAX_PER_WINDOW = 5;

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
    const now = Date.now();
    const prev = (recentSubmissions.get(ip) ?? []).filter(
      (ts) => now - ts < WINDOW_MS
    );
    if (prev.length >= MAX_PER_WINDOW) {
      return NextResponse.json(
        { error: "Too many messages sent recently. Please try again later." },
        { status: 429 }
      );
    }

    const body = (await request.json()) as {
      name?: string;
      email?: string;
      organization?: string;
      subject?: string;
      message?: string;
      website?: string; // honeypot
    };

    // Silently accept honeypot traps without storing
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const organization = (body.organization ?? "").trim();
    const subject = (body.subject ?? "").trim();
    const message = (body.message ?? "").trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (message.length > 5000) {
      return NextResponse.json(
        { error: "Message is too long (maximum 5,000 characters)." },
        { status: 400 }
      );
    }

    await addContactMessage({
      id: generateId("msg"),
      name,
      email,
      organization,
      subject,
      message,
      createdAt: new Date().toISOString(),
      read: false,
    });

    recentSubmissions.set(ip, [...prev, now]);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Could not send message. Please try again." },
      { status: 500 }
    );
  }
}
