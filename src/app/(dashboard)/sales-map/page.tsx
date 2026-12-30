import type { Metadata } from "next";
import { revenueOf } from "@/features/orders/metrics";
import { SalesMap } from "@/features/three/scenes";
import { WebGLGate } from "@/features/three/webgl-gate";
import { formatToman } from "@/lib/format";
import { getData } from "@/server/repository";

export const metadata: Metadata = { title: "نقشه‌ی فروش" };

export default async function Page() {
  const { customers, orders } = await getData();
  const data = [...new Set(customers.map((c) => c.city))]
    .map((city) => {
      const ids = new Set(customers.filter((c) => c.city === city).map((c) => c.id));
      return { city, total: revenueOf(orders.filter((o) => ids.has(o.customerId))) };
    })
    .sort((a, b) => b.total - a.total);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">نقشه‌ی فروش</h1>
      <p className="text-sm text-muted-foreground">
        ارتفاع هر ستون درآمد آن شهر است (م: میلیون تومان). نقشه تقریبی است.
      </p>
      <div className="h-112 overflow-hidden rounded-2xl border bg-card" dir="ltr">
        <WebGLGate
          fallback={
            <p className="p-6" dir="rtl">
              نمای سه‌بعدی در دسترس نیست. جدول پایین همان داده را دارد.
            </p>
          }
        >
          <SalesMap data={data} />
        </WebGLGate>
      </div>
      <ol className="divide-y rounded-xl border bg-card">
        {data.map(({ city, total }) => (
          <li key={city} className="flex justify-between p-3">
            <span>{city}</span>
            <span>{formatToman(total)}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
