"use client";

import dynamic from "next/dynamic";

// Three.js is downloaded only on the pages that show a scene
const loading = () => (
  <p role="status" className="p-6 text-muted-foreground">
    در حال بارگذاری صحنه…
  </p>
);
export const Warehouse = dynamic(() => import("./warehouse"), { ssr: false, loading });
export const SalesMap = dynamic(() => import("./sales-map"), { ssr: false, loading });
export const FloatingBoxes = dynamic(() => import("./floating-boxes"), { ssr: false });
