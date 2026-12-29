"use client";

import { AlertDialog } from "radix-ui";
import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { formatNumber } from "@/lib/format";
import { bulkProducts } from "./actions";

export function BulkBar({ ids, onDone }: { ids: string[]; onDone: () => void }) {
  const [pending, startTransition] = useTransition();
  const run = (action: "active" | "archived" | "delete") =>
    startTransition(async () => {
      try {
        await bulkProducts(ids, action);
        toast.success("انجام شد");
        onDone();
      } catch {
        toast.error("عملیات ناموفق بود");
      }
    });

  return (
    <div
      role="toolbar"
      aria-label="عملیات گروهی"
      className="flex flex-wrap items-center gap-2 border-b p-3"
    >
      <span className="text-sm">{formatNumber(ids.length)} مورد انتخاب شده</span>
      <Button variant="ghost" disabled={pending} onClick={() => run("active")}>
        فعال‌سازی
      </Button>
      <Button variant="ghost" disabled={pending} onClick={() => run("archived")}>
        بایگانی
      </Button>
      <AlertDialog.Root>
        <AlertDialog.Trigger asChild>
          <Button variant="ghost" disabled={pending}>
            حذف
          </Button>
        </AlertDialog.Trigger>
        <AlertDialog.Portal>
          <AlertDialog.Overlay className="fixed inset-0 bg-black/50" />
          <AlertDialog.Content className="fixed inset-x-4 top-1/3 mx-auto max-w-sm rounded-lg border bg-card p-6">
            <AlertDialog.Title className="font-bold">حذف گروهی</AlertDialog.Title>
            <AlertDialog.Description className="mt-2 text-sm">
              {formatNumber(ids.length)} محصول برای همیشه حذف شود؟
            </AlertDialog.Description>
            <div className="mt-4 flex justify-end gap-2">
              <AlertDialog.Cancel asChild>
                <Button variant="ghost">انصراف</Button>
              </AlertDialog.Cancel>
              <AlertDialog.Action asChild>
                <Button onClick={() => run("delete")}>حذف</Button>
              </AlertDialog.Action>
            </div>
          </AlertDialog.Content>
        </AlertDialog.Portal>
      </AlertDialog.Root>
    </div>
  );
}
