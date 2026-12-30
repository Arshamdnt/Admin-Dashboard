import { Figure } from "@/components/feedback/figure";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 p-6 text-center">
      <Figure name="notFound" className="figure-page" />
      <h1 className="text-2xl font-bold">صفحه پیدا نشد</h1>
      <p className="text-muted-foreground">نشانی را بررسی کنید یا به داشبورد برگردید.</p>
      <Button asChild>
        <Link href="/dashboard">بازگشت به داشبورد</Link>
      </Button>
    </main>
  );
}
