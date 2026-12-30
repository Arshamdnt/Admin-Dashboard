import type { Metadata } from "next";
import { requireAdmin } from "@/features/auth/guard";
import { notFound } from "next/navigation";
import { ProductForm } from "@/features/products/product-form";
import { getData } from "@/server/repository";

export const metadata: Metadata = { title: "ویرایش محصول" };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const db = await getData();
  const { products } = db;
  const product = db.products.find((p) => p.id === id);
  if (!product) notFound();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">ویرایش محصول</h1>
      <ProductForm
        categories={[...new Set(products.map((p) => p.category))]}
        id={id}
        defaultValues={product}
      />
    </div>
  );
}
