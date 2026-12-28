"use client";

import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import Link from "next/link";
import { formatDate, formatNumber, formatToman } from "@/lib/format";
import type { Row } from "@/lib/query";

export type Column = {
  key: string;
  label: string;
  kind?: "number" | "toman" | "date" | "status" | "edit" | "order";
};

const statusLabels: Record<string, string> = {
  active: "فعال",
  draft: "پیش‌نویس",
  archived: "بایگانی",
  pending: "در انتظار",
  shipped: "ارسال‌شده",
  delivered: "تحویل‌شده",
  cancelled: "لغوشده",
};

function format(value: string | number, kind: Column["kind"]) {
  if (kind === "toman") return formatToman(Number(value));
  if (kind === "number") return formatNumber(Number(value));
  if (kind === "date") return formatDate(String(value));
  if (kind === "status") return statusLabels[value] ?? value;
  return value;
}

export function DataTable({
  columns,
  rows,
  query,
}: {
  columns: Column[];
  rows: Row[];
  query: Record<string, string>;
}) {
  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: rows,
    getCoreRowModel: getCoreRowModel(),
    getRowId: (row) => row.id,
    columns: columns.map((column): ColumnDef<Row> => ({
      id: column.key,
      accessorFn: (row: Row) => row[column.key],
      header: () => {
        if (column.kind === "edit") return column.label;
        const dir = query.sort === column.key && query.dir === "asc" ? "desc" : "asc";
        return (
          <Link href={{ query: { ...query, sort: column.key, dir, page: "1" } }}>
            {column.label} ↕
          </Link>
        );
      },
      cell: ({ row }) =>
        column.kind === "order" ? (
          <Link className="text-primary underline" href={`/orders/${row.id}`}>
            {row.id}
          </Link>
        ) : column.kind === "edit" ? (
          <Link className="text-primary underline" href={`/products/${row.id}/edit`}>
            ویرایش
          </Link>
        ) : (
          format(row.original[column.key] ?? "", column.kind)
        ),
    })),
  });

  return (
    <div className="overflow-x-auto rounded-lg border bg-card">
      <table className="w-full text-sm whitespace-nowrap">
        <thead>
          {table.getHeaderGroups().map((group) => (
            <tr key={group.id} className="border-b">
              {group.headers.map((header) => (
                <th
                  key={header.id}
                  scope="col"
                  className="p-3 text-start"
                  aria-sort={
                    query.sort === header.id
                      ? query.dir === "desc"
                        ? "descending"
                        : "ascending"
                      : undefined
                  }
                >
                  {flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id} className="border-b last:border-0">
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="p-3 tabular-nums">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
