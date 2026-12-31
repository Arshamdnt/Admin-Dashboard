# پنل مدیریت فروشگاه | Admin Dashboard

داشبورد مدیریتی مدرن، فارسی و راست‌به‌چپ (RTL) توسعه‌یافته با Next.js و TypeScript، مناسب مدیریت فروشگاه آنلاین.

## 🚀 Live Demo

**[مشاهده نسخه آنلاین پروژه](https://admin-dashboard-zeta-eight-97.vercel.app)**

نسخه آنلاین پروژه روی Vercel منتشر شده و امکان بررسی رابط کاربری و قابلیت‌های داشبورد را فراهم می‌کند.

## ✨ امکانات

- ورود آزمایشی با دو سطح دسترسی
- داشبورد آماری و نمودارهای فروش
- مدیریت محصولات و نمایش اطلاعات آن‌ها
- مدیریت سفارش‌ها و مشاهده جزئیات سفارش
- مدیریت مشتریان
- جستجو، مرتب‌سازی و صفحه‌بندی جداول
- فرم ایجاد و ویرایش محصولات
- پشتیبانی از حالت تاریک و روشن
- رابط کاربری فارسی و کاملاً راست‌به‌چپ (RTL)
- طراحی واکنش‌گرا (Responsive)

## 🛠️ تکنولوژی‌ها

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Tables:** TanStack Table
- **Charts:** Recharts
- **Forms:** React Hook Form
- **Validation:** Zod
- **ORM:** Drizzle ORM
- **Database:** PostgreSQL (Neon)

## ⚙️ نصب و اجرا

ابتدا مخزن را دریافت کنید:

```bash
git clone YOUR_REPOSITORY_URL
cd YOUR_PROJECT_FOLDER
npm install
npm run dev
```

سپس وارد آدرس زیر شوید:

```text
http://localhost:3000
```

## 🔐 حساب‌های آزمایشی

**حساب بیننده (فقط خواندن):**

```text
Email: demo@example.com
Password: demo1234
```

**حساب مدیر:**

```text
Email: admin@example.com
Password: مقدار ADMIN_PASSWORD
```

## 🗄️ راه‌اندازی دیتابیس (Neon)

1. در [Neon](https://neon.tech/) یک پروژه PostgreSQL ایجاد کنید.
2. رشته اتصال Pooled را در فایل `.env.local` قرار دهید.
3. متغیر محیطی `DATABASE_URL` را تنظیم کنید.
4. دستورات زیر را اجرا کنید:

```bash
npm run db:push
npm run db:seed
```

دستور Seed داده‌های نمونه را مجدداً ایجاد می‌کند.

در صورت تنظیم نبودن `DATABASE_URL`، برنامه از داده‌های حافظه‌ای استفاده می‌کند.

## 🔍 بررسی و تست پروژه

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

برای تست End-to-End:

```bash
npx playwright install chromium
npm run test:e2e
```

## ☁️ انتشار روی Vercel

1. پروژه را در GitHub قرار دهید.
2. وارد [Vercel](https://vercel.com/) شوید.
3. مخزن GitHub را Import کنید.
4. متغیر محیطی `DATABASE_URL` را تنظیم کنید.
5. پروژه را Deploy کنید.

**نکته:** فایل `.env.local` و اطلاعات حساس نباید در GitHub منتشر شوند.

## 📁 ساختار پروژه و تصمیمات فنی

- `src/app`: مدیریت صفحات و مسیرها با Next.js App Router
- `src/features`: منطق و کامپوننت‌های مربوط به هر بخش
- `src/server`: منطق سمت سرور و دسترسی به داده‌ها
- وضعیت جداول در URL نگهداری می‌شود.
- فیلترها در سمت سرور پردازش می‌شوند.
- اعتبارسنجی فرم و Server Action از یک Schema مشترک استفاده می‌کنند.

## 🔒 امنیت و محدودیت‌ها

- دو حساب کاربری ثابت برای دسترسی آزمایشی
- عدم وجود سیستم ثبت‌نام و مدیریت کاربران
- عدم پیاده‌سازی محدودیت تعداد تلاش‌های ورود
- پردازش فیلتر و صفحه‌بندی در حافظه سرور
- متغیر `AUTH_SECRET` در محیط Production الزامی است و باید حداقل ۳۲ نویسه تصادفی داشته باشد.

---

**Built with Next.js, TypeScript & Tailwind CSS.**