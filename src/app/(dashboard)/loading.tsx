export default function Loading() {
  return (
    <div role="status" className="space-y-4">
      <span className="sr-only">در حال بارگذاری</span>
      <div className="h-8 w-40 rounded-md bg-muted motion-safe:animate-pulse" />
      <div className="h-64 rounded-md bg-muted motion-safe:animate-pulse" />
    </div>
  );
}
