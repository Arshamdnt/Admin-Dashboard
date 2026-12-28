# پنل مدیریت فروشگاه

داشبورد فارسی و راست‌به‌چپ برای نمونه‌کار. داده‌ها ساختگی‌اند.

**امکانات:** ورود آزمایشی، آمار و نمودار فروش، جدول محصولات، سفارش‌ها و مشتریان (جستجو، مرتب‌سازی، صفحه‌بندی)، فرم محصول، جزئیات سفارش، حالت تاریک و روشن.

**فناوری:** Next.js App Router، TypeScript، Tailwind CSS، TanStack Table، Recharts، React Hook Form، Zod، Drizzle، Postgres.

## اجرا

```bash
npm install
npm run dev
```

ورود: `demo@example.com` و `demo1234`. بدون `DATABASE_URL` داده در حافظه می‌ماند.

## دیتابیس (Neon)

1. در Neon یک پروژه بسازید.
2. رشته‌ی اتصال pooled را در `.env.local` با نام `DATABASE_URL` بگذارید.
3. `npm run db:push` و سپس `npm run db:seed` (داده‌ی نمونه را از نو می‌سازد).

## بررسی‌ها

`npm run lint`، `npm run typecheck`، `npm test`، `npm run build`.
برای تست E2E: `npx playwright install chromium` و سپس `npm run test:e2e`.

## انتشار روی Vercel

1. پروژه را به GitHub بفرستید (`.env.local` را commit نکنید).
2. در Vercel مخزن را import کنید.
3. متغیر `DATABASE_URL` را در Environment Variables اضافه کنید و Deploy را بزنید.

## ساختار و تصمیم‌ها

- `src/app`: مسیرها، `src/features`: کد هر بخش، `src/server`: دسترسی به داده.
- وضعیت جدول در URL است و فیلتر روی سرور انجام می‌شود.
- schema فرم و Server Action یکی است.

## حساب‌ها و امنیت

- بیننده: `demo@example.com` و `demo1234` (فقط خواندن).
- مدیر: `admin@example.com` با رمز `ADMIN_PASSWORD`.
- `AUTH_SECRET` (رشته‌ی تصادفی، حداقل ۳۲ نویسه) در محیط production الزامی است.

## محدودیت‌ها

- دو حساب ثابت؛ ثبت‌نام، مدیریت کاربر و محدودیت تعداد تلاش ورود وجود ندارد.
- فیلتر و صفحه‌بندی در حافظه‌ی سرور انجام می‌شود.
