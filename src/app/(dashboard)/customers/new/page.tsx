import type { Metadata } from "next";
import { requireAdmin } from "@/features/auth/guard";
import { CustomerForm } from "@/features/customers/customer-form";

export const metadata: Metadata = { title: "مشتری جدید" };

export default async function Page() {
  await requireAdmin();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">مشتری جدید</h1>
      <CustomerForm />
    </div>
  );
}
