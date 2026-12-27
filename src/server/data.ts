export type ProductStatus = "active" | "draft" | "archived";
export type OrderStatus = "pending" | "shipped" | "delivered" | "cancelled";
export type Toman = number;
export type Product = {
  id: string;
  name: string;
  category: string;
  price: Toman;
  stock: number;
  status: ProductStatus;
};
export type Customer = { id: string; name: string; email: string; city: string };
export type Order = {
  id: string;
  customerId: string;
  productId: string;
  quantity: number;
  total: Toman;
  status: OrderStatus;
  createdAt: string;
};

const pick = <T>(list: readonly [T, ...T[]], i: number): T =>
  list[i % list.length] ?? list[0];
const goods = [
  "هدفون بی‌سیم",
  "کیبورد مکانیکی",
  "ساعت هوشمند",
  "کوله‌پشتی",
  "قهوه‌ساز",
  "چراغ مطالعه",
  "کفش پیاده‌روی",
  "پاوربانک",
] as const;
const models = ["کلاسیک", "حرفه‌ای", "سبک", "پلاس"] as const;
const first = ["سارا", "علی", "مریم", "رضا", "نگار", "امیر", "الهام", "حسین"] as const;
const last = ["احمدی", "کریمی", "رضایی", "موسوی", "محمدی", "صادقی", "نوری"] as const;

function seed() {
  const products: Product[] = Array.from({ length: 32 }, (_, i) => ({
    id: `p${i + 1}`,
    name: `${pick(goods, i)} ${pick(models, Math.floor(i / 8))}`,
    category: pick(["دیجیتال", "خانه", "پوشاک"], i),
    price: (((i * 7) % 23) + 4) * 150_000,
    stock: (i * 11) % 60,
    status: pick(["active", "active", "active", "draft", "archived"], i),
  }));
  const customers: Customer[] = Array.from({ length: 24 }, (_, i) => ({
    id: `c${i + 1}`,
    name: `${pick(first, i)} ${pick(last, i)}`,
    email: `user${i + 1}@example.com`,
    city: pick(["تهران", "اصفهان", "شیراز", "تبریز", "مشهد"], i),
  }));
  const now = Date.parse("2026-12-27T12:00:00Z");
  const orders: Order[] = Array.from({ length: 120 }, (_, i) => {
    const product = products[(i * 5) % products.length]!;
    const quantity = (i % 3) + 1;
    return {
      id: `o${1001 + i}`,
      customerId: customers[(i * 7) % customers.length]!.id,
      productId: product.id,
      quantity,
      total: product.price * quantity,
      status: pick(["delivered", "delivered", "shipped", "pending", "cancelled"], i * 3),
      createdAt: new Date(now - ((i * 13) % 30) * 86_400_000).toISOString(),
    };
  });
  return { products, customers, orders };
}

// In-memory demo store: resets on restart. Replace with a database repository later.
const globalStore = globalThis as typeof globalThis & { store?: ReturnType<typeof seed> };
export const db = (globalStore.store ??= seed());
