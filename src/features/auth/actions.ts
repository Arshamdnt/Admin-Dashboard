"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createSession, SESSION_COOKIE, type Role } from "@/lib/session";

function findRole(email: string, password: string): Role | null {
  if (email === "demo@example.com" && password === "demo1234") return "viewer";
  const admin = process.env.ADMIN_PASSWORD;
  return admin && email === "admin@example.com" && password === admin ? "admin" : null;
}

export async function login(_: string, formData: FormData) {
  const role = findRole(String(formData.get("email")), String(formData.get("password")));
  if (!role) return "ایمیل یا رمز عبور نادرست است.";
  (await cookies()).set(SESSION_COOKIE, await createSession(role), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 8 * 60 * 60,
  });
  redirect("/dashboard");
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/login");
}
