import { NextResponse } from "next/server";
import { getAdminEmail, isAuthenticated } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase";

export async function GET() {
  const authenticated = await isAuthenticated();
  return NextResponse.json({
    authenticated,
    storageMode: isSupabaseConfigured() ? "supabase" : "local",
    ownerEmail: authenticated ? getAdminEmail() : undefined,
  });
}
