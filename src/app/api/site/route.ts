import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { getSiteData } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  const [data, authed] = await Promise.all([getSiteData(), isAuthenticated()]);

  if (authed) {
    return NextResponse.json(data);
  }

  return NextResponse.json({
    profile: {
      ...data.profile,
      links: {
        ...data.profile.links,
        email: data.profile.showPublicEmail ? data.profile.links.email : "",
      },
    },
    researchInterests: data.researchInterests,
    researchOutputs: data.researchOutputs,
    trajectory: data.trajectory,
    cv: data.cv,
    essays: data.essays.filter((e) => e.status === "published"),
    messages: [],
  });
}
