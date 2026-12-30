import { drizzle } from "drizzle-orm/node-postgres";
import { db as memory, seed } from "./data";
import { customers, orders, products, settings } from "./schema";

export type StoreSettings = {
  name: string;
  phone: string;
  address: string;
  lowStock: number;
};
const defaults: StoreSettings = {
  name: "فروشگاه نمونه",
  phone: "۰۲۱-۱۲۳۴۵۶۷۸",
  address: "تهران",
  lowStock: 10,
};

const url = process.env.DATABASE_URL;
const sql = url ? drizzle(url) : null;
const globalSettings = globalThis as typeof globalThis & {
  storeSettings?: StoreSettings;
};

export async function getSettings(): Promise<StoreSettings> {
  if (!sql) return globalSettings.storeSettings ?? defaults;
  const [row] = await sql.select().from(settings);
  return row ? { ...defaults, ...row.data } : defaults;
}

export async function saveSettings(data: StoreSettings) {
  if (!sql) {
    globalSettings.storeSettings = data;
    return;
  }
  await sql
    .insert(settings)
    .values({ id: "store", data })
    .onConflictDoUpdate({ target: settings.id, set: { data } });
}

// Restores the sample records; store settings are kept
export async function resetDemoData() {
  const fresh = seed();
  if (!sql) {
    memory.products.splice(0, Infinity, ...fresh.products);
    memory.customers.splice(0, Infinity, ...fresh.customers);
    memory.orders.splice(0, Infinity, ...fresh.orders);
    return;
  }
  await sql.transaction(async (tx) => {
    await tx.delete(orders);
    await tx.delete(products);
    await tx.delete(customers);
    await tx.insert(products).values(fresh.products);
    await tx.insert(customers).values(fresh.customers);
    await tx.insert(orders).values(fresh.orders);
  });
}
