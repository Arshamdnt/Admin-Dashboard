"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/features/auth/guard";
import { getData, OrderError, placeOrder, transitionOrder } from "@/server/repository";
import { MANUAL_ORDER_LABEL } from "@/lib/labels";
import { applyAction } from "./status";

export async function changeOrder(id: string, formData: FormData) {
  await requireAdmin();
  const action = z
    .enum(["ship", "deliver", "cancel", "refund"])
    .parse(formData.get("action"));
  const order = (await getData()).orders.find((o) => o.id === id);
  if (!order) throw new Error("Order not found");
  // Only manual orders reserved stock, so only they return it
  const restock =
    action === "cancel" && order.history.some((e) => e.label === MANUAL_ORDER_LABEL);
  await transitionOrder(
    order,
    applyAction(order, action, new Date().toISOString()),
    restock,
  );
  revalidatePath("/", "layout");
}

export async function createOrder(_: string, formData: FormData) {
  await requireAdmin();
  const customerId = String(formData.get("customerId"));
  if (!(await getData()).customers.some((c) => c.id === customerId))
    return "مشتری را انتخاب کنید";

  // Merge repeated products so stock is checked against the total quantity
  const quantities = new Map<string, number>();
  const amounts = formData.getAll("quantity").map(Number);
  formData.getAll("productId").forEach((value, i) => {
    if (value)
      quantities.set(
        String(value),
        (quantities.get(String(value)) ?? 0) + (amounts[i] ?? 0),
      );
  });
  const lines = [...quantities].map(([productId, quantity]) => ({ productId, quantity }));
  if (lines.length === 0) return "حداقل یک محصول انتخاب کنید";
  if (lines.some((l) => !Number.isInteger(l.quantity) || l.quantity < 1))
    return "تعداد نامعتبر است";

  let id: string;
  try {
    id = await placeOrder({ customerId, lines, paid: Boolean(formData.get("paid")) });
  } catch (error) {
    if (error instanceof OrderError) return error.message;
    throw error;
  }
  revalidatePath("/", "layout");
  redirect(`/orders/${id}`);
}
