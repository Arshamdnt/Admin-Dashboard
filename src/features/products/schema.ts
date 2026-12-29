import { z } from "zod";

export const productSchema = z.object({
  name: z.string().trim().min(3, "نام حداقل ۳ حرف باشد"),
  sku: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z0-9-]{3,20}$/, "۳ تا ۲۰ حرف انگلیسی، عدد یا خط تیره"),
  description: z.string().trim().max(500, "حداکثر ۵۰۰ نویسه"),
  image: z
    .string()
    .max(150_000, "حجم عکس زیاد است")
    .regex(/^(data:image\/jpeg;base64,[A-Za-z0-9+/=]+)?$/, "عکس نامعتبر است"),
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
