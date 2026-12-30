"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { DateField } from "./date-field";
import { paymentLabels } from "@/lib/labels";
import { useEffect, useRef, useTransition } from "react";

export function Filters({
  statuses,
  categories,
  orderFilters,
  cities,
}: {
  cities?: string[];
  orderFilters?: boolean;
  statuses?: [string, string][];
  categories?: string[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [pending, startTransition] = useTransition();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const field = "bg-card h-10 rounded-md border px-3 text-sm";

  const search = useRef<HTMLInputElement>(null);
  const query = params.get("q") ?? "";
  useEffect(() => {
    // Never overwrite text while the user is typing
    if (search.current && document.activeElement !== search.current)
      search.current.value = query;
  }, [query]);

  useEffect(() => () => clearTimeout(timer.current), []);

  function update(key: string, value: string) {
    // Read the live URL so a delayed search never drops a newer filter
    const next = new URLSearchParams(window.location.search);
    if (value) next.set(key, value);
    else next.delete(key);
    next.delete("page");
    startTransition(() => router.replace(`${pathname}?${next}`, { scroll: false }));
  }

  return (
    <div role="search" aria-busy={pending} className="flex flex-wrap items-center gap-2">
      <input
        ref={search}
        type="search"
        aria-label="جستجو"
        placeholder="جستجو"
        className={field}
        defaultValue={params.get("q") ?? ""}
        onChange={(event) => {
          const { value } = event.target;
          clearTimeout(timer.current);
          timer.current = setTimeout(() => update("q", value), 300);
        }}
      />
      {statuses && (
        <select
          aria-label="وضعیت"
          className={field}
          value={params.get("status") ?? ""}
          onChange={(event) => update("status", event.target.value)}
        >
          <option value="">همه‌ی وضعیت‌ها</option>
          {statuses.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      )}
      {categories && (
        <select
          aria-label="دسته"
          className={field}
          value={params.get("category") ?? ""}
          onChange={(event) => update("category", event.target.value)}
        >
          <option value="">همه‌ی دسته‌ها</option>
          {categories.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      )}
      {orderFilters && (
        <>
          <select
            aria-label="پرداخت"
            className={field}
            value={params.get("payment") ?? ""}
            onChange={(event) => update("payment", event.target.value)}
          >
            <option value="">همه‌ی پرداخت‌ها</option>
            {Object.entries(paymentLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          <DateField
            label="از تاریخ"
            value={params.get("from") ?? ""}
            onChange={(v) => update("from", v)}
          />
          <DateField
            label="تا تاریخ"
            value={params.get("to") ?? ""}
            onChange={(v) => update("to", v)}
          />
        </>
      )}
      {cities && (
        <>
          <select
            aria-label="شهر"
            className={field}
            value={params.get("city") ?? ""}
            onChange={(event) => update("city", event.target.value)}
          >
            <option value="">همه‌ی شهرها</option>
            {cities.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
          <input
            type="number"
            min={0}
            aria-label="حداقل مجموع خرید (تومان)"
            placeholder="حداقل خرید (تومان)"
            className={field}
            defaultValue={params.get("min") ?? ""}
            onChange={(event) => {
              const { value } = event.target;
              clearTimeout(timer.current);
              timer.current = setTimeout(() => update("min", value), 300);
            }}
          />
        </>
      )}
      <span role="status" className="text-sm text-muted-foreground">
        {pending ? "در حال جستجو…" : ""}
      </span>
    </div>
  );
}
