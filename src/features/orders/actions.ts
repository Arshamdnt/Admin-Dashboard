"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/features/auth/guard";
import { getData, saveOrder } from "@/server/repository";
import { applyAction } from "./status";

export async function changeOrder(id: string, formData: FormData) {
  await requireAdmin();
  const action = z
    .enum(["ship", "deliver", "cancel", "refund"])
    .parse(formData.get("action"));
  const order = (await getData()).orders.find((o) => o.id === id);
  if (!order) throw new Error("Order not found");
  await saveOrder(applyAction(order, action, new Date().toISOString()));
  revalidatePath("/orders");
  revalidatePath(`/orders/${id}`);
}
