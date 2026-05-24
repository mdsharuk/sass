import { NextRequest, NextResponse } from "next/server";
import demoAuth from "@/data/demo-auth.json";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { email, password } = body ?? {};

  const u = demoAuth.users[email as keyof typeof demoAuth.users];
  if (u && password === u.password) {
    const res = NextResponse.json({
      accessToken: u.accessToken,
      user: {
        id: u.id,
        name: u.name,
        email: u.email,
        permissions: u.permissions,
      },
    });
    res.cookies.set("accessToken", u.accessToken, {
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
      sameSite: "lax",
    });
    res.cookies.set("refreshToken", u.refreshToken, {
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
      sameSite: "lax",
    });
    return res;
  }

  return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
}
