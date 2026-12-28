import { requireAdmin } from "@/features/auth/guard";
import { ProductForm } from "@/features/products/product-form";

export default async function Page() {
  await requireAdmin();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">محصول جدید</h1>
      <ProductForm id={null} />
    </div>
  );
}
