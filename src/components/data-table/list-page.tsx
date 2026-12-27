import Link from "next/link";
import { Button } from "@/components/ui/button";
import { formatNumber } from "@/lib/format";
import { queryRows, type Row, type SearchParams } from "@/lib/query";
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
  const field = "bg-card h-10 rounded-md border px-3 text-sm";

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{title}</h1>
        {action}
      </div>
      <form className="flex flex-wrap gap-2" key={`${result.q}-${result.status}`}>
        <input
          name="q"
          type="search"
          defaultValue={result.q}
          aria-label="جستجو"
          placeholder="جستجو"
          className={field}
        />
        {statuses && (
          <select
            name="status"
            defaultValue={result.status}
            aria-label="وضعیت"
            className={field}
          >
            <option value="">همه‌ی وضعیت‌ها</option>
            {statuses.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        )}
        <input type="hidden" name="sort" value={result.sort} />
        <input type="hidden" name="dir" value={result.dir} />
        <Button>اعمال</Button>
      </form>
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
