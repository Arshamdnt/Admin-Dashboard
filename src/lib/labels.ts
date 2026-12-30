// The single source of Persian status labels
export const productStatusLabels = {
  active: "فعال",
  draft: "پیش‌نویس",
  archived: "بایگانی",
} as const;
export const orderStatusLabels = {
  pending: "در انتظار",
  shipped: "ارسال‌شده",
  delivered: "تحویل‌شده",
  cancelled: "لغوشده",
} as const;
export const paymentLabels = {
  paid: "پرداخت‌شده",
  unpaid: "پرداخت‌نشده",
  refunded: "بازپرداخت",
} as const;
export const MANUAL_ORDER_LABEL = "ثبت دستی";
