import { getData } from "@/server/repository";
import type { Metadata } from "next";
import { requireAdmin } from "@/features/auth/guard";
import { ProductForm } from "@/features/products/product-form";

export const metadata: Metadata = { title: "محصول جدید" };

export default async function Page() {
  await requireAdmin();
  const { products } = await getData();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">محصول جدید</h1>
      <ProductForm categories={[...new Set(products.map((p) => p.category))]} id={null} />
    </div>
  );
}
