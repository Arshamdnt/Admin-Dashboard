"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import { createOrder } from "./actions";

type Option = { id: string; label: string };

export function OrderForm({
  customers,
  products,
}: {
  customers: Option[];
  products: Option[];
}) {
  const [count, setCount] = useState(1);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();
  const field = "bg-card h-10 rounded-md border px-3";
  const options = (list: Option[]) =>
    list.map((o) => (
      <option key={o.id} value={o.id}>
        {o.label}
      </option>
    ));

  return (
    <form
      className="max-w-xl space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(async () => setError(await createOrder("", data)));
      }}
    >
      <label className="block">
        مشتری
        <select name="customerId" required className={`${field} mt-1 w-full`}>
          <option value="">انتخاب کنید</option>
          {options(customers)}
        </select>
      </label>
      {Array.from({ length: count }, (_, i) => (
        <fieldset key={i} className="flex gap-2">
          <legend className="sr-only">قلم {i + 1}</legend>
          <select
            name="productId"
            aria-label="محصول"
            className={`${field} min-w-0 flex-1`}
          >
            <option value="">انتخاب محصول</option>
            {options(products)}
          </select>
          <input
            name="quantity"
            type="number"
            min={1}
            defaultValue={1}
            aria-label="تعداد"
            className={`${field} w-24`}
          />
        </fieldset>
      ))}
      <Button type="button" variant="ghost" onClick={() => setCount(count + 1)}>
        افزودن قلم
      </Button>
      <label className="flex items-center gap-2">
        <input type="checkbox" name="paid" />
        پرداخت شده است
      </label>
      {error && (
        <p role="alert" className="text-sm text-red-700 dark:text-red-400">
          {error}
        </p>
      )}
      <Button disabled={pending}>ثبت سفارش</Button>
    </form>
  );
}
