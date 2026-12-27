"use client";

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatDate, formatNumber, formatToman } from "@/lib/format";

export function SalesChart({ data }: { data: { day: string; total: number }[] }) {
  const tick = { fill: "var(--muted-foreground)", fontSize: 12 };
  return (
    <div className="h-72" dir="ltr">
      <ResponsiveContainer>
        <BarChart data={data} accessibilityLayer>
          <XAxis
            dataKey="day"
            reversed
            tick={tick}
            tickFormatter={(d) => formatDate(String(d)).replace(/\s\S+$/, "")}
          />
          <YAxis
            orientation="right"
            width={56}
            tick={tick}
            tickFormatter={(v) => `${formatNumber(Number(v) / 1_000_000)}م`}
          />
          <Tooltip
            labelFormatter={(d) => formatDate(String(d))}
            formatter={(v) => [formatToman(Number(v)), "فروش"]}
            contentStyle={{ background: "var(--card)", direction: "rtl" }}
          />
          <Bar dataKey="total" fill="var(--primary)" radius={4} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
