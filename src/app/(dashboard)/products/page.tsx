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
        <Button asChild>
          <Link href="/products/new">محصول جدید</Link>
        </Button>
      }
      columns={[
        { key: "name", label: "نام" },
        { key: "category", label: "دسته" },
        { key: "price", label: "قیمت", kind: "toman" },
        { key: "stock", label: "موجودی", kind: "number" },
        { key: "status", label: "وضعیت", kind: "status" },
        { key: "id", label: "عملیات", kind: "edit" },
      ]}
    />
  );
}
