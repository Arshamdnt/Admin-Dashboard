import { SearchX } from "lucide-react";
import Link from "next/link";
import { formatNumber } from "@/lib/format";
import { queryRows, type Row, type SearchParams } from "@/lib/query";
import { Filters } from "./filters";
import { DataTable, type Column } from "./data-table";

type Props = {
  title: string;
  rows: Row[];
  columns: Column[];
  params: SearchParams;
  statuses?: [string, string][];
  categories?: string[];
  action?: React.ReactNode;
  orderFilters?: boolean;
  cities?: string[];
};

export function ListPage({
  title,
  rows,
  columns,
  params,
  statuses,
  categories,
  action,
  orderFilters,
  cities,
}: Props) {
  const result = queryRows(rows, params);
  const query = {
    q: result.q,
    status: result.status,
    category: result.category,
    payment: result.payment,
    city: result.city,
    min: result.min,
    from: result.from,
    to: result.to,
    sort: result.sort,
    dir: result.dir,
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{title}</h1>
        {action}
      </div>
      <Filters
        statuses={statuses}
        categories={categories}
        orderFilters={orderFilters}
        cities={cities}
      />
      {result.total ? (
        <DataTable columns={columns} rows={result.rows} query={query} />
      ) : (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed bg-card p-12 text-center">
          <SearchX className="size-10 text-muted-foreground" aria-hidden />
          <p className="font-medium">نتیجه‌ای پیدا نشد</p>
          <p className="text-sm text-muted-foreground">
            عبارت جستجو یا فیلترها را تغییر دهید.
          </p>
        </div>
      )}
      <nav aria-label="صفحه‌بندی" className="flex items-center justify-between text-sm">
        <span>
          {formatNumber(result.total)} مورد، صفحه‌ی {formatNumber(result.page)} از{" "}
          {formatNumber(result.pageCount)}
        </span>
        <span className="flex gap-4">
          {result.page > 1 && (
            <Link href={{ query: { ...query, page: result.page - 1 } }}>قبلی</Link>
          )}
          {result.page < result.pageCount && (
            <Link href={{ query: { ...query, page: result.page + 1 } }}>بعدی</Link>
          )}
        </span>
      </nav>
    </div>
  );
}
