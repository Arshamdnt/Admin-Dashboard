/* eslint-disable @next/next/no-html-link-for-pages -- the CSV link is a file download */
import { getRole } from "@/features/auth/guard";
import type { Metadata } from "next";
import Link from "next/link";
import { ListPage } from "@/components/data-table/list-page";
import { Button } from "@/components/ui/button";
import type { SearchParams } from "@/lib/query";
import { getData } from "@/server/repository";

export const metadata: Metadata = { title: "محصولات" };

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const db = await getData();
  const isAdmin = (await getRole()) === "admin";
  return (
    <ListPage
      title="محصولات"
      params={await searchParams}
      rows={db.products}
      statuses={[
        ["active", "فعال"],
        ["draft", "پیش‌نویس"],
        ["archived", "بایگانی"],
      ]}
      action={
        <div className="flex gap-2">
          <Button asChild variant="ghost">
            <a href="/export/products">خروجی CSV</a>
          </Button>
          {isAdmin && (
            <Button asChild>
              <Link href="/products/new">محصول جدید</Link>
            </Button>
          )}
        </div>
      }
      columns={[
        { key: "name", label: "نام" },
        { key: "category", label: "دسته" },
        { key: "price", label: "قیمت", kind: "toman" },
        { key: "stock", label: "موجودی", kind: "number" },
        { key: "status", label: "وضعیت", kind: "status" },
        ...(isAdmin ? [{ key: "id", label: "عملیات", kind: "edit" as const }] : []),
      ]}
    />
  );
}
