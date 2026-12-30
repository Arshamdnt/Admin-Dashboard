import { MANUAL_ORDER_LABEL } from "../lib/labels";
import { and, eq, gte, inArray, sql as raw } from "drizzle-orm";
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

export async function renameCategory(from: string, to: string) {
  if (sql)
    await sql.update(products).set({ category: to }).where(eq(products.category, from));
  else for (const p of memory.products) if (p.category === from) p.category = to;
}

export async function setProductStatus(ids: string[], status: Product["status"]) {
  if (sql) await sql.update(products).set({ status }).where(inArray(products.id, ids));
  else for (const p of memory.products) if (ids.includes(p.id)) p.status = status;
}

export class OrderError extends Error {}

type NewOrder = {
  customerId: string;
  paid: boolean;
  lines: { productId: string; quantity: number }[];
};

function buildOrder(id: string, input: NewOrder, items: Order["items"]): Order {
  const at = new Date().toISOString();
  return {
    id,
    items,
    customerId: input.customerId,
    createdAt: at,
    status: "pending",
    total: items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    paymentStatus: input.paid ? "paid" : "unpaid",
    history: [{ label: MANUAL_ORDER_LABEL, at }],
  };
}

const nextId = (ids: { id: string }[]) =>
  `o${Math.max(1000, ...ids.map((o) => Number(o.id.slice(1)) || 0)) + 1}`;

// Reserves stock and creates the order: either everything happens or nothing does
export async function placeOrder(input: NewOrder): Promise<string> {
  if (sql) {
    return sql.transaction(async (tx) => {
      // Serializes order numbering until the transaction ends
      await tx.execute(raw`select pg_advisory_xact_lock(1001)`);
      const items: Order["items"] = [];
      for (const { productId, quantity } of input.lines) {
        // The condition and the decrement are one statement, so stock cannot go negative
        const [product] = await tx
          .update(products)
          .set({ stock: raw`${products.stock} - ${quantity}` })
          .where(
            and(
              eq(products.id, productId),
              eq(products.status, "active"),
              gte(products.stock, quantity),
            ),
          )
          .returning();
        if (!product) throw new OrderError("موجودی کافی نیست یا محصول فعال نیست");
        items.push({ productId, name: product.name, unitPrice: product.price, quantity });
      }
      const id = nextId(await tx.select({ id: orders.id }).from(orders));
      await tx.insert(orders).values(buildOrder(id, input, items));
      return id;
    });
  }
  // No await between check and write, so this is atomic in a single process
  const reserved = input.lines.map(({ productId, quantity }) => {
    const product = memory.products.find((p) => p.id === productId);
    if (!product || product.status !== "active" || product.stock < quantity) {
      throw new OrderError("موجودی کافی نیست یا محصول فعال نیست");
    }
    return { product, quantity };
  });
  const items = reserved.map(({ product, quantity }) => ({
    productId: product.id,
    name: product.name,
    unitPrice: product.price,
    quantity,
  }));
  for (const { product, quantity } of reserved) product.stock -= quantity;
  const id = nextId(memory.orders);
  memory.orders.unshift(buildOrder(id, input, items));
  return id;
}

// Saves a status change only if nobody changed the order meanwhile, so stock returns once
export async function transitionOrder(previous: Order, next: Order, restock: boolean) {
  const stale = () => new OrderError("سفارش هم‌زمان تغییر کرده است");
  if (sql) {
    await sql.transaction(async (tx) => {
      const changed = await tx
        .update(orders)
        .set(next)
        .where(
          and(
            eq(orders.id, previous.id),
            eq(orders.status, previous.status),
            eq(orders.paymentStatus, previous.paymentStatus),
          ),
        )
        .returning({ id: orders.id });
      if (changed.length === 0) throw stale();
      if (!restock) return;
      for (const item of next.items) {
        await tx
          .update(products)
          .set({ stock: raw`${products.stock} + ${item.quantity}` })
          .where(eq(products.id, item.productId));
      }
    });
    return;
  }
  const existing = memory.orders.find((o) => o.id === previous.id);
  if (
    !existing ||
    existing.status !== previous.status ||
    existing.paymentStatus !== previous.paymentStatus
  )
    throw stale();
  Object.assign(existing, next);
  if (!restock) return;
  for (const item of next.items) {
    const product = memory.products.find((p) => p.id === item.productId);
    if (product) product.stock += item.quantity;
  }
}
