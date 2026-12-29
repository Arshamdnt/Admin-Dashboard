"use client";

import { Popover } from "radix-ui";
import { useState } from "react";
import { DayPicker } from "@daypicker/persian";
import "react-day-picker/style.css";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/format";

const pad = (n: number) => String(n).padStart(2, "0");

export function DateField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  // Noon keeps the calendar day stable across time zones
  const selected = value ? new Date(`${value}T12:00:00`) : undefined;
  const select = (date: Date | undefined) => {
    onChange(
      date
        ? `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
        : "",
    );
    setOpen(false);
  };

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger asChild>
        <Button variant="ghost" className="border bg-card">
          {label}: {value ? formatDate(`${value}T12:00:00Z`) : "انتخاب"}
        </Button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          sideOffset={4}
          className="z-20 rounded-xl border bg-card p-3 shadow-lg"
        >
          <DayPicker
            mode="single"
            dir="rtl"
            selected={selected}
            defaultMonth={selected}
            onSelect={select}
          />
          {value && (
            <Button variant="ghost" onClick={() => select(undefined)}>
              پاک کردن
            </Button>
          )}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
