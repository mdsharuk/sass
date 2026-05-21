import { NextRequest, NextResponse } from "next/server";
import demoAuth from "@/data/demo-auth.json";
import { getMenuForRole, RoleKey } from "@/data/roleMenus";

export async function GET(req: NextRequest) {
  const auth = req.headers.get("authorization") || "";
  const token =
    auth.replace("Bearer ", "") || req.cookies.get("accessToken")?.value || "";

  const user = Object.values(demoAuth.users).find(
    (u) => u.accessToken === token,
  );

  if (user) {
    // For demo purposes: Admin -> saas_super_admin, User -> student, default -> company_admin
    let role: RoleKey = "company_admin";
    if (user.email === "admin@local") role = "saas_super_admin";
    else if (user.email === "user@local") role = "student";

    const menus = getMenuForRole(role);
    return NextResponse.json(menus);
  }

  return NextResponse.json([], { status: 401 });
}
