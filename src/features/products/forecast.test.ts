import { expect, test } from "vitest";
import { daysOfStock } from "./forecast";

test("estimates days of stock from the sales rate", () => {
  expect(daysOfStock(10, 30)).toBe(10);
  expect(daysOfStock(0, 30)).toBe(0);
  expect(daysOfStock(10, 0)).toBeNull();
});
