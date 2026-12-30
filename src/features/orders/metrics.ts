type Money = { status: string; paymentStatus: string; total: number };

// The single definition of revenue: money received and not given back
export function isRevenue(order: { status: string; paymentStatus: string }) {
  return order.status !== "cancelled" && order.paymentStatus === "paid";
}

export function revenueOf(orders: Money[]) {
  return orders.filter(isRevenue).reduce((sum, order) => sum + order.total, 0);
}
