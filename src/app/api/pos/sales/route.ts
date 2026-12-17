import { NextResponse } from "next/server";
import { hasPosPermission } from "@/lib/posRoles";

// TODO: apne auth.ts se asli user lo
async function getCurrentUser(): Promise<{ id: string; role: string } | null> {
  return null;
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!hasPosPermission(user.role, "pos:sell")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  // TODO: validate body (src/lib/validations mein schema banao) aur DB mein sale save karo
  return NextResponse.json({ ok: true, sale: body }, { status: 201 });
}
