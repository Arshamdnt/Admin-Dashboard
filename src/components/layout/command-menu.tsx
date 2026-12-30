"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Dialog } from "radix-ui";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const commands = [
  ["/dashboard", "نمای کلی"],
  ["/products", "محصولات"],
  ["/orders", "سفارش‌ها"],
  ["/customers", "مشتریان"],
  ["/inventory", "انبار سه‌بعدی"],
  ["/sales-map", "نقشه‌ی فروش"],
  ["/settings", "تنظیمات"],
] as const;

export function CommandMenu() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      // event.code also works with a Persian keyboard layout
      if ((event.ctrlKey || event.metaKey) && event.code === "KeyK") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(value) => {
        setOpen(value);
        setText("");
      }}
    >
      <Dialog.Trigger asChild>
        <Button variant="ghost">
          <span className="sr-only sm:not-sr-only">پرش سریع</span>{" "}
          <kbd dir="ltr">Ctrl K</kbd>
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/50" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-x-4 top-24 mx-auto max-w-md rounded-lg border bg-card p-4"
        >
          <Dialog.Title className="mb-2 font-bold">پرش سریع</Dialog.Title>
          <input
            aria-label="نام صفحه"
            onKeyDown={(event) => {
              const first = commands.find(([, label]) => label.includes(text.trim()));
              if (event.key === "Enter" && first) {
                setOpen(false);
                router.push(first[0]);
              }
            }}
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="mb-2 h-10 w-full rounded-md border bg-card px-3"
          />
          {commands
            .filter(([, label]) => label.includes(text.trim()))
            .map(([href, label]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="block rounded-md p-2 hover:bg-muted"
              >
                {label}
              </Link>
            ))}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
