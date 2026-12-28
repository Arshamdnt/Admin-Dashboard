export default function Loading() {
  const block = "bg-muted rounded-xl motion-safe:animate-pulse";
  return (
    <div role="status" className="space-y-6">
      <span className="sr-only">در حال بارگذاری محصولات</span>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className={`${block} h-24`} />
        ))}
      </div>
      <div className={`${block} h-20`} />
      <div className={`${block} h-96`} />
    </div>
  );
}
