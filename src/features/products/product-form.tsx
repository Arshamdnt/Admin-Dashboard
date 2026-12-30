"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { productStatusLabels } from "@/lib/labels";
import { useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { ImageField } from "./image-field";
import { saveProduct } from "./actions";
import { productSchema, type ProductInput } from "./schema";

const fields = [
  ["sku", "کد کالا (SKU، یکتا)", "text"],
  ["name", "نام", "text"],
  ["category", "دسته", "text"],
  ["price", "قیمت (تومان)", "number"],
  ["stock", "موجودی", "number"],
] as const;

export function ProductForm({
  categories = [],
  id,
  defaultValues,
}: {
  id: string | null;
  defaultValues?: ProductInput;
  categories?: string[];
}) {
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ProductInput>({
    resolver: zodResolver(productSchema),
    defaultValues: defaultValues ?? { status: "draft", description: "", image: "" },
  });
  const image = useWatch({ control, name: "image" });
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
      <ImageField
        value={image ?? ""}
        onChange={(v) => setValue("image", v, { shouldValidate: true })}
      />
      {errors.image && (
        <p role="alert" className="text-sm text-red-700">
          {errors.image.message}
        </p>
      )}
      <datalist id="categories">
        {categories.map((name) => (
          <option key={name} value={name} />
        ))}
      </datalist>
      {fields.map(([name, label, type]) => (
        <div key={name}>
          <label htmlFor={name}>{label}</label>
          <input
            id={name}
            list={name === "category" ? "categories" : undefined}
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
        <label htmlFor="description">توضیحات</label>
        <textarea
          id="description"
          rows={4}
          className="mt-1 w-full rounded-md border bg-card p-3"
          {...register("description")}
        />
        {errors.description && (
          <p role="alert" className="text-sm text-red-700 dark:text-red-400">
            {errors.description.message}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="status">وضعیت</label>
        <select id="status" className={field} {...register("status")}>
          {Object.entries(productStatusLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>
      <Button disabled={isSubmitting}>
        {isSubmitting ? "در حال ذخیره" : "ذخیره‌ی محصول"}
      </Button>
    </form>
  );
}
