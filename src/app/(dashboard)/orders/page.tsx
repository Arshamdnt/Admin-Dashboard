/* eslint-disable @next/next/no-html-link-for-pages -- the CSV link is a file download */
import { Button } from "@/components/ui/button";
import type { Metadata } from "next";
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
  const rows = db.orders.map(({ items, history: _history, ...order }) => ({
    ...order,
    itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
    customer: db.customers.find((c) => c.id === order.customerId)?.name ?? "",
  }));
  return (
    <ListPage
      action={
        <Button asChild variant="ghost">
          <a href="/export/orders">خروجی CSV</a>
        </Button>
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
