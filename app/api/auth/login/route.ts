import { NextRequest, NextResponse } from "next/server";
import { MOCK_USERS } from "@/lib/mock-data";
import { signToken } from "@/lib/auth";
import { getDefaultPortal } from "@/lib/rbac-matrix";

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();

  const user = MOCK_USERS.find(
    (u) => u.email.toLowerCase() === email?.toLowerCase() && u.password === password
  );

  if (!user) {
    return NextResponse.json(
      { message: "Email atau kata sandi salah." },
      { status: 401 }
    );
  }

  const token = await signToken({
    sub: user.id,
    role: user.role,
    name: user.name,
    email: user.email,
  });

  const defaultPortal = getDefaultPortal(user.role);

  const res = NextResponse.json({ ok: true, defaultPortal });
  res.cookies.set("si_ispo_token", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 8,
    path: "/",
  });

  return res;
}
