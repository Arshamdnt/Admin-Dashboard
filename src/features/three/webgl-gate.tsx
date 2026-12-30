"use client";

import { useSyncExternalStore } from "react";

let supported: boolean | undefined;
function detect() {
  supported ??= Boolean(document.createElement("canvas").getContext("webgl2"));
  return supported;
}

export function WebGLGate({
  children,
  fallback = null,
}: {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}) {
  const ready = useSyncExternalStore(
    () => () => {},
    detect,
    () => false,
  );
  return ready ? children : fallback;
}
