import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const auth = req.headers.get("authorization") || "";
  const token =
    auth.replace("Bearer ", "") || req.cookies.get("accessToken")?.value || "";
  if (["admin-access-token", "user-access-token"].includes(token)) {
    return NextResponse.json({ valid: true });
  }
  return NextResponse.json({ valid: false }, { status: 401 });
}
