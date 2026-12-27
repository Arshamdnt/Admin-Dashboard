import { expect, test } from "vitest";
import { queryRows } from "./query";

const rows = Array.from({ length: 12 }, (_, i) => ({
  id: `${i}`,
  price: i,
  status: i % 2 ? "a" : "b",
}));

test("sorts numerically and clamps the page", () => {
  const result = queryRows(rows, { sort: "price", dir: "desc", page: "99" });
  expect(result.page).toBe(2);
  expect(result.rows.map((r) => r.price)).toEqual([1, 0]);
});

test("filters by status", () => {
  expect(queryRows(rows, { status: "a" }).total).toBe(6);
});
