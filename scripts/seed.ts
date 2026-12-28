import { drizzle } from "drizzle-orm/node-postgres";
import { db } from "../src/server/data";
import { customers, orders, products } from "../src/server/schema";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is not set");
const sql = drizzle(url);

// Resets the demo data
async function main() {
  await sql.transaction(async (tx) => {
    await tx.delete(orders);
    await tx.delete(products);
    await tx.delete(customers);
    await tx.insert(products).values(db.products);
    await tx.insert(customers).values(db.customers);
    await tx.insert(orders).values(db.orders);
  });
  await sql.$client.end();
}

void main();
