import { NextRequest, NextResponse } from "next/server";
import demoAuth from "@/data/demo-auth.json";

export async function POST(req: NextRequest) {
  const refresh = req.cookies.get("refreshToken")?.value;
  const user = Object.values(demoAuth.users).find(
    (u) => u.refreshToken === refresh,
  );
  if (user) {
    const res = NextResponse.json({ accessToken: user.accessToken });
    res.cookies.set("accessToken", user.accessToken, {
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
      sameSite: "lax",
    });
    return res;
  }
  return NextResponse.json({ message: "Invalid refresh" }, { status: 401 });
}
