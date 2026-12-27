import type { Metadata } from "next";
// Self-hosted font: builds do not depend on an external font service
import "@fontsource-variable/vazirmatn";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/theme-provider";

export const metadata: Metadata = {
  title: { default: "پنل مدیریت فروشگاه", template: "%s | پنل مدیریت" },
  description: "داشبورد مدیریت فروشگاه آنلاین (نسخه‌ی نمایشی)",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body className="min-h-dvh antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
