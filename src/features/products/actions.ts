"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/features/auth/guard";
import {
  renameCategory,
  setProductStatus,
  getData,
  productExists,
  removeProduct,
  upsertProduct,
} from "@/server/repository";
import { productSchema, type ProductInput } from "./schema";

export async function saveProduct(id: string | null, input: ProductInput) {
  // Server Actions are public endpoints, so the session is checked here too
  await requireAdmin();
  const data = productSchema.parse(input);
  if (id && !(await productExists(id))) throw new Error("Product not found");
  if ((await getData()).products.some((p) => p.sku === data.sku && p.id !== id))
    throw new Error("Duplicate SKU");
  await upsertProduct({ ...data, id: id ?? `p${crypto.randomUUID()}` });
  revalidatePath("/products");
}

export async function deleteProduct(id: string) {
  await requireAdmin();
  await removeProduct(id);
  revalidatePath("/products");
}

export async function bulkProducts(
  ids: string[],
  action: "active" | "archived" | "delete",
) {
  await requireAdmin();
  const list = z.array(z.string()).min(1).max(100).parse(ids);
  const kind = z.enum(["active", "archived", "delete"]).parse(action);
  if (kind === "delete") for (const id of list) await removeProduct(id);
  else await setProductStatus(list, kind);
  revalidatePath("/products");
}

export async function updateCategory(from: string, formData: FormData) {
  await requireAdmin();
  const to = z.string().trim().min(2).max(40).parse(formData.get("name"));
  await renameCategory(from, to);
  revalidatePath("/products", "layout");
}
