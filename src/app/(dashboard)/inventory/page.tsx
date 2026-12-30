import type { Metadata } from "next";
import Link from "next/link";
import { getRole } from "@/features/auth/guard";
import { Warehouse } from "@/features/three/scenes";
import { WebGLGate } from "@/features/three/webgl-gate";
import { formatNumber } from "@/lib/format";
import { getData } from "@/server/repository";
import { getSettings } from "@/server/settings";

export const metadata: Metadata = { title: "انبار سه‌بعدی" };

export default async function Page() {
  const [{ products }, { lowStock }, role] = await Promise.all([
    getData(),
    getSettings(),
    getRole(),
  ]);
  const boxes = products
    .filter((p) => p.status !== "archived")
    .map((p) => ({ id: p.id, name: p.name, stock: p.stock, lowAt: lowStock }));
  const isAdmin = role === "admin";

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">انبار سه‌بعدی</h1>
      <p className="text-sm text-muted-foreground">
        ارتفاع جعبه موجودی است. سبز: کافی، کهربایی: کم، قرمز: ناموجود. برای چرخاندن بکشید
        {isAdmin ? "، برای ویرایش کلیک کنید" : ""}.
      </p>
      <div className="h-112 overflow-hidden rounded-2xl border bg-card" dir="ltr">
        <WebGLGate
          fallback={
            <p className="p-6" dir="rtl">
              نمای سه‌بعدی در این مرورگر در دسترس نیست. فهرست پایین همان داده را دارد.
            </p>
          }
        >
          <Warehouse boxes={boxes} canOpen={isAdmin} />
        </WebGLGate>
      </div>
      {/* The same data as text, for screen readers and keyboard users */}
      <details className="rounded-xl border bg-card p-4">
        <summary className="cursor-pointer font-medium">فهرست موجودی</summary>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {boxes.map((box) => (
            <li key={box.id}>
              {isAdmin ? (
                <Link
                  className="text-primary underline"
                  href={`/products/${box.id}/edit`}
                >
                  {box.name}
                </Link>
              ) : (
                box.name
              )}
              : {formatNumber(box.stock)}
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
