import type { Metadata } from "next";
import { requireAdmin } from "@/features/auth/guard";
import { OrderForm } from "@/features/orders/order-form";
import { formatNumber, formatToman } from "@/lib/format";
import { getData } from "@/server/repository";

export const metadata: Metadata = { title: "سفارش جدید" };

export default async function Page() {
  await requireAdmin();
  const { customers, products } = await getData();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">سفارش جدید</h1>
      <OrderForm
        customers={customers.map((c) => ({ id: c.id, label: c.name }))}
        products={products
          .filter((p) => p.status === "active" && p.stock > 0)
          .map((p) => ({
            id: p.id,
            label: `${p.name}، ${formatToman(p.price)} (موجودی ${formatNumber(p.stock)})`,
          }))}
      />
    </div>
  );
}
