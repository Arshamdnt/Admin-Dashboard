import type { Metadata } from "next";
import { ThemeSettings } from "@/features/settings/theme-settings";

export const metadata: Metadata = { title: "تنظیمات" };

export default function Page() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">تنظیمات</h1>
      <ThemeSettings />
    </div>
  );
}
