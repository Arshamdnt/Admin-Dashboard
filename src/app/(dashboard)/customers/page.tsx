/* eslint-disable @next/next/no-html-link-for-pages -- the CSV link is a file download */
import { revenueOf } from "@/features/orders/metrics";
import { Button } from "@/components/ui/button";
import type { Metadata } from "next";
import Link from "next/link";
import { getRole } from "@/features/auth/guard";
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
  const isAdmin = (await getRole()) === "admin";
  const rows = db.customers.map((customer) => {
    const orders = db.orders.filter((o) => o.customerId === customer.id);
    return {
      ...customer,
      orderCount: orders.length,
      totalSpent: revenueOf(orders),
    };
  });
  return (
    <ListPage
      action={
        <div className="flex gap-2">
          <Button asChild variant="ghost">
            <a href="/export/customers">خروجی CSV</a>
          </Button>
          {isAdmin && (
            <Button asChild>
              <Link href="/customers/new">مشتری جدید</Link>
            </Button>
          )}
        </div>
      }
      title="مشتریان"
      params={await searchParams}
      rows={rows}
      cities={[...new Set(rows.map((c) => c.city))]}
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
