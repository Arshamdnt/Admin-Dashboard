"use client";

import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import Link from "next/link";
import { useState } from "react";
import { BulkBar } from "@/features/products/bulk-bar";
import { ProductName, StockLevel } from "@/features/products/product-cells";
import { DeleteProduct } from "@/features/products/delete-product";
import { formatDate, formatNumber, formatToman } from "@/lib/format";
import type { Row } from "@/lib/query";

export type Column = {
  key: string;
  label: string;
  kind?:
    | "number"
    | "toman"
    | "date"
    | "status"
    | "edit"
    | "order"
    | "product"
    | "stock"
    | "customer"
    | "select";
};

const green = "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300";
const amber = "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300";
const red = "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300";
const statusColors: Record<string, string> = {
  active: green,
  delivered: green,
  paid: green,
  draft: amber,
  pending: amber,
  unpaid: amber,
  cancelled: red,
  refunded: red,
};

const statusLabels: Record<string, string> = {
  active: "فعال",
  draft: "پیش‌نویس",
  archived: "بایگانی",
  pending: "در انتظار",
  shipped: "ارسال‌شده",
  delivered: "تحویل‌شده",
  cancelled: "لغوشده",
  paid: "پرداخت‌شده",
  unpaid: "پرداخت‌نشده",
  refunded: "بازپرداخت",
};

function format(value: string | number, kind: Column["kind"]) {
  if (kind === "toman") return formatToman(Number(value));
  if (kind === "number") return formatNumber(Number(value));
  if (kind === "date") return formatDate(String(value));
  if (kind === "status")
    return (
      <span
        className={`rounded-full px-2 py-1 text-xs font-medium ${statusColors[value] ?? "bg-muted"}`}
      >
        {statusLabels[value] ?? value}
      </span>
    );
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
  const [picked, setPicked] = useState<string[]>([]);
  // Only rows on the current page can stay selected
  const selected = picked.filter((id) => rows.some((row) => row.id === id));
  // eslint-disable-next-line react-hooks/incompatible-library
  const table = useReactTable({
    data: rows,
    getCoreRowModel: getCoreRowModel(),
    getRowId: (row) => row.id,
    columns: columns.map((column): ColumnDef<Row> => ({
      id: column.key,
      accessorFn: (row: Row) => row[column.key],
      header: () => {
        if (column.kind === "select")
          return (
            <input
              type="checkbox"
              aria-label="انتخاب همه"
              checked={rows.length > 0 && selected.length === rows.length}
              onChange={(e) => setPicked(e.target.checked ? rows.map((r) => r.id) : [])}
            />
          );
        if (column.kind === "edit") return column.label;
        const dir = query.sort === column.key && query.dir === "asc" ? "desc" : "asc";
        return (
          <Link href={{ query: { ...query, sort: column.key, dir, page: "1" } }}>
            {column.label} ↕
          </Link>
        );
      },
      cell: ({ row }) =>
        column.kind === "select" ? (
          <input
            type="checkbox"
            aria-label={`انتخاب ${row.original.name}`}
            checked={selected.includes(row.id)}
            onChange={(e) =>
              setPicked(
                e.target.checked
                  ? [...selected, row.id]
                  : selected.filter((id) => id !== row.id),
              )
            }
          />
        ) : column.kind === "customer" ? (
          <Link className="text-primary underline" href={`/customers/${row.id}`}>
            {String(row.original.name)}
          </Link>
        ) : column.kind === "product" ? (
          <ProductName
            name={String(row.original.name)}
            sku={String(row.original.sku)}
            category={String(row.original.category)}
            image={String(row.original.image ?? "")}
          />
        ) : column.kind === "stock" ? (
          <StockLevel stock={Number(row.original.stock)} />
        ) : column.kind === "order" ? (
          <Link className="text-primary underline" href={`/orders/${row.id}`}>
            {row.id}
          </Link>
        ) : column.kind === "edit" ? (
          <span className="flex gap-3">
            <Link className="text-primary underline" href={`/products/${row.id}/edit`}>
              ویرایش
            </Link>
            <DeleteProduct id={row.id} name={String(row.original.name)} />
          </span>
        ) : (
          format(row.original[column.key] ?? "", column.kind)
        ),
    })),
  });

  return (
    <div className="overflow-x-auto rounded-xl border bg-card shadow-sm">
      {selected.length > 0 && <BulkBar ids={selected} onDone={() => setPicked([])} />}
      <table className="w-full text-sm whitespace-nowrap">
        <thead>
          {table.getHeaderGroups().map((group) => (
            <tr key={group.id} className="border-b bg-muted/60 text-muted-foreground">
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
            <tr key={row.id} className="border-b last:border-0 hover:bg-muted/40">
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
