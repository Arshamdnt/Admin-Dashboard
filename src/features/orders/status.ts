import type { Order, OrderStatus } from "@/server/data";

export const orderStatusLabels: Record<OrderStatus, string> = {
  pending: "در انتظار",
  shipped: "ارسال‌شده",
  delivered: "تحویل‌شده",
  cancelled: "لغوشده",
};
export const paymentLabels = {
  paid: "پرداخت‌شده",
  unpaid: "پرداخت‌نشده",
  refunded: "بازپرداخت",
} as const;

export type OrderAction = "ship" | "deliver" | "cancel" | "refund";
export const actionLabels: Record<OrderAction, string> = {
  ship: "ارسال شد",
  deliver: "تحویل شد",
  cancel: "لغو سفارش",
  refund: "بازپرداخت وجه",
};

export function allowedActions(order: Order): OrderAction[] {
  if (order.status === "pending") return ["ship", "cancel"];
  if (order.status === "shipped") return ["deliver", "cancel"];
  return order.status === "delivered" && order.paymentStatus === "paid" ? ["refund"] : [];
}

export function applyAction(order: Order, action: OrderAction, at: string): Order {
  if (!allowedActions(order).includes(action)) throw new Error("Action not allowed");
  const status: OrderStatus =
    action === "ship"
      ? "shipped"
      : action === "deliver"
        ? "delivered"
        : action === "cancel"
          ? "cancelled"
          : order.status;
  // Delivery settles unpaid (cash on delivery) orders
  const paymentStatus =
    action === "deliver"
      ? "paid"
      : action === "refund" || (action === "cancel" && order.paymentStatus === "paid")
        ? "refunded"
        : order.paymentStatus;
  return {
    ...order,
    status,
    paymentStatus,
    history: [...order.history, { label: actionLabels[action], at }],
  };
}
