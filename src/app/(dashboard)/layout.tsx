import { OfflineNotice } from "@/components/feedback/offline-notice";
import { CommandMenu } from "@/components/layout/command-menu";
import { Toaster } from "sonner";
import { Button } from "@/components/ui/button";
import { logout } from "@/features/auth/actions";
import { MobileNav } from "@/components/layout/mobile-nav";
import { NavLinks } from "@/components/layout/nav-links";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export const dynamic = "force-dynamic";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh">
      <a
        href="#main"
        className="sr-only z-50 bg-card p-3 focus:not-sr-only focus:absolute"
      >
        پرش به محتوا
      </a>
      <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 border-e bg-card p-4 lg:block">
        <p className="mb-6 px-3 font-bold">پنل فروشگاه</p>
        <NavLinks />
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex h-16 items-center justify-between border-b bg-card px-4">
          <MobileNav />
          <div className="ms-auto flex items-center gap-2">
            <CommandMenu />
            <ThemeToggle />
            <form action={logout}>
              <Button variant="ghost">خروج</Button>
            </form>
          </div>
        </header>
        <main id="main" className="mx-auto max-w-360 p-4 md:p-6">
          {children}
        </main>
        <OfflineNotice />
        <Toaster position="bottom-left" dir="rtl" richColors />
      </div>
    </div>
  );
}
