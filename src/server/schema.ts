import type { StoreSettings } from "./settings";
import { integer, jsonb, pgTable, text } from "drizzle-orm/pg-core";
import type {
  StatusEvent,
  OrderItem,
  OrderStatus,
  PaymentStatus,
  ProductStatus,
} from "./data";

export const products = pgTable("products", {
  image: text().notNull().default(""),
  sku: text().notNull().default(""),
  description: text().notNull().default(""),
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
// Items are stored as a purchase-time snapshot
export const orders = pgTable("orders", {
  id: text().primaryKey(),
  customerId: text()
    .notNull()
    .references(() => customers.id),
  history: jsonb().$type<StatusEvent[]>().notNull().default([]),
  items: jsonb().$type<OrderItem[]>().notNull(),
  total: integer().notNull(),
  status: text().$type<OrderStatus>().notNull(),
  paymentStatus: text().$type<PaymentStatus>().notNull(),
  createdAt: text().notNull(),
});

export const settings = pgTable("settings", {
  id: text().primaryKey(),
  data: jsonb().$type<StoreSettings>().notNull(),
});
