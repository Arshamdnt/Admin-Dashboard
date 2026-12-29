"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { formatToman } from "@/lib/format";
import type { Order, OrderStatus } from "@/server/data";
import { changeOrder } from "./actions";
import {
  actionLabels,
  allowedActions,
  orderStatusLabels,
  type OrderAction,
} from "./status";

export type Card = { order: Order; customer: string };
const targets: Partial<Record<OrderStatus, OrderAction>> = {
  shipped: "ship",
  delivered: "deliver",
  cancelled: "cancel",
};
const columns: OrderStatus[] = ["pending", "shipped", "delivered", "cancelled"];

export function Board({ cards, canEdit }: { cards: Card[]; canEdit: boolean }) {
  const [pending, startTransition] = useTransition();
  const [dragged, setDragged] = useState<Order | null>(null);
  const [cancelling, setCancelling] = useState<Order | null>(null);

  function run(order: Order, action: OrderAction) {
    const data = new FormData();
    data.set("action", action);
    startTransition(async () => {
      try {
        await changeOrder(order.id, data);
        toast.success(`${order.id}: ${actionLabels[action]}`);
      } catch {
        toast.error("تغییر وضعیت ناموفق بود");
      }
    });
  }
  // Cancelling cannot be undone, so it is confirmed first
  const request = (order: Order, action: OrderAction) =>
    action === "cancel" ? setCancelling(order) : run(order, action);

  return (
    <div aria-busy={pending} className="space-y-3">
      {cancelling && (
        <div
          role="alertdialog"
          aria-label="تأیید لغو"
          className="flex flex-wrap items-center gap-2 rounded-xl border bg-card p-3"
        >
          <span>سفارش {cancelling.id} لغو شود؟</span>
          <Button
            autoFocus
            onClick={() => {
              run(cancelling, "cancel");
              setCancelling(null);
            }}
          >
            بله، لغو شود
          </Button>
          <Button variant="ghost" onClick={() => setCancelling(null)}>
            انصراف
          </Button>
        </div>
      )}
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {columns.map((status) => (
          <section
            key={status}
            aria-label={orderStatusLabels[status]}
            onDragOver={(event) => {
              const action = targets[status];
              if (dragged && action && allowedActions(dragged).includes(action))
                event.preventDefault();
            }}
            onDrop={(event) => {
              event.preventDefault();
              const action = targets[status];
              if (dragged && action) request(dragged, action);
              setDragged(null);
            }}
            className="min-h-64 space-y-2 rounded-xl border bg-muted/50 p-3"
          >
            <h2 className="font-bold">{orderStatusLabels[status]}</h2>
            {cards
              .filter((c) => c.order.status === status)
              .map(({ order, customer }) => {
                const actions = canEdit
                  ? allowedActions(order).filter((a) => a !== "refund")
                  : [];
                return (
                  <article
                    key={order.id}
                    draggable={actions.length > 0 && !pending}
                    onDragStart={() => setDragged(order)}
                    onDragEnd={() => setDragged(null)}
                    className={`rounded-lg border bg-card p-3 text-sm shadow-sm ${actions.length ? "cursor-grab" : ""}`}
                  >
                    <Link className="text-primary underline" href={`/orders/${order.id}`}>
                      {order.id}
                    </Link>
                    <p>{customer}</p>
                    <p className="font-medium">{formatToman(order.total)}</p>
                    {/* Buttons give keyboard and touch users the same moves */}
                    {actions.map((action) => (
                      <Button
                        key={action}
                        variant="ghost"
                        disabled={pending}
                        onClick={() => request(order, action)}
                      >
                        {actionLabels[action]}
                      </Button>
                    ))}
                  </article>
                );
              })}
          </section>
        ))}
      </div>
    </div>
  );
}
