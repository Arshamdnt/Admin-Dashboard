export type Row = { id: string } & Record<string, string | number>;
export type SearchParams = Record<string, string | string[] | undefined>;
export const PAGE_SIZE = 10;

const normalize = (text: string) =>
  text.toLowerCase().replaceAll("ي", "ی").replaceAll("ك", "ک");

export function queryRows(rows: Row[], params: SearchParams, pageSize = PAGE_SIZE) {
  const get = (key: string) => (typeof params[key] === "string" ? params[key] : "");
  const q = get("q").trim();
  const status = get("status");
  const category = get("category");
  const sort = get("sort");
  const payment = get("payment");
  const city = get("city");
  const min = get("min");
  const from = get("from");
  const to = get("to");
  const dir = get("dir") === "desc" ? "desc" : "asc";

  const filtered = rows.filter(
    (row) =>
      (!status || row.status === status) &&
      (!category || row.category === category) &&
      (!city || row.city === city) &&
      (!min || Number(row.totalSpent) >= Number(min)) &&
      (!payment || row.paymentStatus === payment) &&
      (!from || String(row.createdAt).slice(0, 10) >= from) &&
      (!to || String(row.createdAt).slice(0, 10) <= to) &&
      (!q ||
        Object.entries(row).some(
          ([key, v]) =>
            key !== "image" &&
            key !== "lowAt" &&
            normalize(String(v)).includes(normalize(q)),
        )),
  );
  if (sort) {
    filtered.sort((a, b) => {
      const result = String(a[sort] ?? "").localeCompare(String(b[sort] ?? ""), "fa", {
        numeric: true,
      });
      return dir === "asc" ? result : -result;
    });
  }
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const page = Math.min(pageCount, Math.max(1, Math.trunc(Number(get("page"))) || 1));
  return {
    rows: filtered.slice((page - 1) * pageSize, page * pageSize),
    total: filtered.length,
    page,
    pageCount,
    q,
    status,
    category,
    payment,
    city,
    min,
    from,
    to,
    sort,
    dir,
  };
}
