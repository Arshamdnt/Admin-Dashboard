import { expect, test } from "vitest";
import { revenueOf } from "./metrics";

test("only paid, non-cancelled orders are revenue", () => {
  const orders = [
    { status: "delivered", paymentStatus: "paid", total: 100 },
    { status: "delivered", paymentStatus: "refunded", total: 10 },
    { status: "pending", paymentStatus: "unpaid", total: 20 },
    { status: "cancelled", paymentStatus: "paid", total: 30 },
  ];
  expect(revenueOf(orders)).toBe(100);
});
