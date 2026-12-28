import { integer, pgTable, text } from "drizzle-orm/pg-core";
import type { OrderStatus, ProductStatus } from "./data";

export const products = pgTable("products", {
  id: text().primaryKey(),
  name: text().notNull(),
  category: text().notNull(),
  price: integer().notNull(),
  stock: integer().notNull(),
  status: text().$type<ProductStatus>().notNull(),
});
export const customers = pgTable("customers", {
  id: text().primaryKey(),
  name: text().notNull(),
  email: text().notNull(),
  city: text().notNull(),
});
export const orders = pgTable("orders", {
  id: text().primaryKey(),
  customerId: text()
    .notNull()
    .references(() => customers.id),
  productId: text()
    .notNull()
    .references(() => products.id),
  quantity: integer().notNull(),
  total: integer().notNull(),
  status: text().$type<OrderStatus>().notNull(),
  createdAt: text().notNull(),
});
