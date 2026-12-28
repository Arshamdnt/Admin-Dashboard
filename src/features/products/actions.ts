"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { productExists, removeProduct, upsertProduct } from "@/server/repository";
import { productSchema, type ProductInput } from "./schema";

export async function saveProduct(id: string | null, input: ProductInput) {
  // Server Actions are public endpoints, so the session is checked here too
  if ((await cookies()).get("session")?.value !== "demo") redirect("/login");
  const data = productSchema.parse(input);
  if (id && !(await productExists(id))) throw new Error("Product not found");
  await upsertProduct({ ...data, id: id ?? `p${crypto.randomUUID()}` });
  revalidatePath("/products");
}

export async function deleteProduct(id: string) {
  if ((await cookies()).get("session")?.value !== "demo") redirect("/login");
  await removeProduct(id);
  revalidatePath("/products");
}
