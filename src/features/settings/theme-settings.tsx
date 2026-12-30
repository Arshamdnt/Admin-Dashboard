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
    <fieldset className="grid gap-3 sm:grid-cols-3">
      <legend className="sr-only">پوسته</legend>
      {options.map(([value, label]) => (
        <label
          key={value}
          className="flex items-center gap-2 rounded-xl border p-4 has-checked:border-primary has-checked:bg-primary/10"
        >
          <input
            type="radio"
            name="theme"
            className="accent-primary"
            checked={isClient && theme === value}
            onChange={() => setTheme(value)}
          />
          {label}
        </label>
      ))}
    </fieldset>
  );
}
