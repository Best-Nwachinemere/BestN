import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { uploadAsset } from "@/lib/store";

const MAX_BYTES = 12 * 1024 * 1024; // 12MB

const ALLOWED_BY_FOLDER: Record<"profile" | "cv" | "media", string[]> = {
  profile: ["image/jpeg", "image/png", "image/webp", "image/avif"],
  cv: ["application/pdf"],
  media: [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/gif",
    "image/avif",
    "application/pdf",
  ],
};

function matchesMagicBytes(buf: Buffer, mime: string): boolean {
  if (buf.length < 12) return false;
  switch (mime) {
    case "application/pdf":
      return buf.subarray(0, 5).toString("ascii") === "%PDF-";
    case "image/png":
      return (
        buf[0] === 0x89 &&
        buf[1] === 0x50 &&
        buf[2] === 0x4e &&
        buf[3] === 0x47
      );
    case "image/jpeg":
      return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
    case "image/gif":
      return (
        buf.subarray(0, 6).toString("ascii") === "GIF87a" ||
        buf.subarray(0, 6).toString("ascii") === "GIF89a"
      );
    case "image/webp":
      return (
        buf.subarray(0, 4).toString("ascii") === "RIFF" &&
        buf.subarray(8, 12).toString("ascii") === "WEBP"
      );
    case "image/avif":
      return buf.subarray(4, 8).toString("ascii") === "ftyp";
    default:
      return false;
  }
}

export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const folderRaw = String(formData.get("folder") || "media");
    const folder =
      folderRaw === "profile" || folderRaw === "cv" ? folderRaw : "media";

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file provided." }, { status: 400 });
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "File exceeds the 12 MB size limit." },
        { status: 400 }
      );
    }

    const allowed = ALLOWED_BY_FOLDER[folder];
    if (!allowed.includes(file.type)) {
      return NextResponse.json(
        {
          error:
            folder === "cv"
              ? "Please upload a PDF file for your CV."
              : "Unsupported file type.",
        },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    if (!matchesMagicBytes(buffer, file.type)) {
      return NextResponse.json(
        { error: "File contents do not match the declared file type." },
        { status: 400 }
      );
    }

    const url = await uploadAsset(buffer, file.name, file.type, folder);

    return NextResponse.json({ url, filename: file.name });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Upload failed" },
      { status: 500 }
    );
  }
}
