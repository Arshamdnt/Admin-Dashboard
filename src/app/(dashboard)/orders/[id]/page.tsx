import { notFound } from "next/navigation";
import { formatDate, formatNumber, formatToman } from "@/lib/format";
import { getData } from "@/server/repository";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { orders, customers } = await getData();
  const order = orders.find((o) => o.id === id);
  if (!order) notFound();
  const details = [
    ["مشتری", customers.find((c) => c.id === order.customerId)?.name ?? "—"],
    [
      "پرداخت",
      { paid: "پرداخت‌شده", unpaid: "پرداخت‌نشده", refunded: "بازپرداخت" }[
        order.paymentStatus
      ],
    ],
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
      <ul
        aria-label="اقلام سفارش"
        className="max-w-md space-y-2 rounded-lg border bg-card p-6"
      >
        {order.items.map((item, i) => (
          <li key={i} className="flex justify-between gap-4">
            <span>
              {item.name} × {formatNumber(item.quantity)}
            </span>
            <span>{formatToman(item.unitPrice * item.quantity)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
