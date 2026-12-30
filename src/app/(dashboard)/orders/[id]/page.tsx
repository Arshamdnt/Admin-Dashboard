import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { getRole } from "@/features/auth/guard";
import { changeOrder } from "@/features/orders/actions";
import { PrintButton } from "@/features/orders/print-button";
import {
  actionLabels,
  allowedActions,
  orderStatusLabels,
  paymentLabels,
} from "@/features/orders/status";
import { formatDate, formatNumber, formatToman } from "@/lib/format";
import { getSettings } from "@/server/settings";
import { getData } from "@/server/repository";

export const metadata: Metadata = { title: "جزئیات سفارش" };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { orders, customers } = await getData();
  const store = await getSettings();
  const order = orders.find((o) => o.id === id);
  if (!order) notFound();
  const customer = customers.find((c) => c.id === order.customerId);
  const actions = (await getRole()) === "admin" ? allowedActions(order) : [];
  const card = "bg-card rounded-xl border p-6 shadow-sm";

  return (
    <div className="max-w-2xl space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-lg font-bold">{store.name}</p>
          <p className="text-sm text-muted-foreground">
            {store.address}، {store.phone}
          </p>
        </div>
        <h1 className="text-2xl font-bold">فاکتور سفارش {order.id}</h1>
        <PrintButton />
      </div>
      <div className={`${card} space-y-1`}>
        <p className="font-bold">
          {customer && <Link href={`/customers/${customer.id}`}>{customer.name}</Link>}
        </p>
        <p className="text-muted-foreground">
          {customer?.email}، {customer?.city}
        </p>
        <p>تاریخ: {formatDate(order.createdAt)}</p>
        <p>
          وضعیت: {orderStatusLabels[order.status]}، {paymentLabels[order.paymentStatus]}
        </p>
      </div>
      <ul aria-label="اقلام سفارش" className={`${card} space-y-2`}>
        {order.items.map((item, i) => (
          <li key={i} className="flex justify-between gap-4">
            <span>
              {item.name} × {formatNumber(item.quantity)}
            </span>
            <span>{formatToman(item.unitPrice * item.quantity)}</span>
          </li>
        ))}
        <li className="flex justify-between border-t pt-2 font-bold">
          <span>جمع کل</span>
          <span>{formatToman(order.total)}</span>
        </li>
      </ul>
      {actions.length > 0 && (
        <form action={changeOrder.bind(null, order.id)} className="no-print flex gap-2">
          {actions.map((action) => (
            <Button key={action} name="action" value={action}>
              {actionLabels[action]}
            </Button>
          ))}
        </form>
      )}
      <section className={`${card} no-print`}>
        <h2 className="mb-2 font-bold">تاریخچه</h2>
        <ol className="space-y-1">
          {[{ label: "ثبت سفارش", at: order.createdAt }, ...order.history].map(
            (event, i) => (
              <li key={i} className="flex justify-between gap-4">
                <span>{event.label}</span>
                <span className="text-muted-foreground">{formatDate(event.at)}</span>
              </li>
            ),
          )}
        </ol>
      </section>
    </div>
  );
}
