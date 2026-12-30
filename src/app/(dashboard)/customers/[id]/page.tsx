import type { Metadata } from "next";
import { Figure } from "@/components/feedback/figure";
import Link from "next/link";
import { notFound } from "next/navigation";
import { orderStatusLabels } from "@/features/orders/status";
import { formatDate, formatNumber, formatToman } from "@/lib/format";
import { getData } from "@/server/repository";

export const metadata: Metadata = { title: "جزئیات مشتری" };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { orders, customers } = await getData();
  const customer = customers.find((c) => c.id === id);
  if (!customer) notFound();
  const history = orders
    .filter((o) => o.customerId === id)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const spent = history
    .filter((o) => o.status !== "cancelled" && o.paymentStatus === "paid")
    .reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="max-w-2xl space-y-4">
      <h1 className="text-2xl font-bold">{customer.name}</h1>
      <Link className="text-primary underline" href={`/customers/${id}/edit`}>
        ویرایش مشتری
      </Link>
      <div className="rounded-xl border bg-card p-6 shadow-sm">
        <p>
          {customer.email}، {customer.city}
        </p>
        <p className="mt-2 font-bold">
          {formatNumber(history.length)} سفارش، {formatToman(spent)} پرداخت‌شده
        </p>
      </div>
      {history.length > 0 && (
        <ul
          aria-label="تاریخچه‌ی خرید"
          className="divide-y rounded-xl border bg-card shadow-sm"
        >
          {history.map((order) => (
            <li key={order.id} className="flex flex-wrap justify-between gap-2 p-4">
              <Link className="text-primary underline" href={`/orders/${order.id}`}>
                {order.id}
              </Link>
              <span>{formatDate(order.createdAt)}</span>
              <span>{orderStatusLabels[order.status]}</span>
              <span>{formatToman(order.total)}</span>
            </li>
          ))}
        </ul>
      )}
      {history.length === 0 && (
        <div className="flex flex-col items-center gap-2 rounded-xl border bg-card p-6 text-center">
          <Figure name="noOrders" />
          <p>این مشتری هنوز سفارشی ندارد.</p>
        </div>
      )}
    </div>
  );
}
