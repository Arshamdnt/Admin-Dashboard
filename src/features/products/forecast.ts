const WINDOW = 30;

// Days until stock runs out at the average daily sales of the last 30 days; null when nothing sold
export function daysOfStock(stock: number, soldInWindow: number) {
  return soldInWindow > 0 ? Math.floor(stock / (soldInWindow / WINDOW)) : null;
}

export function recentSales(
  orders: {
    status: string;
    createdAt: string;
    items: { productId: string; quantity: number }[];
  }[],
) {
  const valid = orders.filter((o) => o.status !== "cancelled");
  // Demo data is static, so the window ends at the latest order
  const end = Math.max(0, ...valid.map((o) => Date.parse(o.createdAt)));
  const sold = new Map<string, number>();
  for (const order of valid) {
    if (end - Date.parse(order.createdAt) >= WINDOW * 86_400_000) continue;
    for (const item of order.items)
      sold.set(item.productId, (sold.get(item.productId) ?? 0) + item.quantity);
  }
  return sold;
}
