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
  action?: React.ReactNode;
};

export function ListPage({ title, rows, columns, params, statuses, action }: Props) {
  const result = queryRows(rows, params);
  const query = {
    q: result.q,
    status: result.status,
    sort: result.sort,
    dir: result.dir,
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{title}</h1>
        {action}
      </div>
      <Filters statuses={statuses} />
      {result.total ? (
        <DataTable columns={columns} rows={result.rows} query={query} />
      ) : (
        <p className="py-8 text-center text-muted-foreground">
          نتیجه‌ای پیدا نشد. جستجو یا فیلتر را تغییر دهید.
        </p>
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
