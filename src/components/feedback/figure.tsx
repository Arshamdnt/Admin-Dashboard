"use client";

import {
  Basket,
  Drawer,
  Exploded,
  Loupe,
  Plug,
  Query,
  Router,
} from "@lucasmarkes/hairline/react";
import { cn } from "@/lib/utils";

// Decorative line figures; every label is Persian for screen readers
const figures = {
  login: { Component: Exploded, label: "طرح لایه‌های یک پنجره‌ی برنامه" },
  empty: { Component: Loupe, label: "ذره‌بین روی برگه‌ی خالی" },
  notFound: { Component: Query, label: "طرح علامت سؤال" },
  error: { Component: Plug, label: "دوشاخه‌ی جدا از پریز" },
  offline: { Component: Router, label: "طرح مودم" },
  stocked: { Component: Basket, label: "طرح سبد خالی" },
  noOrders: { Component: Drawer, label: "طرح کشوی خالی" },
} as const;

export function Figure({
  name,
  className,
}: {
  name: keyof typeof figures;
  className?: string;
}) {
  const { Component, label } = figures[name];
  return (
    <div className={cn("figure w-full max-w-xs", className)}>
      <Component label={label} intensity={0.6} play />
    </div>
  );
}
