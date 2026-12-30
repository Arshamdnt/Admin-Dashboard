/* eslint-disable @next/next/no-html-link-for-pages -- the CSV link is a file download */
import { isRevenue } from "@/features/orders/metrics";
import { productStatusLabels } from "@/lib/labels";
import { AlertTriangle, Boxes, CircleCheck, Download, Plus, Wallet } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ListPage } from "@/components/data-table/list-page";
import { Button } from "@/components/ui/button";
import { getRole } from "@/features/auth/guard";
import catalogPhotos from "@/lib/catalog-photos.json";
import { daysOfStock, recentSales } from "@/features/products/forecast";
import { formatNumber, formatToman } from "@/lib/format";
import type { SearchParams } from "@/lib/query";
import { getSettings } from "@/server/settings";
import { getData } from "@/server/repository";

const photos: Record<string, string> = catalogPhotos;

function seedImage(id: string) {
  if (!/^p([1-9]|1\d|2[0-4])$/.test(id)) return "";
  return `/catalog/${photos[id] ?? `${id}.svg`}`;
}

export const metadata: Metadata = { title: "محصولات" };

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const isAdmin = (await getRole()) === "admin";
  const { products, orders } = await getData();
  const items = orders.filter(isRevenue).flatMap((o) => o.items);
  const { lowStock } = await getSettings();
  const recent = recentSales(orders);
  const rows = products.map((product) => {
    const sales = items.filter((item) => item.productId === product.id);
    return {
      ...product,
      lowAt: lowStock,
      // Display code derived from the id; a real catalog would store it
      sku: product.sku || product.id.slice(0, 8).toUpperCase(),
      // Uploaded photo first, then a downloaded one, then the bundled artwork
      image: product.image || seedImage(product.id),
      runway: (() => {
        const days = daysOfStock(product.stock, recent.get(product.id) ?? 0);
        return days === null
          ? "بدون فروش اخیر"
          : days === 0
            ? "تمام شده"
            : `حدود ${formatNumber(days)} روز`;
      })(),
      sold: sales.reduce((sum, item) => sum + item.quantity, 0),
      revenue: sales.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0),
    };
  });
  const best = [...rows].sort((a, b) => b.revenue - a.revenue).slice(0, 3);
  const stats = [
    { label: "کل محصولات", value: formatNumber(rows.length), icon: Boxes },
    {
      label: "محصولات فعال",
      value: formatNumber(rows.filter((p) => p.status === "active").length),
      icon: CircleCheck,
    },
    {
      label: "کم‌موجودی",
      value: formatNumber(rows.filter((p) => p.stock < lowStock).length),
      icon: AlertTriangle,
    },
    {
      label: "ارزش موجودی انبار",
      value: formatToman(rows.reduce((sum, p) => sum + p.price * p.stock, 0)),
      icon: Wallet,
    },
  ];

  return (
    <div className="space-y-6">
      <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-xl border bg-card p-5 shadow-sm">
            <dt className="flex items-center justify-between text-sm text-muted-foreground">
              {label}
              <Icon className="size-5 text-primary" aria-hidden />
            </dt>
            <dd className="mt-2 text-xl font-bold">{value}</dd>
          </div>
        ))}
      </dl>
      <section aria-labelledby="best-title">
        <h2 id="best-title" className="mb-3 font-bold">
          پرفروش‌ترین‌ها
        </h2>
        <ol className="grid gap-4 md:grid-cols-3">
          {best.map((product, index) => (
            <li
              key={product.id}
              className="flex items-center gap-3 rounded-xl border bg-card p-4 shadow-sm"
            >
              <span className="flex size-8 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground">
                {formatNumber(index + 1)}
              </span>
              <span>
                <span className="block font-medium">{product.name}</span>
                <span className="block text-sm text-muted-foreground">
                  {formatNumber(product.sold)} فروش، {formatToman(product.revenue)}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </section>
      <ListPage
        title="محصولات"
        params={await searchParams}
        rows={rows}
        categories={[...new Set(rows.map((p) => p.category))]}
        statuses={Object.entries(productStatusLabels)}
        action={
          <div className="flex gap-2">
            <Button asChild variant="ghost">
              <a href="/export/products">
                <Download className="size-4" aria-hidden />
                خروجی CSV
              </a>
            </Button>
            {isAdmin && (
              <Button asChild variant="ghost">
                <Link href="/products/categories">دسته‌ها</Link>
              </Button>
            )}
            {isAdmin && (
              <Button asChild>
                <Link href="/products/new">
                  <Plus className="size-4" aria-hidden />
                  محصول جدید
                </Link>
              </Button>
            )}
          </div>
        }
        columns={[
          ...(isAdmin ? [{ key: "select", label: "", kind: "select" as const }] : []),
          { key: "name", label: "محصول", kind: "product" },
          { key: "category", label: "دسته" },
          { key: "price", label: "قیمت", kind: "toman" },
          { key: "stock", label: "موجودی", kind: "stock" },
          { key: "runway", label: "اتمام موجودی" },
          { key: "sold", label: "فروش", kind: "number" },
          { key: "revenue", label: "درآمد", kind: "toman" },
          { key: "status", label: "وضعیت", kind: "status" },
          ...(isAdmin ? [{ key: "id", label: "عملیات", kind: "edit" as const }] : []),
        ]}
      />
    </div>
  );
}
