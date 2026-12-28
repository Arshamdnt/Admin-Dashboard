import { requireAdmin } from "@/features/auth/guard";
import { notFound } from "next/navigation";
import { ProductForm } from "@/features/products/product-form";
import { getData } from "@/server/repository";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const db = await getData();
  const product = db.products.find((p) => p.id === id);
  if (!product) notFound();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">ویرایش محصول</h1>
      <ProductForm id={id} defaultValues={product} />
    </div>
  );
}
