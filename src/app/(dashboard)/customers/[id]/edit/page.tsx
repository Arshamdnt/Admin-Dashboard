import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/features/auth/guard";
import { CustomerForm } from "@/features/customers/customer-form";
import { getData } from "@/server/repository";

export const metadata: Metadata = { title: "ویرایش مشتری" };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const customer = (await getData()).customers.find((c) => c.id === id);
  if (!customer) notFound();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">ویرایش مشتری</h1>
      <CustomerForm customer={customer} />
    </div>
  );
}
