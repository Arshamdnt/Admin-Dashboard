/* eslint-disable @next/next/no-html-link-for-pages -- the CSV link is a file download */
import { Button } from "@/components/ui/button";
import type { Metadata } from "next";
import { ListPage } from "@/components/data-table/list-page";
import type { SearchParams } from "@/lib/query";
import { getData } from "@/server/repository";

export const metadata: Metadata = { title: "مشتریان" };

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const db = await getData();
  const rows = db.customers.map((customer) => {
    const orders = db.orders.filter(
      (o) => o.customerId === customer.id && o.status !== "cancelled",
    );
    return {
      ...customer,
      orderCount: orders.length,
      totalSpent: orders.reduce((sum, o) => sum + o.total, 0),
    };
  });
  return (
    <ListPage
      action={
        <Button asChild variant="ghost">
          <a href="/export/customers">خروجی CSV</a>
        </Button>
      }
      title="مشتریان"
      params={await searchParams}
      rows={rows}
      columns={[
        { key: "name", label: "نام", kind: "customer" },
        { key: "email", label: "ایمیل" },
        { key: "city", label: "شهر" },
        { key: "orderCount", label: "سفارش‌ها", kind: "number" },
        { key: "totalSpent", label: "مجموع خرید", kind: "toman" },
      ]}
    />
  );
}
