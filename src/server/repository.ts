import { eq, inArray } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { db as memory, type Customer, type Order, type Product } from "./data";
import { customers, orders, products } from "./schema";

const url = process.env.DATABASE_URL;
const sql = url ? drizzle(url) : null;

// Falls back to the in-memory store when DATABASE_URL is not set
export async function getData() {
  if (!sql) return memory;
  const [p, c, o] = await Promise.all([
    sql.select().from(products),
    sql.select().from(customers),
    sql.select().from(orders),
  ]);
  return { products: p, customers: c, orders: o };
}

export async function upsertProduct(product: Product) {
  if (sql) {
    await sql
      .insert(products)
      .values(product)
      .onConflictDoUpdate({ target: products.id, set: product });
    return;
  }
  const existing = memory.products.find((p) => p.id === product.id);
  if (existing) Object.assign(existing, product);
  else memory.products.unshift(product);
}

export async function productExists(id: string) {
  if (!sql) return memory.products.some((p) => p.id === id);
  return (await sql.select().from(products).where(eq(products.id, id))).length > 0;
}

export async function removeProduct(id: string) {
  if (sql) {
    await sql.delete(products).where(eq(products.id, id));
    return;
  }
  const index = memory.products.findIndex((p) => p.id === id);
  if (index >= 0) memory.products.splice(index, 1);
}

export async function saveOrder(order: Order) {
  if (sql) {
    await sql.update(orders).set(order).where(eq(orders.id, order.id));
    return;
  }
  const existing = memory.orders.find((o) => o.id === order.id);
  if (existing) Object.assign(existing, order);
}

export async function upsertCustomer(customer: Customer) {
  if (sql) {
    await sql
      .insert(customers)
      .values(customer)
      .onConflictDoUpdate({ target: customers.id, set: customer });
    return;
  }
  const existing = memory.customers.find((c) => c.id === customer.id);
  if (existing) Object.assign(existing, customer);
  else memory.customers.unshift(customer);
}

export async function insertOrder(order: Order) {
  if (sql) await sql.insert(orders).values(order);
  else memory.orders.unshift(order);
}

export async function renameCategory(from: string, to: string) {
  if (sql)
    await sql.update(products).set({ category: to }).where(eq(products.category, from));
  else for (const p of memory.products) if (p.category === from) p.category = to;
}

export async function setProductStatus(ids: string[], status: Product["status"]) {
  if (sql) await sql.update(products).set({ status }).where(inArray(products.id, ids));
  else for (const p of memory.products) if (ids.includes(p.id)) p.status = status;
}
