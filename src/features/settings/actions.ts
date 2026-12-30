"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { z } from "zod";
import { requireAdmin } from "@/features/auth/guard";
import { resetDemoData, saveSettings } from "@/server/settings";
import { PAGE_SIZES, PAGE_SIZE_COOKIE } from "./page-size";

const storeSchema = z.object({
  name: z.string().trim().min(2, "نام فروشگاه را وارد کنید").max(60),
  phone: z.string().trim().max(20, "تلفن طولانی است"),
  address: z.string().trim().max(200, "نشانی طولانی است"),
  lowStock: z.coerce
    .number()
    .int("عدد صحیح وارد کنید")
    .min(1, "حداقل ۱")
    .max(1000, "حداکثر ۱۰۰۰"),
});

export async function saveStore(formData: FormData) {
  await requireAdmin();
  const parsed = storeSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return parsed.error.issues[0]?.message ?? "ورودی نامعتبر است";
  await saveSettings(parsed.data);
  revalidatePath("/", "layout");
  return "";
}

// A personal preference, so viewers may change it too
export async function setPageSize(formData: FormData) {
  const size = Number(formData.get("size"));
  if (!PAGE_SIZES.some((value) => value === size)) return;
  (await cookies()).set(PAGE_SIZE_COOKIE, String(size), {
    path: "/",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 365,
  });
  revalidatePath("/", "layout");
}

export async function resetData() {
  await requireAdmin();
  await resetDemoData();
  revalidatePath("/", "layout");
}
