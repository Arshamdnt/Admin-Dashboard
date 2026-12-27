import { z } from "zod";

export const productSchema = z.object({
  name: z.string().trim().min(3, "نام حداقل ۳ حرف باشد"),
  category: z.string().trim().min(2, "دسته را وارد کنید"),
  price: z
    .number("قیمت را وارد کنید")
    .int("عدد صحیح وارد کنید")
    .positive("قیمت باید مثبت باشد"),
  stock: z
    .number("موجودی را وارد کنید")
    .int("عدد صحیح وارد کنید")
    .min(0, "موجودی منفی نمی‌شود"),
  status: z.enum(["active", "draft", "archived"]),
});
export type ProductInput = z.infer<typeof productSchema>;
