import type { Metadata } from "next";
import Link from "next/link";
import { getRole } from "@/features/auth/guard";
import { Board } from "@/features/orders/board";
import { getData } from "@/server/repository";

export const metadata: Metadata = { title: "برد سفارش‌ها" };

export default async function Page() {
  const { orders, customers } = await getData();
  const newest = [...orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  // Each column shows its ten newest orders
  const cards = (["pending", "shipped", "delivered", "cancelled"] as const)
    .flatMap((status) => newest.filter((o) => o.status === status).slice(0, 10))
    .map((order) => ({
      order,
      customer: customers.find((c) => c.id === order.customerId)?.name ?? "",
    }));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">برد سفارش‌ها</h1>
        <Link className="text-primary underline" href="/orders">
          نمای جدول
        </Link>
      </div>
      <p className="text-sm text-muted-foreground">
        هر ستون ده سفارش تازه را نشان می‌دهد. کارت را بکشید یا از دکمه‌های آن استفاده
        کنید.
      </p>
      <Board cards={cards} canEdit={(await getRole()) === "admin"} />
    </div>
  );
}
