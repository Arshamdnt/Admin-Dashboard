import { Figure } from "@/components/feedback/figure";
import type { Metadata } from "next";
import Link from "next/link";
import { orderStatusLabels } from "@/features/orders/status";
import { SalesChart } from "@/features/overview/sales-chart";
import { summarize } from "@/features/overview/summary";
import { daysOfStock, recentSales } from "@/features/products/forecast";
import { formatNumber, formatToman } from "@/lib/format";
import type { SearchParams } from "@/lib/query";
import { getData } from "@/server/repository";

export const metadata: Metadata = { title: "نمای کلی" };

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const value = Number((await searchParams).range);
  const range = value === 7 || value === 90 ? value : 30;
  const { orders, products } = await getData();
  const recent = recentSales(orders);
  const runningOut = products
    .filter((p) => p.status === "active")
    .flatMap((p) => {
      const days = daysOfStock(p.stock, recent.get(p.id) ?? 0);
      return days !== null && days <= 30 ? [{ id: p.id, name: p.name, days }] : [];
    })
    .sort((a, b) => a.days - b.days)
    .slice(0, 5);
  const { current, previous, daily, categories } = summarize(orders, products, range);
  const stats = [
    {
      label: "فروش",
      text: formatToman(current.sales),
      now: current.sales,
      before: previous.sales,
    },
    {
      label: "سفارش‌های پرداخت‌شده",
      text: formatNumber(current.count),
      now: current.count,
      before: previous.count,
    },
    {
      label: "میانگین سفارش",
      text: formatToman(current.average),
      now: current.average,
      before: previous.average,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">نمای کلی</h1>
        <nav
          aria-label="بازه‌ی زمانی"
          className="flex gap-1 rounded-lg border bg-card p-1 text-sm"
        >
          {[7, 30, 90].map((days) => (
            <Link
              key={days}
              href={{ query: { range: days } }}
              aria-current={days === range ? "page" : undefined}
              className="rounded-md px-3 py-1 aria-[current]:bg-primary aria-[current]:text-primary-foreground"
            >
              {formatNumber(days)} روز
            </Link>
          ))}
        </nav>
      </div>
      <dl className="grid gap-4 md:grid-cols-3">
        {stats.map(({ label, text, now, before }) => {
          const change = before ? Math.round(((now - before) / before) * 100) : null;
          return (
            <div key={label} className="rounded-lg border bg-card p-6">
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="mt-2 text-xl font-bold">{text}</dd>
              <dd className="mt-1 text-sm text-muted-foreground">
                {change === null
                  ? "بدون داده‌ی قبلی"
                  : `${change >= 0 ? "▲ افزایش" : "▼ کاهش"} ${formatNumber(Math.abs(change))}٪ نسبت به دوره‌ی قبل`}
              </dd>
            </div>
          );
        })}
      </dl>
      <section aria-labelledby="sales-title" className="rounded-lg border bg-card p-6">
        <h2 id="sales-title" className="mb-4 font-bold">
          فروش روزانه
        </h2>
        <SalesChart data={daily} />
      </section>
      <section
        aria-labelledby="category-title"
        className="space-y-3 rounded-lg border bg-card p-6"
      >
        <h2 id="category-title" className="font-bold">
          سهم دسته‌ها از فروش
        </h2>
        {categories.map(({ name, share }) => (
          <div key={name}>
            <p className="flex justify-between text-sm">
              <span>{name}</span>
              <span>{formatNumber(share)}٪</span>
            </p>
            <div aria-hidden className="mt-1 h-2 rounded-full bg-muted">
              <div
                className="h-2 rounded-full bg-primary"
                style={{ width: `${share}%` }}
              />
            </div>
          </div>
        ))}
      </section>
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-xl border bg-card p-6">
          <h2 className="mb-3 font-bold">آخرین سفارش‌ها</h2>
          <ul className="divide-y">
            {[...orders]
              .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
              .slice(0, 5)
              .map((order) => (
                <li key={order.id} className="flex justify-between gap-2 py-2">
                  <Link className="text-primary underline" href={`/orders/${order.id}`}>
                    {order.id}
                  </Link>
                  <span>{orderStatusLabels[order.status]}</span>
                  <span>{formatToman(order.total)}</span>
                </li>
              ))}
          </ul>
        </section>
        <section className="rounded-xl border bg-card p-6">
          <h2 className="mb-3 font-bold">پیش‌بینی اتمام موجودی</h2>
          <ul className="divide-y">
            {runningOut.map((p) => (
              <li key={p.id} className="flex justify-between gap-2 py-2">
                <span>{p.name}</span>
                <span>
                  {p.days === 0 ? "تمام شده" : `${formatNumber(p.days)} روز دیگر`}
                </span>
              </li>
            ))}
          </ul>
          {runningOut.length === 0 && (
            <div className="flex flex-col items-center gap-2 text-center">
              <Figure name="stocked" className="max-w-52" />
              <p className="text-sm text-muted-foreground">
                تا ۳۰ روز آینده کمبودی پیش‌بینی نمی‌شود.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
