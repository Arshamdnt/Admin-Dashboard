"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import type { StoreSettings } from "@/server/settings";
import { saveStore } from "./actions";

const fields = [
  ["name", "نام فروشگاه", "text"],
  ["phone", "تلفن", "tel"],
  ["address", "نشانی", "text"],
  ["lowStock", "آستانه‌ی کم‌موجودی (عدد)", "number"],
] as const;

export function StoreForm({
  values,
  canEdit,
}: {
  values: StoreSettings;
  canEdit: boolean;
}) {
  const [pending, startTransition] = useTransition();

  return (
    // onSubmit keeps typed values when validation fails
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(async () => {
          try {
            const error = await saveStore(data);
            if (error) toast.error(error);
            else toast.success("تنظیمات ذخیره شد");
          } catch {
            toast.error("ذخیره ناموفق بود");
          }
        });
      }}
    >
      <fieldset disabled={!canEdit || pending} className="grid gap-4 sm:grid-cols-2">
        {fields.map(([name, label, type]) => (
          <label key={name} className="text-sm font-medium">
            {label}
            <input
              name={name}
              type={type}
              defaultValue={values[name]}
              className="mt-1 h-10 w-full rounded-md border bg-background px-3 font-normal disabled:opacity-60"
            />
          </label>
        ))}
        {canEdit && (
          <Button className="justify-self-start sm:col-span-2">ذخیره‌ی تغییرات</Button>
        )}
      </fieldset>
      {!canEdit && (
        <p className="mt-3 text-sm text-muted-foreground">
          ویرایش فقط برای مدیر فعال است.
        </p>
      )}
    </form>
  );
}
