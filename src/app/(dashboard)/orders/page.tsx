/* eslint-disable @next/next/no-html-link-for-pages -- the CSV link is a file download */
import { Button } from "@/components/ui/button";
import type { Metadata } from "next";
import Link from "next/link";
import { getRole } from "@/features/auth/guard";
import { ListPage } from "@/components/data-table/list-page";
import type { SearchParams } from "@/lib/query";
import { getData } from "@/server/repository";

export const metadata: Metadata = { title: "سفارش‌ها" };

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const db = await getData();
  const isAdmin = (await getRole()) === "admin";
  const rows = db.orders.map(({ items, history: _history, ...order }) => ({
    ...order,
    itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
    customer: db.customers.find((c) => c.id === order.customerId)?.name ?? "",
  }));
  return (
    <ListPage
      action={
        <div className="flex gap-2">
          <Button asChild variant="ghost">
            <Link href="/orders/board">نمای برد</Link>
          </Button>
          <Button asChild variant="ghost">
            <a href="/export/orders">خروجی CSV</a>
          </Button>
          {isAdmin && (
            <Button asChild>
              <Link href="/orders/new">سفارش جدید</Link>
            </Button>
          )}
        </div>
      }
      title="سفارش‌ها"
      params={await searchParams}
      rows={rows}
      orderFilters
      statuses={[
        ["pending", "در انتظار"],
        ["shipped", "ارسال‌شده"],
        ["delivered", "تحویل‌شده"],
        ["cancelled", "لغوشده"],
      ]}
      columns={[
        { key: "id", label: "شماره", kind: "order" },
        { key: "customer", label: "مشتری" },
        { key: "itemCount", label: "اقلام", kind: "number" },
        { key: "paymentStatus", label: "پرداخت", kind: "status" },
        { key: "total", label: "مبلغ", kind: "toman" },
        { key: "status", label: "وضعیت", kind: "status" },
        { key: "createdAt", label: "تاریخ", kind: "date" },
      ]}
    />
  );
}
