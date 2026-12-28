import { jwtVerify, SignJWT } from "jose";

export type Role = "admin" | "viewer";
export const SESSION_COOKIE = "session";

function secret() {
  const value = process.env.AUTH_SECRET;
  if (!value && process.env.NODE_ENV === "production")
    throw new Error("AUTH_SECRET is not set");
  return new TextEncoder().encode(value ?? "development-only-secret-change-me-please");
}

export function createSession(role: Role) {
  return new SignJWT({ role })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("8h")
    .sign(secret());
}

export async function readSession(token: string | undefined): Promise<Role | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret(), { algorithms: ["HS256"] });
    return payload.role === "admin" || payload.role === "viewer" ? payload.role : null;
  } catch {
    return null;
  }
}
