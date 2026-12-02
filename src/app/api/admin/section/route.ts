import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import {
  saveCv,
  saveProfile,
  saveResearchInterests,
  saveResearchOutputs,
  saveTrajectory,
} from "@/lib/store";
import type {
  CvData,
  ResearchInterest,
  ResearchOutput,
  SiteProfile,
  TrajectoryData,
} from "@/lib/types";

export async function PUT(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as { section?: string; data?: unknown };
    const { section, data } = body;

    switch (section) {
      case "profile":
        await saveProfile(data as SiteProfile);
        break;
      case "researchInterests":
        await saveResearchInterests(data as ResearchInterest[]);
        break;
      case "researchOutputs":
        await saveResearchOutputs(data as ResearchOutput[]);
        break;
      case "trajectory":
        await saveTrajectory(data as TrajectoryData);
        break;
      case "cv":
        await saveCv(data as CvData);
        break;
      default:
        return NextResponse.json({ error: "Unknown section" }, { status: 400 });
    }

    revalidatePath("/");
    revalidatePath("/research");
    revalidatePath("/trajectory");
    revalidatePath("/cv");
    revalidatePath("/contact");

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save section" },
      { status: 500 }
    );
  }
}
