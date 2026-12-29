"use client";

import Image from "next/image";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

// Shrinks the photo in the browser so it can be stored with the product
async function shrink(file: File) {
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 320;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas is not available");
  const side = Math.min(bitmap.width, bitmap.height);
  context.fillStyle = "#fff";
  context.fillRect(0, 0, 320, 320);
  context.drawImage(
    bitmap,
    (bitmap.width - side) / 2,
    (bitmap.height - side) / 2,
    side,
    side,
    0,
    0,
    320,
    320,
  );
  return canvas.toDataURL("image/jpeg", 0.8);
}

export function ImageField({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor="image" className="block">
        عکس محصول (مربعی برش می‌خورد)
      </label>
      {value && (
        <Image
          src={value}
          alt="پیش‌نمایش عکس محصول"
          width={128}
          height={128}
          className="rounded-xl border"
        />
      )}
      <input
        id="image"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={async (event) => {
          const file = event.target.files?.[0];
          if (!file) return;
          try {
            onChange(await shrink(file));
          } catch {
            toast.error("خواندن عکس ناموفق بود");
          }
        }}
      />
      {value && (
        <Button type="button" variant="ghost" onClick={() => onChange("")}>
          حذف عکس
        </Button>
      )}
    </div>
  );
}
