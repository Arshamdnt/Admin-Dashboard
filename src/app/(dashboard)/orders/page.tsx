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
  const rows = db.orders.map((order) => ({
    ...order,
    customer: db.customers.find((c) => c.id === order.customerId)?.name ?? "",
  }));
  return (
    <ListPage
      title="سفارش‌ها"
      params={await searchParams}
      rows={rows}
      statuses={[
        ["pending", "در انتظار"],
        ["shipped", "ارسال‌شده"],
        ["delivered", "تحویل‌شده"],
        ["cancelled", "لغوشده"],
      ]}
      columns={[
        { key: "id", label: "شماره", kind: "order" },
        { key: "customer", label: "مشتری" },
        { key: "total", label: "مبلغ", kind: "toman" },
        { key: "status", label: "وضعیت", kind: "status" },
        { key: "createdAt", label: "تاریخ", kind: "date" },
      ]}
    />
  );
}
