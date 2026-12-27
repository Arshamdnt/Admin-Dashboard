export function PagePlaceholder({ title }: { title: string }) {
  return (
    <>
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="mt-2 text-muted-foreground">
        این صفحه در مرحله‌های بعد ساخته می‌شود.
      </p>
    </>
  );
}
