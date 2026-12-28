"use client";

import { AlertDialog } from "radix-ui";
import { useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { deleteProduct } from "./actions";

export function DeleteProduct({ id, name }: { id: string; name: string }) {
  const [pending, startTransition] = useTransition();
  const remove = () =>
    startTransition(async () => {
      try {
        await deleteProduct(id);
        toast.success("محصول حذف شد");
      } catch {
        toast.error("حذف محصول ناموفق بود");
      }
    });

  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger
        className="text-red-700 underline dark:text-red-400"
        disabled={pending}
      >
        حذف
      </AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className="fixed inset-0 bg-black/50" />
        <AlertDialog.Content className="fixed inset-x-4 top-1/3 mx-auto max-w-sm rounded-lg border bg-card p-6">
          <AlertDialog.Title className="font-bold">حذف محصول</AlertDialog.Title>
          <AlertDialog.Description className="mt-2 text-sm whitespace-normal text-muted-foreground">
            «{name}» برای همیشه حذف شود؟
          </AlertDialog.Description>
          <div className="mt-4 flex justify-end gap-2">
            <AlertDialog.Cancel asChild>
              <Button variant="ghost">انصراف</Button>
            </AlertDialog.Cancel>
            <AlertDialog.Action asChild>
              <Button onClick={remove}>حذف</Button>
            </AlertDialog.Action>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
