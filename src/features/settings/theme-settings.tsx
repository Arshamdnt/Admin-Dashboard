"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const options = [
  ["light", "روشن"],
  ["dark", "تاریک"],
  ["system", "مطابق دستگاه"],
] as const;
const subscribe = () => () => {};

export function ThemeSettings() {
  const { theme, setTheme } = useTheme();
  // The stored theme is only known in the browser
  const isClient = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  return (
    <fieldset className="max-w-md space-y-2 rounded-lg border bg-card p-6">
      <legend className="font-bold">پوسته</legend>
      {options.map(([value, label]) => (
        <label key={value} className="flex items-center gap-2">
          <input
            type="radio"
            name="theme"
            checked={isClient && theme === value}
            onChange={() => setTheme(value)}
          />
          {label}
        </label>
      ))}
    </fieldset>
  );
}
