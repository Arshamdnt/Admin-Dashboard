import { notFound } from "next/navigation";
import { formatDate, formatNumber, formatToman } from "@/lib/format";
import { getData } from "@/server/repository";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { orders, customers, products } = await getData();
  const order = orders.find((o) => o.id === id);
  if (!order) notFound();
  const details = [
    ["مشتری", customers.find((c) => c.id === order.customerId)?.name ?? "—"],
    ["محصول", products.find((p) => p.id === order.productId)?.name ?? "—"],
    ["تعداد", formatNumber(order.quantity)],
    ["مبلغ", formatToman(order.total)],
    ["تاریخ", formatDate(order.createdAt)],
  ];
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">سفارش {order.id}</h1>
      <dl className="max-w-md space-y-3 rounded-lg border bg-card p-6">
        {details.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4">
            <dt className="text-muted-foreground">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
