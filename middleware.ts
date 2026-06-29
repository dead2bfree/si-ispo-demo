import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth";
import { canAccess, getDefaultPortal, type RouteGroup } from "@/lib/rbac-matrix";

const PUBLIC_PATHS = ["/login", "/daftar", "/", "/publik", "/api/auth"];

function getRouteGroup(pathname: string): RouteGroup | null {
  if (pathname.startsWith("/pelaku-usaha")) return "pelaku-usaha";
  if (pathname.startsWith("/lembaga-sertifikasi")) return "lembaga-sertifikasi";
  if (pathname.startsWith("/auditor")) return "auditor";
  if (pathname.startsWith("/komite")) return "komite";
  if (pathname.startsWith("/admin")) return "admin";
  return null;
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (PUBLIC_PATHS.some((p) => pathname === p || pathname.startsWith(p + "/"))) {
    return NextResponse.next();
  }

  const group = getRouteGroup(pathname);
  if (!group) return NextResponse.next();

  const token = req.cookies.get("si_ispo_token")?.value;
  if (!token) {
    const loginUrl = req.nextUrl.clone();
    loginUrl.pathname = "/login";
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  const payload = await verifyToken(token);
  if (!payload) {
    const loginUrl = req.nextUrl.clone();
    loginUrl.pathname = "/login";
    loginUrl.searchParams.set("redirect", pathname);
    const res = NextResponse.redirect(loginUrl);
    res.cookies.delete("si_ispo_token");
    return res;
  }

  if (!canAccess(payload.role, group)) {
    const forbiddenUrl = req.nextUrl.clone();
    forbiddenUrl.pathname = "/akses-ditolak";
    forbiddenUrl.searchParams.set("role", payload.role);
    forbiddenUrl.searchParams.set("target", pathname);
    return NextResponse.redirect(forbiddenUrl);
  }

  const requestHeaders = new Headers(req.headers);
  requestHeaders.set("x-user-id", payload.sub);
  requestHeaders.set("x-user-role", payload.role);
  requestHeaders.set("x-user-name", payload.name);

  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|fonts|images).*)",
  ],
};
