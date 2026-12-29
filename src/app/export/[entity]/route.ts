import { getRole } from "@/features/auth/guard";
import { getData } from "@/server/repository";

// Quotes every cell and neutralizes spreadsheet formulas
const cell = (value: unknown) => {
  const text = String(value);
  return `"${(/^[=+\-@]/.test(text) ? `'${text}` : text).replaceAll('"', '""')}"`;
};

export async function GET(
  _: Request,
  { params }: { params: Promise<{ entity: string }> },
) {
  if (!(await getRole())) return new Response("Unauthorized", { status: 401 });
  const { entity } = await params;
  const data = await getData();
  const rows: object[] | null =
    entity === "products"
      ? data.products.map(({ image: _image, ...product }) => product)
      : entity === "customers"
        ? data.customers
        : entity === "orders"
          ? data.orders.map(({ items, history: _history, ...order }) => ({
              ...order,
              items: items.map((i) => `${i.name} x${i.quantity}`).join("; "),
            }))
          : null;
  if (!rows) return new Response("Not found", { status: 404 });
  const lines = [Object.keys(rows[0] ?? {}), ...rows.map((row) => Object.values(row))];
  // The BOM makes Excel read Persian text as UTF-8
  return new Response(
    "\uFEFF" + lines.map((line) => line.map(cell).join(",")).join("\r\n"),
    {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="${entity}.csv"`,
      },
    },
  );
}
