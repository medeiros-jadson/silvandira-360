import { NextResponse, type NextRequest } from "next/server";
import { navigationItems } from "@/config/navigation";
import { ROLES, type Role } from "@/types/auth";

const ROLE_COOKIE = "silvandira-role";

function readRole(request: NextRequest): Role | null {
  const role = request.cookies.get(ROLE_COOKIE)?.value;
  return ROLES.includes(role as Role) ? (role as Role) : null;
}

function getFirstAllowedPath(role: Role) {
  return navigationItems.find((item) => item.allowedRoles.includes(role))?.href ?? "/dashboard";
}

function findRoute(pathname: string) {
  return navigationItems.find((item) => pathname === item.href || pathname.startsWith(`${item.href}/`));
}

export function middleware(request: NextRequest) {
  const role = readRole(request);
  const { pathname } = request.nextUrl;

  if (pathname === "/login") {
    if (role) {
      return NextResponse.redirect(new URL(getFirstAllowedPath(role), request.url));
    }

    return NextResponse.next();
  }

  if (pathname === "/") {
    return NextResponse.redirect(new URL(role ? getFirstAllowedPath(role) : "/login", request.url));
  }

  const route = findRoute(pathname);

  if (!route) {
    return NextResponse.next();
  }

  if (!role) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (!route.allowedRoles.includes(role)) {
    return NextResponse.redirect(new URL(getFirstAllowedPath(role), request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"]
};
