# پنل مدیریت فروشگاه | Admin Dashboard

داشبورد مدیریتی مدرن، فارسی و راست‌به‌چپ (RTL) برای مدیریت فروشگاه آنلاین، توسعه‌یافته با Next.js و TypeScript.

**🚀 [مشاهده نسخه آنلاین](https://admin-dashboard-zeta-eight-97.vercel.app)**: برای ورود از [حساب آزمایشی](#-حسابهای-آزمایشی) استفاده کنید.

## 📑 فهرست

- [امکانات](#-امکانات)
- [تکنولوژی‌ها](#️-تکنولوژیها)
- [نصب و اجرا](#️-نصب-و-اجرا)
- [حساب‌های آزمایشی](#-حسابهای-آزمایشی)
- [بررسی و تست](#-بررسی-و-تست-پروژه)
- [انتشار روی Vercel](#️-انتشار-روی-vercel)
- [ساختار و تصمیمات فنی](#-ساختار-پروژه-و-تصمیمات-فنی)
- [امنیت و محدودیت‌ها](#-امنیت-و-محدودیتها)

## ✨ امکانات

- ورود آزمایشی با دو سطح دسترسی (بیننده و مدیر)
- داشبورد آماری و نمودارهای فروش
- مدیریت محصولات، همراه با فرم ایجاد و ویرایش
- مدیریت سفارش‌ها و مشاهده جزئیات هر سفارش
- مدیریت مشتریان
- جستجو، مرتب‌سازی و صفحه‌بندی جداول
- حالت تاریک و روشن
- رابط کاربری فارسی و کاملاً راست‌به‌چپ (RTL)
- طراحی واکنش‌گرا (Responsive)

## 🛠️ تکنولوژی‌ها

| بخش | ابزار |
| --- | --- |
| Framework | Next.js (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Tables | TanStack Table |
| Charts | Recharts |
| Forms | React Hook Form |
| Validation | Zod |
| ORM | Drizzle ORM |
| Database | PostgreSQL (Neon) |

## ⚙️ نصب و اجرا

### پیش‌نیازها

- Node.js و npm
- Git
- حساب [Neon](https://neon.tech/) (اختیاری)

### اجرای سریع

```bash
git clone YOUR_REPOSITORY_URL
cd YOUR_PROJECT_FOLDER
npm install
npm run dev
```

سپس آدرس `http://localhost:3000` را باز کنید.

### متغیرهای محیطی

فایل `.env.local` را در ریشه پروژه بسازید:

```env
DATABASE_URL=your_neon_pooled_connection_string
ADMIN_PASSWORD=your_admin_password
AUTH_SECRET=your_random_secret_at_least_32_chars
```

| متغیر | توضیح |
| --- | --- |
| `DATABASE_URL` | رشته اتصال PostgreSQL. اگر تنظیم نشود، برنامه از داده‌های حافظه‌ای استفاده می‌کند. |
| `ADMIN_PASSWORD` | رمز عبور حساب مدیر |
| `AUTH_SECRET` | در محیط Production الزامی است (حداقل ۳۲ نویسه تصادفی). |

### 🗄️ راه‌اندازی دیتابیس (Neon)

1. در [Neon](https://neon.tech/) یک پروژه PostgreSQL ایجاد کنید.
2. رشته اتصال Pooled را در متغیر `DATABASE_URL` قرار دهید.
3. جداول را بسازید و داده‌های نمونه را وارد کنید:

```bash
npm run db:push
npm run db:seed
```

> ⚠️ دستور Seed داده‌های نمونه را از نو ایجاد می‌کند. پیش از اجرای آن روی دیتابیسی با داده‌های مهم احتیاط کنید.

## 🔐 حساب‌های آزمایشی

| نقش | ایمیل | رمز عبور |
| --- | --- | --- |
| بیننده (فقط خواندن) | `demo@example.com` | `demo1234` |
| مدیر | `admin@example.com` | مقدار `ADMIN_PASSWORD` |

## 🔍 بررسی و تست پروژه

```bash
npm run lint        # بررسی کیفیت کد
npm run typecheck   # بررسی تایپ‌ها
npm test            # اجرای تست‌ها
npm run build       # ساخت نسخه Production
```

تست End-to-End:

```bash
npx playwright install chromium
npm run test:e2e
```

## ☁️ انتشار روی Vercel

1. پروژه را در GitHub قرار دهید.
2. در [Vercel](https://vercel.com/) مخزن را Import کنید.
3. متغیرهای `DATABASE_URL`، `ADMIN_PASSWORD` و `AUTH_SECRET` را تنظیم کنید.
4. پروژه را Deploy کنید.

> **نکته:** فایل `.env.local` و اطلاعات حساس نباید در GitHub منتشر شوند.

## 📁 ساختار پروژه و تصمیمات فنی

```text
src/
├── app/        # صفحات و مسیرها (App Router)
├── features/   # منطق و کامپوننت‌های هر بخش
└── server/     # منطق سمت سرور و دسترسی به داده‌ها
```

- وضعیت جداول در URL نگهداری می‌شود.
- فیلترها در سمت سرور پردازش می‌شوند.
- فرم‌ها و Server Actionها برای اعتبارسنجی از یک Schema مشترک استفاده می‌کنند.

## 🔒 امنیت و محدودیت‌ها

این پروژه نسخه نمایشی است و محدودیت‌های زیر را دارد:

- فقط دو حساب کاربری ثابت وجود دارد.
- سیستم ثبت‌نام و مدیریت کاربران ندارد.
- تعداد تلاش‌های ورود محدود نمی‌شود.
- فیلتر و صفحه‌بندی در حافظه سرور انجام می‌شود.

---

**Built with Next.js, TypeScript & Tailwind CSS.**