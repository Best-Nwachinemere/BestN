import type { Metadata } from "next";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { getAdminEmail, isAuthenticated } from "@/lib/auth";
import { getSiteData } from "@/lib/store";
import { isSupabaseConfigured } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Owner Dashboard",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authed = await isAuthenticated();
  const storageMode = isSupabaseConfigured() ? "supabase" : "local";

  if (!authed) {
    return <AdminLogin storageMode={storageMode} />;
  }

  const data = await getSiteData();

  return (
    <AdminDashboard
      initialData={data}
      storageMode={storageMode}
      ownerEmail={getAdminEmail()}
    />
  );
}
