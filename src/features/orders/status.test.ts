import { expect, test } from "vitest";
import type { Order } from "../../server/data";
import { applyAction } from "./status";

const order: Order = {
  id: "o1",
  customerId: "c1",
  items: [],
  total: 0,
  status: "pending",
  paymentStatus: "paid",
  createdAt: "2026-01-01",
  history: [],
};

test("cancelling a paid order refunds it and records history", () => {
  const result = applyAction(order, "cancel", "2026-01-02");
  expect(result.paymentStatus).toBe("refunded");
  expect(result.history).toHaveLength(1);
});

test("rejects an invalid transition", () => {
  expect(() => applyAction(order, "deliver", "2026-01-02")).toThrow();
});
