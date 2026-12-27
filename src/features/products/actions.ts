"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/server/data";
import { productSchema, type ProductInput } from "./schema";

// TODO: check the session here once authentication exists
export async function saveProduct(id: string | null, input: ProductInput) {
  const data = productSchema.parse(input);
  const existing = db.products.find((p) => p.id === id);
  if (id && !existing) throw new Error("Product not found");
  if (existing) Object.assign(existing, data);
  else db.products.unshift({ id: `p${crypto.randomUUID()}`, ...data });
  revalidatePath("/products");
  redirect("/products");
}
