import type { Metadata } from "next";
import { requireAdmin } from "@/features/auth/guard";
import { Button } from "@/components/ui/button";
import { updateCategory } from "@/features/products/actions";
import { formatNumber } from "@/lib/format";
import { getData } from "@/server/repository";

export const metadata: Metadata = { title: "مدیریت دسته‌ها" };

export default async function Page() {
  await requireAdmin();
  const { products } = await getData();
  const names = [...new Set(products.map((p) => p.category))];
  return (
    <div className="max-w-xl space-y-4">
      <h1 className="text-2xl font-bold">مدیریت دسته‌ها</h1>
      <p className="text-sm text-muted-foreground">
        تغییر نام به نام یک دسته‌ی موجود، دو دسته را ادغام می‌کند. دسته‌ی تازه را در فرم
        محصول بنویسید.
      </p>
      <ul className="divide-y rounded-xl border bg-card">
        {names.map((name) => (
          <li key={name} className="p-4">
            <form
              action={updateCategory.bind(null, name)}
              className="flex flex-wrap items-center gap-2"
            >
              <input
                name="name"
                defaultValue={name}
                required
                minLength={2}
                maxLength={40}
                aria-label={`نام دسته‌ی ${name}`}
                className="h-10 flex-1 rounded-md border bg-card px-3"
              />
              <span className="text-sm text-muted-foreground">
                {formatNumber(products.filter((p) => p.category === name).length)} محصول
              </span>
              <Button variant="ghost">ذخیره</Button>
            </form>
          </li>
        ))}
      </ul>
    </div>
  );
}
