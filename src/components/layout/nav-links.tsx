"use client";

import {
  LayoutDashboard,
  Package,
  Settings,
  ShoppingCart,
  Users,
  Warehouse,
  Map,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/dashboard", label: "نمای کلی", icon: LayoutDashboard },
  { href: "/products", label: "محصولات", icon: Package },
  { href: "/orders", label: "سفارش‌ها", icon: ShoppingCart },
  { href: "/customers", label: "مشتریان", icon: Users },
  { href: "/inventory", label: "انبار سه‌بعدی", icon: Warehouse },
  { href: "/sales-map", label: "نقشه‌ی فروش", icon: Map },
  { href: "/settings", label: "تنظیمات", icon: Settings },
] as const;

export function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav aria-label="منوی اصلی" className="flex flex-col gap-1">
      {links.map(({ href, label, icon: Icon }) => {
        const isActive = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2 text-sm",
              isActive
                ? "bg-primary font-medium text-primary-foreground"
                : "text-muted-foreground hover:bg-muted",
            )}
          >
            <Icon className="size-5" aria-hidden />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
