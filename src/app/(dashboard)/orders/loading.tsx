export default function Loading() {
  return (
    <div role="status" className="space-y-3">
      <span className="sr-only">در حال بارگذاری سفارش‌ها</span>
      <div className="h-10 rounded-md bg-muted motion-safe:animate-pulse" />
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <div key={n} className="h-12 rounded-md bg-muted motion-safe:animate-pulse" />
      ))}
    </div>
  );
}
