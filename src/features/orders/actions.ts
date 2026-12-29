"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/features/auth/guard";
import { getData, insertOrder, saveOrder, upsertProduct } from "@/server/repository";
import { applyAction } from "./status";

const MANUAL = "ثبت دستی";

export async function changeOrder(id: string, formData: FormData) {
  await requireAdmin();
  const action = z
    .enum(["ship", "deliver", "cancel", "refund"])
    .parse(formData.get("action"));
  const order = (await getData()).orders.find((o) => o.id === id);
  if (!order) throw new Error("Order not found");
  await saveOrder(applyAction(order, action, new Date().toISOString()));
  // Only manual orders reserved stock, so only they return it
  if (action === "cancel" && order.history.some((e) => e.label === MANUAL)) {
    for (const item of order.items) {
      const product = (await getData()).products.find((p) => p.id === item.productId);
      if (product)
        await upsertProduct({ ...product, stock: product.stock + item.quantity });
    }
  }
  revalidatePath("/orders");
  revalidatePath(`/orders/${id}`);
}

export async function createOrder(_: string, formData: FormData) {
  await requireAdmin();
  const { customers, products, orders } = await getData();
  const customerId = String(formData.get("customerId"));
  if (!customers.some((c) => c.id === customerId)) return "مشتری را انتخاب کنید";

  // Merge repeated products so stock is checked against the total quantity
  const quantities = new Map<string, number>();
  const amounts = formData.getAll("quantity").map(Number);
  formData.getAll("productId").forEach((id, i) => {
    if (id)
      quantities.set(String(id), (quantities.get(String(id)) ?? 0) + (amounts[i] ?? 0));
  });
  if (quantities.size === 0) return "حداقل یک محصول انتخاب کنید";

  const lines = [...quantities].map(([id, quantity]) => ({
    product: products.find((p) => p.id === id),
    quantity,
  }));
  const items = [];
  for (const { product, quantity } of lines) {
    if (!product || product.status !== "active") return "محصول نامعتبر است";
    if (!Number.isInteger(quantity) || quantity < 1) return "تعداد نامعتبر است";
    if (quantity > product.stock) return `موجودی «${product.name}» کافی نیست`;
    items.push({
      productId: product.id,
      name: product.name,
      unitPrice: product.price,
      quantity,
    });
  }

  const at = new Date().toISOString();
  const id = `o${Math.max(1000, ...orders.map((o) => Number(o.id.slice(1)) || 0)) + 1}`;
  await insertOrder({
    id,
    customerId,
    items,
    createdAt: at,
    status: "pending",
    total: items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    paymentStatus: formData.get("paid") ? "paid" : "unpaid",
    history: [{ label: MANUAL, at }],
  });
  for (const { product, quantity } of lines) {
    if (product) await upsertProduct({ ...product, stock: product.stock - quantity });
  }
  revalidatePath("/orders");
  redirect(`/orders/${id}`);
}
