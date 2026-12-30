export type ProductStatus = "active" | "draft" | "archived";
export type OrderStatus = "pending" | "shipped" | "delivered" | "cancelled";
export type Toman = number;
export type Product = {
  image: string;
  sku: string;
  description: string;
  id: string;
  name: string;
  category: string;
  price: Toman;
  stock: number;
  status: ProductStatus;
};
export type Customer = { id: string; name: string; email: string; city: string };
export type PaymentStatus = "paid" | "unpaid" | "refunded";
export type OrderItem = {
  productId: string;
  name: string;
  unitPrice: Toman;
  quantity: number;
};
export type StatusEvent = { label: string; at: string };
export type Order = {
  history: StatusEvent[];
  id: string;
  customerId: string;
  items: OrderItem[];
  total: Toman;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  createdAt: string;
};

const pick = <T>(list: readonly [T, ...T[]], i: number): T =>
  list[i % list.length] ?? list[0];

// name, category, price
const catalog =
  `هدفون بی‌سیم,دیجیتال,2850000|کیبورد مکانیکی,دیجیتال,3400000|ساعت هوشمند,دیجیتال,4900000|پاوربانک ۲۰۰۰۰,دیجیتال,1350000|ماوس ارگونومیک,دیجیتال,980000|اسپیکر قابل‌حمل,دیجیتال,2100000|وب‌کم فول‌اچ‌دی,دیجیتال,1750000|هاب USB-C,دیجیتال,890000|قهوه‌ساز,خانه,5600000|چراغ مطالعه,خانه,760000|ست ماگ سرامیکی,خانه,540000|کتری برقی,خانه,1420000|گلدان سفالی,خانه,390000|پتوی نخی,خانه,1150000|ساعت دیواری,خانه,820000|ترازوی آشپزخانه,خانه,610000|کوله‌پشتی شهری,پوشاک,1890000|کفش پیاده‌روی,پوشاک,3200000|هودی پنبه‌ای,پوشاک,1480000|تی‌شرت ساده,پوشاک,450000|کلاه بافت,پوشاک,320000|کیف کمری,پوشاک,690000|بارانی سبک,پوشاک,2650000|جوراب ورزشی,پوشاک,180000`.split(
    "|",
  );
const people =
  `سارا احمدی,sara.ahmadi|علی کریمی,ali.karimi|مریم رضایی,maryam.rezaei|رضا موسوی,reza.mousavi|نگار محمدی,negar.m|امیر صادقی,amir.sadeghi|الهام نوری,elham.nouri|حسین جعفری,h.jafari|زهرا حیدری,zahra.heidari|مهدی قاسمی,mehdi.gh|پریسا اکبری,parisa.akbari|کیوان شریفی,keyvan.sh|نیلوفر رستمی,niloofar.r|سینا عباسی,sina.abbasi|یاسمن فرهادی,yasaman.f|بابک سلیمانی,babak.s|شیما کاظمی,shima.kazemi|آرمان یوسفی,arman.y|مینا طاهری,mina.taheri|پویا نجفی,pouya.najafi`.split(
    "|",
  );

export function seed() {
  const products: Product[] = catalog.map((entry, i) => {
    const [name = "", category = "", price = "0"] = entry.split(",");
    return {
      id: `p${i + 1}`,
      image: "",
      sku: `SKU-${String(i + 1).padStart(4, "0")}`,
      description: `${name} از دسته‌ی ${category}`,
      name,
      category,
      price: Number(price),
      stock: (i * 17 + 3) % 64,
      status: i % 11 === 9 ? "draft" : i % 13 === 12 ? "archived" : "active",
    };
  });
  const customers: Customer[] = people.map((entry, i) => {
    const [name = "", handle = ""] = entry.split(",");
    return {
      id: `c${i + 1}`,
      name,
      email: `${handle}@example.com`,
      city: pick(["تهران", "تهران", "اصفهان", "شیراز", "تبریز", "مشهد", "رشت"], i * 3),
    };
  });
  const now = Date.parse("2026-12-27T12:00:00Z");
  const orders: Order[] = Array.from({ length: 420 }, (_, i) => {
    const items = Array.from({ length: ((i % 7) % 3) + 1 }, (_, n) => {
      const product = products[(i * 5 + n * 7) % products.length]!;
      return {
        productId: product.id,
        name: product.name,
        unitPrice: product.price,
        quantity: (i + n) % 5 === 0 ? 2 : 1,
      };
    });
    // Squaring the position puts more orders in recent days
    const age = Math.floor(180 * (((i * 137) % 420) / 420) ** 1.3);
    const status: OrderStatus =
      i % 17 === 0
        ? "cancelled"
        : age < 3
          ? "pending"
          : age < 8
            ? "shipped"
            : "delivered";
    return {
      id: `o${1001 + i}`,
      customerId: customers[(i * 7 + (i % 3)) % customers.length]!.id,
      items,
      total: items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
      status,
      paymentStatus:
        status === "cancelled"
          ? "refunded"
          : status === "pending" && i % 2
            ? "unpaid"
            : "paid",
      createdAt: new Date(now - age * 86_400_000).toISOString(),
      history: [],
    };
  });
  return { products, customers, orders };
}

// In-memory demo store, used when DATABASE_URL is not set
const globalStore = globalThis as typeof globalThis & { store?: ReturnType<typeof seed> };
export const db = (globalStore.store ??= seed());
