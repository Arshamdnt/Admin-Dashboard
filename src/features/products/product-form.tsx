"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { saveProduct } from "./actions";
import { productSchema, type ProductInput } from "./schema";

const fields = [
  ["name", "نام", "text"],
  ["category", "دسته", "text"],
  ["price", "قیمت (تومان)", "number"],
  ["stock", "موجودی", "number"],
] as const;

export function ProductForm({
  id,
  defaultValues,
}: {
  id: string | null;
  defaultValues?: ProductInput;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProductInput>({
    resolver: zodResolver(productSchema),
    defaultValues: defaultValues ?? { status: "draft" },
  });
  const router = useRouter();
  async function save(data: ProductInput) {
    try {
      await saveProduct(id, data);
      toast.success("محصول ذخیره شد");
      router.push("/products");
    } catch {
      toast.error("ذخیره‌ی محصول ناموفق بود");
    }
  }
  const field = "bg-card mt-1 block h-10 w-full rounded-md border px-3";

  return (
    <form noValidate onSubmit={handleSubmit(save)} className="max-w-md space-y-4">
      {fields.map(([name, label, type]) => (
        <div key={name}>
          <label htmlFor={name}>{label}</label>
          <input
            id={name}
            type={type}
            className={field}
            aria-invalid={!!errors[name]}
            aria-describedby={errors[name] ? `${name}-error` : undefined}
            {...register(name, { valueAsNumber: type === "number" })}
          />
          {errors[name] && (
            <p
              id={`${name}-error`}
              className="mt-1 text-sm text-red-700 dark:text-red-400"
            >
              {errors[name]?.message}
            </p>
          )}
        </div>
      ))}
      <div>
        <label htmlFor="status">وضعیت</label>
        <select id="status" className={field} {...register("status")}>
          <option value="draft">پیش‌نویس</option>
          <option value="active">فعال</option>
          <option value="archived">بایگانی</option>
        </select>
      </div>
      <Button disabled={isSubmitting}>
        {isSubmitting ? "در حال ذخیره" : "ذخیره‌ی محصول"}
      </Button>
    </form>
  );
}
