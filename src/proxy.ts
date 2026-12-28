import { readSession, SESSION_COOKIE } from "@/lib/session";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  const signedIn =
    (await readSession(request.cookies.get(SESSION_COOKIE)?.value)) !== null;
  const onLogin = request.nextUrl.pathname === "/login";
  if (!signedIn && !onLogin) return NextResponse.redirect(new URL("/login", request.url));
  if (signedIn && onLogin)
    return NextResponse.redirect(new URL("/dashboard", request.url));
  return NextResponse.next();
}

export const config = { matcher: ["/((?!_next|favicon.ico).*)"] };
