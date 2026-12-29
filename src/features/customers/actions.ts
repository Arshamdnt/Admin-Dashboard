"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/features/auth/guard";
import { getData, upsertCustomer } from "@/server/repository";

const customerSchema = z.object({
  name: z.string().trim().min(3, "نام حداقل ۳ حرف باشد"),
  email: z.string().trim().toLowerCase().pipe(z.email("ایمیل معتبر نیست")),
  city: z.string().trim().min(2, "شهر را وارد کنید"),
});

export async function saveCustomer(id: string | null, _: string, formData: FormData) {
  await requireAdmin();
  const parsed = customerSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return parsed.error.issues[0]?.message ?? "ورودی نامعتبر است";
  const { customers } = await getData();
  if (id && !customers.some((c) => c.id === id)) return "مشتری پیدا نشد";
  if (customers.some((c) => c.email === parsed.data.email && c.id !== id))
    return "این ایمیل قبلاً ثبت شده است";
  await upsertCustomer({
    ...parsed.data,
    id: id ?? `c${crypto.randomUUID().slice(0, 8)}`,
  });
  revalidatePath("/customers");
  redirect("/customers");
}
