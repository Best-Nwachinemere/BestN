import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { deleteContactMessage, markMessageRead } from "@/lib/store";

export async function PATCH(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = (await request.json()) as { id?: string; read?: boolean };
  if (!body.id) {
    return NextResponse.json({ error: "Missing message id" }, { status: 400 });
  }
  await markMessageRead(body.id, Boolean(body.read));
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing message id" }, { status: 400 });
  }
  await deleteContactMessage(id);
  return NextResponse.json({ ok: true });
}
