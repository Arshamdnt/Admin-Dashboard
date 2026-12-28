import type { Metadata } from "next";
import { SalesChart } from "@/features/overview/sales-chart";
import { formatNumber, formatToman } from "@/lib/format";
import { getData } from "@/server/repository";

export const metadata: Metadata = { title: "نمای کلی" };

export default async function Page() {
  const db = await getData();
  const sales = db.orders.filter((o) => o.status !== "cancelled");
  const stats = [
    ["فروش ۳۰ روز", formatToman(sales.reduce((sum, o) => sum + o.total, 0))],
    ["سفارش‌های معتبر", formatNumber(sales.length)],
    ["مشتریان", formatNumber(db.customers.length)],
    ["محصولات کم‌موجودی", formatNumber(db.products.filter((p) => p.stock < 10).length)],
  ];
  const byDay = new Map<string, number>();
  for (const order of sales) {
    const day = order.createdAt.slice(0, 10);
    byDay.set(day, (byDay.get(day) ?? 0) + order.total);
  }
  const data = [...byDay]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([day, total]) => ({ day, total }));

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">نمای کلی</h1>
      <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(([label, value]) => (
          <div key={label} className="rounded-lg border bg-card p-6">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="mt-2 text-xl font-bold">{value}</dd>
          </div>
        ))}
      </dl>
      <section aria-labelledby="sales-title" className="rounded-lg border bg-card p-6">
        <h2 id="sales-title" className="mb-4 font-bold">
          فروش روزانه
        </h2>
        <SalesChart data={data} />
      </section>
    </div>
  );
}
