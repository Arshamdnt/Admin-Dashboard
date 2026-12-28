"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// Demo only: public credentials and an unsigned cookie. Not real authentication.
export async function login(_: string, formData: FormData) {
  if (
    formData.get("email") !== "demo@example.com" ||
    formData.get("password") !== "demo1234"
  ) {
    return "ایمیل یا رمز عبور نادرست است.";
  }
  (await cookies()).set("session", "demo", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });
  redirect("/dashboard");
}

export async function logout() {
  (await cookies()).delete("session");
  redirect("/login");
}
