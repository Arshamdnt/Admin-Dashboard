import { Database, Palette, Rows3, Store } from "lucide-react";
import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { getRole } from "@/features/auth/guard";
import { setPageSize } from "@/features/settings/actions";
import { getPageSize, PAGE_SIZES } from "@/features/settings/page-size";
import { ResetData } from "@/features/settings/reset-data";
import { StoreForm } from "@/features/settings/store-form";
import { ThemeSettings } from "@/features/settings/theme-settings";
import { formatNumber } from "@/lib/format";
import { getSettings } from "@/server/settings";

export const metadata: Metadata = { title: "تنظیمات" };

type SectionProps = {
  icon: typeof Store;
  title: string;
  hint: string;
  children: React.ReactNode;
};

function Section({ icon: Icon, title, hint, children }: SectionProps) {
  return (
    <section className="grid gap-4 rounded-2xl border bg-card p-6 shadow-sm md:grid-cols-[14rem_1fr]">
      <div>
        <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon className="size-5" aria-hidden />
        </span>
        <h2 className="mt-3 font-bold">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{hint}</p>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default async function Page() {
  const [settings, pageSize, role] = await Promise.all([
    getSettings(),
    getPageSize(),
    getRole(),
  ]);
  const isAdmin = role === "admin";

  return (
    <div className="max-w-4xl space-y-4">
      <div>
        <h1 className="text-2xl font-bold">تنظیمات</h1>
        <p className="text-sm text-muted-foreground">
          نقش شما: {isAdmin ? "مدیر" : "بیننده"}
        </p>
      </div>
      <Section
        icon={Store}
        title="فروشگاه"
        hint="روی فاکتور چاپ می‌شود. آستانه، محصولات کم‌موجودی را مشخص می‌کند."
      >
        <StoreForm values={settings} canEdit={isAdmin} />
      </Section>
      <Section icon={Palette} title="ظاهر" hint="پوسته‌ی پنل را انتخاب کنید.">
        <ThemeSettings />
      </Section>
      <Section icon={Rows3} title="جدول‌ها" hint="تعداد ردیف در هر صفحه.">
        <form action={setPageSize} className="inline-flex gap-1 rounded-xl bg-muted p-1">
          {PAGE_SIZES.map((size) => (
            <Button
              key={size}
              name="size"
              value={size}
              variant={size === pageSize ? "default" : "ghost"}
              aria-pressed={size === pageSize}
            >
              {formatNumber(size)} ردیف
            </Button>
          ))}
        </form>
      </Section>
      {isAdmin && (
        <Section
          icon={Database}
          title="داده‌ی نمونه"
          hint="دموی عمومی را به حالت اولیه برمی‌گرداند."
        >
          <ResetData />
        </Section>
      )}
    </div>
  );
}
