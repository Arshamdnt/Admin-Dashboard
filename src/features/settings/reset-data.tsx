"use client";

import { AlertDialog } from "radix-ui";
import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { resetData } from "./actions";

export function ResetData() {
  const [pending, startTransition] = useTransition();
  const reset = () =>
    startTransition(async () => {
      try {
        await resetData();
        toast.success("داده‌ی نمونه بازنشانی شد");
      } catch {
        toast.error("بازنشانی ناموفق بود");
      }
    });

  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger asChild>
        <Button
          variant="ghost"
          className="border border-red-500 text-red-700 dark:text-red-400"
          disabled={pending}
        >
          {pending ? "در حال بازنشانی…" : "بازنشانی داده‌ها"}
        </Button>
      </AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className="fixed inset-0 bg-black/50" />
        <AlertDialog.Content className="fixed inset-x-4 top-1/3 mx-auto max-w-sm rounded-xl border bg-card p-6">
          <AlertDialog.Title className="font-bold">بازنشانی داده‌ها</AlertDialog.Title>
          <AlertDialog.Description className="mt-2 text-sm">
            همه‌ی محصولات، سفارش‌ها و مشتریانی که ساخته یا تغییر داده‌اید پاک می‌شوند.
          </AlertDialog.Description>
          <div className="mt-4 flex justify-end gap-2">
            <AlertDialog.Cancel asChild>
              <Button variant="ghost">انصراف</Button>
            </AlertDialog.Cancel>
            <AlertDialog.Action asChild>
              <Button onClick={reset}>بله، بازنشانی شود</Button>
            </AlertDialog.Action>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
