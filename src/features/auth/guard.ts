import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { readSession, SESSION_COOKIE } from "@/lib/session";

export async function getRole() {
  return readSession((await cookies()).get(SESSION_COOKIE)?.value);
}

export async function requireAdmin() {
  const role = await getRole();
  if (!role) redirect("/login");
  if (role !== "admin") redirect("/products");
}
