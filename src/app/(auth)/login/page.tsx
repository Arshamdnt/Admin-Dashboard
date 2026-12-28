"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { login } from "@/features/auth/actions";

export default function LoginPage() {
  const [error, action, pending] = useActionState(login, "");
  const field = "bg-card mt-1 h-10 w-full rounded-md border px-3";

  return (
    <main className="mx-auto flex min-h-dvh max-w-sm flex-col justify-center p-6">
      <form action={action} className="space-y-4 rounded-lg border bg-card p-6">
        <h1 className="text-xl font-bold">ورود آزمایشی</h1>
        <p className="text-sm text-muted-foreground">
          این نسخه نمایشی است و اطلاعات ورود از پیش پر شده‌اند.
        </p>
        <label className="block">
          ایمیل
          <input
            name="email"
            type="email"
            dir="ltr"
            defaultValue="demo@example.com"
            required
            className={field}
          />
        </label>
        <label className="block">
          رمز عبور
          <input
            name="password"
            type="password"
            dir="ltr"
            defaultValue="demo1234"
            required
            className={field}
          />
        </label>
        {error && (
          <p role="alert" className="text-sm text-red-700 dark:text-red-400">
            {error}
          </p>
        )}
        <Button className="w-full" disabled={pending}>
          ورود
        </Button>
      </form>
    </main>
  );
}
