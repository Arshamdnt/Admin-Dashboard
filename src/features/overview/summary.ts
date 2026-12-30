import { isRevenue } from "@/features/orders/metrics";
import type { Order, Product } from "@/server/data";

const DAY = 86_400_000;

export function summarize(orders: Order[], products: Product[], range: number) {
  const valid = orders.filter(isRevenue);
  // Demo data is static, so periods end at the latest order instead of "now"
  const end = Math.max(0, ...valid.map((o) => Date.parse(o.createdAt)));
  const age = (o: Order) => Math.floor((end - Date.parse(o.createdAt)) / DAY);
  const currentOrders = valid.filter((o) => age(o) < range);
  const totals = (list: Order[]) => {
    const sales = list.reduce((sum, o) => sum + o.total, 0);
    return {
      sales,
      count: list.length,
      average: list.length ? Math.round(sales / list.length) : 0,
    };
  };
  const current = totals(currentOrders);
  const daily = Array.from({ length: range }, (_, i) => {
    const daysAgo = range - 1 - i;
    return {
      day: new Date(end - daysAgo * DAY).toISOString(),
      total: totals(currentOrders.filter((o) => age(o) === daysAgo)).sales,
    };
  });
  const byCategory = new Map<string, number>();
  for (const item of currentOrders.flatMap((o) => o.items)) {
    const name = products.find((p) => p.id === item.productId)?.category ?? "حذف‌شده";
    byCategory.set(name, (byCategory.get(name) ?? 0) + item.unitPrice * item.quantity);
  }
  const categories = [...byCategory]
    .map(([name, sum]) => ({ name, share: Math.round((sum / current.sales) * 100) }))
    .sort((a, b) => b.share - a.share);

  return {
    current,
    previous: totals(valid.filter((o) => age(o) >= range && age(o) < range * 2)),
    daily,
    categories,
  };
}
