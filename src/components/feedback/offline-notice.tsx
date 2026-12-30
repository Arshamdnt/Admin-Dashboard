"use client";

import { useSyncExternalStore } from "react";
import { Figure } from "./figure";

function subscribe(onChange: () => void) {
  window.addEventListener("online", onChange);
  window.addEventListener("offline", onChange);
  return () => {
    window.removeEventListener("online", onChange);
    window.removeEventListener("offline", onChange);
  };
}

export function OfflineNotice() {
  // The server cannot know the connection state, so it assumes online
  const online = useSyncExternalStore(
    subscribe,
    () => navigator.onLine,
    () => true,
  );
  if (online) return null;

  return (
    // A card in the corner, so unsaved form input stays visible and usable
    <div
      role="alert"
      className="no-print fixed inset-x-4 bottom-4 z-30 mx-auto max-w-xs rounded-xl border bg-card p-4 text-center shadow-lg"
    >
      <Figure name="offline" className="mx-auto max-w-44" />
      <p className="font-bold">اتصال اینترنت قطع است</p>
      <p className="text-sm text-muted-foreground">
        تغییرات تا وصل شدن دوباره ذخیره نمی‌شوند.
      </p>
    </div>
  );
}
