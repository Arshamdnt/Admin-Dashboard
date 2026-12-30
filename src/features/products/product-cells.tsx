import { Cpu, House, Package, Shirt } from "lucide-react";
import Image from "next/image";
import { formatNumber } from "@/lib/format";

const looks: Record<string, { icon: typeof Package; tone: string }> = {
  دیجیتال: { icon: Cpu, tone: "from-indigo-500 to-sky-500" },
  خانه: { icon: House, tone: "from-amber-500 to-rose-500" },
  پوشاک: { icon: Shirt, tone: "from-emerald-500 to-teal-500" },
};

export function ProductName({
  name,
  sku,
  category,
  image,
}: {
  name: string;
  sku: string;
  category: string;
  image: string;
}) {
  const { icon: Icon, tone } = looks[category] ?? {
    icon: Package,
    tone: "from-slate-500 to-slate-700",
  };
  return (
    <span className="flex items-center gap-3">
      {/* Generated artwork stands in for product photos */}
      {image ? (
        <Image
          unoptimized
          src={image}
          alt=""
          width={44}
          height={44}
          className="size-11 shrink-0 rounded-xl object-cover"
        />
      ) : (
        <span
          className={`flex size-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br text-white ${tone}`}
        >
          <Icon className="size-5" aria-hidden />
        </span>
      )}
      <span>
        <span className="block font-medium">{name}</span>
        <span className="block text-xs text-muted-foreground" dir="ltr">
          {sku}
        </span>
      </span>
    </span>
  );
}

export function StockLevel({ stock, lowAt }: { stock: number; lowAt: number }) {
  const [label, color] =
    stock === 0
      ? ["ناموجود", "bg-red-500"]
      : stock < lowAt
        ? ["رو به اتمام", "bg-amber-500"]
        : ["موجود", "bg-green-500"];
  return (
    <span className="block w-28">
      <span className="flex justify-between text-xs">
        <span>{label}</span>
        <span>{formatNumber(stock)}</span>
      </span>
      <span aria-hidden className="mt-1 block h-1.5 rounded-full bg-muted">
        <span
          className={`block h-1.5 rounded-full ${color}`}
          style={{ width: `${Math.min(100, (stock / 64) * 100)}%` }}
        />
      </span>
    </span>
  );
}
