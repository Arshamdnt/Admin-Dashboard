"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import type { Customer } from "@/server/data";
import { saveCustomer } from "./actions";

export function CustomerForm({ customer }: { customer?: Customer }) {
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();
  const fields = [
    ["name", "نام", "text"],
    ["email", "ایمیل", "email"],
    ["city", "شهر", "text"],
  ] as const;

  return (
    // onSubmit keeps the typed values when the server returns an error
    <form
      className="max-w-md space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(async () =>
          setError(await saveCustomer(customer?.id ?? null, "", data)),
        );
      }}
    >
      {fields.map(([name, label, type]) => (
        <label key={name} className="block">
          {label}
          <input
            name={name}
            type={type}
            required
            defaultValue={customer?.[name]}
            className="mt-1 h-10 w-full rounded-md border bg-card px-3"
          />
        </label>
      ))}
      {error && (
        <p role="alert" className="text-sm text-red-700 dark:text-red-400">
          {error}
        </p>
      )}
      <Button disabled={pending}>ذخیره‌ی مشتری</Button>
    </form>
  );
}
