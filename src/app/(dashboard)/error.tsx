"use client";

import { Figure } from "@/components/feedback/figure";

import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div role="alert" className="space-y-4">
      <Figure name="error" className="figure-page" />
      <p>بارگذاری این صفحه ناموفق بود. دوباره تلاش کنید.</p>
      <Button onClick={reset}>تلاش دوباره</Button>
    </div>
  );
}
