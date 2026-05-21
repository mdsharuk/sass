import { NextRequest, NextResponse } from "next/server";
import demoAuth from "@/data/demo-auth.json";

export async function GET(req: NextRequest) {
  const auth = req.headers.get("authorization") || "";
  const token =
    auth.replace("Bearer ", "") || req.cookies.get("accessToken")?.value || "";
  const profile = Object.values(demoAuth.users).find(
    (u) => u.accessToken === token,
  );
  if (profile) return NextResponse.json(profile);
  return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
}
