import { expect, test } from "vitest";
import { db } from "./data";
import { placeOrder } from "./repository";

test("a failing line leaves stock and orders untouched", async () => {
  const [first, second] = db.products.filter((p) => p.status === "active" && p.stock > 0);
  const before = { stock: first!.stock, orders: db.orders.length };
  const lines = [
    { productId: first!.id, quantity: 1 },
    { productId: second!.id, quantity: second!.stock + 1 },
  ];
  await expect(placeOrder({ customerId: "c1", paid: true, lines })).rejects.toThrow();
  expect(first!.stock).toBe(before.stock);
  expect(db.orders.length).toBe(before.orders);
});
