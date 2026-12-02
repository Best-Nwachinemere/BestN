import crypto from "node:crypto";
import { cookies } from "next/headers";
import { getSupabaseAnon, isSupabaseConfigured } from "./supabase";

const SESSION_COOKIE = "bn_admin_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days

function getSessionSecret(): string {
  return (
    process.env.SESSION_SECRET ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    "local-dev-session-secret-change-in-production"
  );
}

export function getAdminEmail(): string {
  return (process.env.ADMIN_EMAIL || "bestnwachinemere60@gmail.com").toLowerCase();
}

function signPayload(payload: string): string {
  return crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");
}

function createSessionToken(email: string): string {
  const exp = Date.now() + SESSION_TTL_MS;
  const payload = Buffer.from(JSON.stringify({ email, exp })).toString("base64url");
  const sig = signPayload(payload);
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): { email: string } | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expected = signPayload(payload);

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf-8")) as {
      email: string;
      exp: number;
    };
    if (!parsed.email || typeof parsed.exp !== "number") return null;
    if (Date.now() > parsed.exp) return null;
    if (parsed.email.toLowerCase() !== getAdminEmail()) return null;
    return { email: parsed.email };
  } catch {
    return null;
  }
}

export async function isAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  return Boolean(verifySessionToken(token));
}

export async function authenticateOwner(
  email: string,
  password: string
): Promise<{ ok: boolean; error?: string }> {
  const normalizedEmail = email.trim().toLowerCase();
  const ownerEmail = getAdminEmail();

  if (normalizedEmail !== ownerEmail) {
    return { ok: false, error: "Invalid credentials." };
  }

  if (isSupabaseConfigured()) {
    const anon = getSupabaseAnon();
    if (!anon) {
      return {
        ok: false,
        error: "Supabase Auth is not fully configured (missing NEXT_PUBLIC_SUPABASE_ANON_KEY).",
      };
    }
    const { data, error } = await anon.auth.signInWithPassword({
      email: normalizedEmail,
      password,
    });
    if (error || !data.user) {
      return { ok: false, error: "Invalid email or password." };
    }
  } else {
    const expectedPassword = process.env.ADMIN_PASSWORD || "best-admin-2026";
    const a = Buffer.from(password);
    const b = Buffer.from(expectedPassword);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      return { ok: false, error: "Invalid email or password." };
    }
  }

  const token = createSessionToken(normalizedEmail);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
  });

  return { ok: true };
}

export async function clearOwnerSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}
